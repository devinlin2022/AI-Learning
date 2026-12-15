---
type: Career Guide
status: Published
level: Advanced
topic:
  - Interview & Job Search
  - Coding Agent
  - Agent
---
# Claude Code Source Code Analysis: Comprehensive Preparation Manual
> **Purpose of this manual**: Specialized review materials for AI Agent job hunting and interview preparation, to supplement the AgentGuide question bank and project presentation materials.
> Content is based on public materials, project retrospectives, and engineering practice methodologies, and is recommended to be combined with your own real project experiences for selection and modification.

---
## Objective: Explain Claude Code's Architecture Design as if You Have Read 512K Lines of Source Code

> Usage recommendation: Claude Code is the most mature production-level AI Coding Agent in 2026. Unlike OpenClaw, which is positioned as a personal assistant, Claude Code addresses the issue of "how to ensure stable long-term operation of the Agent in complex software engineering tasks." Referencing its design decisions in interviews is far more convincing than saying "you can use LangChain."
>
> Comprehensive absorption of three materials:
> 1. `ClaudeCode Source Code Deep Interpretation Notes`: 19 sections fully covering, the most systematic breakdown (including the startup layer, REPL, Bridge, feature gating, KAIROS/Undercover/anti-distillation hidden features)
> 2. `In-depth Analysis of Claude_Code_Prompt_Context_Harness`: Three-dimensional analysis of Prompt/Context/Harness (including 6-step prompt assembly, three-level progressive compression, Memdir, system reminder injection)
> 3. `Claude_Code_Source_Code_Breakdown_from_Startup_to_Multi-Agent_Extension_Layer`: A layered perspective on the complexity of 7 core modules (including the three-stage startup, REPL control plane, tool runtime consolidation of cross-cutting concerns)

---

# 1. Core Facts and Positioning

## Source Code Leak Incident

- **March 31, 2026**: v2.1.88 included a 59.8 MB source map, over 512,000 lines of TypeScript, and approximately 1,900 files.
- Root cause: Bun generates source maps by default, and `.npmignore` forgot to exclude `*.map`.
- Boris Cherny, the responsible person: "100% of my contributions to Claude Code were written by Claude Code."
- **Code visibility ≠ Open source**: Anthropic's license does not allow redistribution or modification.

## Key Statistics

| Metric | Value |
|--------|-------|
| Code size | Over 512,000 lines of TypeScript |
| AI decision logic ratio | **Only 1.6%** |
| Harness infrastructure ratio | **98.4%** |
| Number of files | ~1,900 |
| Largest single file | `query.ts` approximately 785 KB |
| `QueryEngine.ts` | ~46,000 lines |
| `permissions.ts` | ~61 KB |

## Core Positioning

> "Claude Code serves as the **agentic harness around Claude**: it provides the tools, context management, and execution environment that turn a language model into a capable coding agent."
>
> **The model never directly interacts with the file system.** The Harness decides: whether this read is allowed, how the read result is processed, and how much content can fit into the next prompt.

---

# 2. Startup and Entry Layer: Don't Rush to Initialize the World

This is the layer most easily overlooked in source code breakdowns but the one that most determines the architecture's longevity. Many Agent systems have an increasingly bloated `main` entry point, eager to initialize everything at once. Claude Code is very restrained—first分流, then assembly, and finally entering the session.

## Three-Stage Startup

**First Stage: Entry Routing**—First, determine the startup mode: local interaction / headless (no GUI) / SDK / remote / background session / fast path. Many paths are dynamically loaded—controlling startup costs from the beginning.

**Second Stage: Process-level Initialization**—Handle the runtime environment: configuration, telemetry, remote settings, cleanup callbacks. **Deliberately avoid touching the current session semantics.** The question is whether the process can run, not how the Agent should run in this round.

**Third Stage: Session-level Setup**—Determine the cwd, sessionId, tool surface, permission mode, extension capabilities, system constraints, and recovery method. Decide whether the interactive host or the headless engine will carry the session.

## Key Judgments: Process State vs. Interaction State

Claude Code explicitly separates two types of states:
- **Process State**: cwd, projectRoot, sessionId, telemetry, token/cost counting → sunk into the underlying global state
- **Interaction State**: tasks, MCP clients, plugin status, permission context, UI selections → enter AppState

This layering prevents React state from being mistakenly treated as the sole truth of the entire runtime, and also avoids making all states uncontrollable global variables.

## Interview Speaking Points
> "The quality of the startup layer is not usually apparent, but once the system starts running in long mode, long host, and long entry, it is the first layer to determine the architecture's longevity. Anything that affects the execution boundary—permissions, tool surface, extension capabilities—should be shaped before the first request, rather than having the main loop guess while running."

---

# 3. 12-Layer Progressive Harness (Architectural Skeleton)

This is the most direct way to understand the engineering complexity of Claude Code. Each layer builds on the previous one, and the core loop **itself never changes**.

| Layer | Mechanism | Key Insights |
|-------|-----------|-------------|
| s01 | **Agent Loop** | while-true + tool_use check + append |
| s02 | **Tool Dispatch** | `buildTool()` factory + unified registry |
| s03 | **Planning** | `EnterPlanModeTool` / `TodoWriteTool`—**doubles completion rate** |
| s04 | **Sub-Agents** | Sub-agents receive new messages[], keeping the main conversation clean |
| s05 | **Knowledge On Demand** | Skills are injected via tool_result, without polluting the system prompt |
| s06 | **Context Compression** | Three-level strategy: autoCompact + snipCompact + contextCollapse |
| s07 | **Persistent Tasks** | File-based task graph with state tracking and dependency relationships |
| s08 | **Background Tasks** | Daemon threads run commands, injecting notifications upon completion |
| s09 | **Agent Teams** | Persistent teammates + asynchronous mailboxes |
| s10 | **Team Protocols** | Unified request-response pattern drives all agent-to-agent negotiations |
| s11 | **Autonomous Agents** | Idle cycles + automatic claiming, no need for lead to assign individually |
| s12 | **Worktree Isolation** | Task management goal, worktree manages directories, bound by ID |
### Why 12 Layers Instead of 1?

The core loop itself never changes. Adding new features = adding new tools or new wrapper layers. This is a classic application of the **Open-Closed Principle** in Agent systems.

### The "Free Lunch" of s03 Planning

From the source code comments, it is evident that merely adding a "list steps before execution" mechanism doubled the task completion rate. For any Agent system, Planning is the **least effort, highest return** improvement.

---

# Four, Three Main Trunk Links

The deepest architectural insight in Claude Code: the entire system is not a seven-layer stack but converges into **three main trunk links**:

### ① Control Chain: How to Think, How to Continue Running
Startup layer defines boundaries → REPL aggregates capability surfaces → Query Loop advances continuous operation

### ② Execution Chain: How to Act, How to Be Constrained
Tools are not directly invoked → they enter the Tool Runtime → pass through Permission and sandbox → reach files/commands/network

### ③ Task Chain: How to Run Concurrently, How to Persist, How to Feedback
Multiple Agents do not re-enter the Query Loop but are managed in an independent Task Runtime for their lifecycle

**The extension layer is not an isolated fourth link but continuously injects capabilities into these three main chains.**

---

# Five, Query Loop: From Function Encapsulation to State Machine

This is where Claude Code differs the most from ordinary Agent implementations.

## Not "Model Call Encapsulation," but Runtime

```typescript
state = {
  messages,
  toolUseContext,
  maxOutputTokensOverride,
  autoCompactTracking,
  maxOutputTokensRecoveryCount,
  hasAttemptedReactiveCompact,
  turnCount,
  pendingToolUseSummary,
  transition,
}
```

A typical orchestrator would not maintain `autoCompactTracking`, `maxOutputTokensRecoveryCount`, or `pendingToolUseSummary` for a long time. These states entering the main loop indicate that the system acknowledges: **a single agent turn can be compressed, recovered, tool-injected, budgeted, and interrupted repeatedly.**

## Core Skeleton

```python
while True:
    prefetchMemoryAndSkills()
    messagesForQuery = applyBudget(messages)
    messagesForQuery = snipAndCompact(messagesForQuery)
    assistant = streamModel(messagesForQuery)
    if not assistant.hasToolUse: return finishTurn(assistant)
    toolResult = runToolUse(assistant.toolUse, toolUseContext)
    state.messages = writeBack(messages, assistant, toolResult)
```

**The real ingenuity is not the while loop itself, but the fact that `prefetch`, `budget`, `compact`, and `tool result write-back` are all brought to the center of the main loop.**

## Protocolized Tool Result Injection

```python
messagesForQuery = getMessagesAfterCompactBoundary(messages)
assistantMessages = streamModel(normalize(messagesForQuery))
toolUseBlocks = collectToolUses(assistantMessages)
toolResults = runTools(toolUseBlocks)
state.messages = [...messages, ...assistantMessages, ...toolResults]
```

Tool results are re-standardized into user messages and then injected back into the main message flow. **Many Agent systems take shortcuts here, treating the tool execution chain and the conversation chain as separate entities.**

## "Bad Paths Are Also Main Paths"

- `prompt-too-long` → reactive compact
- `max_output_tokens` → recovery count / escalation
- API failure → fallback model
- Three consecutive compact failures → disable compression for this session (**circuit breaker protection**)

Source code comments reveal that globally, about 250,000 API calls are wasted daily due to failed compression loops—this is the real reason for introducing circuit breaker protection.

---

# Six, Tool Runtime: Turning Wild Tools into System Calls

## Ordinary Team's Tool Abstraction

```typescript
type Tool = (input: unknown) => Promise<string>
```

## Claude Code's Tool Abstraction

```typescript
interface Tool {
  name: string
  inputSchema: Schema
  canRunInParallel: boolean
  validate(input): ValidationResult
  execute(input, context): AsyncIterable<ToolEvent>
  toModelResult(output): StructuredResult
}
```

**The real difference lies not in the syntax but in the system perspective.** The former is just "a function the model can call," while the latter is "the runtime knows how this action should be constrained, observed, run concurrently, and injected back."

## Fail-Closed Default Values

```typescript
const TOOL_DEFAULTS = {
  isConcurrencySafe: () => false,    // default to unsafe → serial execution
  isReadOnly: () => false,            // default to write → requires permission
  checkPermissions: () => 'allow',
  toAutoClassifierInput: () => '',    // default to skip the safety classifier
}
```

Forgot to declare concurrency safety when adding a new tool? → **automatically execute serially**. Forgot to declare read-only? → **automatically trigger permission checks**.

## Permission Denial Is Also Part of the Unified Protocol

```python
if permissionDecision.behavior !== 'allow':
    return rejectAsToolResult()  # denial is also wrapped into a standard tool_result
```

**Claude Code even incorporates "denial" into the unified protocol.** The main loop does not need to know whether this was a "successful execution" or a "permission denial"—it only needs to know "I received a structured result."
## Tool Runtime Convergence of Cross-Cutting Concerns

Parameter validation, permission checks, concurrency governance, progress reporting, error normalization, result backfilling — **all six aspects are unified, so new tool authors do not need to reinvent the wheel.**

---

# Seven, Permission System: Four Layers of Defense

## Not a Pop-up System, but a Complete Decision Chain

```
① Rule Layer (Rule Layer): Match allow/deny/pending, retain source and reason
② Runtime Decision Layer: classifier, hooks, coordinator make automatic decisions
③ Interaction Layer: Confirmation only when real user involvement is needed
④ Execution Isolation Layer (Sandbox): Map logical permissions to actual file/network/command boundaries
```

## The Most Critical Judgment: Logical Authorization and Execution Isolation Must Be Integrated

Many Agents only do the former (permissions like pop-ups); some only do the latter (sandboxes like hard isolation). **The maturity of Claude Code lies in the integration of these two layers.**

## Permission Decisions Are Not Boolean Values

```typescript
type PermissionDecision =
  | { behavior: 'allow'; updatedInput?; decisionReason? }
  | { behavior: 'ask'; message; suggestions?; blockedPath?; pendingClassifierCheck? }
  | { behavior: 'deny'; message; decisionReason }
```

**`decisionReason`, `suggestions`, `blockedPath`, `pendingClassifierCheck` are all formal fields.** Permissions are no longer just "pass or fail," but "why pass, where it is stuck, and how to handle it next."

## Actual Effects
- ML classifiers achieve a **93% approval rate** in Auto Mode
- Sandbox reduces **84% of permission pop-ups** compared to pure permission prompts

---

# Eight, Context Management: Triple Compression + Self-Healing

## Three-Layer Compression System

| Strategy | Trigger | Mechanism |
|----------|---------|-----------|
| **MicroCompact** | Tool results expire | Pure rule-driven, no LLM calls, lowest cost |
| **autoCompact** | Tokens exceed threshold | Call Claude API to generate structured summaries (9-section template) |
| **contextCollapse** | Contextual structural inefficiency | Reorganize context structure |

**Execute in order of increasing cost: prioritize inexpensive local operations, and call expensive APIs only when necessary.**

## Circuit Breaker Protection

Three consecutive autoCompact failures → compression disabled for the session. Source code comments reveal that globally, about 250,000 API calls are wasted daily due to failed compression loops.

## Memdir Structured Memory

Four core types: User (user preferences), Feedback (feedback corrections), Project (technical decisions), Reference (document fragments). LLM-in-the-loop retrieval: up to 5 most relevant memories per request.

---

# Nine, Multi-Agent System: Unify Task Abstraction First

## Typical "Multi-Agent" Implementation

```typescript
spawnAgent(prompt): Promise<string>
```

## Claude Code's Task Abstraction

```typescript
interface Task {
  id: string
  status: 'pending' | 'running' | 'blocked' | 'done' | 'failed'
  progress: ProgressState
  output: StructuredOutput[]
  notifications: Notification[]
  cancel(): void
  resume(): void
}
```

**The former just spawns another agent, while the latter turns "continuous execution" into a formal object within the system.**

## Four Spawn Modes

| Mode | Isolation Level | Applicable Scenario |
|------|----------------|--------------------|
| default | messages[] shared | Simple delegation |
| fork | New messages[] | Research tasks |
| worktree | Independent directory + new messages | Parallel modifications of different features |
| remote | Bridge to Container | Complete isolation |

## The Most Ingenious Design: Tool Output from Fork Agents Does Not Pollute the Main Conversation

> "creates a fork, which runs in the background and keeps its tool output out of your context — so you can keep chatting with the user while it works"

---

# Ten, Six Built-in Agent Roles

| Agent | Model | Permissions | Description |
|-------|-------|-------------|-------------|
| **General-Purpose** | Default | All tools | "Versatile worker" |
| **Explore** | Haiku | Strictly read-only | "Codebase scout," fast + cheap |
| **Plan** | Inherits main model | Strictly read-only | "Software architect" |
| **Verification** | Inherits main model | Read-only + write to /tmp | "Red-blue team quality inspector" |
| **Claude Code Guide** | Haiku | dontAsk | "Self-documentation" |
| **Statusline Setup** | Sonnet | Read + Edit | "Terminal beautifier" |

## The Verification Agent Is the Most Worth Discussing (Most Impressive in Interviews)

- **Not to confirm the code runs, but to try to break it**
- Anti-laziness rhetoric: "The code looks correct" — looking is not verification, run it. "This is probably fine" — "probably" is not "verified"
- Defined specialized verification strategies for over a dozen change types (frontend/backend/CLI/infrastructure/bug fixes/database migrations/refactoring/mobile)
- Strict permission control: can only read, not write, except for writing test scripts to `/tmp`

---

# Eleven, Dynamic System Prompt Assembly: Six-Step Pipeline

## Why This Layer Is Important

Many people think Prompt Engineering is just about "writing a beautiful System Prompt." However, the true engineering value of Claude Code lies in the fact that the System Prompt is not written, but **assembled**. It is constructed by multiple files working together, ultimately forming a string array sent to the API.

## Six-Step Assembly Process

**Step 1: QueryEngine.ask() initiates the request**

**Step 2: Parallel retrieval of three components**
- `defaultSystemPrompt`: call `getSystemPrompt()` to build the default prompt
- `systemContext`: retrieve Git status snapshot
- `userContext`: retrieve CLAUDE.md content + current date
**Step 3: getSystemPrompt() Core Assembly** —— Divide the prompt into static and dynamic parts. The static part is the same for every user (identity introduction, tool usage rules, safety guidelines), while the dynamic part may vary for each user/session.

**Step 4: Priority Decision** —— `buildEffectiveSystemPrompt()` selects the final prompt to use based on priority. The priority order is: user-defined → CLAUDE.md → default system prompt.

**Step 5: Inject Context Information**
- `appendSystemContext()`: Append the Git status to the end of the System Prompt.
- `prependUserContext()`: Insert the content of CLAUDE.md and the current date as a `<system-reminder>` message at the beginning of the user message list.

**Step 6: Cache Chunking** —— `splitSysPromptPrefix()` splits the System Prompt into cache-friendly chunks, clearly marking which parts are the Prefix (can use KV Cache) and which parts do not need caching.

## Four Layers of CLAUDE.md

CLAUDE.md is the "project documentation" for Claude Code, supporting four paths:

| Path | Purpose | Git |
|------|---------|-----|
| `~/.claude/CLAUDE.md` | Personal global persona ("always respond in Chinese") | Not committed |
| Project root `CLAUDE.md` | Team-shared guidelines (architecture, coding standards, build commands) | Must be committed |
| `CLAUDE.local.md` | Personal private instructions (test accounts, sensitive configurations) | Not committed |
| `.claude/rules/*.md` | Rules categorized by file type (frontend/backend/testing) | Committed |

## Comparison with OpenClaw

Claude Code is sufficient with CLAUDE.md —— it is an AI Coding Agent that needs "project requirements." OpenClaw requires AGENTS.md + SOUL.md + IDENTITY.md + USER.md + TOOLS.md + HEARTBEAT.md + MEMORY.md —— it is a personal AI assistant that needs more granular identity and behavior definitions. **Both are driven by Markdown files, but the difference in file types directly reflects the difference in product positioning.**

---

# Chapter Twelve: REPL / UI Orchestration: UI is Not Just a Messenger

Many Agent teams view the chat UI as just a "shell for displaying messages." Claude Code is clearly not —— its REPL is essentially a **runtime console**.

## Two Main Responsibilities of REPL

**Responsibility One: Aggregate Current Capabilities**

At the moment the user submits input, the REPL aggregates the following to generate a turn-scoped execution context:
- Local tools + MCP tools + plugin commands
- Dynamic skills + task status
- Permission confirmation queue + MCP connection status
- Remote session information

The REPL prepares the "rules under which this round operates" before handing control to the inference loop.

**Responsibility Two: Merge Current Event Stream**

The REPL does not consume plain text but a stream of events with semantic meaning:
- assistant message → tool progress → compact boundary → pending permission → task notification → API error

All these events are re-merged in the REPL to form a conversation view that the user can understand. The REPL is both the entry point for queries and the endpoint for the entire runtime event stream.

## Design Value

> "The UI is no longer just consuming text, but is consuming a unified event protocol. Queries, permissions, tool runtime, and task systems can all collaborate with the REPL through structured events, rather than secretly modifying UI states."

For Agents that require permission confirmation, long-running execution, and tool invocation, this sense of control is often more important than a bit more model intelligence. Users see not just a single response but what the system is executing, why it has paused, what capabilities are currently available, and what tasks are running in the background.

---

# Chapter Thirteen: Memdir Structured Memory + Dynamic System Reminder Injection

## Memdir: Four Types of Memory

Claude Code's memory system is called Memdir, which breaks down memory into four structured types:

| Type | Content | Purpose |
|------|---------|---------|
| **User** | User preferences, operational habits, command style | "The more you use it, the better it understands you" |
| **Feedback** | Behavior correction records, historical error cases | "Pitfall avoidance guide" |
| **Project** | Technology selection, architectural decisions, constraints | Consistent technical stance across multiple rounds of dialogue |
| **Reference** | Common document snippets, code patterns | High-frequency knowledge base |

## LLM-in-the-loop Retrieval

As the memory database grows, Claude Code does not use simple keyword matching or fixed similarity thresholds. It uses the **Sonnet model** to judge semantic relevance —— letting the LLM act as a "librarian," limiting the return to the top 5 most relevant memories each time.

> "Using the LLM's inference capabilities to address the failure of traditional retrieval in complex semantics, while strictly controlling token consumption and latency through quantity limits."

## Dynamic System Reminder Injection

`wrapInSystemReminder()` is Claude Code's unified wrapping mechanism for all system metadata. It wraps CLI configurations, date, tool execution results, Hook feedback, to-do reminders, Skill List, Agent List, etc., in `<system-reminder>...</system-reminder>` tags, clearly informing the model "this is system-injected metadata, not user input."

This mechanism is deeply integrated into `normalizeMessagesForAPI` —— **context assembly is not manual string concatenation but a standardized engineering pipeline.**

---

# Chapter Fourteen: Bridge System + Compile-time Feature Gating + Hidden Features

## Bridge: The Bridge from Terminal to IDE

Claude Code is not just a CLI tool; it extends the operational environment from a pure terminal to an IDE through the Bridge system:

- Bidirectional communication with VS Code / JetBrains
- REPL session bridging —— restoring terminal sessions in the IDE
- Injecting the Agent's execution capabilities into the developer's existing IDE workflow

## Compile-time Feature Gating (Feature Flags + DCE)

Claude Code leverages **Bun's `bun:bundle` feature flag** to achieve compile-time dead code elimination:

- `feature("KAIROS")` → When not enabled, the entire KAIROS subsystem does not exist in the bundle.
- A/B testing and progressive release through **GrowthBook**
- Compile-time elimination (not runtime checks) means: experimental features have zero impact on the size and performance of the production bundle.
## Hidden Features (Unreleased but Nearly Complete)

**KAIROS (Fully Autonomous Agent Mode)**: The largest unreleased feature, referenced over 150 times in the source code. Named after the Greek word for "the right moment." This turns Claude Code from a "tool" into a "daemon":
- Actively monitors GitHub Issues / Slack messages
- Automatically claims tasks and works in the background
- **Auto-Dream**: A four-stage memory consolidation system (intake → association → dreaming → consolidation)
- Exclusive tools: push notifications, file sending, tools dedicated to autonomous mode

**Undercover Mode**: Hides AI identity—specifically designed to prevent Anthropic's internal information from leaking into public git commits. Ironically, this subsystem designed to prevent leaks was itself exposed to the world due to a source map leak.

**Anti-Distillation**: Prevents competitive models from being trained through API traffic—fake tool injection, frustration regular expression matching. The background is that multiple AI companies have been accused of scraping Claude's output via API calls to train competing models. Anti-distillation is a direct response to such theft.

---

# Fifteen, Summary of Design Patterns: 8 Principles Taught by Claude Code

1. **Application of the Open-Closed Principle in Agents**: The core loop never changes. New features = new tools or new wrapper layers. This is an order of magnitude more sophisticated than modifying the main loop for each new feature.

2. **Complexity Upfront**: Resolve pattern recognition, permission boundaries, host differences at the startup layer, making the runtime main path cleaner.

3. **Fat Core + Thin Extensions**: The `query.ts` file, approximately 785KB, is not chaotic but deliberately designed to coordinate streaming processing, tool scheduling, compression, and sub-agent management within a single file, maintaining the atomicity of the core loop.

4. **State Machine Rather Than Function Calls**: The Query Loop maintains compressed states across iterations, recovery counts, budget management, and fallback mechanisms. It acknowledges that a single agent turn can be repeatedly rewritten by compression, recovery, tool injection, budgeting, and interruptions.

5. **Fail-Closed Default Values**: New tools are default serial, require permissions by default, and skip the safety classifier by default—safe defaults are more important than explicit permission checks. The security model of KTClaw also follows this approach.

6. **Unified Protocol for Cross-Cutting Concerns**: Parameter validation, permission checks, concurrency governance, progress reporting, error normalization, and result backfill—all six concerns are unified. New tool authors do not need to reinvent the wheel.

7. **Bad Paths Are Also Main Paths**: prompt-too-long → reactive compact; API failure → fallback model; three consecutive compact failures → circuit breaker. Approximately 250,000 API calls per day globally are wasted due to failed compression loops—hence the importance of circuit breaker protection.

8. **Compile-Time Over Runtime**: Use Bun feature flags + DCE to ensure experimental features have zero impact on the production bundle. Instead of using `if` statements, eliminate them at compile time.

---

# Sixteen, Relationship with KTClaw (Most Important for Interviews)

You can connect the dots in interviews like this:

> "The three core designs of Claude Code that impressed me the most—and which I have tried to implement in KTClaw—are the separation of the three main pathways: the control path manages the inference rhythm, the execution path manages action governance, and the task path manages concurrency and lifecycle. KTClaw's three-process architecture essentially separates these three concerns—Renderer handles the control plane, Main handles scheduling, and Gateway handles execution. The second is the fail-closed default value: new tools are default serial and require permissions by default—safe defaults are more important than explicit permission checks. KTClaw's security model also follows this principle. The third is the context isolation of the Fork Agent—tool outputs do not pollute the main conversation. This is the core design motivation behind the multi-agent architecture I implemented in KTClaw."

---

# Seventeen, Common Interview Questions

## Q1. Only 1.6% of Claude Code's 512K lines of code are AI logic—what does this indicate?

### Main Answer Template
This indicates that the core competitiveness of a production-level agent lies not in the model but in the Harness infrastructure. Permission systems, context compression, tool registration, error recovery, state persistence, and task scheduling—these are the key factors that determine whether an agent can run stably. The model sets the upper limit, while the Harness sets the lower limit. Most agent systems fail not because the model isn't smart enough, but because the Harness can't handle the complexity of the real world.

## Q2. What is the difference between Claude Code's Query Loop and a regular "single API call"?

### Main Answer Template
A regular implementation is a single function call: take historical messages → call API → get result → end. Claude Code's Query Loop is a state machine: it maintains compressed states across iterations, recovery counts, budget management, and fallback mechanisms. It acknowledges that a single agent turn can be repeatedly rewritten by compression, recovery, tool injection, budgeting, and interruptions. It also pulls prefetch, budget, compact, and tool write-back into the center of the main loop, rather than scattering them at call points. The key engineering attitude is "bad paths are also main paths."

## Q3. Why is Claude Code's Verification Agent important?

### Main Answer Template
It directly addresses Anthropic's core finding: agents cannot accurately assess their own output. The Verification Agent is not a smarter model but an independently constrained evaluator—it can only read, not modify; it defaults to distrusting the implementer (since the implementer is also AI); and it is explicitly trained to "try to break the code" rather than "confirm the code runs." This is the most advanced practice of "separating the doer from the evaluator" in agent systems.

---

## Q4. Why is Claude Code's startup layer divided into three segments? Can't a single main segment do the job?

### Main Answer Template
The problem with a single main segment is that it can fragment as entry points multiply. A mature agent must support local interaction, headless mode, SDK, remote, background sessions, and session resumption. If the startup layer does not first clearly assemble the mode, boundaries, permissions, and context, each host will secretly develop its own runtime semantics, ultimately splitting the system into several incompatible implementations.

Claude Code's three-stage startup—entry point diversion → process initialization → session preparation—separates the most easily intertwined issues: what is the startup mode, is the runtime environment ready, what is the current session policy, and who ultimately carries the session.

The key design is **assembling shared session/runtime semantics first, then choosing between interactive and headless hosts**. This allows headless, interactive, remote, and background operations to share the same core runtime, rather than each growing its own logic.

Additionally, explicitly separating process state (cwd, sessionId, telemetry) from interaction state (tasks, MCP, permission context) is a critical judgment that is often overlooked but essential for architecture.

---

## Q5. What is the fundamental difference between Claude Code's System Prompt assembly and a regular "write a prompt"?

### Main Answer Template
The regular approach is to hard-code the prompt in the code or configuration files, requiring a release for each change. Claude Code's approach is a **six-step dynamic assembly pipeline**: parallel retrieval of the three main components (default + systemContext + userContext) → static/dynamic separation → priority decision → Git status injection → CLAUDE.md injection → cache chunking.
Three Key Engineering Decisions:
1. **Static/Dynamic Separation**: The static part is the same for every user and can go through the KV Cache; the dynamic part varies for each session and is injected separately.
2. **Cache-Friendly Chunking**: `splitSysPromptPrefix()` clearly marks which parts are the Prefix—explicitly informing the API of cache boundaries to improve hit rates.
3. **CLAUDE.md Four-Layer Path**: Global/Project/Local/Rules—different content is placed at different levels, and Git commit strategies also vary accordingly.

This represents a shift in mindset—from "Prompts are written" to "Prompts are assembled." This aligns with the System Prompt assembly logic used in OpenClaw and Hermes.

---

## Q6. What are the most noteworthy capabilities of Claude Code that have not been released yet?

### Main Answer Template
Three most noteworthy unreleased features:

**KAIROS (Fully Autonomous Agent Mode)**: The largest unreleased feature, referenced over 150 times in the source code. It transforms Claude Code from a "tool" into a "daemon"—actively monitoring GitHub Issues/Slack, automatically claiming tasks, and working in the background. The most intriguing part is Auto-Dream—a four-stage memory consolidation system (intake → association → dreaming → consolidation), similar to OpenClaw Dreaming but integrated into the autonomous agent loop.

**Undercover Mode**: A system designed to hide the AI's identity—specifically to prevent Anthropic's internal information from leaking into public Git commits. Ironically, this subsystem designed to prevent leaks was itself exposed due to a source map leak.

**Anti-Distillation**: Prevents competing models from capturing Claude's output through API calls to train their own models. It achieves this by injecting fake tools and using regular expression matching to identify automated scraping behavior. This reflects the deep concern of leading AI companies about model theft.

These three features reveal a trend: the next generation of Agents are not just "better tools," but a triad of "autonomous operation + security and controllability + intellectual property protection."

---

# Eighteen. Golden Interview Quotes

1. **"512K lines of code, 1.6% is AI logic, 98.4% is Harness. This ratio itself defines the core competitiveness of Agent engineering."**
2. **"Claude Code does not attempt to solve all problems with a 'unified Agent core,' but rather allows each complexity to explode in only one place."**
3. **"Tool Runtime is not about 'attaching a few functions to the model,' but about encapsulating an external action into a unified protocol, allowing the main loop to continue running."**
4. **"The maturity of a permission system is not defined by how aggressively it blocks, but by its ability to integrate risk control, automation, and explainability into a single mechanism."**
5. **"The tool output of Forked Agents does not pollute the main conversation—this was the core design motivation behind the multi-Agent architecture in KTClaw."**
6. **"The quality of the boot layer is often unnoticed, but once the system starts to grow in modes, hosts, and entry points, it becomes the first layer to determine the architecture's lifespan."**
7. **"Prompts are not written, they are assembled. Static/Dynamic separation + cache chunking + priority decision-making = production-grade Prompt Engineering."**
8. **"REPL is not a chat UI, but a runtime console—it aggregates capabilities, merges event streams, and shows users not just 'what the model responded' but 'what the system is doing'."**
9. **"KAIROS transforms Claude Code from a tool into a daemon—this is the ultimate form of an Agent: not you using the tool, but the tool working for you proactively."**
10. **"Bad paths are also main paths—a production agent doesn't just succeed well; it fails well."**