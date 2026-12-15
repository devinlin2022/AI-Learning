---
type: Tutorial
status: Published
level: Beginner
topic:
  - Agent
  - Foundation Models
---
# What is an AI Agent?

> An AI Agent is a software system that can observe the environment, select actions, invoke tools, receive feedback, and continuously advance the task within given goals and constraints.

In a nutshell: LLMs are responsible for "inference and generation," while Agent systems are responsible for "placing the model in an actionable, observable, and evaluable environment."

## Agent ≠ Chatbot

| Type | Main Capabilities | Actionable | Typical Examples |
|:---|:---|:---:|:---|
| Chatbot | Dialogue and answering | No | FAQ, knowledge Q&A |
| Workflow | Task processing according to fixed steps | Yes, but process is fixed | Classification -> Retrieval -> Generation -> Review |
| Agent | Model selects the next action based on the state | Yes, path is variable | Research assistant, Web Agent, Coding Agent |
| Multi-Agent | Multiple Agents collaborate through roles or protocols | Yes | Planner + Executor + Reviewer |

Anthropic emphasizes in Agent engineering practice: many tasks are more stable with workflows, and only when the task path is difficult to predefine and requires dynamic decision-making by the model, a more autonomous Agent is needed.

## The Minimal Loop of an Agent

```text
Goal
  -> Observe state
  -> Think / plan
  -> Act with tools
  -> Observe result
  -> Stop / continue / ask human
```

This is the common ReAct approach: Reasoning + Acting. When truly engineering, it's best not to expose the full chain-of-thought, but to record an auditable `reason_summary`, tool invocations, observations, and final judgments.

## 8 Components of an Agent

| Module | Function | Interview Follow-up Questions |
|:---|:---|:---|
| Goal | Define the task and success criteria | How do you determine when the task is complete? |
| Policy | System rules, safety boundaries, permissions | Which actions require human confirmation? |
| State | Current progress, history, temporary outputs | How do you handle long tasks? |
| Memory | Reusable experiences and user preferences | What is worth storing, and when should it be forgotten? |
| Context Builder | Assemble model inputs | How do you avoid context pollution? |
| Tool Registry | Declare callable tools | How do you design the schema, errors, and permissions? |
| Loop Controller | Determine the next step and stopping conditions | How do you prevent infinite loops? |
| Eval / Trace | Record and evaluate behavior | How do you prove the Agent is effective? |

## Capability Levels

| Level | Name | Characteristics | Example |
|:---:|:---|:---|:---|
| L0 | Prompt App | No tools, only text generation | Simple summarizer |
| L1 | Tool-Using App | Single-round tool invocation | Answer after checking the weather |
| L2 | Workflow Agent | Multiple steps but fixed process | RAG pipeline |
| L3 | Autonomous Agent | Model selects actions within a limited number of steps | Research Agent |
| L4 | Long-running Agent | Persistent state, recovery, human intervention | Coding Agent, Web Agent |
| L5 | Multi-Agent System | Multi-role collaboration and coordination | Researcher + Writer + Reviewer |

A project at the L3-L4 level already has significant value. L5 is very cool, but the complexity and evaluation costs are high, so it's not recommended for beginners to start with a "fully automated company."

## When Not to Use an Agent

- The task process is fixed, and a regular workflow is more stable.
- Success criteria cannot be defined, and there is no human review.
- Tool risks are high, but there are no permissions, logs, or rollback mechanisms.
- It's just a single text generation, and no environmental feedback is needed.
- The evaluation cost is too high to prove the effectiveness of changes.

## How to Answer in Interviews

A qualified response:

> An Agent places an LLM in an execution loop with state, tools, feedback, and constraints. The key difference from a regular chatbot is that it takes actions in the environment and adjusts its next steps based on the observed results. In engineering, I would focus on designing the tool schema, context builder, loop controller, permission boundaries, trace, and evaluation, rather than just writing prompts.

## Project Implementation Checklist

Before starting any Agent project, answer the following questions:

1. What is the user's goal?
2. Why is a workflow insufficient?
3. What tools are there, and which ones are risky?
4. Where are the state and outputs stored?
5. What is the maximum number of steps and the stopping conditions?
6. How do you recover when an error occurs?
7. What eval cases will you use to prove its effectiveness?

## Further Reading

- [Anthropic: Building effective agents](https://www.anthropic.com/engineering/building-effective-agents)
- [OpenAI: A practical guide to building agents](https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf)
- [LangGraph](https://github.com/langchain-ai/langgraph)
- [OpenAI Agents SDK](https://platform.openai.com/docs/guides/agents-sdk/)