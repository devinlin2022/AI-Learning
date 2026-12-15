---
type: Tutorial
status: Published
level: Intermediate
topic:
  - Agent
  - Frameworks & Tools
---
# Dismantling the ReAct Framework

> ReAct = Reasoning + Acting. It allows the model to alternate between reasoning and acting: first, determine the next step, then call a tool, and then continue based on the observation results.

ReAct is an introductory framework for understanding the Agent loop, but in engineering, don't blindly believe in "letting the model think continuously." What you really need to design are tools, states, stopping conditions, error recovery, and traces.

## Basic Pattern

```text
Question: ...
Thought: I need to search for evidence.
Action: search(query="...")
Observation: ...
Thought: The evidence is enough.
Final Answer: ...
```

In real systems, it is recommended not to store the complete `Thought`, but rather to store an auditable summary:

```json
{
  "step": 2,
  "action": "search",
  "args": {"query": "agentic rag evaluation"},
  "reason_summary": "Need external evidence before comparing methods.",
  "observation_summary": "Found 5 papers from 2024-2025."
}
```

## Minimal Implementation

```python
def react(task, model, tools, max_steps=6):
    trace = []
    observations = []

    for step in range(max_steps):
        prompt = build_prompt(task, tools, observations)
        decision = model.generate_json(prompt)

        if decision["type"] == "final":
            return {
                "answer": decision["answer"],
                "trace": trace,
                "status": "completed",
            }

        tool_name = decision["tool"]
        if tool_name not in tools:
            obs = {"ok": False, "error": "unknown_tool"}
        else:
            args = decision.get("args", {})
            tool = tools[tool_name]
            obs = tool(**args)

        observations.append(obs)
        trace.append({
            "step": step + 1,
            "tool": tool_name,
            "args": decision.get("args", {}),
            "observation": summarize(obs),
        })

    return {
        "answer": None,
        "trace": trace,
        "status": "max_steps_exceeded",
    }
```

## Prompt Structure

```text
You are an agent that solves the task by calling tools.

Rules:
- Use only the listed tools.
- Stop when enough evidence is collected.
- If evidence is missing, say what is missing.
- Never fabricate tool results.

Task:
{task}

Tools:
{tool_cards}

Previous observations:
{observations}

Return JSON:
{
  "type": "tool_call | final",
  "tool": "tool name or null",
  "args": {},
  "answer": "final answer or null",
  "reason_summary": "short auditable reason"
}
```

## Tool Card is Crucial

ReAct failures are often not due to the model's inability to reason, but rather to poor tool descriptions. Each tool should at least clearly specify:

- When to use it.
- When not to use it.
- Input schema.
- Output schema.
- Error types.
- Permission level.
- Examples.

For reference: [Tool Card Template](../../examples/tool-card-template.md).

## Common Failure Patterns

| Failure | Phenomenon | Fix |
|:---|:---|:---|
| Infinite Loop | Continuously searching or repeatedly clicking | Maximum steps, repeat action detection |
| Incorrect Tool Selection | Should query the database but searches the web | Add Use When / Do Not Use to tool descriptions |
| Overlong Observations | Tool returns overwhelm key information | Tool layer pagination, summarization, truncation |
| Premature Final | Answers without sufficient evidence | Evidence gate, citation check |
| Hallucination of Tool Results | Claims to have found results without calling the tool | Trace forces reference to observation |
| High-Risk Actions | Automatic payment, deletion, submission | Permission tier + human-in-the-loop |

## ReAct vs Plan-and-Execute

| Pattern | Suitable For | Risks |
|:---|:---|:---|
| ReAct | Short tasks, information lookup, fast tool feedback | Prone to local greed and loops |
| Plan-and-Execute | Long tasks, clear steps but need adjustments | Initial plan may become outdated |
| Reflection | Tasks requiring review and correction | Reflection may also hallucinate |
| Graph Workflow | Clear state branches, need for recovery | Higher design cost |

## Evaluating ReAct Agents

At least record:

- Task success rate.
- Average number of steps.
- Tool call success rate.
- Number of repeated actions.
- Evidence citation accuracy.
- High-risk action interception rate.
- Cost and latency.

## Interview Expression

> I would consider ReAct as the basic pattern of the Agent loop, but I wouldn't rely solely on prompts. In engineering implementations, I would add a tool registry, structured output, maximum steps, repeat action detection, permission verification, and traces. For business processes that require stability, I would prioritize using graph/workflow to handle deterministic steps, and only use ReAct at open decision points.

## Further Reading

- [ReAct: Synergizing Reasoning and Acting in Language Models](https://arxiv.org/abs/2210.03629)
- [Anthropic: Building effective agents](https://www.anthropic.com/engineering/building-effective-agents)
- [LangGraph](https://github.com/langchain-ai/langgraph)
- [OpenAI Swarm](https://github.com/openai/swarm)