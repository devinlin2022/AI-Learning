---
type: Tutorial
status: Published
level: Beginner
topic:
  - Agent
---
# Agent Learning Map: Agent Learning Map

> Agent is not a library name, but a category of system design: the model observes states, selects actions, invokes tools, receives feedback, and requests human intervention when necessary.

## Distinguish 5 Concepts

| Concept | Core Features | Typical Examples | When to Use |
|:---|:---|:---|:---|
| Chatbot | Single or multi-turn dialogue, primarily outputs text | FAQ, customer service Q&A | When the task only requires answering, not taking action |
| Workflow | Fixed process, LLM is a component in certain steps | Classification -> Retrieval -> Generation -> Review | When the steps are clear and success criteria are well-defined |
| Agent | Model autonomously selects the next action | Research assistant, code repair assistant | When the task is open-ended and requires multi-step exploration |
| Multi-Agent | Multiple roles collaborate, with a coordinator or message protocol | Researcher + Writer + Reviewer | When a single role's responsibilities are too broad and require division of labor |
| Computer-Use Agent | Operates browsers, desktops, terminals, or file systems | WebArena, OSWorld, coding agent | When the task must enter a real software environment |

Anthropic's practical advice is straightforward: start with the simplest solution, and only introduce a more autonomous agent loop when a fixed workflow is insufficient to cover task branches. This judgment is crucial because an Agent's capabilities come from tools, environment, and evaluation, not just a more complex framework.

## 7 Core Modules of an Agent

| Module | Questions You Need to Answer | Common Pitfalls |
|:---|:---|:---|
| Goal | What does success look like? What are the failure boundaries? | Writing "help me complete the task" without clear acceptance criteria |
| State | What is the current task state, history, and where are the workspace files stored? | Relying solely on chat history, which can lose context when compressed for long tasks |
| Context | What information enters the model? What is the order and format? | Dumping all materials into the context, leading to interference and increased costs |
| Tools | What tools are available? How are their schemas, permissions, and errors described? | Ambiguous tool names, overly long return values, lack of pagination and retry mechanisms |
| Loop | What are the maximum steps, stopping conditions, reflection, and recovery mechanisms? | Infinite loops or premature stopping |
| Guardrails | Which actions require confirmation? Which inputs are untrustworthy? | Letting the model decide its own safety boundaries |
| Eval | How do you prove it really completed the task? | Only having demo videos without a repeatable evaluation dataset |

## Three Learning Paths

### Path A: Engineering Implementation Direction

The goal is to create a deliverable Agent application. Focus on:

- LangGraph's state management, persistent execution, and human-in-the-loop
- OpenAI Agents SDK's handoff, guardrails, and tracing
- Pydantic AI's type constraints, structured output, and dependency injection
- Eval harnesses like Promptfoo, DeepEval, and Inspect
- OWASP LLM Top 10, MCP Top 10, least privilege, and audit logs

Suitable projects: Travel planning Agent, enterprise knowledge base Agent, customer service process Agent.

### Path B: Research and Algorithm Direction

The goal is to understand why an Agent succeeds or fails. Focus on:

- ReAct, Plan-and-Solve, Reflection, Tree Search
- Benchmarks like WebArena, OSWorld, GAIA, SWE-bench
- Tool-use datasets, trajectory scoring, LLM-as-judge calibration
- Ablation studies of RAG, multimodal RAG, and memory
- Agent RL, process rewards, and failure trajectory review

Suitable projects: Paper reading Agent, Web Agent evaluation, RAG retrieval strategy comparison.

### Path C: Job Application Project Direction

The goal is to create projects that can be included in a resume and clearly explained in interviews. The focus is not on "which framework was used," but on:

- Who the user is and why the task requires an Agent
- How tools are designed and permissions are tiered
- How context is managed and costs are controlled
- How the evaluation dataset is constructed and what the failure reasons are
- How the project is deployed and whether others can clone and run it

Suitable projects: `projects/01-paper-agent`, `projects/02-travel-agent`, `projects/03-web-agent`.

## How to Choose a Framework

| Scenario | Preferred Choice | Reason |
|:---|:---|:---|
| Learning the basics of agent loop | Native API + 50-line tool loop | Clearly see observe -> act -> observe |
| Complex state flow | LangGraph | Mature state graph, persistent execution, recovery, and human review |
| OpenAI ecosystem | OpenAI Agents SDK | Handoff, guardrails, and tracing are first-class concepts |
| Type-safe Python application | Pydantic AI | Pydantic style, comfortable structured output and dependency injection |
| Multi-role collaboration demo | AutoGen / CrewAI | Quickly set up planner, executor, and reviewer roles |
| Data-intensive RAG | LlamaIndex | Complete ecosystem for data connectors, indexing, retrieval, and workflows |

## One Evaluation Standard

Whenever your system involves the model invoking tools, you must simultaneously design evaluation and safety boundaries. An Agent without evaluation is a demo; an Agent without permission boundaries is a risk; an Agent without tracing is hard to debug.

## Further Reading

- [Anthropic: Building effective agents](https://www.anthropic.com/engineering/building-effective-agents)
- [OpenAI: A practical guide to building agents](https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf)
- [LangGraph GitHub](https://github.com/langchain-ai/langgraph)
- [OpenAI Agents SDK](https://platform.openai.com/docs/guides/agents-sdk/)
- [Pydantic AI GitHub](https://github.com/pydantic/pydantic-ai)
- [OWASP Top 10 for LLM Applications](https://owasp.org/www-project-top-10-for-large-language-model-applications)