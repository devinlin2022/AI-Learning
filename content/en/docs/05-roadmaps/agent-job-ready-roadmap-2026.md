---
type: Roadmap
status: Published
level: General
topic:
  - Interview & Job Search
  - Agent
  - Hands-on Projects
---
# 2026 Agent Job Hunting Path

> This is an Agent learning path aimed at job hunting and project implementation. The goal is not to collect more links, but to create step-by-step projects that can be verified, demonstrated, and included in your resume.

## Who It's For

| Your Status | Recommended Entry Point |
|:---|:---|
| No Background | Start from Stage 0, first establish the coordinate system of Agent / Workflow / RAG / Multi-Agent |
| Experience with LLM Applications | Start from Stage 1 or Stage 2, supplement with Agent Loop, tool invocation, evaluation, and context engineering |
| Want to Build Resume Projects | Directly look at Stage 7-8, build projects into systems that can run, be evaluated, and reviewed |
| Preparing for Interviews | Review the outputs of each stage, practice expressing projects in terms of architecture, business, and results |

---

## Current Priorities

The Agent field is changing rapidly, and what is currently worth investing in are capabilities that can be implemented, verified, and clearly explained.

| Priority | Direction | Why It's Important |
|:---:|:---|:---|
| 1 | Claude Code / Codex-style Coding Agents | Real code repositories, shell, file editing, testing, permissions, and context compression are the best samples for understanding Agent engineering |
| 2 | Agent Harness Engineering | A significant part of an Agent's capabilities come from the harness: tool protocols, permissions, state, feedback, replay, CI, and evaluation |
| 3 | Context Engineering | The core of an Agent is not the prompt, but controlling how information enters the model |
| 4 | Skills / MCP / A2A / ACP | Skills handle capability reuse, MCP connects tools, A2A connects Agents, and ACP connects host applications |
| 5 | Browser / Computer-Use Agents | Browser and desktop operations are important boundaries for Agents moving from demos to real tasks |
| 6 | Evaluation / Observability / Safety | An Agent without evaluation, tracing, and permission boundaries is just a demo |

---

## Stage 0: Understanding What an Agent Is

**Objective**: Distinguish between chatbot, workflow, agent, and multi-agent, and know when not to use an Agent.

What you need to master:

- Basic Agent Loop: observe -> think -> act -> observe
- The boundary between workflow and Agent
- Common reasons for Agent failure: context pollution, poor tool design, unrecoverable state, lack of evaluation
- The significance of the harness: the model is the core of inference, and the harness provides tools, permissions, memory, feedback, and the runtime environment

Recommended Reading:

- [Anthropic: Building effective agents](https://www.anthropic.com/engineering/building-effective-agents)
- [OpenAI: A practical guide to building agents](https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/)
- [Context Engineering Practices](../02-tech-stack/11-context-engineering-practices.md)

**Output**: Write a one-page note answering three questions:

1. Why does my scenario need an Agent rather than a regular workflow?
2. What is the difference between Context Engineering and Prompt Engineering?
3. What problems does each layer of the harness solve?

## Stage 1: Writing the Minimal Agent Loop

**Objective**: Write a minimal Agent that can select tools, execute them, and return a final answer.

What you need to master:

- Regular LLM API calls
- Structured JSON output
- Tool function definition and schema design
- Tool call / function call parsing
- Maximum steps, timeouts, and error handling

Core Loop:

```python
while True:
    response = call_model(messages, tools)
    if response.stop_reason == "end_turn":
        break
    if response.stop_reason == "tool_use":
        result = run_tool(response.tool_call)
        messages.append(result)
        continue
```

Recommended Reading:

- [OpenAI Function Calling](https://platform.openai.com/docs/guides/function-calling)
- [Claude Tool Use](https://docs.anthropic.com/en/docs/agents-and-tools/tool-use/overview)
- [Dissecting the ReAct Framework](../01-theory/04-react-framework.md)

**Output**: A 50-150 line minimal Agent that can call tools such as calculator, search, and read_file.

## Stage 2: Tool Use, RAG, and Memory

**Objective**: Transform the Agent from "able to chat" to "able to look up information, use tools, and have memory."

What you need to master:

- Full RAG process: chunk -> embed -> retrieve -> answer with citations
- Tool registration: prefer using dispatch tables over long if-elif chains
- Differences between short-term context, conversation memory, and long-term memory
- Handling tool failures, empty results, repeated calls, and hallucination references
- Providing sources or evidence in responses

Recommended Reading:

- [Complete Guide to Agent Memory Systems](../02-tech-stack/15-agent-memory.md)
- [MCP Protocol Detailed Explanation](../02-tech-stack/10-mcp-protocol.md)

**Output**: A research assistant that automatically searches, filters, summarizes, and outputs citation links when given a topic.

## Stage 3: Studying a Modern Agent Harness

**Objective**: Learn from real systems how Agents organize tools, context, permissions, state, logs, subtasks, and feedback.

Recommended Study Objects:

| System | What to Learn |
|:---|:---|
| Claude Code | CLI, tools, permissions, hooks, subagents, MCP |
| learn-claude-code | Re-creating a coding agent harness from scratch |
| OpenClaw / claw0 | Long-running, local-first, message entry, memory, heartbeat |
| OpenHands / SWE-agent | Code repository editing, shell, testing, sandbox |
| [nanobot](../../resources/project-catalogs/agent-harness-projects.md#lightweight-project-comparison) | Lightweight agent base, multi-provider, memory, skills; see project list for source code reading and secondary development directions |
### Key Points to Read:

- Where is the agent loop
- How to design the tool registry
- How to intercept risky actions with the permission gate
- How to save state in the session store
- How to trigger context compaction
- How to record and replay traces

**Deliverables**: A debuggable harness demo, including README, running steps, example input/output, and failure records.

## Stage 4: Treating Multi-Agent as a Coordination Problem

**Objective**: Understand that more Agents do not necessarily mean stronger performance; it is about task decomposition, context isolation, and result aggregation.

Skills to master:

- The responsibility boundaries of planner, executor, reviewer, critic, and router
- How a supervisor or graph manages multiple Agents
- The input/output schema and stopping conditions for each Agent
- Handling loops, debates, task drift, and context bloat
- When a single Agent is better

Judgment Criteria:

> If sub-tasks require frequent exchange of intermediate states, prioritize a single Agent; if sub-tasks can be independently completed and only the results need to be aggregated, consider multi-agent.

Recommended Reading:

- [Claude Code Subagents](https://code.claude.com/docs/en/sub-agents)
- [Anthropic: How we built our multi-agent research system](https://www.anthropic.com/engineering/built-multi-agent-research-system)

**Deliverables**: A small multi-Agent system for research -> write -> review -> revise.

## Stage 5: Learning Skills, Protocols, and Capability Encapsulation

**Objective**: Understand what Tool, Skill, MCP, A2A, and ACP address respectively.

Skills to master:

- Tool: Callable interfaces, solving "can it be done"
- Skill: Reusable process knowledge, solving "how to do it well"
- MCP: Connecting external tools and data sources
- A2A: Discovery, communication, and collaboration between Agents
- ACP: Unified interface between the host application and Agents

A good Skill should include:

- name / description
- When to use
- Operation steps
- Scripts or templates that need to be progressively loaded
- Acceptance criteria
- Smoke test

Recommended Reading:

- [Claude Code Skills](https://code.claude.com/docs/en/skills)
- [Model Context Protocol](https://modelcontextprotocol.io/)
- [Agent2Agent Protocol](https://google-a2a.github.io/A2A/specification/)

**Deliverables**: A reusable Skill, such as code-review, research-report, pdf-extraction, or release-note-writer.

## Stage 6: Browser and Computer-Use Agents

**Objective**: Enable Agents to operate public web pages and ensure they have a reproducible safety boundary.

Skills to master:

- The difference between Browser Agent and regular API Tool
- Basic operations of Playwright / browser-use
- Handling page changes, pop-ups, loading failures, and element location failures
- Recording screenshots, DOM, and action logs
- Setting safety limits for actions like login, payment, posting, and deletion

Recommended Reading:

- [Claude Computer Use](https://docs.anthropic.com/en/docs/agents-and-tools/tool-use/computer-use-tool)
- [browser-use](https://github.com/browser-use/browser-use)
- [WebArena](https://arxiv.org/abs/2307.13854)

**Deliverables**: A Browser Agent that only operates public web pages, capable of opening pages, extracting information, and generating summaries.

## Stage 7: Evaluation, Observability, and Safety

**Objective**: Use evaluation and traces to advance Agents from "feeling better" to "can be located, can be regressed, can be optimized."

Skills to master three levels of evaluation:

| Level | What to Evaluate | How to Do It |
|:---|:---|:---|
| Component eval | Whether a single prompt / tool / retriever is reliable | Fixture -> expected output, assert key properties |
| Trajectory eval | Whether the entire agent loop follows the correct path | Check steps, tool selection, whether it takes detours, score using rubric |
| End-to-end eval | Whether the user task is completed | Real tasks + clear success criteria |

Additionally, record:

- Success rate
- Reasons for failure
- Number of tool calls
- Cost
- Latency
- Permission confirmation records

Recommended Reading:

- [Complete Guide to Agent Evaluation](../02-tech-stack/agent-evaluation-complete-guide.md)
- [Complete Guide to Evaluation Harness](../02-tech-stack/26-agent-evaluation-harness-guide.md)
- [OpenAI Evals](https://platform.openai.com/docs/guides/evals)

**Deliverables**: An eval table with at least 20 tasks, expected results, actual results, and failure categorization.

## Stage 8: Deploy a Real Agent

**Objective**: Complete an Agent project that others can clone and run.

Minimum Requirements:

- Clear user, clear task, clear success criteria
- Logs, traces, error retries, timeouts, cost limits
- Permission boundaries and human confirmation mechanisms
- Deployment method: CLI, web app, Slack bot, GitHub Action, or background task
- README: How to run, how to configure, how to extend, and limitations
- Evaluation: At least 20 tasks, record pass rate and failure attribution

**Final Deliverables**: A runnable Agent project + technical blog + project description for resume.

---

## Resume Expression Template

Do not just write "implemented intelligent Q&A based on LLMs." An Agent project should be expressed in three dimensions:

| Dimension | How to Write |
|:---|:---|
| Architecture Expression | agent loop, tool registration, session state, context compaction, permission confirmation, memory and error recovery |
| Business Expression | Business scenario, key tools, data sources, user journey, and constraints |
| Result Expression | Evaluation set size, success rate, failure types, cost optimization, and ablation study conclusions |
> Build a vertical scenario assistant based on the lightweight Agent Harness. The ReAct loop + dispatch table registers 5 business tools, with a four-level hierarchical context management system for system / long-term / short-term / turn information; high-risk operations are connected to a three-level permission confirmation. The end-to-end pass rate for 20 evaluation cases is 82%, and context compression and model routing have reduced token costs by 60%.