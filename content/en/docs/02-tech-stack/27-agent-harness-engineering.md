---
type: Tutorial
status: Published
level: Advanced
topic:
  - Agent
  - Context Engineering
  - MCP
---
# Agent Harness Engineering: Turning Bare Models into Functional Systems

> The model determines the lower bound of inference, while the Harness determines the upper bound of the product. True Agent engineering is not just about calling LLM APIs; it involves equipping the model with tools, permissions, state, memory, channels, feedback, and evaluation.

## What is an Agent Harness

An Agent can be broken down into two parts:

```text
Agent = Model + Harness
```

- **Model**: Responsible for understanding, reasoning, generating, and selecting actions.
- **Harness**: Responsible for integrating the model into real-world working environments, providing tools, context, permissions, state, logs, replay, evaluation, and human feedback.

The same model, when placed in a chat window, is just a Q&A assistant; when placed in a good harness, it can become an Agent capable of executing tasks over a long period.

## Why Harness is Important

Many Agent demos fail not because the model is not strong enough, but because the harness is too weak:

- Ambiguous tool descriptions lead to the model frequently choosing the wrong tool
- Long tool returns pollute the context
- Lack of permission levels makes dangerous actions uncontrollable
- No session store, so tasks cannot be resumed after interruption
- No trace, making it impossible to review failures
- No evaluation, so it's unclear whether capabilities have regressed after changes
- No cost ceiling, leading to excessive token usage from repeated tool calls

The core issue of Harness Engineering is:

> How to design a runtime environment that allows the model to stably, controllably, and observably complete real tasks?

---

## Seven-Layer Model

```text
L7  Self-Drive Layer (heartbeat / cron)      Make the Agent find tasks on its own
L6  Channel Layer (CLI / Web / IM / Email)   Make the Agent enter real entry points
L5  Personality Layer (SOUL / policy)        Ensure the Agent's behavior and boundaries remain consistent across models
L4  Memory Layer (JSONL / SQLite / vector)   Make the Agent remember context and preferences
L3  Tool Layer (tools / skills / MCP)        Make the Agent capable of performing real tasks
L2  Loop Layer (agent loop)                  Make the Agent continuously observe and act
L1  Model Layer (provider abstraction)       Make the Agent not tied to a single model
```

Beginners should not start with all seven layers. In the first week, focus on getting L1 + L2 + L3 working:

1. The model can be called
2. The agent loop can execute continuously
3. Tools can be registered, executed, and return results

Memory, channels, and heartbeat should be added as real needs arise.

## L1: Model Layer

Objective: Change the model without modifying business code.

Key practices:

- All model calls should go through `call_model(messages, tools, config)`
- Provider configuration should be external, supporting OpenAI / Anthropic / Gemini / local model switching
- Output should be unified into an internal event format, such as `message`, `tool_call`, `final`, `error`
- Record tokens, latency, model name, and request ID

Common interview question:

> Why can't you directly call the SDK in business code?

Key points in the answer:

- Different providers have different behaviors, so a unified abstraction is necessary
- Facilitates model routing and fallback
- Simplifies cost tracking and issue diagnosis

## L2: Loop Layer

Objective: Transition from a single Q&A to continuous work.

Minimal agent loop:

```python
for step in range(max_steps):
    response = call_model(messages, tools)
    if response.type == "final":
        return response.content
    if response.type == "tool_call":
        result = run_tool(response.tool_call)
        messages.append(format_tool_result(result))
        continue
raise MaxStepsExceeded()
```

Must-have features:

- Maximum number of steps
- Timeout
- Tool error feedback
- Stop condition
- Interrupt / resume design
- Trace ID

Advanced design:

- A turn can include multiple tool calls
- Support user mid-course steering
- Support context compaction
- Support task suspension and resumption

## L3: Tool Layer

Objective: Enable the Agent to do more than just chat, such as reading, searching, computing, writing, and calling external systems.

Tool design principles:

| Principle | Explanation |
|:---|:---|
| Semantically exclusive names | Avoid having both `search_docs` and `find_docs` |
| Model-oriented descriptions | Make the model understand when to use and when not to use the tool |
| Strict schema | Clearly define JSON Schema / enum / required fields |
| Controllable returns | Paginate, truncate, summarize large results, and include sources |
| Minimum permissions | Expose only the minimum capabilities needed to complete tasks |
| Observable | Record parameters, results, duration, and errors for each call |

Recommended structure:

```python
TOOLS = {
    "search": search_tool,
    "read_file": read_file_tool,
    "write_file": write_file_tool,
}
```

Adding a new tool should involve registering a new item, not modifying a bunch of if-elif statements.

## L4: Memory Layer

Objective: Maintain continuity for the Agent across tasks, sessions, and long-term preferences.

Three types of memory:

| Type | What to store | Common implementations |
|:---|:---|:---|
| Working memory | Short-term state of the current task | messages / scratchpad |
| Episodic memory | What has happened in the past | JSONL / SQLite |
| Semantic memory | User preferences, facts, knowledge | Vector database / hybrid search |

Avoid prematurely using a vector database. Many personal projects can run for a long time with JSONL + SQLite.

Key questions:

- Who decides what is worth storing?
- What is the write threshold?
- When to merge, forget, or compress?
- How to prevent recalled results from polluting the current context?

## L5: Personality Layer

Objective: Ensure the Agent's behavior style and boundaries remain consistent across models.

Can be solidified:

- Project rules: `AGENTS.md` / `CLAUDE.md`
- Behavioral principles: `SOUL.md`
- Security policies: policy / permission configuration
- Output style: templates

The personality layer is not mystical; it addresses:

- Style drift after changing models
- Inconsistent responses across multiple entry points
- Lack of unified boundaries in risk scenarios
- Repeated forgetting of project collaboration rules
## L6: Channel Layer

Objective: To allow the Agent to not only hide in the terminal but also enter the user's real entry points.

Common channels:

- CLI
- Web app
- Slack / Feishu / Discord / Telegram
- Email
- GitHub Action
- Scheduled background tasks

Design principles:

- Separate agent core and channel adapter
- Share session / permission / trace across different channels
- Thoroughly use one channel before adding a second one

## L7: Self-Driving Layer

Objective: To transform the Agent from "move only when kicked" to being able to proactively check tasks.

Common methods:

- Heartbeat
- Cron
- Queue worker
- Webhook
- Monitor

Use with caution:

- The self-driving layer can amplify costs
- It can amplify erroneous actions
- It requires stronger permission boundaries
- It needs more comprehensive trace and alerting

It is recommended to turn off the self-driving layer in the first month and add it after the evaluation and permissions have matured.

---

## Six Components of Reliability

| Mechanism | What it does | Consequences of not doing it |
|:---|:---|:---|
| Idempotency | Tool calls include an idempotency key | Restarting results in duplicate emails, writes, or charges |
| Timeout + Circuit Breaker | Each tool has a timeout, and circuit breaking after consecutive failures | Trajectory is dragged down by slow tools |
| Rate Limit Aware Retry | Exponential backoff, jitter, and fallback to multiple providers | System crashes after rate limiting |
| Cost Guard | Set token / cost limits for each trajectory | Bugs cause infinite loops and burn costs |
| Permission Tier | Read automatically, write in dry-run mode + human review, explicit confirmation for irreversible actions | Agent performs dangerous actions |
| Observability | Record prompts, tool calls, results, tokens, and latency | Unable to replay and attribute issues when problems occur |

## Evaluation Harness vs Agent Harness

These two concepts are easily confused:

| Concept | What it solves |
|:---|:---|
| Agent Harness | Enables the model to work in a real environment |
| Evaluation Harness | Evaluates whether the model or Agent completes the task |

Their relationship:

- Agent Harness generates trajectories
- Evaluation Harness reads trajectories, outputs scores and failure attribution
- In production systems, evaluation and governance both rely on traces

Related documents:

- [Complete Guide to Evaluation Harness](./26-agent-evaluation-harness-guide.md)
- [Complete Guide to Agent Evaluation](./agent-evaluation-complete-guide.md)

## Interview Quick Reference

| Question | Answer Framework |
|:---|:---|
| How do you design an Agent? | Workflow vs agent -> loop -> tools -> context -> memory -> permission -> eval |
| What if the context is too long? | Layering, compression, retrieval, post-processing of tool results, cache-friendly structure |
| What if the wrong tool is selected? | Modify description, split/merge tools, add router, few-shot learning, review trajectory |
| When should multi-agent be used? | When subtasks are highly independent, context isolation provides benefits, and results can be aggregated at the end |
| How do you control costs? | Model routing, prompt slimming, context compression, prefix caching, cost guard |
| How do you design HITL (Human-in-the-Loop)? | Pre-turn, mid-turn, post-turn; read automatically, write with review, explicit confirmation for irreversible actions |

## Minimum Implementation Checklist

- [ ] `call_model()` provider abstraction
- [ ] Agent loop has a maximum number of steps and timeout
- [ ] Tools are managed using a registry
- [ ] Tool schema is strict, with controllable returns
- [ ] Record trace ID, tool call, result, latency, and token for each step
- [ ] High-risk tools have permission tiers
- [ ] Sessions can be saved and restored
- [ ] At least 20 evaluation cases
- [ ] README clearly explains how to run, configure, limitations, and extension methods

## Learning Sequence

1. Write a minimal agent loop by hand
2. Add 3 tools and run through the dispatch table
3. Add trace, enabling step-by-step replay
4. Add context compaction and cost guard
5. Add permission tier
6. Add memory
7. Add evaluation
8. Finally, consider multi-agent, browser, channel, and heartbeat