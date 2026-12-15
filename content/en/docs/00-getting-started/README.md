---
type: Index
status: Published
level: General
topic:
  - Agent
  - Hands-on Projects
---
# AgentGuide Quick Start

> Objective: To establish a global understanding of AI Agents with the shortest path and advance learning to the point of "being able to do projects, conduct evaluations, and include in resumes."

Many people get stuck when learning about Agents in two areas: one is treating Agents as "longer prompts," and the other is reading a lot of framework tutorials without producing verifiable outcomes. This guide is designed to solve the first-mile problem: first, establish a map, then start with the smallest project, and finally, turn the project into a portfolio piece through evaluation and reflection.

## Entry Sequence

| Order | Document | What You Will Get |
|:---:|:---|:---|
| 1 | [Agent Learning Map](./01-agent-map.md) | Distinguish between chatbot, workflow, agent, multi-agent, coding agent, and computer-use agent |
| 2 | [First 7 Days Learning Plan](./02-first-7-days.md) | What to learn, do, and deliver each day |
| 3 | [High-Quality Resource Checklist](./03-resource-quality-checklist.md) | Determine whether a GitHub project/tutorial/paper is worth investing time in |

## Learning Path in One Diagram

![Agent Learning Map](./agent-learning-map.svg)

## Minimum Viable Loop

Newcomers should not start by pursuing a "fully automatic general Agent." A more stable loop is:

1. **Start with a workflow**: Fixed steps, a small number of tools, clear input and output.
2. **Add an agent loop**: Allow the model to decide the next tool to call within a limited number of steps.
3. **Add trace and eval**: Record each step and evaluate the success rate with 20 cases.
4. **Finally, package the project**: Write a README, architecture diagram, failure analysis, and resume expression.

## Essential External Resources

- [Anthropic: Building Effective Agents](https://www.anthropic.com/engineering/building-effective-agents): Excellent for establishing the boundaries between workflows and agents.
- [Anthropic: Writing Effective Tools for Agents](https://www.anthropic.com/engineering/writing-tools-for-agents): Tool design is much more important than just "hooking up a few APIs."
- [OpenAI Agents SDK](https://platform.openai.com/docs/guides/agents-sdk/): Learn about handoff, guardrails, tracing, and other production concepts.
- [LangGraph](https://github.com/langchain-ai/langgraph): Learn about persistent execution, state graphs, human review, and long-task recovery.
- [Model Context Protocol](https://github.com/modelcontextprotocol/modelcontextprotocol): Understand how Agents standardize connections to external tools and data sources.

## Who This Guide Is For

- Complete beginners: Start with `01-agent-map.md` and don't rush to set up frameworks.
- Those who already know API calls: Directly read `02-first-7-days.md` and push toy demos to projects with evaluations.
- Job seekers: Focus on `03-resource-quality-checklist.md` and the three project blueprints under `projects/`.
- Repository maintainers: Check the [Content Backlog](../../BACKLOG.md) and continue to fill in missing content along the original path.

---

<!-- AUTO-GENERATED-CONTENT:START -->
## Complete Content Index

<!-- The table below is generated from metadata; do not edit manually. -->

| Document | Type | Status | Difficulty | Topic |
|:---|:---|:---|:---|:---|
| [Agent Learning Map: Agent 学习地图](./01-agent-map.md) | Tutorial | Published | Beginner | Agent |
| [First 7 Days: 前 7 天学习计划](./02-first-7-days.md) | Tutorial | Published | Beginner | Agent |
| [Resource Quality Checklist: 高质量资源筛选清单](./03-resource-quality-checklist.md) | Tutorial | Published | Beginner | Agent |
<!-- AUTO-GENERATED-CONTENT:END -->