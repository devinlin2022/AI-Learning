---
type: Career Guide
status: Published
level: Advanced
topic:
  - Interview & Job Search
  - Coding Agent
  - Agent
---
# OpenClaw Source Code Analysis: Comprehensive Preparation Guide
> **Purpose of this guide**: Specialized review materials for job hunting and interview preparation in AI Agents, to supplement the AgentGuide interview question bank and project presentation materials.
> Content is based on public resources, project retrospectives, and engineering methodologies, and is recommended to be tailored and rewritten in combination with your own real project experiences.

---
## Objective: Explain OpenClaw's Architecture, Design Philosophy, and Key Implementations as if You Have Read the Source Code and Conducted Comparisons

> **Usage recommendation**: OpenClaw is the most important open-source Agent system in 2026. The underlying layer of your KTClaw project is based on the OpenClaw SDK. If the interviewer asks "What do you know about OpenClaw?" or "What is the relationship between KTClaw and OpenClaw?", this guide will help you provide an understanding at the source code level.
>
> It comprehensively absorbs three materials:
> 1. `openclaw (1).md`: Source code-level architecture breakdown, covering Gateway/Pi/Session/Channels/Security
> 2. `深入理解OpenClaw技术架构与实现原理（上）.md`: Detailed explanation of system modules
> 3. `深度解析_OpenClaw_Prompt_Context_Harness.md`: Three-dimensional analysis of Prompt/Context/Harness
>
> Content already covered in previous guides and not repeated: Memory/Dreaming (Agent Memory Guide), Skills (Skills Guide), Harness Engineering (Harness Guide)

---

# 1. 30-Second + 2-Minute Version

## 30-Second Version
OpenClaw is the world's fastest-growing open-source Agent project, initiated by Peter Steinberger in November 2025, with over 330K stars on GitHub. It is not just another LangChain wrapper but a **local-first personal AI operating system**—turning LLMs into 24/7 agents living in all chat apps. Core technology stack: Hub-and-Spoke architecture + single Gateway control plane + Pi Agent Runtime + file system as state machine session management + 25+ unified channel adapters.

## 2-Minute Version
OpenClaw can be broken down into five layers:
1. **Gateway Control Plane**: WebSocket v3 protocol, 100+ RPC methods, four-layer RBAC permission model. The entire system **allows only one Gateway per host**—due to the strict single-device requirement of the WhatsApp Baileys protocol.
2. **Pi Agent Runtime**: ~200 lines of agent loop + 4 tools + <1000 tokens system prompt. Mario's design philosophy is "Trust the model, minimize the scaffolding."
3. **Session Management**: Append-only JSONL + id/parentId tree structure—this is **mapping git's data structure to LLM sessions**. Branching is cost-free (new id + pointing to parent), and compaction does not delete history.
4. **Channels Abstraction**: Two-layer separation of Dock (lightweight metadata layer) and Plugin (heavyweight implementation layer), with 25+ unified channel adapters.
5. **Security Model**: Three independent gateways (inbound authentication + execution approval + Docker sandbox), assuming the model will eventually be jailbroken.

The key is its non-do list—no MCP, no sub-agents, no permission popups, no plan mode, no built-in to-dos. This is the secret to how a small team can outperform large frameworks.

---

# 2. Core Architecture: Hub-and-Spoke

## Architecture Overview

```
                     ┌──────────────┐
                     │   Channels   │  25+ platforms (WhatsApp/Telegram/Discord/...)
                     └──────┬───────┘
                            │ WebSocket v3
                     ┌──────▼───────┐
                     │   Gateway    │  Single-process Node.js, default port 18789
                     │              │  Routing · Permissions · Events · State · RPC
                     └──────┬───────┘
                            │
          ┌─────────────────┼─────────────────┐
          ▼                 ▼                  ▼
   ┌──────────┐    ┌──────────────┐    ┌──────────┐
   │ Pi Agent │    │   Tools      │    │  Memory  │
   │ Runtime  │    │ exec/browser │    │ JSONL    │
   │ ~200 lines│    │ /canvas/nodes│    │ files    │
   └──────────┘    └──────────────┘    └──────────┘
```

## Key Design Decisions

### Hard Constraint of a Single Gateway
> **"Exactly one Gateway controls a single Baileys session per host."**

IM protocols like WhatsApp Web typically limit concurrent logins for the same account/device. A Baileys session is a **stateful** encrypted session key that must persist. Therefore, the Gateway is stateful and cannot be stateless replicas. This is a classic case of **external constraints driving internal architecture**.

### Division of Labor Between OpenClaw and Pi
The division of labor between OpenClaw and Pi is very elegant:
- **Pi is responsible for "making the LLM act"**: minimal viable agent loop
- **OpenClaw is responsible for "making the LLM persist"**: Gateway + Channels + Memory + Cron + Identity

This is a **classic mechanism (mechanism) vs. policy (policy) layering**, a reincarnation of Unix philosophy in the AI Agent era.

### Non-Do List (Most Important Architectural Decision)
- No MCP (use mcporter CLI for bridging)
- No sub-agents (use tmux or extensions)
- No permission popups (use containers or extensions)
- No plan mode (use Markdown files)
- No built-in to-dos ("they confuse models" — original quote)
- No background bash (use tmux)
**Meta Principle**: "If I don't need it, it won't be built." This **is not laziness, but restraint**.

---

# 3. Gateway: WebSocket v3 Protocol

## Three Frame Types

```typescript
type GatewayFrame =
  | { type: "req"; id: string; method: string; params: unknown }     // Request
  | { type: "res"; id: string; ok: boolean; payload?: unknown }      // Response
  | { type: "event"; event: string; payload: unknown; seq?: number } // Event Push
```

## Connection Handshake

1. The server sends a `connect.challenge` event (containing a nonce)
2. The client sends a `connect` request, with the `device` field containing the signed nonce
3. The server responds with `hello-ok`, containing the negotiated version + state snapshot + device token

## Four-layer RBAC

```
Role Layer (operator vs node)
  → Scope Layer (operator.read / write / admin / pairing)
    → Method Layer (some methods have additional checks)
      → Command Layer (slash commands must pass command check)
```

## Key Constraints

- Events **do not replay** after a reconnection—clients must refresh the entire state upon detecting a seq gap
- Side-effect methods must include an **idempotency key**
- Schema is generated across languages: TypeBox → JSON Schema → Swift/Kotlin struct

---

# 4. Pi Agent Runtime

## AgentLoop Pseudocode (200 Lines Core)

```
while true:
  1. REASON: Call LLM (pi-ai does provider normalization)
  2. Check: No tool_call → End
  3. PREFLIGHT: beforeToolCall hook (can block)
  4. ACT: Execute tools in parallel or sequentially
  5. POSTFLIGHT: afterToolCall hook (can terminate)
  6. OBSERVE: Inject tool results into context
  7. STEERING: Check if user has interrupted (mid-run interruption)
  8. Continue loop
```

## Key Design

- **No maxSteps**—loop until the agent says done. Mario's exact words: "I never found a use case for that, so why add it?"
- **Steering vs Follow-up**: Steering = Enter to interrupt current execution, Follow-up = Alt+Enter to wait for natural completion
- **Tools execute in parallel by default**, but can be overridden to execute sequentially per-tool

## Cross-provider Context Handoff

The pi-ai layer handles provider normalization, allowing switching from Anthropic to OpenAI and back. Anthropic's thinking traces are wrapped in `<thinking>` tags when switching to OpenAI. **However, Mario honestly admits that this is only a best-effort compromise**—thinking traces from different providers do not truly represent the internal reasoning process of the models.

---

# 5. Session Management: File System as State Machine

## JSONL Tree Structure

```jsonl
{"type":"session","id":"uuid-1","cwd":"...","timestamp":...,"parentSession":null}
{"type":"message","id":"e1","parentId":null,...}
{"type":"message","id":"e2","parentId":"e1",...}
{"type":"message","id":"e3","parentId":"e2",...}
{"type":"compaction","id":"e4","parentId":"e2","firstKeptEntryId":"e2","summary":"..."}
```

**Five Entry Types**: message / custom_message / custom / compaction / branch_summary

## Core Insight

> "This append-only JSONL + id/parentId tree is a **mapping of git's data structure to LLM sessions**."
>
> - Each write is an append (simplifies ACID)
> - Branching is zero-cost (new id + pointer to parent, no data copying)
> - Compaction does not delete history (replaced entries remain in the file, just not accessed by the active path)
> - This provides three free benefits: **rollback capability, branch comparison, and auditable history**

## Session Key Resolution

**The hottest code path in the entire OpenClaw**. Each incoming message goes through:

```
DM scope = main → All DMs are merged into the same session (most persistent identity)
DM scope = per-channel-peer → Each person in each channel has an independent session (multi-user secure recommendations)
Group chat → Always independent key
Telegram topic → Append -topic-{threadId} to the group key
```

---

# 6. Channels: Two-layer Abstraction

## Dock vs Plugin

| Layer | ChannelDock (lightweight) | ChannelPlugin (heavyweight) |
|---|---|---|
| **Includes** | capabilities metadata, commands, outbound, streaming | full implementation + lifecycle hooks + monitor |
| **Dependencies** | no heavyweight SDK | grammY / Baileys / discord.js etc. |
| **Purpose** | prevent upper-layer code from importing several MB of Baileys | actual protocol adaptation |

**Why Layering**: Shared code paths (reply flow, command auth, sandbox explain) cannot import the entire Baileys (several MB). The Dock uses capabilities metadata to inform the upper layer "Does this channel support polls? What is the mention mode?"—the agent decides what actions are possible based on this.
## 25+ Channel Adaptation Comparison

| Channel | SDK | Auth | Special Characteristics |
|---------|-----|------|-------------------------|
| WhatsApp | Baileys (reverse-engineered protocol) | QR code linked device | Must connect directly to Gateway, strict single device |
| Telegram | grammY | Bot token | Sequentialize middleware to prevent concurrent context destruction |
| Signal | signal-cli (external Java daemon) | QR / phone | JSON-RPC 2.0 over HTTP + SSE |
| iMessage | AppleScript + BlueBubbles | macOS permissions | Must run on macOS |
| Discord | discord.js / Carbon | Bot token | Supports threads and forum channels |

---

# Seven. Context Management

## Context Compression Triggers

**Two Trigger Modes**:
1. **Error-driven**: LLM returns "request_too_large" / "context length exceeded" → triggers compression → retries
2. **Threshold-driven**: `contextTokens > contextWindow - 20000 - softThreshold` → triggers compression

## Multi-stage Compaction Pipeline

```
Stage 1: Chunking (tool_call must be paired with matching tool_result in the same chunk)
Stage 2: Tail Protection (pending tool block is not compressed)
Stage 3: Error Block Release (aborted/error tool-call can be cut)
Stage 4: Summarize per chunk (can configure a dedicated cheap model)
Stage 5: Replace (original entries remain in JSONL for audit)
```

## Compaction vs Pruning

| | Compaction | Pruning |
|---|---|---|
| Scope | Entire history | Only toolResult |
| Persistence | ✓ Write to JSONL | ✗ Memory only |
| Information Retention | Generate summary | Direct reduction (lossy) |
| Cost | Call LLM | Rule-based trimming (low cost) |

---

# Eight. Security Model: Three Independent Gates

## Security Philosophy

> "System prompt guardrails are only soft guidance; hard enforcement comes from tool policy, exec approvals, sandboxing, and channel allowlists."

Assuming that the LLM **will eventually be jailbroken**, the three gates operate independently and any one of them can prevent:

1. **Inbound Layer**: DM pairing, allowlist, auth token. Unknown senders must be verified through a pairing code
2. **Execution Layer**: exec approval pipeline, browser sandbox, Docker isolation. Sensitive operations must be explicitly approved
3. **Approval Layer**: High-risk commands (such as `rm -rf`, `sudo`) require human-in-the-loop explicit confirmation

---

# Nine. Connection to KTClaw (Most Important for Interviews)

## KTClaw Based on OpenClaw SDK

At the bottom of your KTClaw project runs the OpenClaw Agent SDK / Pi Agent Runtime. During interviews, you can explain it this way:

> "The underlying Agent engine of KTClaw is the OpenClaw SDK. We have customized a Harness for enterprise scenarios based on it—this includes a three-process layered architecture (further strengthening the security boundary of the Gateway), an adapter pattern for multiple IM channels (drawing on the ideas of ChannelDock but implementing enterprise-level message normalization), and optimizations for memory and retrieval in enterprise knowledge Q&A scenarios."

## Where KTClaw Exceeds Simple OpenClaw Deployment

1. **Three-process Architecture**: OpenClaw's Gateway is single-process, KTClaw splits it into Renderer/Main/Gateway layers, upgrading the security boundary from "permission checks within the same process" to "physical isolation at the process level"
2. **Enterprise-grade Channel Adaptation**: OpenClaw's ChannelDock addresses channel capability differences, KTClaw's ChannelAdapter addresses deep normalization of enterprise IM message formats
3. **Layered Memory + Three-way Recall**: OpenClaw's Memory is MEMORY.md + daily notes, KTClaw upgrades to a four-layer memory architecture + metadata/semantic/process relationship three-way recall
4. **Evaluation System**: OpenClaw lacks a built-in systematic Agent evaluation, KTClaw adds stability, hit rate, reuse rate, and other engineering evaluations

---

# Ten. Frequent Interview Questions + Answers

## Q1. What is the core architecture of OpenClaw?

### Main Answer Template
Hub-and-Spoke architecture: a central Gateway as the control plane, with 25+ channels, Pi Agent Runtime, tools, and memory systems all hanging off this Hub. All components communicate via WebSocket v3 protocol. The system allows only one Gateway per host—because the WhatsApp Baileys protocol strictly enforces single-device connections, this is a classic case of external constraints driving internal architecture.

---

## Q2. What is the fundamental difference between OpenClaw and LangChain?

### Main Answer Template
LangChain addresses "how to orchestrate LLM calls"—it is a framework. OpenClaw addresses "how to give LLM an identity, memory, schedule, and the ability to be found by everyone on all channels, and to truly operate your computer"—it is a **local-first personal AI operating system**. The core difference: LangChain runs an LLM for a single task, while OpenClaw makes the LLM a persistently existing computational entity.

---

## Q3. What do you think of OpenClaw's JSONL Session Tree Structure Design?

### Main Answer Template
This is the design in OpenClaw's architecture that I admire the most. It maps the data structure of git to LLM sessions: append-only JSONL + id/parentId tree. Each new message is just an appended line, branching is zero-cost (new id + pointing to parent), and compaction does not delete history (replaced entries remain in the file but are not accessed by the active path). This design gives three free benefits: rollback capability, branch comparison, and auditable history. The engineering simplicity is impressive.
## Q4. What inspiration do you draw from OpenClaw's "Do Not Do List"?

### Main Answer Template
Mario's original words are "If I don't need it, it won't be built." This may seem lazy, but it is actually the most difficult architectural decision—**deliberate non-action**. No MCP, no sub-agents, no plan mode, no built-in to-dos. These features are not unimportant, but they can be "composed using existing mechanisms (extensions, tmux, markdown files)." The core of OpenClaw is only ~200 lines of agent loop + 4 tools—this minimalist kernel allows anyone to read and contribute within an afternoon. This is the secret of how small teams can outperform large frameworks.

---

## Q5. What is the relationship between KTClaw and OpenClaw? What have you done that OpenClaw doesn't have?

### Main Answer Template
The underlying Agent engine of KTClaw is the OpenClaw SDK, but we didn't simply deploy an instance of OpenClaw. We have made deep customizations in four dimensions:
1. **Three-process architecture**: Upgrading the security boundary from permission checks to process-level physical isolation
2. **Enterprise-level channel normalization**: The ChannelAdapter performs deep message format unification
3. **Hierarchical memory + three-way recall**: More structured than the MEMORY.md paradigm
4. **Systematic Agent evaluation**: This is a capability that the native OpenClaw does not possess

---

# Eleven: Finally, When is OpenClaw Truly Ready?

## You Must Do at Least 6 Things
1. **Be able to explain the reasons for the Hub-and-Spoke architecture and the single Gateway constraint**
2. **Be able to explain the 8-step core loop of the AgentLoop**
3. **Be able to explain why the JSONL Session tree is a "mapping of git's data structure"**
4. **Be able to explain the two-layer abstraction of Channels' Dock/Plugin and the rationale behind it**
5. **Be able to explain the three independent gates of the security model**
6. **Be able to clearly explain the relationship between KTClaw and OpenClaw: what is inherited and what is surpassed**

## Interview Golden Sentences
1. **"OpenClaw is not a framework, but a local-first personal AI operating system."**
2. **"Pi is responsible for making LLMs actionable, while OpenClaw is responsible for making LLMs persistent. This is a classic mechanism vs. policy layering."**
3. **"The JSONL tree structure is a mapping of git's data model to LLM sessions—append-only, zero-cost branching, and no deletion of history. This is the most valuable thing I've learned at the architectural level."**
4. **"OpenClaw's Do Not Do List is not laziness, but deliberate non-action. 'If I don't need it, it won't be built.'—This is the most challenging design decision."**