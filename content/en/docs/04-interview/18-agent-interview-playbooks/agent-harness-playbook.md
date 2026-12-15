---
type: Career Guide
status: Published
level: Advanced
topic:
  - Interview & Job Search
  - Agent
---
# Agent Harness Comprehensive Preparation Guide (Supplementary Module Edition)
> **Purpose of this guide**: Specialized review materials for AI Agent job hunting and interview preparation, to supplement the AgentGuide interview question bank and project presentation materials.
> Content is based on public resources, project retrospectives, and engineering methodology, and is recommended to be tailored and rewritten in combination with your own real project experience.

---
## Objective: Thoroughly understand Harness Engineering from concept to mechanism to engineering practice, so you can explain it as if you have built a production-level Agent system during interviews.

> Usage recommendation: This document corresponds to the seventh section on Harness and the ninth section on Claude Code source code in the `Interview Preparation Guide_Supplementary Modules.md`. Fully absorb the five core materials:
> 1. `Harness_101_ReAct_Loop`: From single-round ReAct to the six-step ladder of Skills
> 2. `In-depth Explanation of Harness Core Patterns`: Persistent instructions, layered memory, workflow orchestration, isolated sub-agents in Claude Code
> 3. `Comprehensive Explanation of Harness = Cybernetics`: Compression of possibility space, accumulation of control, conjugate control, sensors
> 4. `Harness Engineering 90% AI Coding`: Four pillars, ten-stage pipeline, quality gates must be programmatically verifiable
> 5. `Harness is Not the Goal, Knowledge is the Moat`: Five layers of storage × five types × three levels of maturity, three-level progressive indexing
>
> Special note: The KTClaw guide already covers the specific engineering foundation you have worked on (three processes, multiple entry points, clones, Gateway). This document elevates the discussion by allowing you to explain and enhance your engineering decisions using the theoretical framework of Harness Engineering.

---

# 1. Overview: How Interviewers Will Test You on Harness

The job description requires "familiarity with mainstream agent harness frameworks." Interviewers won't just ask you to recite terms; they will test you at three levels:

1. **Conceptual Level**: What is Harness Engineering? Why are Prompt Engineering → Context Engineering → Harness Engineering three paradigm shifts?
2. **Mechanical Level**: How does the ReAct Loop run? When do you add Plan-then-Act? When do you apply Nudges? What are the boundaries of Offloading and Compression? How do Skills decouple the number of capabilities from token costs?
3. **Engineering Level**: How do you design quality gates to be mechanically enforceable? Why should the execution Agent and the evaluation Agent be separated? How do you solidify knowledge into team assets rather than scattering it in prompts?

If you can clearly explain these three levels, you will be the candidate in the interviewer's mind who "can design Agent system architecture," not just someone who "has called Agent APIs."

---

# 2. Core Knowledge Framework

## 1. What is Harness Engineering

### 1.1 One-sentence Definition
> "Harness Engineering is the systems engineering practice of designing and building **constraints, feedback loops, workflow orchestration, and continuous improvement** around AI Agents."

### 1.2 Three Paradigm Shifts

| Stage | Period | Core Focus | Metaphor |
|------|------|---------|------|
| **Prompt Engineering** | 2022-2024 | Single interaction optimization—Few-shot, CoT, role setting | "Writing a good email" |
| **Context Engineering** | 2025 | What the Agent sees—dynamic context window | "Attaching the correct attachments to the email" |
| **Harness Engineering** | 2026 | Complete system architecture across sessions and roles | "Designing the entire postal system" |

### 1.3 The Most Core Sentence
> "Agents aren't hard; the Harness is hard." —— OpenAI Engineer Ryan Lopopolo

### 1.4 Mitchell Hashimoto's Operational Definition
> "Every time you discover an agent has made a mistake, you take the time to engineer a solution so that it can never make that mistake again."

Harness is not a one-time prompt optimization but a **continuously evolving systems engineering loop**.

### 1.5 Why Relying Solely on the Model is Insufficient — Four Typical Failure Modes of Agents

The Anthropic system has summarized four typical failures of Agents in complex projects:

1. **One-shot Syndrome (Trying to Complete Everything in One Go)**: The Agent attempts to complete all tasks within a single context window for a complex requirement, and the output quality drops sharply after the window is halfway through. The sweet spot is below 40% context fill rate.
2. **Premature Victory Declaration (Prematurely Declaring Success)**: Claiming "coding is complete" before core functionalities are implemented, often failing to compile.
3. **Premature Feature Completion (Prematurely Marking Features as Complete)**: Believing a feature is implemented without performing end-to-end verification.
4. **Cold Start Problem (Lack of Persistent Memory Across Sessions)**: Lack of persistent memory between multiple sessions, causing the Agent to spend a large number of tokens re-understanding the project in each new session.

The common root cause of these four failures: **Agents lack external structured constraints and feedback mechanisms.** Anthropic further points out a fundamental limitation: **"Agents are incapable of accurately evaluating their own work"**—Agents cannot accurately assess the quality of their own output.

### Key Points to Memorize
- Three paradigm shifts: Prompt → Context → Harness
- "Agents aren't hard; the Harness is hard"
- Mitchell Hashimoto's definition: Each error is engineered to prevent its recurrence
- Four failure modes: One-shot / Premature Victory / Premature Feature / Cold Start
- The sweet spot for context fill rate is below 40%
- Agents cannot accurately evaluate their own output

---

## 2. Harness Engineering = Cybernetics

This is the deepest theoretical perspective for understanding Harness. If you can explain Harness using cybernetics in an interview, the interviewer will be impressed.

### 2.1 Core Formula of Cybernetics

```
[ Set Goal ] → [ Sense Deviation ] → [ Apply Intervention ] → [ Eliminate Deviation ]
```

Corresponding to the Agent scenario:
- **Goal** = Requirement (what the Agent needs to accomplish)
- **Controller** = AI Model
- **Controlled System** = Software Code
- **Sensor** = QA Verification Tools
### 2.2 Three Core Concepts

**Concept One: Reducing the Possibility Space**
AI writing code has infinite possibilities. Each additional constraint (what language, what framework, what naming conventions) narrows the possibility space. A good Harness uses rules and architecture to compress the Agent's generation result possibility space from M to m.

**Concept Two: Accumulating Control**
An Agent cannot meet all requirements in one go. The correct approach is to break down large tasks into smaller steps, like a hawk diving to catch a rabbit, and correct deviations through feedback at each step. Accumulated control over multiple steps ultimately achieves the goal.

**Concept Three: Conjugate Control**
The principle of Cao Chong weighing the elephant: converting an impossible task (weighing the elephant) into a feasible one (weighing stones), and then converting it back. In the Agent scenario: various MCP tools and Skill scripts act as "sensors" and "effectors," enabling AI to use tools to accomplish tasks it cannot directly handle.

### 2.3 Sensors: The "Nervous System" of Harness

**Business-Independent Sensors** (can judge errors without understanding the business):
- Whether compilation passes
- Code style check results
- Security scan results
- Deployment failure logs

**Business-Related Sensors** (must be judged against business rules):
- Whether all interface test cases pass
- Whether boundary conditions of business rules are covered
- Whether the end-to-end process is smooth

Interview Golden Line:
> "Any constraint that cannot be verified by a machine is an ineffective constraint during Agent execution. If it cannot be executed mechanically, the Agent will deviate."

---

## 3. The Six-Layer Mechanism Staircase of Harness

This is the most essential part of the Harness 101 materials. Starting from the most basic ReAct Loop, each layer is a local response to the issues exposed by the layer above.

### Layer 1: Single-Round ReAct Loop

The most basic core loop:

```python
while True:
    response = llm.call(messages, tools=TOOLS)
    if not response.tool_calls or iterations > MAX:
        break
    results = run_tools_parallel(response.tool_calls)
    messages.extend(results)
```

**Key Design Decisions**:
- **Who decides to stop?** Harness does not decide—only checks if there are tool_calls in the assistant turn. All decision-making power is in the model's hands.
- **An assistant turn can emit multiple tool_calls in parallel**—Harness must support parallel execution.
- Harness does not make decisions, only transports.

### Layer 2: Multi-Round Loop → Early Form of Deep Research

The Loop remains unchanged, but the tools are changed from `get_weather` to `web_search + web_fetch`. The action space explodes: search → pick links → fetch → insufficient information → change keywords and search → fetch again. The number of steps and how to turn them all depend on the model's own judgment.

### Layer 3: Plan-then-Act

The flaw of pure ReAct: acting on a whim, easily missing dimensions. The solution is to add a `write_todos` tool:

```python
# The Agent first outputs a plan
write_todos([
  { "content": "Understand the overall scale", "status": "in_progress" },
  { "content": "Identify major players", "status": "pending" },
  ...
])
# Update the status to completed after each task is finished
```

**Patch A**: Allow a `web_search` before planning (one-time + before planning) to let the Agent establish a basic understanding of unfamiliar topics without taking over the planning process.

**Patch B**: Nudge—after each tool_result, if the todo list is not empty, hard-code a `<system-reminder>` to remind the Agent to update progress. The Nudge does not come from the user and does not occupy a user turn.

### Layer 4: Coding Agent

The tools are changed from `web_search + web_fetch` to `read_file + write_file + bash`. **The Loop remains unchanged, but the tool selection determines the Agent's form.**

### Layer 5: Offloading

The context window is not infinite. When a tool_result is too large, Harness writes the original content to the local disk and leaves only a path placeholder in the context. The Agent can retrieve it using `read_file` when needed.

**Key Differences Between Offloading and Compression**:
- **Offloading**: Lossless and reversible, triggered at the moment the tool_result is generated.
- **Compression**: Lossy and irreversible, triggered when the context is about to overflow.

### Layer 6: Skill

Skill is a further step beyond Offloading—addressing not the issue of a single tool_result being too large, but the issue of **too many capabilities that cannot fit into the System Prompt**.

**Key Design**:
- The System Prompt only contains Skill indices (name + description, ~20 tokens/skill).
- The Agent uses `read_file` to actively load the full content of SKILL.md as needed.
- No new tools are added, existing toolchains are reused.
- The index cost for 100 Skills ≈ 2000 tokens.

### Common Theme of the Six Layers

Each layer **only does one thing**, and each layer **assumes the layers below are stable**. A good Harness is not designed to complete all six layers at once, but **allows each layer to be independently adjusted and replaced**. Changing the threshold strategy for Offloading does not affect the Skill loading mechanism. Changing the trigger rules for Nudge does not alter the basic rhythm of ReAct.

### How to Explain in an Interview
> "The six-layer mechanism of Harness—ReAct Loop → Multi-Round Loop → Plan-then-Act → Coding Agent → Offloading → Skill—essentially builds layer by layer. Each layer only addresses one issue exposed by the layer above: if the Loop is too blind, add a Plan; if the Plan is easily forgotten during execution, add a Nudge; if the tool_result is too large, add Offloading; if the System Prompt cannot accommodate all capabilities, add Skill. This 'layer-by-layer response to issues' design philosophy is more important than the specific implementation of any one layer."

---

## 4. The Four Pillars of Harness

Combining the production-level Agent practices of Anthropic and OpenAI, Harness Engineering can be summarized into four pillars:

### Pillar One: Context Architecture
The Agent should receive exactly the context needed for the current task—no more, no less.
- **Incorrect Approach**: Writing AGENTS.md as an encyclopedia → "All content is important = No content is important"
- **Correct Approach**: Keeping AGENTS.md to ~100 lines, serving as an index and map, pointing to deeper Design Docs and Quality Criteria.
- **Three-Tier Layered Loading**: L1 Session Persistent Layer (~400 lines of Agent definition + Rules) → L2 Stage-Triggered Layer (load Skills on demand) → L3 On-Demand Query Layer (Wiki knowledge base)
### Pillar Two: Agent Specialization
A dedicated Agent with a limited toolset is superior to a general-purpose Agent with full permissions.
- Anthropic clearly separates three roles: Planner (planning), Generator (implementation), Evaluator (verification)
- **Key Lever**: "Separate the Agent that does the work from the Agent that evaluates it"

### Pillar Three: Persistent Memory
Progress is persisted in the file system, not in the context window.
- Anthropic's standardized startup sequence: check the current working directory → read the Git log and progress files → locate unfinished tasks → start working
- This makes long-term tasks spanning dozens of sessions possible

### Pillar Four: Structured Execution
Never let an Agent write code without a reviewed and approved written plan.
- The ideal execution flow: understanding → planning → execution → verification, with clear quality gates between each stage
- **Key Principle**: Quality gates must be programmatically verifiable. Build mechanical constraints using Custom Linter + Structure Tests + Taste Invariants, completely replacing "suggestions" and "best practices" at the documentation level

---

## 5. Knowledge Accumulation: The Ultimate Moat for Harness

### 5.1 Core Argument
> "Workflows are just pipelines; knowledge is the living water that flows through them. The future technical moat will not be in the model, but in the accumulation of domain-specific knowledge."

Workflows can be replaced—today you might use a 16-stage state machine, tomorrow a DAG orchestration. But the knowledge accumulated by the team—"advertising budget deductions can exceed limits under high concurrency, requiring Redis+Lua to ensure atomicity"—this knowledge remains valuable regardless of how the workflow changes.

### 5.2 Three-Dimensional Knowledge System

| Dimension | Question Answered | Layers |
|-----------|-------------------|--------|
| **Storage Layer** (Where) | Where is the knowledge stored? | Layer 0-P Individual → 0-T Team → 1 Technical → 2 Business → 3 Project |
| **Knowledge Type** (What) | What does the knowledge describe? | model / decision / guideline / pitfall / process |
| **Maturity** (How Reliable) | How much has the knowledge been verified? | draft → verified → proven |

### 5.3 Three-Tier Progressive Indexing

Drawing on Karpathy's LLM Wiki Pattern:

- **Layer A**: Overview Catalog (~50 lines) → "What does the knowledge base contain?" → Zero cost
- **Layer B**: Category List (~100-300 lines) → "What entries are in this category?" → Low cost
- **Layer C**: Complete Entries (~50-200 lines/entry) → "What does this piece of knowledge say?" → On-demand

**The Agent can understand the entire knowledge base at a cost of ~50 lines, locate relevant entries at a cost of ~300 lines, and only read the full content when truly needed.**

### 5.4 Automatic Decay + Reference Tracking Loop

Maturity levels automatically adjust:
- proven entries not referenced for 12 months → demoted to verified
- verified entries not referenced for 6 months → demoted to draft
- draft entries consistently not referenced → archived

Knowledge that is referenced has its maturity automatically increased, while knowledge that is not referenced for a long time automatically decays. **Knowledge is not just written and forgotten; it has a lifecycle.**

---

# Three: High-Frequency Interview Questions + High-Intensity Answers

## Q1. What is Harness Engineering? How does it differ from Prompt Engineering and Context Engineering?

### Main Answer Template
Prompt Engineering focuses on single interactions—how to write a prompt to get better responses from the model. Context Engineering takes it a step further—what documents, history, and tool definitions should be placed in the conversation window. Harness Engineering goes even further—it is no longer about a "single conversation" or a "single context window," but about designing a complete system architecture that spans multiple conversations, multiple Agent roles, and multiple execution stages.

The core transition is: the metaphor for Prompt Engineering is "writing a good email," for Context Engineering it is "attaching the correct documents to the email," and for Harness Engineering it is "designing the entire postal system"—including who processes what when, how quality is checked, how to roll back in case of errors, and how knowledge is accumulated.

### Interviewer Follow-Up: What is the most important difference?

**Recommended Answer**: The transition from "optimizing a single model output" to "designing a system that ensures the model operates correctly over time." Harness does not try to make the model smarter; instead, it makes the model's errors controllable, detectable, and fixable.

---

## Q2. Why does an Agent need a Harness? Can't we just call the API directly?

### Main Answer Template
Calling the API directly can work in simple scenarios, but once you enter complex long-term tasks, you encounter the four failure modes summarized by Anthropic:
1. One-shot Syndrome: output quality drops sharply after the context window is halfway full
2. Premature Victory: declaring "completed" without implementing core functionality
3. Premature Feature: marking tasks as complete without end-to-end verification
4. Cold Start: re-understanding the project in each new session, wasting a large number of tokens

A more fundamental issue is Anthropic's observation: **Agents cannot accurately assess the quality of their own output**. They need an external constraint and feedback system to address this deficiency. The Harness is this external system.

---

## Q3. You said, "Any constraint that cannot be mechanically verified is an ineffective constraint." Can you give a specific example?

### Main Answer Template
"Check if CI has passed" is a natural language description. An Agent might think that a status code of SUCCESS means it has passed, but it could overlook the anomaly where the number of test cases is 0. The correct approach is to write the quality gate as a programmatically verifiable condition: `status == SUCCESS && total_tests > 0 && passed == total`. Similarly, "generate a review report" is insufficient—there must be a check to ensure "the file exists in the target path and contains all required sections."

Core principle: **If it can't be mechanically enforced, the Agent will drift.**

---

## Q4. Why should the "Agent that does the work" be separated from the "Agent that evaluates it"?

### Main Answer Template
This is a key lever that Anthropic repeatedly emphasizes. The review Agent does not need to be smarter; it just needs to use a different set of checks than the coding Agent to review the output. The essence of Agent-to-Agent Review is to automate traditional Code Review, moving quality assurance to before Human Review. In practice, this means that the logic overlooked, stages skipped, or corners cut by the coding Agent can be caught by the review Agent from a different perspective.

A deeper reason is Anthropic's finding: **Agents cannot accurately assess their own output**—having the same Agent both write and review its own code is like having a student grade their own exam. Separating the executor from the evaluator is the cheapest way to improve reliability.
---

## Q5. The three-process architecture, multi-entry abstraction, and layered memory in KTClaw—how do these relate to Harness Engineering?

### Main Answer Template
The engineering foundation of KTClaw is essentially a domain-specific Agent Harness:
- The three-process architecture (Renderer/Main/Gateway) corresponds to the structured execution and specialization of Agents—different processes handle different roles.
- The unified abstraction of multiple entries (ChannelAdapter + InboundContext) corresponds to the context architecture—regardless of the platform, Agents consume a unified context object.
- Layered memory (index → fact → process → archive) corresponds to the persistent memory pillar—progress and data are not just stored in memory.
- The isolation of clones and the main Agent + specialized Agents correspond to the idea of separating execution and evaluation—different contexts, different responsibilities.

During the interview, you can say:
> "The three-process multi-Agent architecture I worked on at Lenovo, in retrospect, is a Harness tailored for enterprise knowledge Q&A scenarios. Compared to Claude Code's general-purpose Harness, my design is more focused on specific business domains, but at the architectural level—tool isolation, permission control, context management, persistent state—it follows the same design philosophy."

---

## Q6. What do you think about the discovery that '98% of the code is Harness, and only 2% is AI logic'?

### Main Answer Template
The analysis of Claude Code's source code reveals a core fact: only 1.6% of the 512,000 lines of TypeScript is AI decision logic, while 98.4% is Harness infrastructure. This number highlights two issues:
1. **The 'intelligence' of AI itself is already a commodity; the real engineering complexity lies in how to harness it**. Permission systems, context compression, tool registration, error recovery, and state persistence—these are the key factors that determine whether an Agent system can run stably in a production environment.
2. **The core competitiveness of future engineers is shifting from 'writing code' to 'designing the work environment for Agents'**. This aligns perfectly with the conclusions of the OpenAI team: programmers are no longer producers of code but architects of environments, designers of feedback loops, and coders of quality standards.

---

## Q7. If you were to design a Harness for a C-end Agent on Xiaohongshu, what would be the core principles?

### Main Answer Template
Five core principles:

1. **Layered context loading**: User profiles and long-term memory should not be resident in the System Prompt—only the index should be placed there, and the main content should be loaded on demand. This borrows from Claude Code's Progressive Disclosure.
2. **Separation of execution and evaluation**: The Agent that generates recommendation content and the Agent that verifies recommendation quality must be separate. The evaluation Agent checks for factual accuracy, timeliness, and the presence of hallucinations.
3. **Quality gates must be programmatically verifiable**: Instead of saying "check if the recommendation is reasonable," it should be "the business status must be cross-verified by external APIs" and "the recommendation rationale must reference at least one user note."
4. **Knowledge must be沉淀成团队资产**: Each user feedback ("the recommended restaurant is closed," "this is not suitable for children") should not just fix a bad case but should be written back into the Harness rules—such as "restaurant recommendations must verify the business status within the last 30 days" and "family recommendations must include a children's facility field."
5. **Cold start relies on constraint design, not model capability**: When a new user has no profile, the Agent's behavior should be constrained by rules—prefer to be conservative (ask a clarification question) rather than aggressive (guess a user preference).

---

## Q8. What is the difference between Skill and Tool from the perspective of Harness?

### Main Answer Template
A Tool is an atomic capability provided by the Harness to the model—what it can call. A Skill is the way the Harness organizes capabilities—how it weaves multiple Tool calls into a stable workflow.

From the perspective of Harness design:
- Tools correspond to the tool registration layer of the Harness—responsible for schema definition, permission checking, execution routing, and result formatting.
- Skills correspond to the context architecture layer of the Harness—responsible for deciding when the Agent should see a particular Skill, how to load it progressively, and how to activate it conditionally.

The loading mechanism for Skills itself does not require new tools—Claude Code uses `read_file` to load SKILL.md, and Hermes uses `skill_view` to load. This means that the Skill layer is **zero incremental** to the Harness's tool registration layer—it only changes the content of the context, not the toolchain.

---

# Four, High-Frequency Follow-Up Questions

## A. Concepts and Frameworks
1. What are the three paradigm shifts in Harness Engineering?
2. Why can't Agents accurately assess their own output?
3. What is Mitchell Hashimoto's definition of Harness?
4. What are the core experiences of the OpenAI team, which completed 1 million lines of code in 5 months with 3 people?
5. What does the discovery that '98% of the code is Harness' indicate?

## B. Mechanisms and Patterns
6. Who decides when to stop the ReAct Loop? Why not make the judgment at the Harness layer?
7. What is the essential difference between Plan-then-Act and pure ReAct?
8. Is Nudge a user message or a system message? Why should it be applied at the Harness layer?
9. What is the essential difference between Offloading and Compression?
10. Why doesn't Skill introduce a dedicated `load_skill` tool?

## C. Engineering Practices
11. Why must quality gates be programmatically verifiable?
12. What are the practical benefits of separating execution Agents and evaluation Agents?
13. Why is the context window's sweet spot below 40% fill rate?
14. Why does the ten-stage pipeline require a small demand of 6 lines of code to go through the entire process?
15. Why is the cost of waiting higher than the cost of correction?

## D. Knowledge Accumulation
16. Why is Harness not the goal, but knowledge is the moat?
17. How can a three-dimensional system be designed with five layers of storage × five types × three levels of maturity?
18. How does a three-level progressive index allow the Agent to understand the entire knowledge base with a cost of ~50 lines?
19. How can the automatic decay and reference tracking loop for knowledge be implemented?

## E. Alignment with Your Projects
20. In the Harness framework, which layer does the three-process architecture of KTClaw belong to?
21. Can the OR-Tools in GoAfar, used as a verifier, be understood as a 'business sensor' in the Harness?
22. In the Harness framework, which mechanism does the RAG-to-Skill in TinyClaw belong to?
23. If you were to redo KTClaw now, what would you do differently at the Harness level?

---

# Five, Narrative Connection: The Strongest Harness Mainline for Interviews

> "My understanding of Harness Engineering did not start with a specific framework, but rather from the pain points I encountered in the Agent systems I built. In KTClaw, I implemented a three-process layered architecture, a unified abstraction of multiple entries, and layered memory—looking back, these were essentially building a Harness for Agents: context architecture, role separation, and persistent state.

> Later, I delved into the Harness engineering practices of Anthropic and OpenAI, and several insights were particularly profound. First, Mitchell Hashimoto's definition—every time an error is found, it should be engineered to eliminate the possibility of it happening again. This aligns perfectly with my approach in KTClaw, where I fixed small model tool call loops and Gateway lifecycle management. Second, Anthropic's core insight—Agents cannot accurately evaluate their own output, so the execution Agent and the evaluation Agent must be separated. The division of labor between the main Agent and specialized Agents in KTClaw is fundamentally this idea. Third, OpenAI's experience—quality gates must be programmatically verifiable; if they cannot be mechanically executed, the Agent will deviate. This made me reflect on whether my previous designs in the evaluation system were too reliant on natural language descriptions."
> From a broader perspective, I believe that the idea behind Harness Engineering is rooted in cybernetics—setting goals, sensing deviations, applying interventions, and eliminating deviations. The Agent is not the programmer but the controlled system; the Harness is the control loop that ensures this system can operate continuously and stably. The technical moat lies not in the model but in the constraint rules, feedback loops, and domain knowledge accumulated within the Harness—these are what remain even when the model is updated.

---

# Six: When Is Your Harness Truly Ready?

## You Must Do at Least 7 Things
1. **Be able to clearly explain the three leaps from Prompt → Context → Harness**
2. **Be able to draw the six-layer ladder from ReAct Loop → Multi-round → Plan-then-Act → Coding Agent → Offloading → Skill**
3. **Be able to state the four failure modes and root causes of Agents summarized by Anthropic**
4. **Be able to explain Harness using cybernetic language: possibility space, cumulative control, conjugate control, sensors**
5. **Be able to explain why quality gates must be programmatically verifiable, and provide specific examples**
6. **Be able to clearly explain why knowledge accumulation is more important than the workflow itself**
7. **Be able to explain the engineering decisions of KTClaw/GoAfar/TinyClaw within the Harness framework**

## If You Want to Impress the Interviewer, You Should Proactively Say These 4 Sentences
1. **"The essence of Harness Engineering is not to make the Agent smarter, but to make the Agent's errors controllable, detectable, and fixable."**
2. **"The Agent that performs tasks and the Agent that evaluates must be separate—because an Agent cannot accurately assess its own output, which is a core finding of Anthropic."**
3. **"If a rule cannot be mechanically verified, it is an ineffective constraint in the Agent's execution. Quality gates cannot be described in natural language; they must be executable checks."**
4. **"The technical moat lies not in the model but in the constraint rules, feedback loops, and domain knowledge accumulated within the Harness—the model will be updated, the toolchain will be refactored, but domain knowledge is eternal."**