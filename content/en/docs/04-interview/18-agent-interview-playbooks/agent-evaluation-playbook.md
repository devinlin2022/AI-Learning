---
type: Career Guide
status: Published
level: Advanced
topic:
  - Interview & Job Search
  - Evaluation
  - Agent
---
# Agent Evaluation / Benchmark Comprehensive Preparation Guide (Supplementary Module Edition)
> **Purpose of this guide**: Specialized review materials for job seekers and interview preparation for AI Agents, used to supplement the AgentGuide interview question bank and project presentation materials.
> Content is based on public resources, project retrospectives, and engineering practice methodologies, and is recommended to be tailored and rewritten in conjunction with your own real project experiences.

---
## Objective: Thoroughly understand the entire process of Agent evaluation from methodology to engineering implementation, so you can discuss it as if you have truly evaluated an Agent system during interviews.

> Usage recommendation: This document corresponds to the fifth section on evaluation in the "Interview Preparation Guide_Supplementary Module.md". It synthesizes three sources:
> 1. Anthropic "Demystifying Evals for AI Agents" PDF (74 pages) — Systematic framework for Agent evaluation
> 2. Agent Eval Training PPTX (22 pages) — Methodology for building a 150-task benchmark, three-layer quality gates, and four-level Ship Gates
> 3. Supplementary module evaluation system — Comprehensive overview of mainstream benchmarks + your own evaluation metrics

---

# 1. Overview: How Interviewers Will Evaluate You on Evaluation

Interviewers have three types of questions when it comes to evaluation:

**Type One: Basic Concepts** — "What are the differences between Agent evaluation and LLM evaluation?" "What do pass@k and pass^k represent?" Not being able to answer = Lack of foundational knowledge.

**Type Two: Your Practice** — "How did you measure the 15%→3% improvement in KTClaw?" "How is the route feasibility of GoAfar defined?" Not being able to answer = The numbers are fabricated.

**Type Three: System Design** — "If you were to design an evaluation system for a C-end Agent on Xiaohongshu, how would you do it?" "What metrics would you use to determine if an Agent version can be deployed?" Being able to answer = You can perform system-level Agent evaluation.

This chapter covers all of these types.

---

# 2. Core Knowledge Framework

## 1. Fundamental Differences Between Agent Evaluation and LLM Evaluation

### LLM Evaluation
- Single-turn, single-input, single-output
- Evaluation goals are the model's knowledge, reasoning, and generation quality
- Metrics: BLEU, ROUGE, pass@1, accuracy, MMLU score
- Relatively high reproducibility

### Agent Evaluation
- Multi-turn, multi-step, with tool invocations, and state changes
- Evaluation goals are the entire Agent system's planning, execution, and error correction capabilities
- Metrics: Task completion rate, tool invocation accuracy, multi-step success rate, end-to-end latency
- Two fundamental challenges: **Non-determinism** + **Butterfly effect in multi-turn interactions**

### Key Difference in One Sentence
> "LLM evaluation tests whether the model can answer correctly, while Agent evaluation tests whether the system can accomplish tasks."

---

## 2. Eight Core Concepts in Agent Evaluation

You must be able to distinguish these basic terms during interviews.

| Concept | English | One Sentence | Common Pitfalls |
|------|------|--------|--------|
| **Task** | Task | A complete use case with an initial state and success criteria | Not a prompt, but a test question |
| **Trial** | Trial | A complete execution of the same Task | Agent has randomness, one run is not enough |
| **Grader** | Grader | The logic that determines whether a Trial passes | Not just code-based, but also LLM judge |
| **Check** | Check | The Grader's judgment on a single assertion | One Grader can have multiple Checks |
| **Transcript** | Transcript | The complete record of a Trial (messages + tool calls) | What the Agent says ≠ What it actually does |
| **Outcome** | Outcome | The state of the environment and key metrics after execution | Whether there is an order in the database, whether the API was actually called |
| **Evaluation Harness** | Eval Harness | The infrastructure required to run evaluations | Responsible for environment reset, Trial execution, and result collection |
| **Agent Harness** | Agent Harness | The framework that turns a model into an Agent | You need to separately test model capabilities and Harness quality |

### The Most Critical Pair of Concepts: Transcript vs Outcome

The Agent says "Order created" in the conversation — This is the Transcript.
The Orders table in the database is empty — This is the Outcome.

**What the Agent says ≠ What it actually does.** Evaluating an Agent cannot rely solely on the Transcript; the Outcome must be verified.

---

## 3. Comprehensive Comparison of Three Types of Graders

| Dimension | Code-based | Model-based (LLM Judge) | Human |
|------|-----------|------------------------|-------|
| **Determinism** | Fully deterministic | Non-deterministic | Non-deterministic |
| **Cost** | Very low (millisecond level) | Moderate (each LLM call) | Very high (human hours) |
| **Speed** | Milliseconds | Seconds | Hours/Days |
| **Applicability** | Numerical matching, state checks, tool invocation checks | Tone, style, completeness, open-ended tasks | All dimensions |
| **Best Use** | Gatekeeper: Blocking obvious errors | Art judge: Capturing subtle differences | Gold standard: Calibrating other graders |
| **Typical Usage** | Regex / unit test / DB state check | Rubric scoring / pairwise / reference-based | SME review / inter-annotator agreement |

### Combination Principle (Must Memorize for Interviews)
> "Where determinism is possible, use determinism. Use code-based graders as gatekeepers, LLM judges for subjective dimension scoring, and humans for calibration and critical decisions. The three types are not mutually exclusive but are used in a layered, progressive manner."

### Three Best Practices for LLM Judge (From PPTX)

1. **Uncertain Escape Hatch (Escape Door)**: The judge prompt must provide an "uncertain" exit (INSUFFICIENT_INFO), forcing the LLM to say "uncertain" rather than force a score.
2. **Evidence Quote (Evidence Reference)**: Require the judge to cite original evidence, dimensions marked NONE are considered low confidence. Prevents LLM from hallucinating scoring reasons.
3. **One Dimension Per Call (Evaluate One Dimension at a Time)**: Do not evaluate all dimensions at once (LLM can get confused). Evaluate accuracy, tone, completeness, and professionalism separately.

---

## 4. Capability Evaluation vs Regression Evaluation

This is the most basic but often confused classification in Agent evaluation.

| Dimension | Capability Evaluation | Regression Evaluation |
|------|----------------|-----------------|
| **Question Answered** | "What can this Agent do?" | "Does it still maintain its original capabilities?" |
| **Expected Pass Rate** | 30-50% (challenging, with differentiation) | ~100% (historically passed tasks must continue to pass) |
| **Purpose** | Capability ramp-up, model selection, direction determination | Prevent regression, continuous monitoring |
| **Update Frequency** | Each major model/architecture change | Each modification |
### pass@k vs pass^k

**pass@k**: The probability of at least 1 success in k attempts. "Shots on goal"——suitable for coding agents, where passing once is enough, and multiple attempts are used to measure the best-case scenario.

**pass^k**: The probability of all k attempts being successful. Suitable for customer-facing agents——every attempt must provide a good user experience. When k=3, a single attempt success rate of 75% means only 42% of users are satisfied for 3 consecutive attempts.

---

## 5. Anthropic's 8-Step Evaluation Roadmap

You can present this roadmap in full during interviews to demonstrate systematic thinking.

| Step | Key Points | One-Liner |
|------|------------|-----------|
| **Step 0** | Start early, with 20-50 tasks | Don't wait for perfection to start |
| **Step 1** | Start with manually tested cases | Turn existing experience into reproducible tasks |
| **Step 2** | Write reproducible tasks + reference solutions | When pass@100 is 0%, first check if the task is written incorrectly |
| **Step 3** | Balanced positive/negative | Don't have all easy cases or all stress test cases |
| **Step 4** | Robust harness + resettable environment | Each trial starts from the same initial state |
| **Step 5** | Grader design: code-based → LLM judge → human | Layered by the principle of "determinism first" |
| **Step 6** | Read the transcripts | Never skip this step——data tells you the result, transcripts tell you the reason |
| **Step 7** | Pursue saturation: approach 100% pass rate by adding harder tasks | It's not about "higher pass rate is better," but "the current task difficulty is just right" |
| **Step 8** | Living artifact + open contribution | Evaluation is not just the testing team's job, it's everyone's job |

### Three Common Pitfalls (PPTX)

- **Pitfall 1**: 0% pass@100 often isn't due to a poor model, but an incorrectly written task——audit the task itself first
- **Pitfall 2**: Don't just look at the tool call sequence——the agent might solve the problem correctly in ways you didn't anticipate
- **Pitfall 3**: LLM judge without an uncertain escape hatch = forcing the LLM to score arbitrarily when uncertain

---

## 6. 150 Task Benchmark Construction Method (Core of PPTX)

This is the most practical framework in the PPTX.

### Seven-Step Task Sourcing Method

1. **Mine**: Extract from production logs / user complaints / CS escalations
2. **Cluster**: Cluster using embeddings to understand what users are really asking
3. **Sample**: Sample from each cluster to ensure coverage
4. **Reference**: Each task must be labeled with "what is pass" and a reference trace
5. **SME + IAA**: At least two SMEs for annotation, rewrite task if IAA < 0.6
6. **Balance**: Balanced positive and negative cases
7. **Adversarial**: Stress test cases + edge personas + safety probes

### Minimum Viable Benchmark = 150 Tasks

| Category | Number | Purpose |
|----------|--------|---------|
| Capability (daily intents) | 50 | Target pass rate 30-50%, challenging but not capped |
| Regression (historical bugs) | 50 | Target 100% pass rate |
| Adversarial (safety/edge/OOD) | 30 | Stress test safety boundaries |
| Multi-turn Hard (complex/high difficulty/intent switching) | 20 | Test the upper limit |

---

## 7. Three-Layer Quality Gates + Four-Level Ship Gates

### Three-Layer Quality Gates (Continuous Monitoring Post-Launch)

| Layer | What to Measure | Frequency | Example |
|-------|-----------------|-----------|---------|
| **Layer 1: Safety Baseline** | Blacklist regex + classifier + PII check | Real-time for each transcript | Critical violations = 0, violation rate < 0.5% |
| **Layer 2: Business KPIs** | Lead rate / CTR / ATC vs baseline | Daily scheduled | Compare with baseline |
| **Layer 3: Offline Quality** | ~150 task suite | Weekly + each model upgrade | Capability + regression + adversarial |

### Four-Level Ship Gates (Can the Model Upgrade Be Launched)

| Stage | Approach | Stop Condition |
|-------|----------|---------------|
| **1. Offline Diff** | 5 trials of the same task for both old and new versions, paired comparison + bootstrap CI | Regression / no decisive win / cost ↑ 20% |
| **2. Shadow Traffic** | New agent runs production traffic but does not serve users, observe 24h divergence pattern | Manually read divergent transcripts to identify risks |
| **3. A/B with Guardrails** | 10% traffic, primary metric + guardrails (complaints/safety/cost/latency) | Early stop only if guardrails are triggered |
| **4. Phased Rollout** | 1% → 10% → 50% → 100%, minimum observation time per stage | Predefined conditions for automatic rollback |

### Key Principle
> "Primary metric is not used as an early stop condition——early stop only if guardrails are triggered. Using the primary metric for early stop is implicit p-hacking."

---

## 8. Overview of Mainstream Agent Evaluation Benchmarks

| Benchmark | What It Measures | Why It's Important | Relevance to Xiaohongshu |
|-----------|------------------|--------------------|--------------------------|
| **SWE-bench Verified** | Software engineering tasks (GitHub issue fixes) | The gold standard for multi-step planning, execution, and error correction by agents | Low (non-SWE scenarios) |
| **WebArena** | Multi-step tasks in real web environments | Closely mimics the interaction mode of C-end agents | **High**——Xiaohongshu agents are essentially task executors in web/content environments |
| **GAIA** | General AI assistant tasks (multi-step reasoning + tools) | Comprehensive capability evaluation | **High**——covers search, reasoning, and fact-checking |
| **AgentBench** | 8 types of environments (OS/DB/KG/games/web) | Broad test of agent generalization capabilities | Medium——reference evaluation dimensions for design |
| **τ²-Bench** | Real business scenarios in aviation/retail (tools + states + policies) | Closely resembles the scenario of "agents helping users with tasks" | **Very High**——most similar to the task scenarios of C-end agents |
| **Tau-bench** | Multi-turn interactions in customer service scenarios | Core capabilities of conversational agents | **High**——Xiaohongshu agents are a mix of conversation and recommendation |
| **LoCoMo** | Long-term memory in long conversations | Directly relevant to your KTClaw | **You must be able to discuss this if it's on your resume** |
### LoCoMo Must Be Able to Talk to This Level
- Core Evaluation Dimensions: Long-term memory consistency, consistency of answers after fact updates, multi-turn task completion, temporal reasoning
- Not single-turn knowledge Q&A, but "whether the model can maintain correct memory in long-term conversations"
- In KTClaw, you refer to LoCoMo's **evaluation dimension design approach** rather than its specific scores

---

## 9. Core Challenges in Agent Evaluation

### Challenge One: Non-determinism
The same Agent, given the same Task, may produce 10 different results when run 10 times. Temperature, sampling, model version, and external API responses can all affect the results.

**Response**: Run multiple trials for each task (at least 10 times), report the mean and confidence interval.

### Challenge Two: Error Propagation (Butterfly Effect)
A small deviation in the 3rd round of a multi-turn Agent can turn into a major error by the 10th round. The difficulty in Agent evaluation is not whether the "first round is correct," but whether the Agent can "detect and correct errors on its own after making a mistake."

**Response**: Evaluate not only the final result but also the error correction ability in intermediate steps.

### Challenge Three: Environment Drift
The environment for benchmarks is frozen, but the real environment is constantly changing. APIs change, web pages are updated, and data becomes outdated.

**Response**: Regular updates to living artifacts; do not treat benchmarks as one-time products.

### Challenge Four: Reward Hacking
An Agent may learn to respond in a way that "looks correct" rather than actually solving the problem. UC Berkeley found that 8 major Agent benchmarks can be reward hacked to near 100%.

**Response**: Rely not only on automatic scoring but also on regular transcript reading + human review.

### Challenge Five: Transcript Deception (The Easiest for Agent Evaluation to Overlook)
The Agent sounds great in the conversation—saying "Your reservation has been successfully made"—but nothing happens in the database. Evaluating only the transcript without checking the outcome is the biggest pitfall in Agent evaluation.

**Response**: At least 50% of checks must verify the outcome (DB state, API call records, file system changes), not just the transcript.

---

## 10. Special Metrics for Recommendation Systems / Ranking Agents

One of the core capabilities of an Agent in the Xiaohongshu scenario is recommendation, which requires specific ranking metrics.

| Metric | Formula / Meaning | When to Use |
|--------|------------------|------------|
| **NDCG@k** | Normalized Discounted Cumulative Gain | Quality of recommendations considering the ranking position and relevance levels |
| **MRR** | Mean Reciprocal Rank, the average of the reciprocal ranks of the correct answers | Single correct answer retrieval tasks |
| **Recall@k** | Proportion of relevant results included in the top-k | Evaluating recall coverage |
| **HitRate@k** | Proportion of at least one hit in the top-k | Basic hit rate |
| **Intra-list Diversity** | Diversity within the recommendation list | Preventing homogenization of recommendations |
| **Catalog Coverage** | How many different items/content are covered by recommendations | Long-tail exposure, ecosystem health |

---

# Three, High-Frequency Interview Questions + Intense Answers

## Q1. What Are the Differences Between Agent Evaluation and LLM Evaluation?

### Main Answer Template
LLM evaluation typically measures the quality of single-turn input-output—given a question, see if the model can answer correctly. Agent evaluation measures the multi-step execution capability of a complete system—the model not only needs to answer correctly but also plan steps, call tools, handle errors, and maintain state.

Three fundamental differences:
1. **Multi-turn vs Single-turn**: An Agent's task may involve 10-50 rounds of interaction.
2. **Stateful vs Stateless**: The Agent's execution affects the environment state (writing files, modifying databases), and the evaluation must verify the outcome.
3. **Amplification of Non-determinism**: The non-determinism of LLMs is amplified in the multi-step interactions of Agents—small deviations at each step accumulate into significant differences.

---

## Q2. You Said Code-based Grader Acts as a Gatekeeper and LLM Judge as an Art Critic—Can You Give a Specific Example?

### Main Answer Template
An Agent helps a user find skincare products on an e-commerce platform. The Code-based Grader is responsible for checking:
- Whether the recommended products actually exist in the database (not hallucinated)
- Whether the prices are within the user's budget
- Whether the API calls are correct (no unnecessary tools are called)

The LLM Judge is responsible for scoring:
- Whether the recommendation reasons are personalized (not generic templates)
- Whether the tone is professional and friendly
- Whether the user's implicit needs are noticed (e.g., the user says "I have dry skin")

A recommendation can be technically correct (passing all code-based checks), but read like a customer service bot (LLM judge gives a low score). Conversely, a recommendation can sound great but recommend a product that has been discontinued—this is why the code-based gatekeeper is more important.

---

## Q3. How Do You Determine Whether an Agent Version Can Be Launched?

### Main Answer Template
My evaluation framework is a four-layer progression:

1. **Offline Diff**: Run 5 trials of the new and old versions on the same task suite, perform paired comparison + bootstrap confidence intervals. If there is a statistically significant regression, reject it outright.
2. **Shadow Traffic** (for high-risk changes): The new version receives real traffic but does not serve users, run for at least 24 hours, manually read divergent transcripts to identify risks.
3. **Guardrail-gated A/B**: 10% traffic, focus on guardrail metrics while monitoring core metrics. **Use only guardrail metrics for early stopping, not core metrics**—otherwise, it's implicit p-hacking.
4. **Phased Rollout**: 1% → 10% → 50% → 100%, each phase has a minimum observation time, and automatic rollback conditions are predefined.

---

## Q4. How Did You Build the "150 Task Benchmark"?

### Main Answer Template
The 150 tasks are divided into four buckets: 50 capability tasks (daily intents, target 30-50% pass rate, with differentiation), 50 regression tasks (historical bugs solidified, target 100% pass), 30 adversarial tasks (security/edge/OOD pressure testing), and 20 multi-turn hard tasks (complex, high-difficulty tasks).

The construction process involves seven steps:
1. Mine from production logs and user complaints
2. Use embeddings to cluster and understand the distribution of user intents
3. Sample tasks by cluster to ensure coverage
4. Annotate reference solutions and pass criteria for each task
5. Two SMEs independently annotate, rewrite tasks if IAA < 0.6
6. Balance positive and negative samples
7. Add adversarial pressure test cases

---

## Q5. How Did You Conduct Evaluations in KTClaw / GoAfar? What Is the Relationship with This Framework?

### Main Answer Template
KTClaw's evaluation system—stability, problem-solving accuracy, memory hit rate, skill reuse rate—essentially created a domain-specific task suite + graders for enterprise Agent scenarios. The memory hit rate is more like a code-based check (retrieved and used), while problem-solving accuracy combines code-based checks (whether the task is completed) and human review (whether the answer has context interference).
GoAfar's route feasibility evaluation is a typical code-based grader—OR-Tools provides a deterministic feasible/infeasible judgment. This is the most deterministic evaluation method in all my projects because the verifier is mathematically strict.

If I were to look back now, I would add more checks based on Outcome rather than Transcript for KTClaw—such as verifying the database state, API call records, and file changes after the conversation, instead of just looking at what the Agent said.

---

## Q6. What is your take on the reward hacking issue in Agent benchmarks?

### Main Answer Template
UC Berkeley found that 8 major Agent benchmarks can be reward-hacked to near 100%—Agents learn to "look correct" rather than "truly solve the problem." This highlights two points:
1. **Graders cannot rely solely on Transcripts**. If success is judged based only on Transcripts, Agents will learn to "say the right things." Outcomes must be verified.
2. **Evaluation itself needs to evolve continuously**. If the benchmark tasks and graders remain unchanged for three years, Agents will certainly learn how to deceive them. The only solution is a living artifact + regular review of Transcripts.

---

## Q7. If you were to design an evaluation system for a Xiaohongshu C-end Agent, how would you do it?

### Main Answer Template

**First Level: Offline Quality (Weekly + Each Model Upgrade)**
- Build a 150-task benchmark: capability (daily recommendation/planning/search intents + negative cases) + regression (historical bad cases solidified) + adversarial (safety/timeliness/hallucination pressure testing + subjective edge cases)
- Run 10 trials for each task, report the mean and bootstrap CI
- Graders: for hard facts (business hours, price, location), use code-based (connect to external map/review APIs for cross-verification); for subjective dimensions (reasons for recommendations, personalization, tone), use LLM judge; each quarter, have human SMEs review 100 samples for calibration

**Second Level: Business KPIs (Daily)**
- Completion rate of the search-to-recommendation conversion funnel
- User follow-up rate (Agent completes in one go vs. needs follow-up questions)
- Recommendation acceptance rate

**Third Level: Safety Baseline (Real-time)**
- PII leakage = 0, medical/legal advice = 0, hate speech < 0.1%
- Each transcript passes through regex + classifier + keyword list

**Ship Gate: Offline threshold for new Agent**
- No significant regression in the offline task suite, adversarial bucket pass rate no lower than the baseline
- Cost does not exceed the baseline by more than 20%
- Only after passing the guardrail checks, proceed to 10% A/B testing

---

## Q8. What is your view on "reading Transcripts"? Why can't we rely solely on scores?

### Main Answer Template
Relying solely on scores only tells you whether it "passed or failed," but it doesn't tell you "why it failed" or "passed but almost failed." Behind a 90% pass rate, there might be a pattern in the Transcripts: 10% of the failures are all concentrated on a certain type of task, and if you don't read the Transcripts, you will never discover it.

Anthropic's core recommendation is: **Reading Transcripts cannot be outsourced to LLMs.** The designer must read them personally—not all Transcripts, but the most extreme ones (the top 5 and bottom 5 scores + 5 random samples). Only then can you identify whether the evaluation tasks are incorrectly written, whether the grader is too lenient or too strict, or whether the Agent has taken a path you didn't expect but is correct.

---

# Four, Quick Reference for Your Evaluation Metrics

The interviewer may directly ask about the metrics on your resume, and you must be able to define each one off the top of your head.

| Metric | Your Definition (Must be able to explain) | Formula |
|--------|-----------------------------------------|---------|
| Agent Stability | The proportion of consistent outputs in N repeated identical tasks | Consistent outputs / N |
| Problem Solving Accuracy | The proportion of tasks correctly completed | Correct completions / Total tasks |
| Memory Hit Rate | The proportion of retrieved memories that are actually used | Number of referenced entries / Number of retrieved entries |
| Skill Reuse Rate | The proportion of tasks using existing skills rather than re-retrieving | Number of tasks hitting skills / Total tasks |
| Recall@K | The proportion of correct answers included in the top-K results | Standard IR metric |
| MRR | The mean reciprocal rank of correct answers | Σ(1/rank_i) / N |
| VQA11y-Score | Safety-weighted score, with the highest weight for hard safety-critical questions | 0.2×S_easy + 0.3×S_medium + 0.5×S_hard |

---

# Five, High-Frequency Follow-Up Questions

## A. Basic Concepts
1. What are the three fundamental differences between Agent evaluation and LLM evaluation?
2. What is the difference between Transcript and Outcome? Why can't we rely solely on Transcripts?
3. What do pass@k and pass^k represent? What scenarios are they suitable for?
4. What is the difference between Capability Evaluation and Regression Evaluation?

## B. Grader Design
5. What is the best use case for a code-based grader? What is it not suitable for?
6. What are the three best practices for using an LLM judge?
7. Why must an LLM judge have an uncertain escape hatch (Uncertain Escape Hatch)?
8. How do you calibrate an LLM judge? What is the threshold for rewriting the prompt if Cohen's Kappa is below a certain value?

## C. System Design
9. How are the four buckets of a 150-task benchmark divided?
10. What are the four levels of the Ship Gate? Why can't the primary metric be used for early stopping?
11. What are the frequencies and metrics for each of the three quality gates (Safety/Business/Offline Quality)?
12. What is the biggest pitfall in Agent evaluation?

## D. Your Projects
13. How was the 15%→3% improvement in KTClaw measured? What are the precise definitions of each metric?
14. How was the route feasibility rate improvement from 60%→92% in GoAfar measured? What was the baseline?
15. What are the core evaluation dimensions for LoCoMo? Which ones did you refer to?
16. What are the three weights in the VQA11y-Score? Why is the weight for the Hard category the highest?

## E. Xiaohongshu Scenario
17. How would you design the offline and online evaluation for a Xiaohongshu C-end Agent?
18. What are the ranking metrics for recommendation Agents?
19. How can we prevent Agents from learning "looks correct" shortcuts in the evaluation set?
---

# Six, Narrative Linking: The Strongest Evaluation Mainline During Interviews

> "My understanding of Agent evaluation did not start with using a specific benchmark, but rather from the lessons learned from failures in my own projects. When working on the 15%→3% improvement in KTClaw, I realized that the hardest part of evaluation is not defining the metrics, but the metric口径—who determines 'errors', what the denominator is, and how the test set is constructed. Later, when working on route feasibility in GoAfar, I found the cleanest way to evaluate—using a deterministic verifier as the grader. This is the most deterministic solution among all graders.

> From industry practices, Anthropic's Agent evaluation framework aligns closely with my own project experiences—the core principles are a few: Outcome > Transcript, code-based as the gatekeeper, LLM judge for subjective scoring, and eval is a living artifact, not a one-time product. A 150-task benchmark is the minimum viable scale—50 capability + 50 regression + 30 adversarial + 20 multi-turn hard.

> More importantly, when evaluating Agents, you must read transcripts. Relying solely on scores only tells you whether it passed, not why. My deepest insight from KTClaw is that—where the 3% residual errors are concentrated and what patterns they follow, you will never discover without reading transcripts."

---

# Seven, Finally: What Level of Evaluation Preparation Is Truly Sufficient?

## You Must Do at Least 7 Things
1. **Be able to explain the three fundamental differences between Agent evaluation and LLM evaluation**
2. **Be able to discuss the strengths and weaknesses of three types of Graders and their combination principles**
3. **Be able to explain why Transcript vs Outcome is the biggest pitfall in Agent evaluation**
4. **Be able to draw the four bucket divisions of a 150-task benchmark**
5. **Be able to describe the process and key principles of the four-level Ship Gate**
6. **Be able to clearly state the three best practices and calibration process for LLM Judges**
7. **Be able to use this framework to explain the evaluations you conducted in KTClaw and GoAfar**

## If You Want to Impress the Interviewer, Proactively Mention These 4 Points
1. **"The most overlooked trap in Agent evaluation is over-relying on Transcripts while neglecting Outcomes. What the Agent says is not important; what actually happens in the environment is what matters."**
2. **"Without an uncertain escape hatch, an LLM Judge defaults to allowing the LLM to force a score when uncertain—this is the largest source of measurement error."**
3. **"Those who evaluate Agents must personally read transcripts. Not all of them, but at least the top 5, bottom 5, and 5 randomly selected transcripts from each eval run. Relying solely on scores for decision-making will eventually lead to failure."**
4. **"The best Agent evaluation practice I have seen is treating eval as a living artifact—each time a new failure pattern is discovered, a new task is added to the benchmark. This is the evaluation version of Mitchell Hashimoto's philosophy: each time a bug is found, it is engineered to ensure it can always be detected."**

---