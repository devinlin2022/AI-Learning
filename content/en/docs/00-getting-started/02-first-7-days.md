---
type: Tutorial
status: Published
level: Beginner
topic:
  - Agent
---
# First 7 Days: 7-Day Learning Plan

> This is not a "collect 100 links" plan, but an execution checklist to build the minimal Agent project framework within a week.

## Day 1: Establish Boundaries

**Learning Objectives**: Distinguish between chatbot, workflow, agent, and multi-agent.

**Reading**:

- [Agent Learning Map](./01-agent-map.md)
- [Anthropic: Building effective agents](https://www.anthropic.com/engineering/building-effective-agents)

**Output**:

- Write a one-page note: Why your target project needs an Agent rather than a regular workflow.
- Draw the minimal process: input, tools, output, failure boundaries.

## Day 2: Handwrite the Minimal Agent Loop

**Learning Objectives**: Understand observe -> think -> act -> observe.

**Tasks**:

- Connect to only 2 tools: `search_notes(query)`, `write_summary(text)`.
- Limit to a maximum of 5 steps.
- Write each step into a JSONL trace: `step`, `thought_summary`, `tool`, `args`, `observation`, `cost_estimate`.

**Acceptance**:

- Can handle 5 fixed tasks.
- Does not crash on errors, returns readable failure reasons.

## Day 3: Tool Design

**Learning Objectives**: Make tools "model-friendly".

**Reading**:

- [Anthropic: Writing effective tools for agents](https://www.anthropic.com/engineering/writing-tools-for-agents)

**Tasks**:

- Supplement each tool with: name, use case, parameter schema, return structure, error codes, examples.
- Add pagination, truncation, retry, and timeout.
- Mark high-risk tools as `requires_confirmation`.

**Acceptance**:

- Tools return only what the model truly needs.
- Error messages guide the next action.

## Day 4: Context Engineering

**Learning Objectives**: Control what enters the model.

**Tasks**:

- Divide the context into 5 layers: system, task, memory, retrieved evidence, recent trace.
- Create a context builder that outputs structured content for each layer.
- For long tool results, retain only summaries and traceable references.

**Acceptance**:

- The prompt structure remains stable when the same task is run repeatedly.
- Do not directly feed complete logs, complete web pages, or complete PDFs into the model.

## Day 5: Evaluation Set

**Learning Objectives**: Transition from "feels usable" to "measurable".

**Tasks**:

- Write 20 eval cases: 10 normal tasks, 5 boundary tasks, 5 safety/failure tasks.
- Each case includes: input, expected behavior, prohibited behavior, scoring method.
- Record pass rate, average steps, failure reasons, and manual repair suggestions.

**Optional Tools**:

- [Promptfoo](https://github.com/promptfoo/promptfoo): Suitable for prompt, RAG, and agent regression testing and red team testing.
- [DeepEval](https://github.com/confident-ai/deepeval): Suitable for pytest-style LLM/Agent unit testing.
- [Inspect](https://inspect.aisi.org.uk/): Suitable for more serious model capability and safety evaluations.

## Day 6: Project Packaging

**Learning Objectives**: Make it cloneable, runnable, and understandable by others.

**Tasks**:

- Write `README.md`: Project goals, architecture, installation, execution, testing, limitations.
- Write `eval_report.md`: Evaluation data, failure types, improvement plans.
- Write `demo_script.md`: How to demonstrate during interviews or pitches.

**Acceptance**:

- A new machine can run the minimal demo following the README.
- Interviewers can see from the README that you did more than just an API wrapper.

## Day 7: Retrospective and Resume Expression

**Learning Objectives**: Turn the project into a narratable engineering experience.

**Tasks**:

- Conduct a failure attribution: What percentage of failures are due to tool failure, retrieval failure, model misjudgment, insufficient permissions, and context pollution.
- Write a resume bullet point, including architecture, scenario, and metrics.

**Template**:

> Built an Agent system for X scenario, using ReAct loop + tool registry + layered context builder, integrating N external tools and setting up human-in-the-loop for high-risk actions; designed 20 end-to-end eval cases, achieving a task success rate of X%, and reduced average costs by X% through tool result truncation and model routing.

## What to Do After the First Week

- For research direction: Enter the [Paper Agent Project Blueprint](../../projects/01-paper-agent/README.md).
- For life/business direction: Enter the [Travel Agent Project Blueprint](../../projects/02-travel-agent/README.md).
- For browser direction: Enter the [Web Agent Project Blueprint](../../projects/03-web-agent/README.md).
- For data-oriented projects: Enter the [Multimodal RAG Resources](../../resources/multimodal/README.md).