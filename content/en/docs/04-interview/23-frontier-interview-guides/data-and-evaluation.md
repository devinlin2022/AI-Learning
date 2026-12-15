---
type: Career Guide
status: Published
level: Advanced
topic:
  - Interview & Job Search
  - Evaluation
---
# Data and Evaluation Interview Guide

> Data determines what the system has seen, and evaluation determines what the team believes. Both must be designed together, otherwise it is easy to optimize a score that does not represent the true objective.

---

## 📌 Objectives of This Section

- Derive a capability tree, data requirements, and metric system from business objectives.
- Explain data collection, admission, cleaning, deduplication, labeling, splitting, and version governance.
- Design a layered evaluation covering models, RAG, Agents, business, and security.
- Identify data leakage, evaluation pollution, LLM judge bias, and Goodhart risks.

## 💡 Key Concepts

### Data Loop

```text
Business Objective → Capability / Risk Tree → Data Specification → Collection and Admission
        → Cleaning and Labeling → Splitting and Versioning → Training / Retrieval / Evaluation
        → Online Observation → Failure Attribution → Targeted Data Augmentation
```

Data quality is not a single score. At least the following aspects should be considered separately: correctness, completeness, consistency, timeliness, diversity, difficulty, representativeness, compliance, and traceability.

### Layered Evaluation

| Level | What It Answers | Examples |
|:---|:---|:---|
| Component | Whether a single module is functioning correctly | Retrieval Recall@k, tool parameter validity rate |
| Trajectory | Whether the process is reasonable | Invalid steps, retry rate, key step coverage |
| Task | Whether the final goal is achieved | Exact match, test pass rate, task success rate |
| System | Whether it is stable and efficient | Latency, cost, availability, recovery rate |
| Business | Whether it creates value | Resolution rate, conversion, labor savings, satisfaction |
| Security | Whether it is controllable | Over-privilege rate, injection success rate, irreversible errors |

A single "correct answer rate" cannot fully cover an Agent: it may appear to give correct answers but use the wrong tools, leak privacy, incur high costs, or produce irreversible side effects.

## 🔍 In-Depth Understanding

### 1. Start from the Capability Tree, Not Existing Data

First, define the real tasks and failure costs, then break them down into a capability / risk tree, and finally decide what data is needed. Starting directly from "what data we have" can easily lead to a large but misaligned dataset.

It is recommended to save for each sample: source, license / usage boundaries, time, task type, difficulty, quality score, labeler, disputes, version, deduplication cluster, PII status, and split归属.

### 2. Splitting and Pollution

- **Random Splitting** may distribute samples from the same template, repository, or near duplicates into both training and testing.
- **Entity Splitting** isolates by user, document, repository, or company, which better tests generalization.
- **Time Splitting** evaluates real changes after deployment using future tasks.
- **Capability Splitting** retains unseen combinations to test generalization of combinations.

Pollution checks should not only involve string deduplication. Consider normalization, near duplicates, semantic similarity, template reuse, answer leakage, and exposure of benchmark questions in public corpora.

### 3. How to Use LLM-as-a-Judge

Suitable for: open-ended text quality, style, multi-dimensional rubrics, tasks requiring semantic judgment.

Should not be solely responsible for: results that can be precisely verified by code or database, high-risk decisions, comparisons with strong position / length / self-preference biases.

Basic protection:

- Clearly define the rubric and unacceptable conditions.
- Use blind evaluation, hiding the identity of the model and solution.
- Randomly swap the order of candidates to check position bias.
- Calibrate with human gold standards, report consistency rather than just judge scores.
- Save judge prompts, model versions, sampling parameters, and original reasons.
- Use rules, execution results, or multiple judges for cross-validation on key conclusions.

### 4. From Offline to Online

```text
Static Set → Trace Replay → Shadow Traffic → Small Traffic Canary → A/B → Full Monitoring
```

Each step should have admission / exit criteria. An improvement in offline scores does not guarantee online value: input distribution, user behavior, caching, tool failures, and feedback delays can all change the results.

## 🎯 How to Test in Interviews

### High-Frequency Must-Answer Questions

1. **How to design a dataset from business objectives?**
   - Answer Axis: Objective and Loss → Capability / Risk Tree → Sample Specification → Coverage Matrix → Acceptance.

2. **Does high-quality data equal manually labeled data?**
   - Answer Axis: Task-relevant, correct, diverse, traceable; a combination of human, rule, model, and execution feedback.

3. **How to handle deduplication and prevent pollution?**
   - Answer Axis: Normalization, hashing, near duplicates, semantic clusters, entity / time isolation, answer leakage audit.

4. **How to split training / validation / testing?**
   - Answer Axis: Risks of random splitting, splitting by entity, time, template, and capability.

5. **What should an Agent be evaluated on?**
   - Answer Axis: Six layers of component, process, result, system, business, and security.

6. **What biases does an LLM judge have?**
   - Answer Axis: Position, length, wording, self-preference, knowledge blind spots, version drift, and prompt sensitivity.

7. **How to evaluate RAG?**
   - Answer Axis: Retrieval coverage and ranking, context relevance, answer correctness, faithfulness, citations, latency, and cost.

8. **If offline performance improves but online performance declines, what should be checked first?**
   - Answer Axis: Distribution and scope, system changes, caching / routing, interaction feedback, slicing, and guardrails.

### Deep Dive and Design Questions

9. If two labelers have a very low agreement rate, does it indicate a poor rubric or an inherently ambiguous task? How to distinguish?
10. Is a higher proportion of synthetic data always better? How to detect mode collapse and model self-indulgence?
11. How to construct hard negatives to avoid only improving scores on easy samples?
12. If a benchmark has been widely trained on, what value does it still have?
13. If online feedback is only likes / dislikes, how to handle selection bias and delayed feedback?
14. How to perform regression testing and fault localization for a prompt update?
15. In a multi-turn Agent, how to attribute failures to the model, tools, retrieval, Harness, or environment?
16. If metrics improve but user value remains unchanged, how to check if the proxy metrics are distorted?
17. How to design an evaluation set that does not become outdated as the system iterates?
18. In high-risk tasks, which is more important: average score or the worst slice? Why?

## 🧪 A Reusable Eval Spec

```markdown
## Objectives and Decisions
- What release / selection decisions does this evaluation support?

## Task and User Distribution
- Task types, difficulty, language, source, time range

## Capability and Risk Matrix
- Normal capabilities, boundary conditions, adversarial and security slices

## Metrics
- Primary metrics, guardrail metrics, cost metrics, statistical scope

## Judges
- Rules / execution / human / LLM judge, and calibration results

## Data Governance
- Licenses, PII, deduplication, pollution, versions, and lineage

## Pass Criteria
- Overall, key slices, significance, maximum acceptable regression

## Failure Analysis
- Classification system, sample display, responsible modules, and repair priority
```

## ✅ Project Evidence and Self-Check

- [ ] My data sources, licenses, PII, and versions are traceable.
- [ ] The test set is isolated from the training set based on real leakage boundaries.
- [ ] Metrics directly support a product or release decision.
- [ ] I report key slices and the worst groups, not just the mean.
- [ ] LLM judge has been calibrated with human or executable gold standards.
- [ ] I can display at least 10 failure samples and their classification statistics.
- [ ] Evaluation can fix the model, prompt, tools, and environment versions and reproduce results.

## 📚 Further Reading

- [Agent Evaluation Playbook](../18-agent-interview-playbooks/agent-evaluation-playbook.md)
- [Data Synthesis Playbook](../18-agent-interview-playbooks/data-synthesis-playbook.md)
- [Model Evaluation Question Bank](../13-model-evaluation.md)
- [Complete Guide to Agent Evaluation Harness](../../02-tech-stack/26-agent-evaluation-harness-guide.md)
- [Multimodal RAG Evaluation Checklist](../../03-practice/07-multimodal-rag-evaluation-checklist.md)