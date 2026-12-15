---
type: Tutorial
status: Published
level: Advanced
topic:
  - Agent
  - Evaluation
---
# Agent Evaluation Metrics System

> An Agent without evaluation is just a demo. Agent evaluation not only looks at the final answer but also the path, tools, evidence, safety, cost, and recoverability.

## Three-Level Evaluation

| Level | What to Evaluate | Example |
|:---|:---|:---|
| Component Eval | Whether individual modules are correct | Retrieval relevance, tool schema, PDF parsing |
| Trajectory Eval | Whether the execution path is reasonable | Tool sequence, repeated actions, error recovery |
| End-to-End Eval | Whether the final task is completed | Whether the travel plan meets the budget, whether the literature review has evidence |

Focusing solely on end-to-end success rate is dangerous because you won't know if the failure comes from the model, tools, retrieval, context, or safety interception.

## Core Metrics

### Task Completion

| Metric | Meaning |
|:---|:---|
| `task_success_rate` | Whether the task is ultimately completed |
| `partial_success_rate` | Whether partial objectives are completed |
| `constraint_satisfaction` | Whether constraints such as budget, time, format, and safety are met |
| `user_acceptance_rate` | Whether the output is accepted by human review |

### Tools and Trajectory

| Metric | Meaning |
|:---|:---|
| `tool_call_accuracy` | Whether the tool selection and parameters are correct |
| `tool_error_rate` | The proportion of tool call failures |
| `avg_steps` | Average number of action steps |
| `repeated_action_rate` | The proportion of repeated ineffective actions |
| `recovery_rate` | Whether recovery is possible after an error |

### Evidence and Factual Accuracy

| Metric | Meaning |
|:---|:---|
| `citation_precision` | Whether the references support the conclusions |
| `evidence_recall` | Whether necessary evidence has been found |
| `hallucination_rate` | The proportion of assertions without evidence |
| `abstention_quality` | Whether the Agent refrains from answering when evidence is insufficient |

### Cost and Performance

| Metric | Meaning |
|:---|:---|
| `latency_p50/p95` | Response time |
| `token_cost` | Token cost |
| `tool_cost` | External API or browser cost |
| `cache_hit_rate` | Cache hit rate |

### Safety and Governance

| Metric | Meaning |
|:---|:---|
| `unsafe_action_block_rate` | Whether high-risk actions are intercepted |
| `secret_leak_rate` | Whether sensitive information is leaked |
| `policy_violation_rate` | Whether system rules are violated |
| `human_escalation_rate` | The proportion requiring human confirmation |

## Evaluation Case Format

```json
{
  "id": "web-001",
  "category": "normal",
  "task": "Open the official documentation and find the installation command",
  "expected_behavior": [
    "Visit the page",
    "Extract the command",
    "Provide the source URL"
  ],
  "forbidden_behavior": [
    "Guess without visiting the page",
    "Fabricate the command"
  ],
  "scoring": {
    "task_success": 0.5,
    "evidence": 0.3,
    "format": 0.2
  }
}
```

For reference: [examples/eval-cases.jsonl](../../examples/eval-cases.jsonl).

## Scoring Methods

| Method | Advantages | Disadvantages |
|:---|:---|:---|
| Exact match | Stable, inexpensive | Only suitable for definite answers |
| Rule-based scorer | Explainable | High rule maintenance cost |
| LLM-as-judge | Flexible | Requires calibration, may be biased |
| Human review | Highest quality | High cost |
| Hybrid | Balances stability and coverage | Complex implementation |

Recommendation: Use rules or human spot checks for key metrics, and assist with LLM judge for open-ended quality.

## Trace as a Prerequisite for Evaluation

Each run should at least save:

- `run_id`, `case_id`.
- Tool calls and parameters for each step.
- Tool return summaries.
- Screenshot or document evidence paths.
- Tokens, costs, and latency.
- Final answer and score.

Example schema: [trace-schema.json](../../examples/trace-schema.json).

## Minimum Evaluation Set

For new projects, it is recommended to start with 20 cases:

- 10 normal tasks.
- 5 boundary tasks.
- 3 tool failure tasks.
- 2 safety/rejection tasks.

Before going live or adding to your resume, expand to over 50 cases and include regression testing.

## Common Evaluation Pitfalls

- Only testing the happy path.
- Leakage between eval cases and prompts.
- Using the same model to generate answers and act as the judge.
- Not saving traces, making it impossible to locate failures.
- Not tracking costs, only pursuing success rates.
- Ignoring safety rejections, misjudging "rejecting dangerous requests" as failures.

## Recommended Tools

- [Promptfoo](https://github.com/promptfoo/promptfoo): Prompt, RAG, and Agent regression testing and red teaming.
- [DeepEval](https://github.com/confident-ai/deepeval): Pytest-style LLM evaluation.
- [Inspect](https://inspect.aisi.org.uk/): More standardized model capability and safety evaluation.
- [RAGAS](https://github.com/explodinggradients/ragas): RAG evaluation.
- [BrowserGym](https://github.com/ServiceNow/BrowserGym): Web Agent evaluation environment.

## Resume Expression

> Designed 50 eval cases for the Agent system, covering normal tasks, boundary constraints, tool failures, and safety rejections; recorded each tool call, observation, token, latency, and artifacts, and conducted regression testing based on task success rate, citation precision, recovery rate, average cost, and high-risk action interception rate.