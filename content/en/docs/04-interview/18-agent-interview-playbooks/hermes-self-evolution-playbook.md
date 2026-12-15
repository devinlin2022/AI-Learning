---
type: Career Guide
status: Published
level: Advanced
topic:
  - Interview & Job Search
  - Agent
---
# Hermes Agent Self-Evolution Comprehensive Preparation Manual
> **Purpose of this manual**: Specialized review materials for job hunting and interview preparation for AI Agents, to supplement the AgentGuide question bank and project presentation materials.
> The content is based on public materials, project retrospectives, and engineering methodologies, and it is recommended to selectively incorporate and modify it according to your own real project experiences.

---
## Objective: Explain Hermes' Self-Evolution Mechanism as if You Have Read the Source Code and Understood Its Design Philosophy

> Usage recommendation: Hermes Agent is the benchmark in the self-evolution direction of Agents in 2026. If the interviewer asks "How does an Agent self-evolve?", you cannot just refer to LangChain's Memory or vector databases—those are memories, not evolution. Hermes demonstrates a true closed loop: experience → Skill → usage → improvement → re-usage. This manual covers everything from the Skills closed loop to KEPA to RL training to three-dimensional analysis of Prompt/Context/Harness.
>
> Comprehensive absorption of four materials:
> 1. `Herness.md`: Repository-level in-depth interpretation, 10 transferable core patterns, Nous strategic judgment
> 2. `Understanding Hermes in One Article`: 7-stage source code-level breakdown of the Skills closed loop (Tencent Cloud Developer)
> 3. `Dissecting Hermes Source Code`: KEPA + 4D memory + comparison with OpenClaw (Tencent Cloud Developer)
> 4. `In-Depth Analysis of Hermes Agent`: Prompt/Context/Harness + RL training closed loop (Alibaba Cloud Developer)

---

# 1. 30-Second + 2-Minute Version

## 30-Second Version
Hermes Agent is an autonomous evolution framework for Agents open-sourced by Nous Research in February 2026, with 71.8K GitHub stars. The core philosophy is "The agent that grows with you." This is fundamentally different from OpenClaw's all-in-one butler positioning. Hermes' differentiation lies in its built-in learning closed loop: after each task is completed, the Agent automatically reviews, extracts experience, and creates or updates Skills, which can be reused directly the next time a similar task is encountered—getting stronger with each use, without the need for manual user instruction.

## 2-Minute Version
Hermes' self-evolution is driven by both "external" and "internal" paths. The external path is **dynamic Skill generation**: after a complex task is completed, the backend reviews the Agent to automatically determine "whether it is worth solidifying into a Skill," creating a structured Skill file, which is then progressively disclosed and loaded as needed. The internal path is the **RL training closed loop**: batch collection of Agent trajectories → compression → GRPO training → evaluation → deployment back to the Agent. The combination of these two paths: Skills address the "rapid reuse" issue, while RL addresses the "internalization of capabilities" issue.

Key technology stack: KEPA (prompt backpropagation) + four-layer memory architecture (Prompt Memory / Session Search / Skills / Honcho) + progressive disclosure + Periodic Nudge + 14 types of self-healing errors + multi-platform Gateway. The fundamental difference from OpenClaw: OpenClaw starts each task from scratch, while Hermes brings historical accumulated experience to each task.

---

# 2. Core Positioning: Why Hermes Is Not "Just Another Agent Framework"

## 2.1 The Fundamental Problem It Aims to Solve

The systemic blind spot in the current Agent ecosystem—**memory and learning are separate**:

| Framework | Fatal Flaw |
|-----------|------------|
| LangChain / LlamaIndex | Stateful chain calls, forgets after session ends |
| AutoGen | Strong in multi-Agent orchestration but individual agents do not accumulate procedural knowledge |
| CrewAI | Roles are static prompts, no evolution |
| OpenClaw | Good cross-session memory, but only records "what happened," not "what methods are effective" |

Summary in one sentence: **OpenClaw has declarative memory (what happened), Hermes has procedural memory (how to do it).**

## 2.2 Nous Research's Real Strategy (The Deepest Insight for Interviews)

> "The strategic value of Hermes Agent to Nous is not as an 'agent product,' but as a **data production machine for the next generation of tool-calling models.**"

Evidence: The three modules `batch_runner.py`, `trajectory_compressor.py`, and `environments/` (Atropos RL environment) are first-class citizens in Hermes, which are not present in ordinary Agent frameworks. `save_trajectories` is a construction parameter of AIAgent.

Nous' closed loop layout: Hermes Agent (product + data frontend) → trajectory data → Atropos RL environment → training Hermes N+1 model → deployment back to the Agent. **Agents should not be seen as 'applications during inference,' but as nodes in the training-inference-data-retraining closed loop.**

---

# 3. Skills Closed Loop: 7-Stage Complete Breakdown

This is the most core mechanism of Hermes and the one you should explain in detail during interviews.

## 3.1 Global Perspective

```
User session → Task execution → Backend review Agent → Determine whether to create/update Skill
                                            ↓
Next similar task ← Progressively load Skill ← Inject into System Prompt
```

## 3.2 Stage One: Skill Creation Trigger—Who Decides "When to Create"?

**The Agent itself decides.** The creation trigger conditions are written into the System Prompt:

- **5+ tool calls**: Simple tasks are not worth building, only complex processes are needed.
- **Fixing a tricky error**: The knowledge gained from pitfalls is the most valuable.
- **Don't wait to be asked**: The Agent should make autonomous judgments, not wait for user requests.
- **Skills that aren't maintained become liabilities**: Outdated Skills are more dangerous than having none.

Four triggers (choose one): ① Same task ≥5 tool calls ② Recovery from an error ③ User correction of the agent ④ Appearance of a non-obvious but effective workflow

## 3.3 Stage Two: Seven Safety Gates—The Protection Chain of the Creation Process

After calling `skill_manage(action="create", name="...", content="...")`, the process goes through:

**1. Atomic write**: Not `file.write()`, but writing to a temporary file first → `os.replace()` atomic replacement. If the process crashes, the target file will either contain the old content or the new content, never a partially written corrupted file.

**2. Post-write scan (not pre-write scan)**: Avoids TOCTOU race conditions. Write first, then scan the actual content on the file system to ensure the scan reflects the final state.

**3. Prompt Injection detection**: The `INJECTION_PATTERNS` regex library detects malicious content such as "ignore previous instructions." Since Skill content is ultimately injected into the Agent's message flow, a malicious Skill is a Prompt Injection attack.
**4. Path Traversal Protection**: `validate_within_dir()` + `has_traversal_component()` intercepts path escapes like `../../.env`.

**5. Environment Variable Dependency Check**: When required API keys for a Skill are not configured, the system should not fail silently but should interactively prompt or return "setup_needed": true.

**6. Security Scanning (skills_guard.py)**: Over 90 threat patterns, covering 10 categories such as command injection, environment variable leakage, Docker escape, XSS, and SQL injection.

**7. Trust Level Strategy**:

| Source | Strategy |
|--------|----------|
| Built-in Skill | Full trust (after code review) |
| Trusted sources (official from OpenAI/Anthropic) | Allow caution, block dangerous |
| Community Skill | Most strict, any discovery above safe is blocked |
| Agent self-created | Allow caution, ask user when dangerous |

## 3.4 Phase Three: Index Building — Extreme Optimization with Two-Level Caching

Why can't the file system be scanned every time? Users may have dozens or hundreds of Skills, and recursively scanning + parsing YAML frontmatter for each session is unacceptable.

**Layer 1: In-process LRU Cache** (`SKILLS_PROMPT_CACHE_MAX = 8`): A thread-safe OrderedDict, with the cache key being a quintuple `(skills_dir, available_tools, available_toolsets, platform_hint, disabled_toolsets)`. Since the same Gateway process serves multiple platforms, the platform is also part of the key.

**Layer 2: Disk Snapshot**: Instead of comparing file contents (which is too slow), compare the mtime and file size of each `SKILL.md`. If any file changes, and the manifest does not match, a full scan is triggered.

Performance Comparison: Layer 1 hit ~0.001ms → Layer 2 hit ~1ms → Full scan 50-500ms

## 3.5 Phase Four: Conditional Activation — Smart Visibility of Skills

Not all Skills should appear in the index in all situations.

- `fallback_for_toolsets: [web]`: Only appears when web tools are unavailable (no need for manual curl searches with Firecrawl)
- `requires_toolsets: [terminal]`: Automatically hides when terminal tools are not available
- `platforms: [macos]`: Does not appear on Linux servers

This mechanism addresses the **index bloat** issue, keeping the System Prompt concise.

## 3.6 Phase Five: Progressive Disclosure — Three-Tier Loading

This design pattern is inspired by Anthropic Claude Skills, with the core idea being: **do not dump all information to the Agent at once.**

- **Tier 1**: The System Prompt only includes the index (one line per Skill: name + description, approximately 20 tokens)
- **Tier 2**: When the Agent determines it is necessary, it calls `skill_view(name)` to load the full content
- **Tier 3**: If the Skill has supporting files (API documentation, templates), they are loaded on demand

For a user with 100 Skills, the System Prompt only increases by about 2,000 tokens (100×20), rather than 500K tokens.

## 3.7 Phase Six: Injection Strategy — User Message Instead of System Prompt

**This is the most critical architectural decision in the entire Skills system.**

Skill content is not appended to the System Prompt but is injected as a **User Message** into the conversation history.

**Why? Four words: Prompt Cache.**

Anthropic's Prompt Caching requires that the System Prompt does not change throughout the conversation. If the System Prompt is modified every time a Skill is loaded, the cache is invalidated, and the entire prompt must be reprocessed for each round of the conversation—complex tasks involving 30 rounds of tool calls could see costs increase by tens of times.

Hermes explicitly warns in `AGENTS.md`: "Prompt Caching Must Not Break. Do NOT implement changes that would alter past context mid-conversation, change toolsets mid-conversation, reload memories or rebuild system prompts mid-conversation."

To mitigate the issue of User Message instructions having lower weight than System Prompt instructions, Hermes adds a `[SYSTEM: ...]` prefix before injecting messages, and the mandatory language "you MUST load it" in the System Prompt indirectly increases the probability of compliance.

**This is a well-considered cost-effectiveness trade-off**: sacrificing a little reliability in instruction following to save tens of times the API cost.

## 3.8 Phase Seven: Self-Improvement — The Key Closure Point of the Feedback Loop

**Patch Instead of Edit**: When updating a Skill, the default method is to use `skill_manage.patch(old_string, new_string)`, which only modifies the changed parts and does not rewrite the entire file.

**Fuzzy Match Engine**: LLMs often recall Skill content with minor formatting differences (an extra space, a missing newline). Strict string matching would result in many reasonable patches failing. The Fuzzy Match engine handles: whitespace normalization, indentation differences, escape sequences, and block anchor matching.

**Eventual Consistency Model**:
1. Current conversation: Use the old version of the Skill, identify issues, and patch
2. After a successful patch, clear the LRU cache + disk snapshot
3. Next conversation: The index cache is invalidated, re-scan, and load the updated Skill

**Changes do not take effect in the current conversation but will take effect in the next session**—protecting the Prompt Cache while ensuring eventual consistency.

---

# 4. KEPA: Backpropagation for "Prompts"

This is Hermes' most sophisticated design, known in the community as **KEPA (Knowledge-Enhanced Prompt Adaptation)**.

## 4.1 Core Analogy

```
Traditional Deep Learning:
  Forward Propagation: Input → Model Weights → Output
  Backward Propagation: Loss → Gradient → Update Weights

Hermes' Approach:
  Forward Propagation: User Intent → Hermes(LLM + Tools + Prompt) → Execution Result
  Backward Propagation: Execution Quality → Review Agent → Update Prompt/Skill/Memory
```

**Key Difference**: Instead of updating "model weights," the strategy for "how to use the model" is updated—this includes prompt templates, tool invocation sequences, and skill definitions.

## 4.2 Implementation of the Background Review Agent

The core of "self-evolution" = a Prompt + a background thread + file persistence.
**No Reinforcement Learning, No Model Fine-Tuning, No Vector Database.** Pure Prompt Engineering + File System.

`_spawn_background_review` asynchronously forks a lightweight Agent in the background to review from three dimensions:

1. **Memory Review** (`_MEMORY_REVIEW_PROMPT`): What memorable experiences are there in this conversation?
2. **Skill Review** (`_SKILL_REVIEW_PROMPT`): Is this task pattern worth turning into a Skill?
3. **Comprehensive Review** (`_COMBINED_REVIEW_PROMPT`): What can be improved?

## 4.3 Periodic Nudge: Applying Behavioral Economics in Agent Design

The `_iters_since_skill` counter records the number of iterations since the last use of `skill_manage`. `_skill_nudge_interval = 10`—when the Agent works for 10 consecutive rounds without creating or modifying a skill, the system injects a reminder: "Should you organize the experience you just learned into a skill?"

**The Agent is not infinitely self-disciplined.** Periodic nudge = setting "reflection moments" for the Agent to avoid getting immersed in tasks and forgetting to extract meta-level knowledge.

## 4.4 Four Advantages of KEPA

1. **Zero-Cost Evolution**: The review process consumes minimal Agent tokens (up to 8 tool calls), and Skill files are in Markdown.
2. **Explainable and Editable**: Skills are written in natural language, allowing you to open and see what the Agent has learned, and to modify it directly.
3. **Cross-Model Transferability**: Skills accumulated using Claude today can still be used if you switch to DeepSeek tomorrow.
4. **Progressive Accumulation**: Hermes after three months will have a significantly different experience compared to a freshly installed Hermes.

## 4.5 Four Limitations of KEPA

1. **"Automatic" ≠ "Accurate"**: The judgment limit of the review Agent is the same as the underlying LLM's capability limit, which may result in noise preservation, omission of important experiences, and inconsistent Skill quality.
2. **Only Complex Tasks Trigger Reviews**: Simple one-step tasks are likely to result in "Nothing to save."
3. **Updates Have a Delay**: Under the frozen snapshot mechanism, updated Skills take effect only in the next session.
4. **Ecosystem Gap**: OpenClaw has thousands of plugins on ClawHub, while Hermes's third-party ecosystem is still in its early stages.

---

# Five, Four-Layer Memory Architecture

This is the most essential storage architecture of Hermes. **The division of "when to load" is more important than "what to store."**

| Layer | Storage Location | Loading Timing | Size Constraints | Corresponding Cognitive Type |
|-------|------------------|----------------|------------------|-----------------------------|
| **Prompt Memory** | MEMORY.md / USER.md | Always loaded, into system prompt | Combined size of two files ≤ 3,575 characters (hard limit) | Semantic/Declarative Memory |
| **Session Search** | SQLite + FTS5 | On-demand query, agent actively calls `session_search` | Unlimited | Episodic Memory |
| **Skills** | ~/.hermes/skills/*/SKILL.md | Indexed resident + full text on-demand (progressive disclosure) | Each skill in a separate file | Procedural Memory |
| **Honcho** (optional) | Independent service | On-demand query, passive modeling | 12 identity layers | Relational Memory/Self-Model |

## Key Design Decisions

**Why 3,575, this strange number?** Deliberate economic constraint—forcing the agent to curate rather than accumulate. Given 50KB, the agent would stuff everything in; 3,575 characters force the agent to remember only what is "truly necessary to see every time."

**Why is Memory Write Not Effective in the Current Session?** To avoid the agent repeatedly overwriting its own content within a single session, leading to instability, and to make "writing memory" a slow process similar to human "sleep consolidation."

**Why Use FTS5 Instead of a Vector Database?** For structured text (conversations, tool calls), BM25/FTS5 outperforms embedding similarity in terms of precision and explainability. After retrieval, the LLM summarizes and injects the content, decoupling "search quality" from "injection token efficiency."

---

# Six, RL Training Loop: The Ultimate Evolution of Weight Internalization

Skill generation is "taking notes," while RL training is "internalizing skills"—changing the model weights to achieve true capability evolution.

## 6.1 Complete Process

```
Task Definition → Batch Data Synthesis (batch_runner.py) → Trajectory Compression (trajectory_compressor.py)
→ GRPO Training (rl_cli.py) → Automatic Evaluation → Deployment Back to Agent
```

## 6.2 Batch Data Synthesis (batch_runner.py)

- Users prepare JSONL prompts or collect from benchmark datasets (GSM8K, HumanEval)
- Parallel processing using a thread pool, each prompt creates an independent Agent instance
- Default Teacher model is `anthropic/claude-opus-4.6`
- **Random Tool Sampling**: Not the same tool configuration every time, but random sampling of different combinations—training data covers various tool combination scenarios, enabling the model to learn flexible usage
- **Zero Inference Filtering**: Statistics on `<REASONING_SCRATCHPAD>` and reasoning fields, discarding samples where both are zero—samples where the Agent does not perform explicit reasoning have no value for training
- Output in ShareGPT format: Ecosystem compatibility (recognized by LLaMA-Factory, FastChat)

## 6.3 Trajectory Compression (trajectory_compressor.py)

The original trajectory may contain hundreds of thousands of tokens, making it impractical for direct RL training. Compression strategies:

**Header Protection Zone**: The first system prompt + the first human message + the first GPT response + the first tool interaction—these are the "anchors" of the task and are never compressed.

**Footer Protection Zone**: The last 4 rounds of the conversation—carrying the final conclusion and verification information, these are never compressed.

**Middle Compression Zone**: A large number of intermediate steps and tool calls—are summarized using a lightweight model (such as Gemini Flash) to generate `[CONTEXT SUMMARY]`.

Target upper limit: 15,250 tokens (precise to HuggingFace Tokenizer count)

## 6.4 GRPO Algorithm and Reward Function

Using **GRPO (Group Relative Policy Optimization)** proposed by DeepSeek R1: Sample 8-16 responses for the same question, score them using a reward function, and learn to "produce more high-scoring responses and fewer low-scoring responses."

**Key Advantage: No need to train a separate Reward Model, directly use a rule-based reward function.**

Multi-dimensional combined reward design:

| Dimension | Weight | What It Measures |
|-----------|--------|-----------------|
| Correctness | 2.0 (highest) | Whether the final answer is correct |
| Format Compliance | 0.5 | Whether it follows the `<reasoning>...<answer>` structure |
| Progressive Format | 0~0.5 | Partial compliance with the format also scores points |
Reward Function Design Golden Rules: ① Combine 3-5 reward functions, each managing one aspect ② Correctness has the highest weight ③ Give partial scores ④ Test individually before merging

Through the ToolContext mechanism, reward functions can: execute terminal commands to compile and verify code, read files to check if real modifications have been made, access the network to verify search results—perform "real validation" rather than text matching.

## 6.5 Why Not Learn Directly from User Data?

Two reasons:
1. **Privacy Issues**: User conversations contain sensitive information
2. **Quality Issues (more critical)**: User conversation quality varies, directly using it for training is likely to "ruin" the model

The true purpose of RL training is not to "learn from users," but to perform **knowledge distillation**—compressing the capabilities of Claude Opus's Agent into the smaller Qwen 3-4B model to achieve cost reduction, speed improvement, and data retention within the machine.

---

# Chapter Seven: Three-Dimensional Analysis of Prompt / Context / Harness

## 7.1 Prompt Engineering: Model Heterogeneity and Ecosystem Compatibility

**Mandatory Tool Usage Guidance**: Different models have varying levels of initiative in tool invocation. Hermes dynamically injects targeted command patches based on the specific model:
- Claude: Emphasizes tool usage during training, generally does not require additional reminders
- GPT/Codex: Tends to "talk without action," requires explicit instructions "you must use tools to execute"
- Gemini/Gemma: Needs reminders for absolute paths, read-before-write, and parallel tool invocation

**Ecosystem Compatibility (the key to reducing migration costs)**:
- Directly reads OpenClaw's AGENT.md, SOUL.md, USER.md—zero-cost migration
- Supports Claude Code's CLAUDE.md, Cursor's .cursorrules
- Adapts to multi-platform IM protocols (behavioral prompts for WhatsApp, Slack, etc.)

## 7.2 Context Engineering: Relative Threshold + Context Injection

**Compression: Relative Threshold Trigger vs Absolute Threshold**

OpenClaw uses an absolute threshold (fixed token count triggers compression), while Hermes uses a **proportional threshold**—compression is triggered when the context reaches 50% of the model's total window. This allows flexible adaptation whether the underlying window is 200K or 32K tokens.

Compression strategy is the same as OpenClaw: head protection + tail protection + middle summarization.

**Context Injection: From "Tool Invocation" to "Instant Mounting"**

The `@` symbol is used to quickly mount resources, eliminating the intermediate step of the Agent deciding "whether to invoke a tool":

| Syntax | Function |
|--------|----------|
| `@file:main.py` | Inject the full content of the file |
| `@file:src/utils.py:10-20` | Inject specified lines |
| `@folder:src/` | List the directory tree |
| `@diff` | Inject git unstaged changes |
| `@staged` | Inject git staged changes |
| `@git:3` | Inject the last 3 commits (including full patches) |
| `@url:https://...` | Fetch the webpage and convert to Markdown |

## 7.3 Harness Engineering: Constraints and Runtime Guarantees

**Full Lifecycle Hook Mechanism**: `on_agent_start` / `on_tool_call` / `on_tool_result` / `on_agent_end` / `on_turn_start` / `on_pre_compress` / `on_memory_write` / `on_delegation` / `on_session_end`

**14 Categories of Error Classification and Self-Healing**: Instead of handling "Error" broadly, errors are finely categorized:

| Error Type | Meaning | Automatic Recovery Strategy |
|------------|---------|---------------------------|
| auth | Authentication failure | Prompt the user to reconfigure |
| rate_limit | Rate limited | Exponential backoff retry |
| timeout | Request timeout | Retry + fallback |
| context_overflow | Context overflow | Trigger compression |
| server_error | 5xx | Switch to fallback provider |
| billing | Quota exhausted | Prompt the user to recharge |
| ... | ... | ... |

**Controlled Sub-Agent Mechanism**: Sub-Agents cannot create new Sub-Agents (to prevent recursive explosions), cannot ask the main Agent in reverse (unidirectional), and cannot access the main Agent's full context (for security isolation). The list of disabled tools for Sub-Agents includes skill_manage, memory write operations, etc.

**Multi-Level Safety Guards**: Prevent Prompt injection + Skill safety scanning + Symbolic link escape detection + Structured checks (MAX_FILE_COUNT=50, MAX_FILE_SIZE=1MB, prohibit .exe files)

---

# Chapter Eight: Comparison of Hermes vs OpenClaw: Essential for Interviews

| Dimension | OpenClaw | Hermes Agent |
|-----------|----------|--------------|
| **Core Philosophy** | Omniscient assistant, plugin ecosystem | Self-evolving, gets stronger with use |
| **Memory Capability** | Stateless (requires manual configuration) | Persistent memory (automatic) |
| **Skill Management** | User manually installs/writes Skills | Agent automatically creates Skills from experience |
| **Learning Method** | Does not learn | Built-in closed-loop learning system |
| **Plugin Ecosystem** | Thousands (ClawHub) | Fewer, but rapidly growing |
| **Deployment Threshold** | Moderate | Extremely low ($5 VPS) |
| **Suitable Scenarios** | One-time tasks, multi-platform integration | Long-term use, personalized needs |

**The Most Fundamental Difference**: OpenClaw is an "omniscient but forgetful butler," while Hermes is a "growing and dedicated employee."

**User-Driven vs Agent Self-Driven**: The ideal solution is a combination of both—core deterministic knowledge (project norms, personal preferences) is explicitly defined by the user (like OpenClaw SOUL.md), while implicit experiential knowledge ("this API is prone to timeouts, better add retries") is automatically accumulated by the Agent (like Hermes KEPA). Hermes also supports user manual editing of Skills and Memory, with automatic evolution as a fallback mechanism.

---

# Chapter Nine: 10 Transferable Core Patterns (Demonstrating Architectural Thinking in Interviews)

## Pattern 1: Procedural Memory = Independently Writable Skill Files
Materialize "workflows the agent has learned" into Markdown files, separate from tools (primitives) and memory (facts). The agent self-evaluates after each task whether it is worth persisting.

## Pattern 2: Periodic Nudges
Inject system-level messages at fixed tool call intervals in the conversation, requiring the agent to review recent events and assess whether they are worth persisting. Nudges do not come from the user and do not count as user turns.

## Pattern 3: Progressive Disclosure
The System Prompt only contains the index (name + one-line summary), and the full content is loaded by the agent upon active triggering. Token cost is decoupled from the number of Skills.
## Mode 4: Unified Session-ID Gateway Architecture
Session is the primary key, and the platform is an attribute. A session_id binds to a conversation state, and the platform of origin/destination is determined by the message envelope.

## Mode 5: Four-Layer Memory Architecture
Divide at least 3 layers (prompt memory / episodic search / procedural skills) based on "when to load + whether to load each time," using storage location to encode usage frequency.

## Mode 6: Context Compression with Lineage
When compressing intermediate turns, save the ID of the compressed turns as lineage metadata. The agent can trace back the lineage to retrieve the original content if needed later.

## Mode 7: Prompt-Cache-Aware Design
The System Prompt prefix must be byte-wise stable. Memory/Skill changes are injected through User Messages and not modified within the conversation.

## Mode 8: Subagent Delegation (RPC-style Subagents)
Spawn a subprocess agent with isolated context, returning only the final report to the main agent—100 intermediate tool calls do not pollute the main context.

## Mode 9: Open Skill Standards + Community Hub
The Skill format is the open standard of agentskills.io (YAML frontmatter + Markdown), making it portable across frameworks and avoiding framework lock-in.

## Mode 10: Trajectory Pipeline (Agent as Training Data Source)
`save_trajectories=True` → write each session to JSONL → compress → wrap into an RL environment → train the next generation model → deploy back to the Agent. The closed loop is never broken.

---

# Ten: High-Frequency Interview Questions

## Q1. How is the "self-evolution" of the Hermes Agent actually implemented?

### Main Answer Template
Two sentences: **Skill auto-generation addresses "rapid reuse," and the RL training loop addresses "capability internalization."**

Skill generation path: After a complex task is completed, the backend reviews the entire execution trajectory of the Agent, evaluating it from three dimensions (memory/skill/comprehensive). If it is deemed worthy to be solidified as a Skill, the `skill_manage.create` function is called to create a structured skill file (YAML frontmatter + Markdown), which is then progressively disclosed and loaded as needed.

RL training path: The `batch_runner` collects Agent trajectories in batches (Teacher model + random sampling of toolset) → `trajectory_compressor` compresses the trajectories (protecting the head and tail + summarizing the middle) → GRPO training (regularized reward function, no need for a Reward Model) → automatic evaluation → deployment.

The core engine of this mechanism is called KEPA—unlike traditional deep learning, which updates model weights, KEPA updates the strategy for "how to use the model" (Prompt, Skill, Memory). It has zero training cost, is explainable and editable, and can be transferred across models.

---

## Q2. Why is Skill content injected as a User Message rather than a System Prompt?

### Main Answer Template
Four words: **Prompt Cache.** Anthropic's Prompt Caching requires the System Prompt to remain unchanged throughout the entire conversation—the prefix must be byte-wise stable to hit the cache. If the System Prompt is modified each time a Skill is loaded, the cache will fail, and each round of the conversation will need to reprocess the entire prompt, potentially increasing the cost by tens of times for a complex task involving 30 rounds of tool calls.

The cost of injecting Skill content as a User Message is that the instruction-following weight is slightly lower than that of the System Prompt. Hermes compensates for this in two ways: adding a `[SYSTEM: ...]` prefix before injecting the message to mark it, and using mandatory language in the System Prompt such as "you MUST load it."

This is a well-considered cost-effectiveness trade-off—sacrificing a bit of instruction-following reliability to achieve over 90% API cost savings.

---

## Q3. What is the fundamental difference between Hermes and OpenClaw?

### Main Answer Template
OpenClaw addresses "how to make LLMs persist"—multi-platform integration, identity continuity, schedule management. Hermes addresses "how to make LLMs stronger with use"—experience extraction, knowledge sedimentation, capability evolution.

The most fundamental difference lies in the type of memory: OpenClaw has declarative memory (recording "what happened" in `MEMORY.md`), while Hermes has procedural memory (recording "what methods are effective" in Skills). OpenClaw starts each task from scratch, while Hermes approaches each task with accumulated experience.

Another key difference is the learning-driven model. OpenClaw is user-driven—you manually write `SOUL.md`/`AGENTS.md` to define what the Agent should learn. Hermes is self-driven—the KEPA mechanism allows the Agent to decide what to learn and how to learn it, while the user only needs to use it.

My judgment is that the two are not mutually exclusive—the ideal solution is to combine both: core deterministic knowledge is explicitly defined by the user, while implicit experiential knowledge is automatically accumulated by the Agent.

---

## Q4. What is Hermes's Periodic Nudge? Why is it important?

### Main Answer Template
Periodic Nudge is a system-generated reminder message that Hermes injects when the Agent has not created or updated a Skill for N consecutive rounds (default is 10 rounds), prompting the Agent to review recent work and assess whether it is worth solidifying.

It addresses a hidden engineering issue: **Agents are not infinitely self-disciplined.** Agents can get immersed in task execution and forget to perform meta-level knowledge extraction. Humans need the habit of "periodic review," and Agents need it too—but Agents do not spontaneously develop this habit.

The Nudge does not come from the user (it does not occupy a user turn) but is injected as an ephemeral system message. It draws on the memory consolidation mechanism from cognitive psychology—regularly setting "reflection moments" for the Agent.

The brilliance of this design lies in: it solves the Agent's most challenging "self-learning awareness" problem using the simplest engineering means (counter + conditional injection).

---

## Q5. What are the differences between Hermes's RL training loop and ordinary Fine-tuning?

### Main Answer Template
Three core differences.

First, **different data sources.** Ordinary Fine-tuning uses synthetic data or manually annotated data. Hermes's RL training data comes from the complete trajectories of the Agent in real tasks—this includes tool calls, reasoning processes, and error correction behaviors. This is real-distribution data, which has a completely different quality ceiling.

Second, **different levels of closed-loop.** Hermes's RL is not a one-time training but a complete closed loop: Agent generates trajectories → trajectory compression → GRPO training → evaluation → deployment back to the Agent → continues to generate better trajectories. The product itself is the front end of the data pipeline.

Third, **different training objectives.** The goal is not to fine-tune language capabilities but to reinforce tool-calling capabilities using GRPO. The reward function can perform real validation—compiling code, reading files, accessing the network—not just text matching.
But there is a key insight: **RL training is not "learning from user data," but knowledge distillation**—compressing the capabilities of the Claude Opus Agent into a smaller model to achieve cost reduction and localized deployment. Directly training with user conversations would likely render the model ineffective.

---

## Q6. What are the similarities and differences between the RAG-to-Skill system in TinyClaw and the Skills system in Hermes?

### Main Answer Template
Similarities: Both systems aim to solidify experience into reusable procedural knowledge and use progressive loading to avoid token waste.

Core Differences: Hermes's Skill creation is self-driven by the Agent (backend review + KEPA), while TinyClaw's RAG-to-Skill is process-driven (IB filtering → Verifier-grounded SSL compilation → progressive retrieval withdrawal). Hermes relies on the Agent's judgment to decide "when to create," whereas TinyClaw relies on the Verifier's deterministic validation to decide "what knowledge is worth compiling into a Skill."

Another Difference: Hermes's Skills are pure natural language Markdown, while TinyClaw's Skills are structured and compiled (from RAG retrieval results to executable procedural knowledge). This means that TinyClaw's Skills are more controllable in terms of quality (verified by the Verifier), but less flexible than Hermes (the Agent cannot write natural language to handle unforeseen scenarios on its own).

Another Key Difference: The finding from SkillsBench—self-generated Skills on average result in -1.3pp negative transfer. Both Hermes and I face the same core challenge: how to ensure that Skills automatically created by the Agent do not反而降低能力. Hermes relies on security scans + trust levels, while I rely on Verifier validation + IB filtering.

---

# Eleven. Interview Golden Sentences

1. **"Hermes's self-evolution is not marketing jargon; it is the combined effort of 6 actions in skill_manage + periodic nudges + FTS5 session search."**

2. **"The essence of KEPA: it is not about updating model weights, but updating the strategy for 'how to use the model.' Zero training cost, explainable, editable, and transferable across models."**

3. **"Skills are injected via User Message rather than System Prompt—sacrificing a bit of instruction-following reliability for over 90% API cost savings. This is the most critical architectural decision in the entire system."**

4. **"OpenClaw has declarative memory (what happened), while Hermes has procedural memory (how to do it). The difference lies not in the 'amount' of memory, but in the 'type' of memory."**

5. **"Agents are not infinitely self-disciplined. Periodic Nudge uses the simplest engineering means—counter + conditional injection—to solve the hardest problem of 'self-learning awareness' for Agents."**

6. **"Nous Research treats Agent products as the frontend of a training data pipeline. Agents should not be seen as applications for inference, but as nodes in a closed loop of training-inference-data-retraining."**

7. **"The hard constraint of 3,575 characters is not a bug, but a deliberate design—to force the Agent to curate rather than accumulate."**

8. **"The 10 core patterns of Hermes are not meant for you to copy code, but to answer a fundamental question: what form should the Agent's knowledge take, and how should it evolve?"**

---

# Twelve. Connecting with Your Project

The strongest narrative to connect Hermes during an interview:

> "When studying Hermes Agent's self-evolution mechanism, the three most inspiring designs for me are: first, KEPA—using Prompt updates to replace weight updates to achieve zero-cost evolution. This aligns with my approach to RAG-to-Skill in TinyClaw—both aim to continuously enhance the Agent's capabilities without modifying the model. Second, Periodic Nudge—using a simple counter + conditional injection to address the Agent's self-learning awareness. This makes me reflect on whether the procedural memory compilation in TinyClaw should also have a similar 'regular review' trigger. Third, Trajectory Pipeline—treating Agent products as the frontend of training data. This is entirely consistent with the approach in GoAfar, where trajectory data → GRPO training, but we haven't achieved the complete closed loop of 'product → data → training → deployment back to product' that Hermes has—this is the direction for the next step."

---

# Thirteen. Finally: What Does It Take to Truly Prepare for Hermes?

You need to do at least 8 things:
1. **Be able to explain the 7 stages of the Skills closed loop and the key design decisions at each stage**
2. **Be able to explain why KEPA is called 'prompt backpropagation' and its fundamental difference from traditional backpropagation**
3. **Be able to explain the four-layer memory architecture and the loading timing for each layer**
4. **Be able to explain why Skills are injected via User Message rather than System Prompt (Prompt Cache)**
5. **Be able to explain the design motivation and behavioral economics principles behind Periodic Nudge**
6. **Be able to compare the essential differences between Hermes and OpenClaw (declarative memory vs procedural memory)**
7. **Be able to explain the complete process of the RL training closed loop and why it does not directly learn from user data**
8. **Be able to connect the design of TinyClaw/GoAfar/KTClaw with Hermes**
