---
type: Career Guide
status: Published
level: Advanced
topic:
  - Interview & Job Search
  - Hands-on Projects
---
# Project Deep Dive: BFS Mainline × DFS Probing

> Project interviews are not just reciting the README. Interviewers will use horizontal coverage to assess whether the project is complete, and then probe vertically along key points to verify authenticity, leadership, judgment, and result credibility.

---

## 📌 Section Objectives

- Use the BFS mainline to fill in the complete chain from project background to post-mortem.
- Use the DFS operator to generate second and third-level probing questions for each key decision.
- Establish a narrative, evidence, and attribution for the numbers on your resume.
- Prepare four levels of expression: 30 seconds, 2 minutes, 5 minutes, and 15 minutes.

## 💡 Interviewer's Hidden Scoring Sheet

| Dimension | What Interviewers Are Assessing | Low Score Signals |
|:---|:---|:---|
| Authenticity | Whether the project, issues, and numbers are real | Only perfect results, no details or failures |
| Leadership | Which judgments and implementations were done by you | Always saying "we," unable to clearly state your own decisions |
| Judgment | Whether you compared solutions and understood the trade-offs | "Because everyone uses it" "The framework is convenient" |
| Technical Depth | Whether you can drill down from modules to mechanisms and boundaries | Only listing tool names, unable to draw data/state flows |
| Closure Capability | Whether you defined metrics, experiments, and post-launch feedback | Only saying "the results were good," no metrics or baselines |
| Communication Efficiency | Whether you can control the information density according to the interviewer's needs | Memorizing scripts, going off-topic, explaining all details at once |

## 🔍 BFS: Complete Project Mainline

Prepare the project in eleven layers from L0 to L10. BFS does not require you to cover everything in one go but ensures that you have content for any layer that is probed.

### L0. One-sentence Positioning

```text
I solved a [high-cost problem] for [who] in [what scenario], responsible for [personal scope], and ultimately verified the [result] using [metrics].
```

Avoid using the technology stack as positioning. For example, "This is a LangGraph + Milvus project" does not explain the user, problem, and value.

### L1. Background and Problem

- Who is the user, and what was the original process?
- Where does the pain point occur, and how frequent and significant is the loss?
- Why is it being done now? What would happen if it wasn't done?
- Is it a real need, a course assignment, or a personal validation? Be honest about the boundaries.

### L2. Goals, Metrics, and Constraints

- What are the primary metrics, guardrail metrics, and cost metrics?
- What constraints are there on data volume, latency, budget, privacy, and launch time?
- How was "success" defined before the project started?

### L3. Solution Space and Selection

Prepare at least three candidates: the simplest baseline, the actual solution, and a more complex but unselected solution.

| Solution | Quality | Latency / Cost | Engineering Complexity | Risk | Conclusion |
|:---|:---:|:---:|:---:|:---|:---|
| Simple Baseline |  |  |  |  |  |
| Actual Solution |  |  |  |  |  |
| More Complex Solution |  |  |  |  |  |

### L4. Architecture and Core Path

An architecture diagram should at least label: input, state, key components, external dependencies, storage, output, evaluation, exception branches, and human intervention. Walking through a real request step-by-step is more valuable than drawing ten boxes.

### L5. Implementation Details and Personal Contributions

- Which modules did you write, and which interfaces did you design?
- Which key judgment did you propose and drive?
- What was the biggest technical challenge, how long did it take, and how was it resolved?
- Which tasks were completed by colleagues, open-source frameworks, or models?

### L6. Collaboration, Scheduling, and Risk

- How did you break down tasks, define dependencies, and set acceptance criteria?
- Which risk was exposed earliest, and how did you adjust the plan?
- How did you make decisions with data or small experiments when conflicts arose?

### L7. Testing and Quality

- What does unit testing, integration testing, end-to-end testing, and offline evaluation cover?
- How was the test set constructed, split, and protected from leakage?
- Which failures cannot be automatically verified and require human or shadow traffic?

### L8. Launch, Monitoring, and Mitigation

- How are canary releases, rollbacks, timeouts, retries, idempotency, and degradation handled?
- Which dashboards and alerts do you monitor?
- Which actions must be manually confirmed?
- If the project has not been launched, clearly state "offline prototype" and explain what is still missing for launch.

### L9. Results and Attribution

Any number should be answered with:

```text
Metric Definition → Data Range → Control Group → Test Environment
        → Results and Fluctuations → Attribution / Ablation → Business Significance
```

Overall improvement does not mean improvement for every group. Prepare key slices, the worst group, and cost changes.

### L10. Post-mortem and Next Steps

- Which assumption was disproven by the facts?
- What technical debt, applicability boundaries, and residual risks are there?
- If you had one more week, ten times the traffic, or half the budget, what would you prioritize?
- If you were to redo it, what would you not do?

---

## 🧭 DFS: Six General Probing Operators

Each key term, number, and arrow on the project mainline can be further probed using the following operators.

### 1. WHY-NOT: Why Not Another Solution

```text
Why use vector retrieval instead of BM25 or hybrid retrieval?
Why use an Agent instead of a fixed workflow?
Why fine-tune yourself instead of using a stronger model?
```

Prepare the conditions and trade-offs, not just criticism of alternative solutions.

### 2. SOURCE: Where Do the Numbers Come From

For "accuracy improved by 20%," probe three layers: is 20% relative or absolute, on which dataset, who is the control group, sample size and variance, whether experiments were repeated, and who defined the metrics.

### 3. BOUNDARY: Under What Conditions Does It Fail

Prepare for each component: applicable premises, known failure modes, detection methods, fallbacks, and unacceptable risks.

### 4. SCALE: What Happens at Scale

Increase data, QPS, context, tenant count, tool count, or model size by ten times, then discuss capacity, latency, scheduling, cost, and failure domains.

### 5. DECOMPOSE: How to Attribute Gains

Use ablation, phased rollouts, or slice experiments to break down: was the improvement due to the model, data, retrieval, prompt, cache, or engineering changes?

### 6. REDO: What Would You Do Differently

People who have truly worked on projects can usually point out incorrect assumptions, underestimated costs, and better sequences. Avoid generic answers like "I would continue to optimize performance."

### 7. OWNER: Additional Authenticity Check

Clearly state "I decided / I implemented / I verified / Team provided / Framework handled." Being honest about the scope of your contributions is more credible than claiming the entire team's achievements as your own.

## 🧩 How to Probe Six Types of Nodes

| Node | First Level | Second Level | Third Level |
|:---|:---|:---|:---|
| Component | What does it do? | Why choose it? | Failure modes, alternatives, and scale boundaries? |
| Connection | How does data flow? | Format, timing, retries? | Consistency, idempotency, and fault propagation? |
| Data | Where does it come from? | How is it cleaned and split? | Bias, permissions, leakage, and drift? |
| Decision | What was chosen? | Candidates and evidence? | Would it still hold if constraints changed? |
| Number | What is the metric? | What are the metrics and baselines? | Variance, significance, and attribution? |
| Event | What happened? | How was it diagnosed and mitigated? | Which mechanism prevents it from happening again? |

## 🎙️ Four Levels of Project Presentation

### 30 Seconds: Establish Positioning

Only mention the user, problem, personal responsibilities, core method, and one result. Avoid module details.

### 2 Minutes: Complete the Loop

Recommended ratio: 15 seconds for background, 20 seconds for goals and constraints, 45 seconds for selection and chain, 20 seconds for personal contributions, 15 seconds for metrics, and 5 seconds for post-mortem.

### 5 Minutes: Demonstrate Judgment

Add to the 2-minute version: solution comparisons, one key implementation, one failure sample, evaluation metrics, and launch risks.

### 15 Minutes: Accept Deep Probing

Do not memorize a 15-minute script. Prepare a project map to let the interviewer choose the direction to probe; return to the mainline after answering a branch.
### Single Follow-up Question Using PREP

```text
Point: State the conclusion first
Reason: Explain the constraints and reasons
Evidence: Provide experimental, numerical, or fault evidence
Point: Reiterate the conclusion and its applicable boundaries
```

## 🎯 Frequent Follow-up Questions

1. Introduce the project in one sentence and in two minutes.
2. Why does this problem require an Agent rather than a Workflow or conventional RAG?
3. What are the three candidate solutions, and why was the final choice made?
4. What was your most critical technical decision?
5. What was the hardest bug to reproduce in the project?
6. How are the metrics defined, and where does the test set come from?
7. Is this number an absolute improvement or a relative improvement?
8. Which ablation most effectively demonstrates the core solution's effectiveness?
9. What are the three most typical failure cases?
10. How much of the performance is attributed to the model and how much to the system?
11. Where would the system break first if traffic, data, or the number of tools were increased tenfold?
12. If the budget were halved, which modules would you retain and which would you remove?
13. How will the project be rolled out gradually, monitored, degraded, and rolled back?
14. What are the privacy, security, or permission risks?
15. Why not simply switch to a more powerful model?
16. What did the other team members do?
17. If the project has not been launched, how do you justify its effectiveness?
18. Which result did not meet the initial expectations?
19. If you were to redo the project now, how would the order and architecture change?
20. Which three skills does this project demonstrate that make you suitable for the current position?

## 🧪 Three Essential Cards to Fill Out

### Solution Comparison Card

```markdown
- Problem and hard constraints:
- Simple baseline:
- Candidate solutions A / B / C:
- Evaluation dimensions: Quality / Latency / Cost / Risk / Complexity
- Actual choice and key evidence:
- Conditions under which the solution would change:
```

### Metrics Definition Card

```markdown
- Metric name and formula:
- Data range, time, and sample size:
- Baseline / Control group:
- Test environment and model version:
- Mean, variance, or confidence interval:
- Key slices and worst-performing groups:
- Business significance and limitations:
```

### Failure Post-mortem Card

```markdown
- Phenomenon and impact:
- Initial assumptions:
- Investigation order and evidence:
- Root cause:
- Temporary mitigation:
- Permanent fix:
- How monitoring / testing prevents recurrence:
- Which judgment will change in the future:
```

## ✅ One-page Self-inspection Checklist

- [ ] The one-sentence introduction does not only mention the technology stack.
- [ ] I can draw the input, state, data, exceptions, and human intervention.
- [ ] Each key selection has a baseline and unselected alternatives.
- [ ] Each resume number has a metrics definition card.
- [ ] I can distinguish between personal contributions, team contributions, and framework capabilities.
- [ ] I have prepared three failure samples and a complete post-mortem of an incident.
- [ ] I know the first bottleneck if the scale is increased tenfold.
- [ ] I can honestly explain the parts that have not been launched, verified, or are uncertain.
- [ ] I can adjust the focus based on the algorithm interview, development interview, or HR interview.
- [ ] I have practiced four levels of expression and can return to the main thread after a follow-up question.

## 📚 Extended Reading

- [AI Agent Project Storytelling Techniques](../21-storytelling.md)
- [AI Agent Resume Writing Guide](../20-resume-guide.md)
- [STAR Project Storytelling Preparation Manual](../18-agent-interview-playbooks/star-storytelling-playbook.md)
- [Agent Projects to Include in Your Resume](../../03-practice/05-ship-agent-project.md)