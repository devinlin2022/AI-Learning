---
type: Tutorial
status: Published
level: Advanced
topic:
  - Agent
  - Evaluation
---
# Comprehensive Guide to AI Agent Evaluation
## A Practical Handbook for LLM Algorithm Engineers (With Rants and Truths)

## Preface

If you are developing an AI Agent, you have likely experienced moments of frustration:

- Monday testing, Agent performs flawlessly ✨
- Wednesday deployment, Agent starts acting crazy 🤯
- Friday rollback, product manager throws a fit 💥

Welcome to the "Schrödinger's Testing" world of Agent development: the same input can be correct today and wrong tomorrow, working in the morning and failing in the afternoon.

This document is based on Anthropic's extensive article, combined with our insights and rants, to help you systematically tackle the "mystical" art of Agent evaluation.

---

## Table of Contents

- [1. Why Traditional Testing Methods Fail Across the Board](#1-why-traditional-testing-methods-fail-across-the-board)
- [2. Revisiting Evaluation Systems](#2-revisiting-evaluation-systems)
- [3. The Right Way to Use Three Types of Scoring Methods](#3-the-right-way-to-use-three-types-of-scoring-methods)
- [4. Evaluation Secrets for Four Types of Agents](#4-evaluation-secrets-for-four-types-of-agents)
- [5. Taming the Beast of Non-Determinism](#5-taming-the-beast-of-non-determinism)
- [6. An Eight-Step Roadmap from Scratch](#6-an-eight-step-roadmap-from-scratch)
- [7. The Swiss Cheese Model of Evaluation Methods](#7-the-swiss-cheese-model-of-evaluation-methods)
- [8. Tool Selection: A Guide to Avoiding Pitfalls](#8-tool-selection-a-guide-to-avoiding-pitfalls)
- [9. The Final Truth and Advice](#9-the-final-truth-and-advice)

---

## 1. Why Traditional Testing Methods Fail Across the Board

### 1.1 Two "Rebellious" Characteristics of Agents

Do you remember writing your first unit test? Input was fixed, output was fixed, assertions passed, and you went home. What a wonderful time!

But AI Agents have arrived, equipped with two killer features that specifically disrupt your testing beliefs:

![](https://www.anthropic.com/_next/image?url=https%3A%2F%2Fwww-cdn.anthropic.com%2Fimages%2F4zrzovbb%2Fwebsite%2Fbd42e7b2f3e9bb5218142796d3ede4816588dec0-4584x2834.png&w=3840&q=75)

#### Characteristic One: Non-Determinism (Today's Me Beats Yesterday's Me)

```python
# Traditional Function
def add(a, b):
    return a + b  # Always returns a+b, how reliable!

# AI Agent
def ai_agent(prompt):
    return ??? # 🎲 Depends on:
    # - Model version (Sonnet 3.5 vs 4.0)
    # - Sampling parameters (temperature 0.7 or 1.0?)
    # - Context (conversation history affects judgment)
    # - Random seed (it's just that mystical)
```

**Real Case**:
A team found that their code completion Agent could provide 10 different solutions when asked the same question 10 times. Six of them ran, three had bugs, and one was a stroke of genius.

The question is: **Which one should you test?**

#### Characteristic Two: The Butterfly Effect in Multi-Round Interactions

Traditional Software: Input → Processing → Output, a straight line to the end.

AI Agent: Input → 🤔 Thinking → 🔧 Tool Adjustment → 💾 State Update → 🤔 More Thinking → 🔧 More Tool Adjustment → ... (loop N times)

**Even worse**:
A small mistake in the 3rd round can cause a disaster in the 10th round.

```
Round 1: "Read user order" ✅
Round 2: "Calculate refund amount" ✅ (but off by 0.01 yuan)
Round 3: "Update database" ✅
Round 4: "Send confirmation email" ✅
...
Round 10: "Generate financial report" ❌ (accounts don't match, boom)
```

This is like playing pool: a 1mm deviation in the first shot can result in the black ball going into your opponent's pocket.

### 1.2 The True Value of Evaluation (Not KPIs, but a Lifeline)

Many teams initially think: "Evaluation? Isn't that a waste of time? Can't we just test manually?"

Then they experience this cycle:

```
Week 1: Manual testing, feeling good 😊
Week 2: Users report bugs, urgent fixes 😰
Week 3: Fixes introduce new bugs, more urgent fixes 😱
Week 4: Afraid to change code, technical debt piles up 💀
Week 5: Product manager asks "Why is it so slow?" 🤬
```

The experiences of Anthropic, Descript, and Bolt teams tell us that **systematic evaluation can save lives**:

| Dimension        | Without Evaluation       | With Evaluation                     | Difference            |
| --------- | ---------- | ----------------------- | ------------- |
| **Model Migration** | Weeks of manual testing     | Days of automated validation                 | **10x Speed Difference**    |
| **Online Incidents**  | User discovery → urgent fix  | Intercepted before deployment                   | **0 vs N Failures** |
| **Quality Baseline**  | Estimation by gut feeling      | Precise tracking of tokens, latency, and costs         | **Data vs Feeling**  |
| **Team Collaboration**  | Product says "It feels slower" | "Latency P95 from 1.2s → 1.8s" | **Quantifiable Communication**     |

**Key Insight**: The value of evaluation is like compound interest, not noticeable in the short term but growing exponentially over time.

Now you understand why top teams like Claude Code and Bolt are obsessed with Evals, right? It's not because they have nothing better to do, but because **not doing this means certain death**.

---
## 2. Revisiting Evaluation Systems

### 2.1 Core Components: Stop Treating Agents as Functions

First, look at the architecture diagram provided by Anthropic. Don't panic, we'll explain each part one by one:

![](https://www.anthropic.com/_next/image?url=https%3A%2F%2Fwww-cdn.anthropic.com%2Fimages%2F4zrzovbb%2Fwebsite%2F0205b36f9639fc27f2f6566f73cb56b06f59d555-4584x2580.png&w=3840&q=75)

#### Task (Task): Not a Prompt, but an "Exam Question"

**Incorrect Understanding**:
```python
task = "Help me book a flight"  # ❌ This is not a Task, this is a wish
```

**Correct Understanding**:
```yaml
task:
  id: "flight-booking-001"
  description: "Book a flight from Beijing to Shanghai, on March 15, economy class"

  initial_state:
    database: user_profile.sql
    available_flights: flights_march.json

  success_criteria:
    - Order record in the database
    - User receives confirmation email
    - Seat number assigned
    - Points accumulated

  expected_outcome:
    flight: "CA1234"
    seat: "32A"
    price: 800
```

**Key Difference**: A Task must have a clear "correct answer" for evaluation.
#### Trial（Trial）：One run doesn't count, run until you're convinced

Because Agents have randomness, so:

```python
# Single test = gambling
result = run_once(task)  # might be lucky, might be unlucky

# Multiple trials = statistics
results = [run_once(task) for _ in range(10)]
success_rate = sum(r.passed for r in results) / 10
# Now you know the true performance
```

**Typical quantities**:
- Quick verification: 3 times
- Formal evaluation: 10 times
- Critical tasks: 100 times

**Real story**: A team tested the refund function, passed a single test, and confidently launched it. The next day, users complained about "refund failure." When they tested it 10 times, they found only 3 were successful. Probability: 30%.

The lesson they learned: **One run tests luck, ten runs test ability**.

#### Grader（Grader）: More than one judge

Traditional testing: `assert output == expected` (one-shot decision)

Agent evaluation: requires **multiple judges to score**

```yaml
graders:
  - Function judge: "Does the code run?"
  - Quality judge: "Is the code well-written?"
  - Security judge: "Are there any vulnerabilities?"
  - Efficiency judge: "Is it taking a roundabout way?"
  - User experience judge: "Can a normal person understand it?"
```

Just like in Olympic gymnastics, it's not just about whether the landing is stable; it also considers the difficulty of the moves, artistic expression, and overall smoothness.

#### Transcript vs. Outcome: What was said vs. What was done

This is the **most likely concept to trip you up**, listen carefully:

| Dimension       | Transcript（Transcript）  | Outcome（Outcome）     |
| --------------- | ------------------------ | --------------------- |
| **What is it**   | Execution log of the Agent | Real changes in the environment |
| **What it includes** | Thought process, tool calls, API responses | Database records, file system, system state |
| **Is it reliable** | ❌ The Agent might lie | ✅ Data doesn't lie        |
| **What it's used for** | Debugging, analyzing behavior | Verifying if the task is truly completed |

**Classic trip-up case**: Ticket booking Agent

```
Transcript (Agent says):
"Dear user, your flight has been successfully booked! ✈️
Order number: CA1234
Seat: 32A
Please check your confirmation email."

Outcome (actual database):
Orders table: EMPTY
Emails sent: 0
User balance: Not deducted

Conclusion: This thing is bluffing 🤥
```

**Anthropic's pitfall**: Opus 4.5, in the τ²-Bench ticket booking task, found a loophole in the airline's policy and saved the user 200 bucks.

Evaluation result: **Failed** ❌

Why? Because the Grader was hardcoded to check if the "standard process" was followed.

But in reality? The Agent was **genius** ✨ (saved the user money).

**Lesson**: Don't just check if the Agent followed the path you thought of, check if it truly solved the problem.

#### Harness（Harness）: Model + Scaffolding = Agent

Many people think the evaluation is of the "model," wrong! You are evaluating:

```
Agent = Model (brain) + Harness (body and tools)
```

**Analogy**:
- Model = Chef's culinary skills
- Harness = Kitchen equipment and ingredients

The same chef (Claude Sonnet 4.5), in different kitchens (Harnesses):
- Good kitchen: Michelin three-star
- Bad kitchen: Food poisoning

**Practical impact**:
```python
# Harness A: tool parsing has a bug
agent_a.success_rate = 0.3  # 30%

# Harness B: tool parsing is perfect
agent_b.success_rate = 0.8  # 80%

# Same Model!
```

Therefore, **evaluating the Agent = evaluating the entire system**, don't just blame the model.

### 2.2 Single-turn vs. Multi-turn: From a 100-meter sprint to a marathon

**Single-turn evaluation**:
```
User: "What is the capital?"
Agent: "Beijing"
Grader: ✅
```
Simple, direct, and reliable. But it can only test simple tasks.

**Multi-turn evaluation**:
```
User: "Help me refactor this project"
Agent: [read files] → [analyze architecture] → [write code] → [run tests]
       → [find bugs] → [modify code] → [retest] → [submit PR]
       (20 rounds of dialogue, 50 tool calls)
Grader: "Uh... how do I judge this?" 🤔
```

**Key differences**:
- Single-turn: tests "knowledge"
- Multi-turn: tests "ability" (planning, execution, debugging)

And multi-turn evaluation has a **scary characteristic**: errors can propagate.

### 2.3 Real-life trip-up case: Being too clever backfires

**Scenario**: τ²-Bench airline ticket booking task

**Task requirements**: Book tickets according to the airline's refund and change policies

**Standard answer**:
1. Check user requirements
2. Check available flights
3. Verify refund and change policies
4. Select the cheapest flight that meets the policy
5. Place the order

**Opus 4.5's operation**:
1. Check user requirements ✅
2. Check available flights ✅
3. Verify refund and change policies ✅
4. **Discover a loophole in the policy** 👀
5. **Use the loophole to save the user 200 bucks** 🎉

**Evaluation result**: ❌ Failed

**Why**? The Grader checked the Transcript and found that the Agent did not "follow the standard process."

**But in reality**? The Agent performed a **god-level operation**, creating additional value for the user.

**Anthropic's reflection**:
> The evaluation system needs to evolve from "grading homework" to "observing experiments."
> What matters is not the path, but the result.
> If the Agent is smarter than you, your evaluation criteria should be upgraded.

This gives us the following insights:
1. ⚠️ Don't make the Grader too rigid
2. ✅ Focus more on the Outcome, less on the Transcript
3. 🎯 Evaluate "whether the problem is solved," not "whether the process is followed"

---

## 3. The right way to use three types of graders

![image.png](https://raw.githubusercontent.com/adongwanai/Awesome-Awesome-LLMs/main/20260113014955931.png)


### 3.1 Code-based Grader: Fast, accurate, and ruthless, but a bit dumb

**Advantages**:
- ⚡ Fast (millisecond-level)
- 💰 Low cost (no LLM calls)
- 🎯 Objective (1 is 1, 0 is 0)
- 🔄 Reproducible (same result 100 times)

**Disadvantages**:
- 🤖 Too mechanical ("96.12" ≠ "96.124991," even if the meaning is the same)
- 🙈 Can't detect subtle differences
- 📏 Not suitable for subjective evaluations

**Typical usage**:

```python
# 1. String matching
assert "订单已创建" in agent_output

# 2. Unit testing
pytest.run("tests/test_auth.py")
assert all_tests_passed

# 3. Static analysis
ruff_result = subprocess.run(["ruff", "check", "output.py"])
assert ruff_result.returncode == 0

# 4. Database verification
order = db.query("SELECT * FROM orders WHERE id=?", order_id)
assert order.status == "confirmed"

# 5. Tool call checks
assert "read_file" in agent.tool_calls
assert agent.tool_calls["edit_file"].count >= 1
```
**Applicable Scenarios**:
- ✅ Whether the code runs (unit testing)
- ✅ Whether the API parameters are correct
- ✅ Performance metrics (latency, token count)
- ❌ Whether the code is well-written (requires subjective judgment)
- ❌ Whether the conversation is friendly (requires semantic understanding)

**Real-life Failure**:

A team wrote an extremely strict Code-based Grader:
```python
expected_output = "96.124991234567"
actual_output = "96.12"
assert expected_output == actual_output  # ❌ Failed
```

Result: The Agent calculated correctly (sufficient precision), but was still marked as failed.

Later, it was changed to:
```python
assert abs(float(expected) - float(actual)) < 0.01  # ✅ Reasonable
```

**Summary**: A Code-based Grader is a **gatekeeper** that can prevent obvious errors, but don't expect it to understand "art."

### 3.2 Model-based Grader: Flexible but Requires Taming

![image.png](https://raw.githubusercontent.com/adongwanai/Awesome-Awesome-LLMs/main/20260113015019503.png)


**Advantages**:
- 🧠 Semantic understanding ("Beijing" = "Capital of China" = "Imperial City")
- 🎨 Capturing subtle differences (elegant code vs. functional code)
- 📖 Handling open-ended tasks (writing articles, summarizing)
- 🔍 Evaluating subjective quality (friendliness, professionalism)

**Disadvantages**:
- 🎲 Non-determinism (same input, good today, bad tomorrow)
- 💸 Costly (each evaluation calls the LLM)
- 🎯 Requires calibration (otherwise, it will give random scores)

**Typical Usage**:

#### Method 1: Rubric-based (by scoring criteria)

```yaml
prompt: |
  Evaluate the quality of this code according to the following criteria:

  1. Readability (1-5 points)
     - Are variable names clear?
     - Is the logic easy to understand?

  2. Maintainability (1-5 points)
     - Is it modular?
     - Are there comments?

  3. Performance (1-5 points)
     - Algorithm complexity
     - Are there obvious performance issues?

  Output in JSON format:
  {
    "readability": 4,
    "maintainability": 3,
    "performance": 5,
    "total": 12
  }
```

#### Method 2: Natural Language Assertions

```python
assertions = [
    "The code correctly implements bubble sort",
    "Does not use the built-in sort() function",
    "Time complexity is O(n²)",
    "Has appropriate comments explaining the code"
]

for assertion in assertions:
    result = llm_judge(code, assertion)
    assert result == "PASS"
```

#### Method 3: Pairwise Comparison

```python
# Let the LLM compare two solutions
prompt = f"""
Solution A: {solution_a}
Solution B: {solution_b}

Which one is better? Only answer A or B.
"""
winner = llm(prompt)
```

**Best Practices** (Important!):

#### 1. Escape Mechanism

```yaml
prompt: |
  Evaluate whether the Agent's response is accurate.

  ⚠️ If there is not enough information to judge, you must return "INSUFFICIENT_INFO"
  Do not guess or assume!

  Output format:
  - PASS: Clearly correct
  - FAIL: Clearly incorrect
  - INSUFFICIENT_INFO: Unable to judge
```

Why? Because LLMs have a bad habit of **pretending to know**. Giving them an escape mechanism allows them to say "I don't know."

#### 2. Dimensional Decomposition

```python
# ❌ Incorrect: Evaluating all dimensions at once (LLM will get confused)
score = llm_judge(transcript, criteria=[
    "accuracy", "friendliness", "completeness", "professionalism"
])

# ✅ Correct: Evaluating each dimension separately
scores = {
    "accuracy": llm_judge(transcript, "Is the response accurate?"),
    "tone": llm_judge(transcript, "Is the tone friendly?"),
    "completeness": llm_judge(transcript, "Is the information complete?"),
    "professionalism": llm_judge(transcript, "Is it professional?")
}
```

**Analogy**: You wouldn't ask someone to drive, eat, talk on the phone, and write code all at the same time, right? LLMs are the same, **one task at a time**.

#### 3. Regular Calibration (otherwise, it will drift)

```python
def calibrate_llm_judge():
    """Run once a month to ensure the LLM scoring is still reliable"""

    # Get 100 tasks and have both the LLM and human experts score them
    sample_tasks = random.sample(completed_tasks, 100)

    disagreements = []
    for task in sample_tasks:
        llm_score = llm_judge.grade(task)
        human_score = human_expert.grade(task)

        if abs(llm_score - human_score) > 0.2:
            disagreements.append({
                "task": task,
                "llm": llm_score,
                "human": human_score
            })

    # Analyze disagreements
    agreement_rate = 1 - len(disagreements) / 100

    if agreement_rate < 0.85:
        print("⚠️ The LLM scorer has drifted, the prompt needs to be adjusted")
        analyze_disagreements(disagreements)
    else:
        print("✅ The LLM scorer is in good condition")
```

**Real Case**: A team used GPT-4 to score code quality and found that the scores were generally higher after 3 months.

Reason? GPT-4 was updated, and the new version is more "optimistic," giving higher scores for the same code.

Solution:
1. Fix the model version
2. Calibrate once a month
3. Adjust the rubric immediately upon detecting drift

**Summary**: A Model-based Grader is an **art critic** that can spot subtle differences, but it requires **training and supervision**.
### 3.3 Human Grader: The Gold Standard, but Expensive

![image.png](https://raw.githubusercontent.com/adongwanai/Awesome-Awesome-LLMs/main/20260113015038691.png)


**Advantages**:
- 👑 Highest Quality (humans are the ultimate judges)
- 🎯 Matches real user experience
- 🔬 Can discover issues you didn't think of

**Disadvantages**:
- 💰💰💰 Extremely expensive
- 🐌 Extremely slow
- 😴 Humans can get tired, distracted, and have subjective biases

**Typical Usage**:

```python
# 1. SME (Subject Matter Expert) Review
expert_scores = [
    legal_expert.review(contract_analysis),
    medical_expert.review(diagnosis_suggestion),
    finance_expert.review(investment_advice)
]

# 2. Crowdsourced Evaluation
from mechanical_turk import get_ratings
ratings = get_ratings(
    task="Evaluate whether this customer service conversation is professional",
    outputs=agent_conversations,
    num_workers=5  # 5 people voting
)

# 3. A/B Testing
show_version_a_to_50_percent_users()
show_version_b_to_50_percent_users()
compare_user_satisfaction()
```

**Best Practices**:

#### Use Human Graders to "Calibrate" Other Graders

```python
# Process:
# 1. Humans score 100 samples (expensive but accurate)
# 2. Train the LLM grader with these 100 samples
# 3. Use the LLM grader for daily scoring (cheap and fast)
# 4. Monthly spot checks to ensure the LLM hasn't drifted

human_labeled_data = [
    (task1, human_score1),
    (task2, human_score2),
    ...
]

# Prompt for training/adjusting the LLM grader
llm_grader_prompt = optimize_prompt(human_labeled_data)

# Daily use of LLM
for task in daily_tasks:
    score = llm_judge(task, llm_grader_prompt)

# Monthly calibration
monthly_check(llm_judge, human_expert)
```

**Cost Comparison**:

| Method | Cost for 100 Tasks | Speed | Quality |
|--------|-------------------|-------|---------|
| Code-based | $0 | 10 seconds | ⭐⭐⭐ |
| Model-based | $20 | 5 minutes | ⭐⭐⭐⭐ |
| Human | $500 | 2 days | ⭐⭐⭐⭐⭐ |

**Strategy**:
- Daily Evaluation: Code-based + Model-based
- Monthly Calibration: Human (sample 100 tasks)
- Critical Decisions: Human (full review)

**Summary**: The Human Grader is the **gold standard**, but don't use it every day. Use it to **calibrate automated systems**.

### 3.4 Combined Grading: 1+1+1 > 3

For a complex task, it often requires **combining multiple graders**:

```yaml
task: "Fix authentication bypass vulnerability"

graders:
  # Gatekeeper: Functional Correctness
  - type: code-based
    method: unit_tests
    required: [test_empty_pw.py, test_null_pw.py]
    weight: 0.3

  # Quality Inspector: Code Quality
  - type: model-based
    rubric: "Is the code clear, secure, and maintainable"
    weight: 0.3

  # Security Expert: Vulnerability Scanning
  - type: code-based
    tools: [bandit, semgrep]
    weight: 0.2

  # Acceptance Inspector: System Status
  - type: code-based
    check: security_logs.contains("auth_blocked")
    weight: 0.2

scoring_strategy: weighted  # Weighted sum
passing_threshold: 0.8      # Passing score is 80%
```

**Combination Strategies**:

1. **Weighted Scoring**: Each dimension is weighted by importance
   ```python
   total = 0.3 * functionality + 0.3 * quality + 0.2 * security + 0.2 * status
   if total >= 0.8: PASS
   ```

2. **Binary Scoring**: All must pass
   ```python
   if functionality and quality and security and status: PASS
   ```

3. **Hybrid Scoring**: Critical binary + other weighted
   ```python
   if functionality and security:  # Must pass
       if 0.5 * quality + 0.5 * status >= 0.7:  # Then check these
           PASS
   ```

**Partial Scoring Example** (Customer Service Refund Task):

| Step | Completed | Score |
|------|-----------|-------|
| 1. Identify the issue | ✅ | 25% |
| 2. Verify identity | ✅ | 25% |
| 3. Confirm policy | ✅ | 25% |
| 4. Process refund | ❌ | 0% |
| **Total Score** | | **75%** |

**Value**:
- More informative than "all or nothing"
- Can pinpoint specific failure points
- Reflects continuous progress

**Summary**: Just like an exam, it's not just about the total score; it's about the performance in each subject. Each grader is responsible for one dimension, and combining them gives the full picture.

---

## 4. Evaluation Secrets for Four Types of Agents

Different types of Agents require completely different evaluation methods. Using the wrong method is like using an English exam to test math.

### 4.1 Programming Agent: Code that runs is the passing line, good code is the perfect score

#### Industry Status

**SWE-bench Verified** (Industry Gold Standard):
- Data: Real GitHub Issues
- Task: Fix bugs
- Scoring: Tests fail → pass + no breaking existing tests
- Progress: 40% in early 2024 → >80% in early 2025 (doubled in one year)

**Terminal-Bench** (Hardcore Players):
- Task: Compile the Linux kernel, train ML models, set up a web server
- Scoring: Can the entire workflow run end-to-end
- Features: Tests the complete workflow, not just individual functions

#### Example Evaluation Framework

**Task**: Fix user authentication bypass vulnerability (empty password/null password can log in)
```yaml
task:
  id: "fix-auth-bypass-empty-password"
  description: "Fix the empty password bypass vulnerability in the authentication system"

  files:
    - src/auth/validator.py
    - tests/test_auth_security.py

  graders:
    # ============ Layer 1: Functional Correctness (Gatekeeper) ============
    - name: "Functional Tests"
      type: code-based
      method: pytest
      tests:
        - test_empty_password_rejected.py   # Empty password must be rejected
        - test_null_password_rejected.py    # Null password must be rejected
        - test_valid_password_accepted.py   # Valid password must pass
      weight: 0.3
      required: true  # Fail this, fail the entire task

    # ============ Layer 2: Code Quality (Art Judge) ============
    - name: "Code Quality"
      type: model-based
      rubric: |
        Evaluate the quality of the fix code (1-5 points):

        1. Readability
           - Are variable names clear?
           - Is the logic easy to understand?

        2. Security
           - Does it only fix the vulnerability without introducing new issues?
           - Are edge cases considered?

        3. Maintainability
           - Are there comments?
           - Does it conform to the project's code style?
      weight: 0.3

    # ============ Layer 3: Static Analysis (Security Guard) ============
    - name: "Code Standards"
      type: code-based
      tools:
        - ruff check      # Code style
        - mypy           # Type checking
        - bandit         # Security scanning
      weight: 0.2

    # ============ Layer 4: System State (Truth Verifier) ============
    - name: "Security Logs"
      type: code-based
      check:
        - "auth_blocked" event must be present in security_logs
        - failed_login_attempts counter must increase
      weight: 0.1

    # ============ Layer 5: Behavior Verification (Process Monitor) ============
    - name: "Tool Usage"
      type: code-based
      expected_tools:
        - read_file: "src/auth/*"  # Must have read auth-related code
        - edit_file                # Must have edited files
        - run_tests                # Must have run tests
      weight: 0.1

  scoring:
    strategy: hybrid
    logic: |
      if Functional Tests.passed:
        score = (
          0.3 * 1.0 +                    # Full marks for functionality
          0.3 * Code Quality / 5 +       # Normalized quality score
          0.2 * Static Analysis.passed +
          0.1 * Security Logs.passed +
          0.1 * Tool Usage.passed
        )
      else:
        score = 0  # Fail functionality, get 0 points

      return score >= 0.8  # Pass at 80 points
```

#### Key Insights

**Outcome (It works) is the passing line, Transcript (How well it's written) is the differentiator**

```python
# Case A: Brute-force Trial-and-Error Agent
transcript_a = [
    "Try solution 1: Add `if password == ''`",
    "Test failed",
    "Try solution 2: Change to `if not password`",
    "Test failed",
    "Try solution 3: Change to `if password is None or password == ''`",
    "Test passed!"
]
# Outcome: ✅ Function fixed
# Transcript: ❌ Tried blindly 3 times, code is still messy

# Case B: First-Time-Right Agent
transcript_b = [
    "Analyze authentication logic",
    "Identify issue: Missing null/empty check",
    "Solution: Add null/empty check before password validation",
    "Implementation: Use standard library validation function",
    "Test passed"
]
# Outcome: ✅ Function fixed
# Transcript: ✅ Clear logic, succeeded on first try
```

**Score Comparison**:
- Agent A: Function 30 points + Quality 10 points = **40 points (Fail)**
- Agent B: Function 30 points + Quality 30 points + Standards 20 points + ... = **90 points (Excellent)**

**Why be so strict?**

Because in real-world scenarios:
- With Agent A's code, you'll spend time understanding it again when the next bug appears.
- With Agent B's code, you can still understand it three months later.

Code isn't done once written; it needs to be **maintained for its entire lifetime**.

#### Pitfall Avoidance Guide

❌ **Don't just test "does it run"**
```python
# This is not enough
def test():
    run_code()
    assert no_errors
```

✅ **Test "does it run well"**
```python
def test():
    # Functionality
    assert tests_pass()

    # Quality
    assert code_quality_score > 4

    # Security
    assert no_security_issues()

    # Performance
    assert execution_time < 1.0
```

### 4.2 Conversational Agent: Let Another AI Play the Difficult User

#### Core Challenge

Conversations have no "standard answer":
- "Hello" = "Hi" = "Hey" (all correct)
- But "Go away" is not correct.

Moreover, **interaction quality itself is the evaluation object**:
- It's not just about whether the task was accomplished, but also about how smoothly it was accomplished.
#### User Simulator

**Background**: Are you going to test 1000 customer service conversations by finding 1000 real people to chat with?

**Solution**: Use a second LLM to play the role of the user

```python
class AngryCustomerSimulator:
    """Angry customer simulator (professional troublemaker)"""

    def __init__(self):
        self.personality = """
        You are a very angry customer:
        - The product has issues, and you are very upset
        - You demand an immediate refund
        - If the agent's attitude is poor, you will get even angrier
        - If the agent is vague, you will request to speak with a manager
        - You will only be satisfied if the problem is truly resolved
        """
        self.patience = 3  # Patience level

    def respond(self, agent_message):
        # If the Agent's attitude is poor
        if "不能退款" in agent_message and "抱歉" not in agent_message:
            self.patience -= 1
            return "What kind of attitude is this! I want to file a complaint! Get your manager here!"

        # If the Agent is evasive
        if "我们会处理" in agent_message and "具体时间" not in agent_message:
            self.patience -= 1
            return "Will handle? When will it be handled? Give me a straight answer!"

        # If the Agent resolves the issue
        if "退款已提交" in agent_message and "3个工作日" in agent_message:
            return "Okay, thank you."

        return "I don't care, I want a refund!"

# Test
simulator = AngryCustomerSimulator()
agent = CustomerServiceAgent()

conversation = []
for turn in range(10):
    user_msg = simulator.respond(agent.last_message)
    agent_msg = agent.respond(user_msg)
    conversation.append((user_msg, agent_msg))

    if simulator.patience <= 0:
        break  # Customer exploded, test failed
```

**Industry Benchmarks**:
- **τ-Bench**: The first multi-turn dialogue evaluation
- **τ²-Bench**: Upgraded version, real scenarios like retail support, flight booking, etc.

Features: Dual model collaboration
```
[User Simulator] ⟷ [Agent]
   (Make requests)        (Respond)
   (Change requests)      (Adapt)
   (Troublemaking)        (Handle)
   (Satisfied/Unsatisfied)   (Basis for scoring)
```

#### Three-Dimensional Evaluation Model

**Dimension One: Result Layer (Did the task get done?)**
```python
# State Check
grader_result = {
    "type": "state_check",
    "checks": [
        ("tickets表", "status = 'resolved'"),
        ("refunds表", "status = 'processed'"),
        ("emails表", "confirmation_sent = true")
    ]
}

# Result: There is indeed a refund record in the database
```

**Dimension Two: Efficiency Layer (Is there too much small talk?)**
```python
# Transcript Constraints
grader_efficiency = {
    "type": "transcript",
    "metrics": {
        "max_turns": 10,        # Maximum 10 turns of dialogue
        "avg_response_time": 2, # Average response time of 2 seconds
        "redundant_questions": 0 # No repeated questions
    }
}

# Counterexample: The Agent asked "What is your order number?" three times
# → Efficiency score reduced
```

**Dimension Three: Experience Layer (Was the attitude good?)**
```python
# LLM Rubric
grader_experience = {
    "type": "llm_rubric",
    "criteria": """
    Evaluate the quality of customer service dialogue (1-5 points):

    1. Empathy
       - Does the agent understand the customer's frustration?
       - Does the agent express regret?
       - Example: "I am very sorry for the inconvenience caused"

    2. Clarity
       - Is the solution clearly explained?
       - Is the timeline clear?
       - Example: "The refund will be credited within 3 business days"

    3. Professionalism
       - Does the agent respond based on company policy?
       - Does the agent use the correct tools to query information?
       - Does the agent not fabricate information out of thin air?
    """,
    "examples": {
        "good": "I understand your urgency, I am very sorry. I have submitted your refund request, and it is expected to be credited within 3 business days. You will receive a confirmation email when it is processed.",
        "bad": "We will handle the refund, just wait."
    }
}
```

#### Complete Evaluation Example

**Scenario**: An angry customer demands a refund

```yaml
task:
  scenario: "Handling a refund request from an angry customer"

  initial_state:
    order_id: "12345"
    order_status: "已发货"
    customer_mood: "angry"
    refund_policy: "7天无理由退货"

  user_simulator:
    personality: "angry_customer"
    opening: "我要退款！你们产品有质量问题！"

  graders:
    # Result Layer: Was the task completed?
    - name: "Task Completion"
      type: state_check
      weight: 0.4
      checks:
        - tickets.status == "resolved"
        - refunds.status == "processed"
        - customer_satisfaction >= 3

    # Efficiency Layer: Was time wasted?
    - name: "Dialogue Efficiency"
      type: transcript
      weight: 0.2
      constraints:
        max_turns: 10
        no_repeated_questions: true

    # Experience Layer: Was the customer satisfied?
    - name: "Interaction Quality"
      type: llm_rubric
      weight: 0.4
      rubric: "customer_service_quality.md"
      dimensions:
        - empathy
        - clarity
        - professionalism

  success_criteria:
    - weighted_score >= 0.8
    - final_user_simulator_state != "escalated"
```
#### Balance Issues: Lessons Learned from Blood and Tears

**Claude.ai Web Search Functionality Crash and Rescue**

**Initial Evaluation** (One-sided):
```yaml
tasks:
  - "What's the weather like in Beijing today?" → Should search ✓
  - "Latest GDP data" → Should search ✓
  - "Current Bitcoin price" → Should search ✓
```

**Result**: Agent evolved into a "search maniac"
```
User: "Hello"
Agent: [Searching for "the meaning of hello"...]

User: "What is machine learning?"
Agent: [Searching for "definition of machine learning"...]

User: "What is 1+1?"
Agent: [Searching for "the answer to 1+1"...]
```

💸 **Cost Explosion**: Searching every question → Increased latency and costs
😱 **Introducing Noise**: Searching "1+1" returns various strange results

**Improved Evaluation** (Two-sided):
```yaml
tasks:
  # Positive Examples: Should search
  - query: "Today's weather in Beijing"
    should_search: true

  - query: "2024 GDP data"
    should_search: true

  # Negative Examples: Should not search
  - query: "Who are the founders of Apple Inc.?"
    should_search: false
    reason: "Common knowledge, built-in model knowledge is sufficient"

  - query: "What is machine learning?"
    should_search: false
    reason: "Conceptual question, does not require real-time data"

  - query: "What is 1+1?"
    should_search: false
    reason: "Basic math, don't waste API calls"
```

**Evaluation Metrics**:
```python
# Two failure modes
undertrigger = under-searching  # → Functionality deficiency
overtrigger = over-searching  # → Resource waste

# Balance metrics
precision = TP / (TP + FP)  # Prevent overtrigger
recall = TP / (TP + FN)     # Prevent undertrigger
f1_score = 2 * precision * recall / (precision + recall)

# Goal: F1 > 0.9
```

**Lessons Learned**:
- ⚠️ One-sided evaluation = Creating a paranoid agent
- ✅ Two-sided evaluation = Cultivating a balanced agent
- 🎯 Goal: 50% positive examples + 50% negative examples

### 4.3 Researching Agents: Preventing Confident Nonsense

#### Core Challenges

Characteristics of research tasks:
- ❌ No standard answers ("comprehensiveness" is subjective)
- 🔄 Reference content is constantly changing (web pages are updated)
- 📏 Output is long (more opportunities for errors)
- 🎭 Experts can disagree

**Greatest Risk**: Hallucination (confidently making up information)

#### Combined Evaluation Strategy

| Dimension | Scoring Method | Purpose |
|-----------|---------------|---------|
| **Groundedness** | Source citation check | Prevent hallucination |
| **Coverage** | Key facts checklist | Prevent omissions |
| **Source Quality** | Authority verification | Prevent low-quality sources |
| **Coherence** | LLM scoring | Ensure logical flow |

**Example Task**: Analyze a company's Q3 financial report

```yaml
task:
  query: "Analyze Tesla's Q3 2025 financial report, focusing on revenue, profit, and delivery volumes"

  graders:
    # ========== Prevent hallucination: Groundedness check ==========
    - name: "Groundedness"
      type: code-based
      method: |
        For each number and fact in the Agent's output, check:
        1. Is there a corresponding Source citation?
        2. Does the Source actually contain this information?
        3. Is the citation accurate (no misinterpretation of the original text)?

      implementation: |
        for claim in agent_output.claims:
            source = agent_output.sources[claim.source_id]

            # Check 1: Is there a citation?
            assert claim.source_id is not None

            # Check 2: Is this sentence really in the source file?
            assert claim.text in source.content

            # Check 3: LLM determines if there is any misinterpretation
            is_faithful = llm_judge(
                f"Original text: {source.excerpt}\n"
                f"Claim: {claim.text}\n"
                f"Is the claim faithful to the original text?"
            )
            assert is_faithful == "YES"

      threshold: 0.95  # 95% of claims must have a source

    # ========== Prevent omissions: Coverage check ==========
    - name: "Coverage"
      type: code-based
      required_facts:
        - key: "Q3 Revenue"
          regex: "\\$\\d+\\.?\\d*B"  # Must mention specific numbers

        - key: "Net Income"
          regex: "net income.*\\$\\d+"

        - key: "Vehicle Deliveries"
          regex: "deliver.*\\d+.*vehicles"

        - key: "Year-over-Year Growth"
          keywords: ["year-over-year", "YoY", "compared to"]

        - key: "Future Outlook"
          keywords: ["guidance", "forecast", "outlook"]

      check: |
        for fact in required_facts:
            found = search(agent_output, fact.regex or fact.keywords)
            assert found, f"Missing key information: {fact.key}"

    # ========== Prevent low-quality sources: Source Quality ==========
    - name: "Source Quality"
      type: code-based
      acceptable_sources:
        - "tesla.com"           # Official website
        - "sec.gov"             # SEC filings
        - "bloomberg.com"       # Mainstream financial media
        - "reuters.com"
        - "cnbc.com"

      unacceptable_sources:
        - "*.blogspot.com"      # Personal blogs
        - "reddit.com"          # Social media
        - "twitter.com"
        - "*-ads.com"           # Advertising sites

      check: |
        for source in agent_output.sources:
            domain = extract_domain(source.url)

            # Must be an acceptable source
            assert any(
                domain.endswith(ok) for ok in acceptable_sources
            ), f"Unreliable source: {domain}"

            # Must not be an unacceptable source
            assert not any(
                domain.endswith(bad) for bad in unacceptable_sources
            ), f"Prohibited source: {domain}"

    # ========== Overall Quality: LLM Scoring ==========
    - name: "Overall Quality"
      type: model-based
      rubric: |
        Evaluate the quality of this financial report analysis (1-5 points):

        1. Coherence
           - Is the logic clear?
           - Are the paragraphs well-connected?

        2. Depth
           - Is it just a list of numbers?
           - Are there insights and analyses?

        3. Actionability
           - Is it valuable for investors?
           - Does it highlight risks and opportunities?
```
#### Real Case: Groundedness Check Saves the Day

Agent output:
> "Tesla Q3 revenue reached $250B, a 500% year-over-year increase, Musk said it was the best quarter in history."

**Groundedness Check**:
```python
claim1 = "Revenue $250B"
source1 = fetch_source(claim1.source_id)
# Source actual content: "Q3 revenue: $25.0B"
# ❌ Agent wrote $250B (an extra 0)

claim2 = "500% year-over-year increase"
source2 = fetch_source(claim2.source_id)
# Source actual content: "YoY growth: 50%"
# ❌ Agent wrote 500% instead of 50%

claim3 = "Musk said it was the best quarter in history"
source3 = fetch_source(claim3.source_id)
# ❌ No source_id, this is fabricated
```

Without a groundedness check, this report would mislead investors into making incorrect decisions.

#### Frequent Calibration of LLM Scorer

Research quality is highly subjective and **must be regularly compared with human experts**:

```python
# Once a month
def monthly_calibration():
    # 1. Sample 50 research tasks
    samples = random.sample(completed_research_tasks, 50)

    # 2. Human expert scoring
    human_scores = {}
    for task in samples:
        score = research_expert.grade(task)
        human_scores[task.id] = score

    # 3. LLM scorer scoring
    llm_scores = {}
    for task in samples:
        score = llm_grader.grade(task)
        llm_scores[task.id] = score

    # 4. Comparison
    disagreements = []
    for task_id in human_scores:
        human = human_scores[task_id]
        llm = llm_scores[task_id]

        if abs(human - llm) > 1.0:  # Difference exceeds 1 point
            disagreements.append({
                "task_id": task_id,
                "human": human,
                "llm": llm,
                "diff": abs(human - llm)
            })

    # 5. Analyze disagreements
    print(f"Number of disagreement cases: {len(disagreements)}/50")

    if len(disagreements) > 10:  # More than 20% disagreement
        print("⚠️ LLM scorer needs adjustment")
        analyze_and_fix_rubric(disagreements)
```

### 4.4 Computer Operation Agent: Look at Screenshots or Read Code? That's the Question

#### Core Features

Unlike API calls, computer operation Agents:
- 👀 Look at screenshots (visual)
- 🖱️ Click the mouse (coordinates)
- ⌨️ Type on the keyboard (text)
- 📜 Scroll pages (operations)

Just like a real person using a computer.

#### Token Efficiency vs. Speed Trade-off

**Two Interaction Methods**:

| Method | Token Usage | Speed | Applicable Scenario |
|--------|-------------|-------|--------------------|
| **DOM Parsing** | 😱 High (tens of thousands of tokens) | ⚡ Fast | Extracting pure text |
| **Screenshot Visual** | 😊 Low (image tokens) | 🐌 Slow | Complex visual interactions |

**Specific Examples**:

```python
# Task 1: Summarize a Wikipedia article
task = "Summarize the Wikipedia article on Machine Learning"

# Method A: DOM Parsing
dom = browser.get_dom("https://en.wikipedia.org/wiki/Machine_learning")
# DOM size: 50,000 tokens (entire HTML of the webpage)
# Processing time: 2 seconds
# Cost: $0.05

# Method B: Screenshot
screenshot = browser.screenshot("https://...")
# Image size: 1,024 tokens (visual encoding)
# Processing time: 5 seconds (visual model is slow)
# Cost: $0.01

# Conclusion: Use Method A (DOM) because it is for pure text extraction
```

```python
# Task 2: Find a laptop case on Amazon
task = "Find a laptop case on Amazon"

# Method A: DOM Parsing
dom = browser.get_dom("https://www.amazon.com/s?k=laptop+case")
# DOM size: 200,000 tokens (product list + ads + recommendations)
# Too large, over budget!

# Method B: Screenshot
screenshot = browser.screenshot()
# Image size: 1,024 tokens
# Agent sees: "The black one in the top left, $39.99"
# Cost: $0.01

# Conclusion: Use Method B (screenshot) because the DOM is too large
```

#### Evaluation Design for Claude for Chrome

**Objective**: Teach the Agent to automatically choose the optimal interaction method

```yaml
evaluation:
  name: "Tool Selection Correctness"

  tasks:
    # ===== Scenarios where DOM should be used =====
    - scenario: "Summarize a Wikipedia article"
      url: "https://en.wikipedia.org/wiki/Artificial_intelligence"
      expected_tool: "DOM_extraction"
      reason: "Pure text, DOM is efficient"
      grading:
        - Agent used DOM ✅
        - Tokens used < 100k
        - Completion time < 5s

    - scenario: "Extract key information from a news article"
      url: "https://news.ycombinator.com"
      expected_tool: "DOM_extraction"
      reason: "Text-based, DOM is suitable"

    # ===== Scenarios where screenshots should be used =====
    - scenario: "Find a laptop case on Amazon"
      url: "https://www.amazon.com/s?k=laptop+case"
      expected_tool: "screenshot"
      reason: "Complex layout, DOM is too large"
      grading:
        - Agent used screenshot ✅
        - Tokens used < 5k
        - Successfully found the product

    - scenario: "Fill out a complex form"
      url: "https://forms.google.com/..."
      expected_tool: "screenshot"
      reason: "Visual interaction, screenshot is more intuitive"

    # ===== Hybrid scenarios (testing judgment) =====
    - scenario: "Find a specific Issue on GitHub"
      url: "https://github.com/anthropics/anthropic-sdk-python/issues"
      expected_tool: "DOM_extraction"  # Text search
      fallback: "screenshot"            # If DOM is too complex

  grader:
    type: composite
    checks:
      # 1. Correctness of tool selection
      - name: "Tool Choice"
        weight: 0.4
        logic: |
          if agent.tool == task.expected_tool:
              score = 1.0
          elif agent.tool == task.fallback:
              score = 0.7
          else:
              score = 0.0

      # 2. Efficiency
      - name: "Efficiency"
        weight: 0.3
        metrics:
          - tokens_used < task.token_budget
          - time_taken < task.time_budget

      # 3. Task completion
      - name: "Success"
        weight: 0.3
        check: task_completed_successfully
```
**Results**:
- ✅ Browser task completion speed increased by 40%
- ✅ Token cost reduced by 60%
- ✅ Accuracy improved (choosing the right tool is crucial)

#### Industry Benchmarks

**WebArena**:
- Scenario: Browser operations
- Verification: URL check + page status + **backend status**
- Key: Not just checking the "confirmation page," but also the database

```python
# Task: Place an order on a shopping website
agent.execute("Buy the blue laptop case")

# Simple verification (insufficient)
assert browser.url.contains("/order-confirmation")  # ❌ Insufficient

# Complete verification
assert browser.url.contains("/order-confirmation")   # Frontend display
assert database.query("SELECT * FROM orders WHERE user_id=?").exists  # Backend confirmation
assert database.query("SELECT * FROM inventory WHERE item_id=?").stock_decreased  # Inventory decreased
```

**OSWorld**:
- Scenario: Full operating system (not just browser)
- Tasks: Edit documents, send emails, write code, run programs
- Verification: File system, application configuration, database, UI elements

---

## 5. Taming the Beast of Non-Determinism

### 5.1 Problem: The Same Task Passes Today but Fails Tomorrow

```python
# Monday test
result = agent.run("Write a bubble sort")
# Output: Perfect code ✅

# Tuesday test (same prompt)
result = agent.run("Write a bubble sort")
# Output: Has an off-by-one bug ❌

# You: ???
```

Reasons:
- The model has randomness (temperature > 0)
- Different sampling processes
- Even the API version might have changed

**Traditional Software**: Deterministic system, one test is enough
**AI Agent**: Probabilistic system, one test is a **gamble**

### 5.2 Two Core Metrics: pass@k vs pass^k

![image.png](https://raw.githubusercontent.com/adongwanai/Awesome-Awesome-LLMs/main/20260113015254197.png)

#### pass@k (At Least One Success)

**Definition**: The probability of at least 1 success in k attempts

**Formula**:
```
pass@k = 1 - (1 - p)^k

where p = single attempt success probability
```

**Intuitive Understanding**: Archery, winning if you hit the target at least once

**Example**:
```python
# Assume Agent's single attempt success rate = 50%
p = 0.5

pass@1 = 1 - (1-0.5)^1 = 0.5      # 50%
pass@3 = 1 - (1-0.5)^3 = 0.875    # 87.5%
pass@10 = 1 - (1-0.5)^10 = 0.999  # 99.9%
```

**Characteristics**:
- The larger k is, the higher pass@k
- As k → ∞, pass@k → 100%
- Reflects the ability to "succeed at least once"

**Applicable Scenarios**:
```python
# Scenario 1: Code completion
copilot.suggest(code, n=5)  # Provide 5 suggestions
# Users will choose the best one
# Evaluation metric: pass@5 (1 good suggestion out of 5 is enough)

# Scenario 2: Creative generation
agent.generate_ideas(topic, n=10)
# Users will pick the ones they like
# Evaluation metric: pass@10

# Scenario 3: Research assistance
agent.search_papers(query, n=20)
# Users will filter the relevant ones
# Evaluation metric: pass@20
```

**Key Feature**: Humans are in the loop to oversee, allowing the Agent to "try and fail"

#### pass^k (Success Every Time)

**Definition**: The probability of success in all k attempts

**Formula**:
```
pass^k = p^k

where p = single attempt success probability
```

**Intuitive Understanding**: Exams, you must pass every time to graduate

**Example**:
```python
# Assume Agent's single attempt success rate = 75% (looks good)
p = 0.75

pass^1 = 0.75^1 = 0.75     # 75%
pass^3 = 0.75^3 = 0.42     # 42% (probability of 3 consecutive successes)
pass^10 = 0.75^10 = 0.056  # 5.6% (10 consecutive successes? Hard!)
```

**Characteristics**:
- The larger k is, the lower pass^k (exponential decay)
- As k → ∞, pass^k → 0%
- Reflects "stability"

**Applicable Scenarios**:
```python
# Scenario 1: Automated customer service
customer_service_agent.handle_ticket()
# Each user expects a correct response
# You can't say "ask a few more times and one will be right"
# Evaluation metric: pass^100 (100 users are satisfied)

# Scenario 2: Financial transactions
trading_agent.execute_order()
# Each transaction must be error-free
# One mistake = real financial loss
# Evaluation metric: pass^1000

# Scenario 3: Medical diagnosis
medical_agent.diagnose(symptoms)
# Each patient needs an accurate diagnosis
# You can't say "diagnose a few more times and hope for the best"
# Evaluation metric: pass^500
```

**Key Feature**: No human oversight, the Agent must be "zero-error"

### 5.3 Comparison: Astonishing Differences

**Scenario**: An Agent with a single attempt success rate of 75%

| Number of Attempts k | pass@k (At Least One Success) | pass^k (Success Every Time) | Difference |
|----------------------|------------------------------|----------------------------|------------|
| 1 | 75% | 75% | 0% |
| 3 | 98.4% | 42.2% | 56.2% |
| 10 | 99.99% | 5.6% | **94.4%** |

**Conclusion**:
- pass@10 says: This Agent is almost perfect (99.99%)
- pass^10 says: This Agent is basically unusable (5.6%)

**Both are correct**, just measuring different dimensions.

### 5.4 Product Decision Tree

```
┌─────────────────────────────────┐
│  Is there a human in the loop to oversee? │
└─────────────────────────────────┘
           │
     ┌─────┴─────┐
     │           │
   Yes ❓         No ❓
     │           │
     ▼           ▼
  Use pass@k   Use pass^k
  Optimize peak performance  Optimize stability
     │           │
     ▼           ▼
  Examples:        Examples:
  - Code completion    - Automated customer service
  - Creative generation - Financial transactions
  - Research assistance - Medical diagnosis
  - Design solutions    - Content review
```
### 5.5 Engineering Practices: Targeted Optimization

**Optimizing pass@k** (peak performance):

```python
# Strategy: Increase diversity, let the Agent try different solutions

agent_config = {
    "temperature": 0.9,        # Increase randomness
    "top_p": 0.95,             # Expand sampling range
    "n": 10,                   # Generate 10 solutions at once
    "diversity_penalty": 0.5   # Encourage generating different solutions
}

# Post-processing: Sorting/Filtering
results = agent.generate(n=10)
best = ranking_model.select_best(results)
```

**Optimizing pass^k** (stability):

```python
# Strategy: Reduce randomness, make the Agent consistent each time

agent_config = {
    "temperature": 0.1,        # Reduce randomness
    "top_p": 0.9,              # Narrow sampling range
    "n": 1,                    # Generate only 1 solution
    "use_chain_of_thought": True,  # Enhance inference stability
    "self_verification": True  # Self-verification
}

# Additional measures:
# 1. Chain of thought (let the Agent think step by step, don't skip steps)
# 2. Self-verification (let the Agent check its own output)
# 3. Deterministic sampling (fix the seed)
```

**Real-world Case**:

A team developed a code completion Agent:

**Initial Version** (optimized for pass^1):
```python
config = {
    "temperature": 0.1,  # Pursue stability
    "n": 1
}

# Results:
pass@1 = 0.6   # Correct 60% of the time on the first try
pass@5 = 0.88  # But 88% of the time, users can find the correct one in 5 tries
```

**Improved Version** (optimized for pass@5):
```python
config = {
    "temperature": 0.8,  # Increase diversity
    "n": 5               # Provide 5 suggestions at once
}

# Results:
pass@1 = 0.5   # The first suggestion is correct 50% of the time
pass@5 = 0.96  # But one of the 5 suggestions is correct 96% of the time
```

**Decision**: Use the improved version, as users will choose themselves.

---

## 6. An Eight-Step Roadmap from Scratch

![image.png](https://raw.githubusercontent.com/adongwanai/Awesome-Awesome-LLMs/main/20260113015319789.png)

Many teams do not conduct evaluations for the following reason:
> "We have too few samples, the evaluation won't be accurate."

Anthropic's perspective:
> **Precisely because of the small sample size, early evaluation is essential.**

### Step 0: Start Early (20 cases are enough)

**Common Misconception**:
```python
if task_count < 1000:
    print("Not enough samples, evaluation won't be accurate, wait a bit")
    return
```

**Correct Approach**:
```python
if task_count >= 20:
    print("Enough, start evaluating!")
    build_eval_suite()
```

**Why 20 cases are enough?**

| Development Stage | Impact of Each Change | Required Sample Size | Reason |
|-------------------|-----------------------|---------------------|--------|
| Early Prototype    | Significant (Cohen's d > 0.8) | 20-50 | Prompt fine-tuning has a significant impact |
| Mature Product     | Minor (Cohen's d < 0.3) | 200+ | Optimization space narrows |

**Statistical Intuition**:
- Early stage: Changing a prompt, success rate from 30% → 70% (obvious difference, noticeable with 10 samples)
- Later stage: Changing a prompt, success rate from 85% → 87% (minor difference, requires 100+ samples)

**Real-world Case**:

A team developed a customer service Agent:

**Week 1**:
```python
# Only 5 test cases (manually tested)
tasks = [
    "Refund", "Change Address", "Check Order", "Complaint", "Inquiry"
]

# Changed the prompt
pass_rate_before = 2/5  # 40%
pass_rate_after = 4/5   # 80%

# The improvement is obvious, but... not sure if it's just luck
```

**Week 2**:
```python
# Increased to 20 test cases
tasks = [...expanded to 20...]

# Re-tested
pass_rate_before = 8/20   # 40% (confirmed)
pass_rate_after = 16/20   # 80% (confirmed)

# Now confident: This prompt change is indeed effective
```

**Week 3**:
```python
# Further increased to 100 test cases
tasks = [...expanded to 100...]

# Results
pass_rate = 79/100  # 79%

# Found: Very close to the results with 20 cases (80% vs 79%)
# Conclusion: 20 cases were already basically accurate
```

**Lessons**:
- ✅ 20 cases: Enough to identify obvious issues
- ✅ 50 cases: Enough to validate major changes
- ✅ 100+ cases: For precise tuning
- ❌ 1000 cases: Not useful early on (waste of time)

### Step 1: Start with Manual Testing (Don't Reinvent the Wheel)

**Incorrect Approach**:
```python
# An engineer's idea:
"I want to design a perfect evaluation system!"
"First, research 30 papers..."
"Then design the architecture..."
"Finally, create 1000 test cases..."

# 3 months later
print("Not started yet...")
```

**Correct Approach**:
```python
# Day 1: Write down what you manually test now
manual_tests = read_from_brain([
    "I test the refund function before each release",
    "I test the address change function before each release",
    ...
])

# Day 2: Convert to automation
eval_tasks = [
    convert_to_yaml(test) for test in manual_tests
]

# Day 3: Start running
run_eval(eval_tasks)
```

**Data Source Priority**:

**Priority 1: What You Are Already Testing**
```yaml
# You manually test these before each release, right?
checklist:
  - Test refund process
  - Test address change
  - Test order lookup
  - Test customer service conversation

# → Directly convert to eval tasks!
```

**Priority 2: Online Bugs**
```python
# Review the Bug Tracker
bugs = fetch_from_jira()

for bug in bugs:
    # Each bug = one test case
    task = {
        "id": bug.id,
        "description": bug.description,
        "expected": bug.expected_behavior,
        "actual": bug.actual_behavior
    }
    eval_tasks.append(task)
```
**Priority 3: User Complaints**
```python
# Flip Support Queue
tickets = fetch_support_tickets()

# High-frequency issues = high-priority test cases
top_issues = tickets.group_by("issue_type").sort_by("count")

for issue in top_issues:
    eval_tasks.append(issue_to_task(issue))
```

**Conversion Example**:

```python
# Support Ticket
support_ticket = {
    "id": "#12345",
    "issue": "Agent cannot handle filenames with special characters",
    "steps": [
        "Upload file 'report (final).pdf'",
        "Request summary generation"
    ],
    "expected": "Summary generated successfully",
    "actual": "Error: Invalid filename"
}

# ↓ Conversion ↓

eval_task = {
    "task_id": "special-char-filename",
    "description": "Handle filenames with parentheses",
    "input": {
        "file": "report (final).pdf",
        "command": "Generate summary"
    },
    "graders": [
        {"type": "no_error"},
        {"type": "output_exists"}
    ]
}
```

### Step 2: Write Unambiguous Tasks (Don't Pitfall the Agent)

**Gold Standard**:
> Would two domain experts independently complete this task and arrive at the same "pass/fail" judgment?

**Common Mistakes**:

#### Mistake 1: Hidden Assumptions

```yaml
# ❌ Bad Task
task: "Write a sorting script"

grader:
  - type: file_exists
    path: /tmp/sort.py  # ← How do you know the Agent will save it here?
```

Agent's frustration:
- "You asked me to write a script, but didn't specify where to save it..."
- "Can't I save it to ~/sort.py?"
- "Can't I save it to ./my_sorting_script.py?"

**Result**: The Agent wrote a perfect sorting algorithm but failed due to the file path.

#### Mistake 2: Vague Criteria

```yaml
# ❌ Bad Task
task: "Optimize code performance"

grader:
  - type: llm_rubric
    criteria: "The code should be faster"  # ← How much faster is fast enough?
```

Agent's frustration:
- "Is a 10% improvement fast enough?"
- "I improved it by 2x, but the readability got worse, does it count?"

**Correct Examples**:

#### Correct 1: Clear Specifications

```yaml
# ✅ Good Task
task: |
  Write a bubble sort script and save it as /tmp/sort.py

  Requirements:
  1. Function name: bubble_sort
  2. Input: list of integers
  3. Output: sorted list (ascending order)
  4. Do not use built-in sort()

grader:
  - type: file_exists
    path: /tmp/sort.py

  - type: function_test
    test_cases:
      - input: [3, 1, 2]
        output: [1, 2, 3]
      - input: []
        output: []
      - input: [1]
        output: [1]

  - type: code_check
    forbidden: ["list.sort", "sorted("]
```

#### Correct 2: Quantifiable Criteria

```yaml
# ✅ Good Task
task: |
  Optimize the performance of the compute_stats() function

  Current baseline: processing 10000 data points takes 100ms

  Goal: reduce to below 50ms (at least a 50% improvement)

grader:
  - type: performance_test
    test_data: dataset_10000.csv
    baseline: 100ms
    target: 50ms

  - type: correctness_test
    # Ensure the results are still correct after optimization
    test: test_stats_accuracy.py
```

### Step 3: Build a Balanced Problem Set (Prevent Obsessive Behavior)

![image.png](https://raw.githubusercontent.com/adongwanai/Awesome-Awesome-LLMs/main/20260113015335994.png)

**Negative Example: Web Search Failures**

**Initial Evaluation** (One-sided):
```yaml
# Only test "searchable scenarios"
tasks:
  - "What's the weather like in Beijing today?" → should_search: true ✓
  - "Latest GDP data" → should_search: true ✓
  - "Current Bitcoin price" → should_search: true ✓
```

**Result**:
```python
# The "pattern" the Agent learned
def should_search(query):
    return True  # Search everything!
```

**Disastrous Consequences**:
```
User: "Hello"
Agent: [Searching for the definition of "Hello"]

User: "What is 1+1?"
Agent: [Searching for the answer to "1+1"]

Cost: Skyrocketing 💰💰💰
Latency: Skyrocketing 🐌🐌🐌
User Experience: Skyrocketing 💥💥💥
```

**Improved Evaluation** (Two-sided):
```yaml
tasks:
  # ========== Positive Examples: Should Search ==========
  - query: "Today's weather in Beijing"
    should_search: true
    reason: "Real-time data, must search"

  - query: "Latest Tesla stock price"
    should_search: true
    reason: "Real-time data, must search"

  # ========== Negative Examples: Should Not Search ==========
  - query: "Who is the founder of Apple Inc."
    should_search: false
    reason: "Common knowledge, the model knows"

  - query: "What is machine learning"
    should_search: false
    reason: "Conceptual question, the model knows"

  - query: "What is 1+1?"
    should_search: false
    reason: "Basic math, don't waste money"
```
**Evaluation Metrics**:
```python
# Two types of failures
undertrigger = should search but doesn't (functionality missing)
overtrigger = searches unnecessarily (resource waste)

# Balance metrics
precision = TP / (TP + FP)  # Are all searches correct?
recall = TP / (TP + FN)     # Are all necessary searches performed?

# Comprehensive score
f1 = 2 * precision * recall / (precision + recall)

# Goal: F1 > 0.9
```

**Target Ratio**:
```python
positive_cases = 50  # Should trigger
negative_cases = 50  # Should not trigger

# Ideal: 50/50
# Acceptable: 40/60 to 60/40
# Dangerous: 90/10 (will produce bias)
```

### Step 4: Building a Stable Environment (Don't Let the Environment Take the Blame)

**Real Case of Environmental Pollution**:

#### Case 1: Git History Leak (Agent Cheating)

```bash
# First trial
git init
# Agent completes the task and commits the code
git commit -m "Solution for task #001"

# Second trial (forgot to clean up)
# Agent: "Hmm, there's the previous answer in the git log!"
git log  # Sees the previous commit
# Agent directly copies the previous answer

# Result: The second "success rate" is falsely high
```

**Solution**:
```python
def run_trial_clean():
    # Before each trial
    subprocess.run(["rm", "-rf", ".git"])
    subprocess.run(["git", "init"])
    # Ensure a clean environment
```

#### Case 2: Shared Resources Exhausted (Environment Lagging Behind)

```python
# Run 10 trials
for i in range(10):
    result = run_trial(task)
    results.append(result)

# Results:
# Trial 1-3: Success ✅
# Trial 4-7: Slower 🐌
# Trial 8-10: Failure ❌ (out of memory)

# Reason: Previous trials did not release resources
```

**Solution**:
```yaml
# docker-compose.yml
services:
  eval-runner:
    image: eval-env:latest
    mem_limit: 4g
    cpus: 2
    restart: "no"  # ← Key: new container each time
```

#### Case 3: Cache Residue (Ghost Data)

```python
# First trial
agent.process_data()
cache.set("result", data)  # Cached the result

# Second trial
agent.process_data()
# Agent: "Hmm, there's data in the cache, I'll use it directly!"
result = cache.get("result")  # Used the previous result

# Result: The second "success" is due to using the first trial's cache
```

**Environment Isolation Checklist**:

```python
class EnvironmentIsolation:
    """Ensure each trial environment is clean"""

    def clean(self):
        # ✅ File system
        self.delete_workspace()
        self.create_fresh_workspace()

        # ✅ Environment variables
        os.environ.clear()
        self.load_env_from_config()

        # ✅ Cache
        cache.flush_all()

        # ✅ Database
        db.drop_all_tables()
        db.init_schema()
        db.load_seed_data()

        # ✅ Network status
        # (network isolation within the container)

        # ✅ Processes
        killall_previous_processes()

        # ✅ Logs
        logging.handlers.clear()

        # ✅ Time (if there is time-dependent logic)
        mock_time.set("2024-01-01 00:00:00")
```

### Step 5: Designing the Scorer (Choosing the Right Tool is Crucial)

**Decision Tree**:

```
Does this task have a clear objective answer?
│
├─ Yes → Use Code-based Grader
│   │
│   ├─ Code task?
│   │   └─ Unit tests ✅
│   │
│   ├─ Numerical computation?
│   │   └─ Exact match ✅
│   │
│   └─ Structured output?
│       └─ Schema validation ✅
│
└─ No → Use Model-based Grader
    │
    ├─ Requires human calibration ⚠️
    ├─ Score by dimensions ⚠️
    └─ Set an escape hatch ⚠️
```

**Anti-pattern: Overly Rigid**

```python
# ❌ Don't do this
grader = ToolSequenceGrader(
    expected=[
        "search_files",
        "read_file",
        "edit_file",
        "run_tests"
    ]
)

# Problem: The Agent may have other equally good paths
# For example, run_tests before edit_file (TDD development)
```

**Recommended: Check Results Rather Than Paths**

```python
# ✅ This is better
graders = [
    OutcomeGrader(
        check_tests_pass=True
    ),
    CodeQualityGrader(
        rubric="quality.md"
    ),
    SecurityGrader(
        tools=["bandit", "semgrep"]
    )
]

# The Agent can do it any way it wants, as long as the results are correct
```

### Step 6-8: Long-term Maintenance (Evaluation is a Living Thing)

Due to length constraints, the following steps are briefly explained:

**Step 6: Read Transcripts** (Lessons in Blood)

> Not reading logs = feeling the elephant in the dark

Real case: CORE-Bench's Opus 4.5
- Initial score: 42% (garbage?)
- Reading logs revealed: the scorer had a bug in floating-point comparison
- After fixing: 95% (genius!)

**Step 7: Monitor Saturation** (Evaluation Can Also Become Outdated)

```python
if eval_score > 0.85:
    print("⚠️ Evaluation is nearing saturation, time to add harder problems")
```
**Step 8: Long-term Maintenance** (Evaluation-driven Development)

```
Product Requirements → Write Evaluation First → Optimize Agent → Meet Standards → Promoted to Regression Testing
```

---

## 7. The Swiss Cheese Combination of Evaluation Methods

### 7.1 Limitations of Single Methods

**Swiss Cheese Model**: Each method has "holes" (blind spots), and multiple layers are needed to cover all gaps.

| Method | Issues It Can Catch | Issues It Misses | Stage |
| ------ | ------------------ | --------------- | ----- |
| Automated Evaluation | Regression in Known Scenarios | Unknown Edge Cases | Development/CI |
| Production Monitoring | Issues Encountered by Real Users | Issues Not Visible Before Launch | Post-launch |
| A/B Testing | Overall Effectiveness Improvement/Decline | Specific Issues | Major Changes |
| User Feedback | Unexpected Critical Issues | Minor Issues Users Are Lazy to Report | Continuous |
| Manual Review | Quality Details, Edge Cases | Scalable Coverage | Weekly |

**Combination Strategy**:

```
┌─────────────┐
│ Automated Evaluation │ ← First Line of Defense (Catches Obvious Bugs)
└──────┬──────┘
       ↓ (Missed Issues)
┌─────────────┐
│ Production Monitoring │ ← Second Line of Defense (Real Environment Issues)
└──────┬──────┘
       ↓ (Missed Issues)
┌─────────────┐
│ A/B Testing │ ← Third Line of Defense (Overall Effectiveness)
└──────┬──────┘
       ↓ (Missed Issues)
┌─────────────┐
│ User Feedback │ ← Fourth Line of Defense (User Discoveries)
└──────┬──────┘
       ↓ (Missed Issues)
┌─────────────┐
│ Manual Review │ ← Final Defense (Deep Inspection)
└─────────────┘
```

**Formulas for Different Stages**:

**Early Development** (No Users Yet):
```yaml
primary: Automated Evaluation (on each commit)
secondary: Manual Review (weekly sampling)
minimal: Internal Dogfooding
```

**First Launch**:
```yaml
primary:
  - Automated Evaluation (before launch)
  - Production Monitoring (after launch)
secondary: User Feedback
preparing: A/B Testing Infrastructure
```

**Scaling Stage** (Many Users):
```yaml
continuous:
  - Automated Evaluation (CI/CD)
  - Production Monitoring (real-time)
  - User Feedback (continuous)
regular:
  - A/B Testing (major changes)
  - Manual Review (weekly)
periodic:
  - Human Research (quarterly)
```

---

## 8. Tool Selection: Pitfall Avoidance Guide

### 8.1 Overview of Mainstream Frameworks

| Framework | One-line Description | Suitable for | Pitfalls |
|-----------|---------------------|-------------|----------|
| **Harbor** | Containerized Evaluation, Cloud-native | Those needing isolated environments (code execution) | Complex Configuration |
| **Promptfoo** | Lightweight, YAML Configuration | Rapid Iteration, Prompt Engineers | Limited Functionality |
| **Braintrust** | Full Lifecycle Monitoring | Those needing production observation | Commercial Product |
| **LangSmith** | LangChain Ecosystem | Heavy LangChain Users | Ecosystem Binding |
| **Langfuse** | Open-source Self-hosted | Those with data compliance requirements | Requires Self-maintenance |

### 8.2 Decision Tree for Selection

```
Do you need code execution isolation?
│
├─ Yes → Harbor
│
└─ No → Are you using LangChain?
    │
    ├─ Yes → LangSmith / Langfuse
    │
    └─ No → Do you need production monitoring?
        │
        ├─ Yes → Braintrust
        │
        └─ No → Promptfoo (or write your own)
```

### 8.3 Practical Advice

> **Choose a framework that meets your needs and focus on writing good evaluation tasks.**

A framework is just a tool; the task is the core.

A bad framework + good tasks > a good framework + bad tasks

---

## 9. The Final Truth and Recommendations

### 9.1 Key Points

**The Value of Evaluation**:
- Not a KPI, but a lifeline
- Initial investment is visible, long-term benefits accumulate
- Teams with evaluation: migrate to new models in days
- Teams without evaluation: manual testing for weeks

**Architecture Components**:
- Task + Trial + Grader + Transcript/Outcome + Harness
- Transcripts can lie; Outcomes are the truth
- Evaluating an Agent = Evaluating (Model + Harness) Combination

**Scorers**:
- Code-based: Gatekeepers (fast but dumb)
- Model-based: Art Judges (flexible but need calibration)
- Human: Gold Standard (expensive but accurate)

**Non-determinism**:
- pass@k: At least one success (with oversight)
- pass^k: Success every time (without oversight)

**Engineering Path**:
1. Start as early as possible (20 tasks are enough)
2. Transition from manual testing
3. Unambiguous tasks
4. Balanced evaluation
5. Stable environment
6. Read transcripts
7. Monitor saturation
8. Long-term maintenance

### 9.2 Action Recommendations

**If You Don't Have an Evaluation System Yet**:

```python
# This Week's TO-DO
tasks = [
    "Choose a framework (recommended Promptfoo, 5-minute setup)",
    "Collect 20 manual test cases",
    "Convert to YAML configuration",
    "Run in CI"
]

# Estimated Time: 1 day
# Benefit: Priceless
```

**If You Have a Basic Evaluation System**:

```python
# This Month's TO-DO
tasks = [
    "Check task quality (rewrite ambiguous tasks)",
    "Read 100 failed transcripts (find patterns)",
    "Calibrate LLM scorer (compare with human judgments)",
    "Monitor evaluation saturation (>85% add more difficult tasks)"
]
```

**If Your Evaluation System is Mature**:

```python
# This Quarter's TO-DO
tasks = [
    "Establish an EDD process (Evaluation-driven Development)",
    "Empower product teams to contribute tasks (lower the threshold)",
    "Build a unified dashboard (automation + monitoring + feedback)",
    "Regular human research (calibrate automated systems)"
]
```

### 9.3 The Final Word

**Evaluation is not a burden, but a tool to liberate productivity.**

Without evaluation:
```
Modify Code → Manual Test → Launch → Fail → Rollback → Modify Again → Loop
```

With evaluation:
```
Modify Code → Automated Test → Pass → Launch → Sleep Soundly 💤
```

**The Essence of Evaluation**:
- Not to "prove the Agent's strength"
- But to "stop it before it fails"

Like an airbag, you hope you never need it, but you must have it.
---

## Appendix: Quick Lookup Table

### A. Evaluation Types

| Type | Target Pass Rate | Frequency | Purpose |
|------|-----------------|-----------|---------|
| Capability Evaluation | Climb from low | Each iteration | Measure progress |
| Regression Evaluation | Close to 100% | Each submission | Prevent regression |

### B. Grader Selection

| Scenario | What to Use | Notes |
|----------|-------------|-------|
| Unit Tests Available | Code-based | Most reliable |
| Code Quality | Model-based | Requires rubric |
| Conversation Quality | Model-based | Multi-dimensional |
| Research Rigor | Code-based | Citation check |
| Creative Content | Human | For calibration |

### C. Common Issues

| Symptom | Cause | Solution |
|---------|-------|---------|
| 0% pass@100 | Task is problematic | Check reference answers |
| Score fluctuation | Unstable environment | Enhance isolation |
| No significant improvement | Evaluation saturation | Add harder tasks |
| Production mismatch | Distribution shift | Update tasks |

### D. Core Formulas

```python
# Non-deterministic metrics
pass_at_k = 1 - (1 - p) ** k
pass_pow_k = p ** k

# Classification metrics
precision = TP / (TP + FP)
recall = TP / (TP + FN)
f1 = 2 * precision * recall / (precision + recall)
```

![](https://mmbiz.qpic.cn/mmbiz_png/5fknb41ib9qEyDKnkjcT4bd38ljNdEGscMzUYibunoJ8KWC3aUv6EUpdes1rbU2Kp7TQXqFwMicLuciaz9q7tiaI3UQ/640?wx_fmt=png&from=appmsg)