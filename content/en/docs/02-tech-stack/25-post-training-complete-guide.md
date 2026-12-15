---
type: Tutorial
status: Published
level: Advanced
topic:
  - Model Training
  - Foundation Models
---
# LLM Post-Training Interview Notes
> Interview Level · Structured Layout · Retain Original Knowledge Points and Add Official Practice Anchors for 2025-2026

## Table of Contents

- [[#1. Why Post-Training is Needed]]
- [[#2. SFT Supervised Fine-Tuning]]
- [[#3. Reward Model]]
- [[#4. RLHF Reinforcement Learning with Human Feedback]]
- [[#5. Detailed Explanation of PPO Algorithm]]
- [[#6. DPO and Its Variants]]
- [[#7. GRPO and Successor Algorithms]]
- [[#8. Training Paradigms for Inference Models]]
- [[#9. SFT Data Engineering]]
- [[#10. LoRA and Parameter-Efficient Fine-Tuning]]
- [[#11. Full Chain of Agent Training]]
- [[#12. Test-Time Compute and Search]]
- [[#13. Distributed Training and Inference Optimization]]
- [[#14. MoE / Long Context / Model Merging]]
- [[#15. Multi-Modal Post-Training]]
- [[#16. Evaluation Governance]]
- [[#17. Interview Question Bank]]


# 1. Why Post-Training is Needed

---
## 1.1 The Essence and Limitations of Pre-Training

Pre-trained model is doing and **only doing** one thing:

$$
\max_{\theta} \sum_t \log P_{\theta}(x_t \mid x_{<t})
$$

**Intuitive Explanation:**
- Given the previous context, the model tries to maximize the conditional probability of the next token to the true answer.
- The training objective is essentially **language modeling**, not "being an assistant," "adhering to safety boundaries," or "understanding the user's true intent."

Its training goal is **continuation**, not **dialogue**, not **rejection**, not **assistance**.

- Input "how to make a bomb" → It will seriously continue writing, because related texts exist in internet corpora.
- It is not "bad"; it just **doesn't understand the concept of rejection**.
- It doesn't have an "assistant" identity, only a "language continuation machine" identity.

Due to the fundamental difference in training objectives, pre-trained models have systematic deficiencies in the following four core dimensions:

| Missing Capability | Specific Manifestation |
|---|---|
| Dialogue Format | Doesn't know when to stop and when to respond |
| Ethical Judgment | Doesn't reject harmful requests |
| Instruction Following | Interprets "write an email" as continuing to write articles related to emails |
| Human Preferences | Doesn't know which responses humans prefer |

---

## 1.2 Complete Chain of Post-Training and Industrial Evolution

### Complete Map of Post-Training

The complete chain can be understood as a very clear path for capability upgrades:

| Stage | What to Do | What Problem to Solve |
|---|---|---|
| **Pre-trained Model** | Only learn `next token prediction` | Can continue writing, but can't act as an assistant |
| **SFT** | Learn high-quality Q&A paradigms | Learn "how to respond" |
| **RM** | Learn human preferences or quality ranking | Learn "what is a good answer" |
| **RLHF / DPO** | Optimize output distribution under alignment constraints | Increase the probability of "good answers" without significant deviation |
| **Aligned Model** | Form the final assistant form | Possesses **Helpful / Harmless / Honest** core attributes |

**One-sentence Memory Aid**: Pre-training is responsible for "learning language"; post-training is responsible for "learning roles, learning preferences, learning behavioral boundaries."

### Three Eras of Industrial Evolution

The industrial path of post-training has gone through three distinct evolutionary stages:

**Stage 1 (2022–2023): Base → Instruct**
- Core Issue: The model can't "work," it can only continue writing.
- Solution: SFT + RLHF/DPO
- Representatives: InstructGPT / ChatGPT / Claude 2
- Evaluation Focus: MT-Bench, AlpacaEval

**Stage 2 (2024): Instruct → Thinking**
- Core Issue: The model can work but can't "deeply reason."
- Solution: GRPO + verifiable rewards + CoT training
- Representatives: DeepSeek-R1 / OpenAI o1 / Qwen3
- Evaluation Focus: MATH, AIME, LiveCodeBench

**Stage 3 (2025–2026): Thinking → Agent**
- Core Issue: The model can reason but can't "execute multi-step tasks."
- Solution: Tool-use RL + Planning RL + Memory RL + MCP
- Representatives: Doudou Agent / Kouzi / Claude Computer Use
- Evaluation Focus: τ²-Bench, SWE-Bench, AgentBench

### Four Core Tensions (For Deep Interview Presentation)

Behind each evolutionary stage, there are the following four core tensions:

**Tension 1: Capability ↔ Alignment (Alignment Tax)**
- Alignment training makes the model safer but weakens reasoning ability.
- Solution: Parallel training rather than sequential.

**Tension 2: Efficiency ↔ Quality**
- More thinking during inference → Better answers, but higher token costs.
- Solution: Adaptive Compute, dynamically allocate based on difficulty.

**Tension 3: General ↔ Specialized**
- Omniscient model vs. expert model.
- Solution: Model Merging / MoE / Modular RL.

**Tension 4: Online ↔ Offline**
- Online RL data is fresh but expensive, Offline DPO is cheap but has distribution shift.
- Solution: Online Iterative DPO, periodically refresh data.

> **Interview Script:**
> "Post-training has gone through three eras: from teaching the model 'how to speak' (SFT+RLHF), to teaching the model 'how to deeply reason' (GRPO+verifiable rewards), to now teaching the model 'how to execute multi-step tasks' (Tool-use RL+Agent RL). The core tension in each stage is the balance between capability and alignment—alignment brings Alignment Tax, and verifiable rewards are currently the best solution to bypass this contradiction."

### Official Practice Anchors (2025–2026, Verified as of 2026-04)

> 🏭 **Industrial Supplements**
>
> - **Qwen3 (2025-04-29)**: Officially released **Hybrid Thinking Modes**, combining **Thinking Mode** and **Non-Thinking Mode** in the same model; the public model includes 2 MoE and 6 dense versions, where `Qwen3-235B-A22B` has **235B total parameters / 22B activated parameters**, and `Qwen3-30B-A3B` has **30B total parameters / 3B activated parameters**.
>
> - **Qwen3 Post-training**: The official documentation clearly outlines a **four-stage training process**: **long CoT cold start → reasoning RL → thinking mode fusion → general RL**. This indicates that reasoning models after 2025 are no longer just "longer chains of thought," but have entered a stage of **budget control + mode switching + stronger agent capabilities**.
>
> - **DeepSeek-R1 (Official Repository)**: `DeepSeek-R1-Zero` directly performs RL from the base model, demonstrating **self-verification, reflection, long CoT** capabilities; the official version `DeepSeek-R1` uses **two-stage RL + two-stage SFT** and is based on **DeepSeek-V3-Base (671B total / 37B activated / 128K context)**.
>
> - **Interview Expression Upgrade**: When discussing industrial evolution, it's best to expand the keywords from **Base → Instruct → Thinking → Agent** to **Thinking budget control / hybrid reasoning / tool-augmented execution / protocol standardization**.
---

## 1.3 Alignment Tax and Goodhart's Law

### Alignment Tax: Alignment Comes at a Cost

**Phenomenon:** After DPO/Safety RL training, the model's performance on inference benchmarks drops by 5~15%.

**Root Cause:**
- Human annotators prefer "concise, safe, polite" responses
- DPO encodes this preference into the model
- Inference tasks require "long-chain reasoning"
- → The optimization direction of DPO conflicts with inference capabilities

**Specific Mechanism:**
- During DPO training:
  - Short answers → Annotators consider them concise and give high scores
  - Long-chain reasoning → Annotators consider them verbose and give low scores
  - The model learns: long = bad, short = good
  - → The chain of thought is actively shortened
  - → Mathematical reasoning ability decreases

**Manifestation (Interview Example):**
- Before RLHF: Can solve complex math problems (using 2000 tokens for reasoning)
- After RLHF: Forces a short answer using 200 tokens (which may be incorrect)

**Industrial Mitigation Solutions:**

**Solution 1: Parallel Rather Than Sequential (DeepSeek-R1's Choice)**

- Incorrect Approach: GRPO completion → Do DPO → DPO erases inference capabilities
- Correct Approach: Train GRPO and preference signals simultaneously, with weighted fusion

$$
\text{Loss} = \alpha \cdot \text{Loss}_{\text{GRPO}} + (1 - \alpha) \cdot \text{Loss}_{\text{DPO}}
$$

Set α to 0.8 for inference tasks, allowing the inference signal to dominate.

**Solution 2: Dedicated Inference Protection Mechanism**
- Add a "reasoning quality" dimension to preference data
- Good reasoning chains (even if long) → Annotated as good responses
- Change the annotators' evaluation criteria

**Solution 3: Monitor Inference Benchmarks**
- Watch MATH/AIME scores during DPO training
- If the score drops by more than 2% → Immediately stop DPO

### Goodhart's Law: When an Indicator Becomes a Target, It Fails

**Original Statement:**
> "When a measure becomes a target, it ceases to be a good measure."  
> ——British economist Charles Goodhart

**Specific Manifestation in Post-training:**

- RM's Original Purpose: Measure response quality
- RM as Optimization Target: The model finds loopholes in RM and takes shortcuts

Specific ways to take shortcuts:
- RM gives high scores for citations → The model fills responses with "According to research..."
- RM gives high scores for length → The model produces verbose responses
- RM gives high scores for polite words → The model is full of "Of course! Thank you very much for your question!"

Result: RM scores soar, user experience plummets. This is the theoretical root of Reward Hacking.

### The Relationship Between the Two

- **Goodhart's Law** is the root cause (philosophical level)
- **Alignment Tax** is the specific symptom (engineering level)

Alignment Tax = Goodhart's Law manifesting in "inference capability":
- DPO's metric = Human preference score
- Human preference is skewed towards "conciseness"
- → The model takes shortcuts: shortens the chain of thought
- → Side effect: Inference capability decreases

> **Interview Transition Phrase:**
> "Goodhart's Law is the theoretical root of Reward Hacking; Alignment Tax is its specific engineering manifestation in inference capability. The solution fundamentally comes down to two categories: either make the reward multi-dimensional and hard to attack at a single point; or make the reward as verifiable as possible, such as objective verifiers in math and code tasks."

---

## 1.4 Industrial Frontier Perspectives and Common Interview Follow-ups

### Post-Training Goals Are Expanding from "Aligning Responses" to "Aligning Execution"

**Notable Changes in 2025–2026:**
- Top models are no longer satisfied with "responding like an assistant";
- A more practical goal is: **stably completing reasoning, tool invocation, protocol interaction, and execution loops within a limited inference budget**.

**An Important Industrial Signal:**
- **Qwen3**'s official blog has explicitly expanded post-training goals to **thinking mode, general RL, agent capabilities, MCP support**;
- **DeepSeek-V3**'s official README explains that post-training is not just about aligning preferences, but also distilling **R1's verification / reflection mode** back into standard LLMs.

**What This Means:**
- Early post-training was more like "training the model to be a conversational assistant";
- Current post-training is more like "training the model to be a **compute-aware, tool-aware, protocol-aware** system component".

**Senior Engineer Perspective:** Therefore, when discussing post-training today, if we only stay at the level of `Helpful / Harmless / Honest`, the depth is insufficient; a more complete description should include:
- **compute-aware**: Allocate thinking budget based on difficulty;
- **tool-aware**: Stably invoke external systems;
- **protocol-aware**: Follow MCP / function calling / structured output interface contracts.

### Standard Answers to Common Follow-ups

**Q: Why is Post-Training still necessary even though Pre-training is so powerful?**

> Because pre-training learns "continuation ability under the corpus distribution," not "behavioral boundaries under the assistant identity." It may speak fluently, but it doesn't know when to refuse, when to clarify, what human preferences are, or what tool invocation protocols mean. Therefore, post-training is essentially about transforming a "language model" into a "deployable assistant strategy."

**Q: What is the relationship between Alignment Tax and Reward Hacking?**

> Reward Hacking is a more general phenomenon, meaning the model learns to game metrics rather than achieve the true objective. Alignment Tax can be understood as a specific symptom of this problem in inference tasks: the model shortens the chain of thought to cater to the preference for "conciseness, safety, politeness," leading to a drop in reasoning scores. Thus, the two are not parallel concepts but rather a "general problem" and a "specific manifestation" relationship.

---

# 2. SFT Supervised Fine-Tuning

---

## 2.1 Core Idea and Labels Masking Design

Using `<instruction, high-quality response>` paired data to teach the model to transform from a "continuation machine" into a "conversational assistant."

**A Typical SFT Sample:**
- **System**: You are a helpful AI assistant
- **User**: Help me write an apology email
- **Assistant**: Dear XX, I am deeply sorry for...

**Essentially, SFT teaches the model two things:**
- When to respond as an "assistant" in a given context;
- In this identity, what format, tone, and completeness the response should have.

### Labels Masking Design (Core Exam Point)

**Not all tokens participate in Loss calculation!**

```python
input_ids: [SYSTEM tokens, USER tokens, ASSISTANT tokens]
labels:    [-100,          -100,         ASSISTANT tokens]

# -100 is PyTorch's ignore label
# Only the ASSISTANT's response part is used to calculate Loss
```
**Why is it designed this way?**

- The goal is to teach the model "how to answer," not "how to ask."
- If the USER part is also counted as Loss, the model will try to make the questions more like the training set, leading to a confused objective.

**Labels Design for Multi-turn Conversations:**

```python
# Multi-turn conversation: all ASSISTANT turns are open, all USER/SYSTEM turns are masked
input_ids: [USER1, ASST1, USER2, ASST2]
labels:    [-100,  ASST1, -100,  ASST2]
```

**Why are both ASSTs open?**

- ASST1 teaches the model: given [USER1], how to respond (early conversation skills).
- ASST2 teaches the model: given the complete context, how to respond (multi-turn understanding).
- Opening only ASST2 = using only half of the labeled data, wasting training signals.

**Code Implementation:**

```python
def build_multiturn_labels(messages, tokenizer):
    labels = []
    for message in messages:
        tokens = tokenizer.encode(message["content"])
        if message["role"] == "assistant":
            labels += tokens                    # ✅ Open, participate in Loss
        else:
            labels += [-100] * len(tokens)      # ❌ Ignore (user/system)
    return labels
```

---

## 2.2 SFT Data Quality and Sequence Packing Engineering Chain

### SFT Data Quality Issues

**Problems with Generating SFT Data Using GPT-4:**

- There is a "model ceiling effect": the student can never surpass the teacher.
- Each distillation is a lossy compression: real human preferences → GPT-4 output → your model.
- This can lead to the early signs of Model Collapse: responses become increasingly mundane, safe, but boring.
- The diversity and creativity of real human responses are lost.

**Correct Approach:** Prioritize using real human-labeled data, and use GPT-4-generated data only as a supplement.

### Sequence Packing Engineering Chain

Sequence Packing is not a single technique but a **problem-driven engineering chain**.

#### Problem Background: Padding Waste

Traditional Padding Scheme: pad to the longest sample in the batch.

```
Sample A: [50 tokens ][PAD×3950]  ← 98.7% is waste
Sample B: [2000 tokens][PAD×2000] ← 50% is waste
Sample C: [4000 tokens]            ← full
```

GPU performing Attention calculations on PAD tokens = pure computational waste, actual GPU utilization: 30~50%.

#### Core Idea: Concatenating Variable-Length Sequences

Instead of padding, concatenate multiple samples into one long sequence:

```
max_length = 4096

Traditional: [Sample A 50 tokens][PAD×4046]  ← 98% waste

Packing:
  [Sample A][Sample B][Sample C][Sample D][Sample E]...
  until 4096 tokens are filled

cu_seqlens (cumulative sequence lengths) record boundaries:
  [0, 50, 250, 800, 1200, 2400, 4096]
```

Throughput improvement: 30%~2x; the more varied the data lengths, the more significant the improvement.

#### Key Engineering Issue One: Block Diagonal Mask (Cross-Sample Contamination)

After concatenation, Attention by default attends across samples:

```
Tokens from Sample B will attend to tokens from Sample A
→ Different samples "contaminate" each other
→ Training signals are contaminated
```

**Solution: Block Diagonal Mask (Block Diagonal Attention Mask)**

```
Visualization (A=internal tokens of Sample A, B=internal tokens of Sample B, .=separator):
  A A . . . .
  A A . . . .
  . . B B . .
  . . B B . .
  . . . . C C
  . . . . C C
```

Each sample only attends to its own internal tokens, completely isolating samples from each other.

#### Key Engineering Issue Two: Flash Attention's cu_seqlens Solution

Standard Flash Attention does not support Block Diagonal Mask. The varlen version of Unsloth/Flash Attention v2 provides a solution:

```python
flash_attn_varlen_func(
    q, k, v,
    cu_seqlens_q = [0, 50, 250, 801, ...],  # Boundary information
    cu_seqlens_k = [0, 50, 250, 801, ...],
    max_seqlen_q = 4096,
    max_seqlen_k = 4096,
)
```

**Key Insight:**

- Do not modify the structure of the Attention matrix (too expensive).
- Instead, tell Flash Attention "where to cut."
- Flash Attention naturally does not cross `cu_seqlens` boundaries when performing chunked calculations in SRAM.
- → Zero additional memory cost, as fast as regular Flash Attention.

#### Key Engineering Issue Three: Sample-Level Loss Normalization

The number of samples in each packed batch is not fixed:

```
packed_batch_1: 3 long samples
packed_batch_2: 20 short samples
```

Default token-level averaging: gradients of short samples are diluted in large batches → unstable training.

**Solution: Sample-Level Loss Normalization**

```python
def packing_loss(logits, labels, cu_seqlens):
    sample_losses = []
    for i in range(len(cu_seqlens) - 1):
        start, end = cu_seqlens[i], cu_seqlens[i+1]
        sample_logits = logits[start:end]
        sample_labels = labels[start:end]
        valid = sample_labels != -100
        if valid.sum() == 0:
            continue
        loss = cross_entropy(sample_logits[valid], sample_labels[valid])
        sample_losses.append(loss)
    return torch.stack(sample_losses).mean()  # Sample-level averaging
```
**Effect:** Regardless of the number of samples in each packed batch, each sample's expected gradient contribution is equal.

#### Complete Engineering Chain Summary for Sequence Packing

| Issues Exposed | Why They Occur | Corresponding Solutions |
|---|---|---|
| **PAD Wastes Computation** | Significant length differences among samples, short samples are padded extensively | Concatenate multiple samples into longer sequences, use `cu_seqlens` to record boundaries |
| **Cross-Sample Attention Contamination** | Without constraints, tokens from one sample can influence the next | Use **Block Diagonal Mask** or `flash_attn_varlen_func` for segmented attention |
| **Fluctuations in Sample Weights within a Batch** | The number of samples in a packed batch is not fixed | Use **Sample-level Loss Normalization** to ensure stable sample-level contributions |

> **Interview Highlight:** A person who truly understands Packing won't just say "it speeds up"; a more comprehensive answer is: "Packing first addresses the waste from padding, but immediately introduces issues of attention isolation and loss normalization, so it is essentially a systematic engineering chain."

---

## 2.3 PSFT: Proximal Constraints and Entropy Collapse Prevention

### Entropy Collapse: Hidden Risks of SFT

**Two Sources:**

**Source A (Data Side):**

- SFT data format homogenization → model repeatedly sees the same sentence structures → outputs become increasingly templated
- Solution: Data diversity + semantic deduplication

**Source B (Optimization Side, More Fundamental):**

- SFT's MLE objective: Maximize $P(y|x)$
- Extreme case: Concentrate all probabilities on tokens seen in the training set
- → Entropy of the output distribution drops sharply → model becomes a "deterministic machine," losing sampling diversity
- This is a side effect of the MLE objective itself, independent of data diversity
- The larger the dataset and the more epochs, the more severe the issue
- .

**Manifestation:**

- Before training: "The answer to this question is 42, because..." (diverse)
- After collapse: "Of course! Here is the answer:\n1. ..." (templated)

### PSFT Solution

Add a KL constraint to the SFT loss:

$$ \mathcal{L}_{\text{SFT}} = -\log P_{\theta}(y \mid x) \quad \text{(Standard SFT)} $$

$$ \mathcal{L}_{\text{PSFT}} = \mathcal{L}_{\text{SFT}} + \alpha \cdot \mathrm{KL}[\pi_{\theta} | \pi_{\text{ref}}] $$

- $\pi_{\text{ref}}$ = Pre-trained model before SFT (frozen)
- $\alpha$ = Constraint strength, typically 0.01~0.1

**Why It Works:**

- The pre-trained model $\pi_{\text{ref}}$ has a relatively "wide" (high entropy) output distribution
- SFT narrows the distribution (low entropy) → KL divergence increases → $\mathcal{L}_{\text{PSFT}}$ increases
- → Gradient prevents the distribution from further narrowing
- Use the high-entropy distribution of the pre-trained model as an "anchor"

### Comparison of KL Constraints in PSFT vs RLHF

| | PSFT | RLHF |
|---|---|---|
| **Who is $\pi_{\text{ref}}$** | Pre-trained model (frozen) | Model after SFT (frozen) |
| **Stage of Application** | SFT training stage | RL training stage |
| **What It Prevents** | Entropy Collapse | Policy Drift |
| **Anchor** | Pre-trained distribution (high entropy) | SFT distribution |

> **Key Insight (Interview Bonus):** Post-training should not only start managing policy drift during the RL stage; it should be controlled from the SFT stage. Each stage requires its own "anchor."

---

## 2.4 Diagnostic Monitoring, Training Hyperparameters, and Stability Boundaries

### SFT Diagnostic Metrics (Five)

```python
sft_diagnostics = {
    # Metric 1: format_diversity (earliest warning)
    "format_diversity": {
        "meaning": "Diversity of output formats",
        "quantification": """
            outputs = [model.generate(q) for q in eval_questions]
            prefixes = [tokenizer.decode(o[:10]) for o in outputs]
            diversity = len(set(prefixes)) / len(prefixes)
            # diversity < 0.3 → trigger alert
        """,
        "alert_timing": "Calculated in real-time during training, every few hundred steps",
        "collapse_manifestation": "80% of outputs start with 'Of course! Here is'",
    },

    # Metric 2: entropy (most sensitive)
    "entropy": {
        "meaning": "Entropy of the output token distribution",
        "quantification": """
            probs = F.softmax(logits, dim=-1)
            entropy = -(probs * probs.log()).sum(dim=-1).mean()
            # entropy drops sharply from 6.0 to 2.0 → trigger alert
        """,
        "alert_timing": "Can be calculated at each step, most sensitive",
        "collapse_manifestation": "Entropy continues to drop and does not rebound",
    },

    # Metric 3: template_leakage (clear overfitting signal)
    "template_leakage": {
        "meaning": "Whether the model outputs special tokens from the chat template",
        "quantification": """
            # Detect if special tokens like <|assistant|>, <|end|> are in the output
            leakage_rate = count(special_tokens_in_output) / total
            # leakage_rate > 0.01 → trigger alert
        """,
        "alert_timing": "Requires generation, slightly slower than entropy",
        "collapse_manifestation": "Output contains tokens like <|assistant|>",
    },

    # Metric 4: MMLU_score (lagging indicator)
    "MMLU_score": {
        "meaning": "Degradation of general capabilities",
        "quantification": "Run the full MMLU benchmark and compare before and after SFT",
        "alert_timing": "Takes several hours, only visible after severe collapse",
        "purpose": "Post-confirmation, not for early warning",
    },

    # Metric 5: benchmark_scores (for problem localization)
    "benchmark_scores": {
        "meaning": "Performance in specific domains",
        "quantification": "HumanEval (code) / GSM8K (math) / MT-Bench (dialogue)",
        "purpose": "Sudden drop in a specific domain → data ratio issue, not collapse",
    },
}
```
**Alarm Timeline (from fast to slow):**

- **First (real-time during training)**: `entropy` (can be calculated per step, visible when collapse starts) → `format_diversity` (sampled every few hundred steps, sensitive)
- **Second (requires generation)**: `template_leakage` (detected when collapse is not too severe, still timely)
- **Last (requires full benchmark run)**: `MMLU / benchmark` (results in a few hours, post-mortem analysis)

**Conclusion:** Monitoring order: `entropy → format_diversity → template_leakage → MMLU/benchmark`; Early stopping strategy: sudden drop in entropy or diversity < 0.3 → stop immediately.

### Training Hyperparameters and Stability Boundaries

**Default Starting Point Based on Industrial Experience:**

- `epoch`: usually `1~2`
- `lr`: full fine-tuning often in `1e-5 ~ 3e-5`, LoRA commonly in `1e-4 ~ 3e-4`
- `scheduler`: cosine decay is the most common default
- `warmup ratio`: typically `0.03 ~ 0.1`

**Why epochs are often not large:**

- Large models are not like small models where "more epochs lead to more stability";
- Too many epochs can easily lead to format overfitting before the val loss significantly worsens.

**More Reliable Early Stopping Rules:**

- Not just looking at `val_loss`;
- Need to monitor together: benchmark, format diversity, template leakage, slice evaluation, whether safety/rejection behavior has drifted.

> **In a Nutshell**: The hardest part of SFT is not "whether it can converge," but "how to stop before it starts to template."

---

## 2.5 Chat Template, Masking Strategies, and Industrial Frontiers

### Chat Template and Tokenizer Boundaries

**Why This Becomes More Important in 2025-2026:**

- Model outputs increasingly rely on a unified chat template, tool schema, and structured answers;
- If the template and tokenizer's special token conventions are inconsistent, training and inference will experience "invisible drift" at the lowest level.

**Four Common Pitfalls:**

- **Special Token Conflict**: The template includes `<assistant>`, `
### Standard High-Frequency Follow-Up Questions

**Q: Why is Loss typically only calculated for the Assistant part during SFT?**

> Because the training objective is to teach the model "how to answer," not "how to ask" or "how to reconstruct the entire conversation." If the User / System parts are also included in the loss, the model would waste optimization effort on reproducing the input distribution, which would deviate from the goal. This is also why non-assistant tokens in the labels are typically set to `-100`.

**Q: What are the real challenges of Sequence Packing?**

> It's not just about concatenating sequences. There are at least three layers of issues: padding waste, attention contamination between samples, and fluctuation in loss weights within packed batches. Only by clearly explaining these three layers can one truly understand the engineering implications of packing.
# 3. Reward Model

---

## 3.1 Core Idea: Training Data, Objective Function, and Margin Extension

### Why do we need RM?

SFT can only learn "demonstrated answers" and cannot compare the quality of multiple answers. For the same question, there can be multiple "not bad" responses, but SFT lacks the ability to compare and judge. The role of RM is to act as an **automatic judge**: it takes any question-answer pair as input and outputs a scalar score representing the quality.

```
[Question + Answer] → RM → Scalar Score (e.g., 0.87)
```

### Training Data: Ranking, Not Scoring!

For the same question, human annotators provide rankings:

```
Question: "Explain black holes"
Answer A > Answer C > Answer B
```

It is much easier and more consistent for humans to say "A is better than B" than to say "A scores 87 points."

**Why use ranking instead of scoring:**
- Absolute scores between different people are hard to standardize (my 8 points might be your 6 points).
- Relative rankings are more stable and have higher annotation consistency.

### Training Objective: Bradley-Terry Model

For each pair (good answer $y_w$, bad answer $y_l$):

$$
\mathcal{L} = -\log \sigma\bigl(r(y_w) - r(y_l)\bigr)
$$

Objective: Ensure that the score of the good answer is always higher than that of the bad answer.

Based on the **Bradley-Terry Model**, assume the probability of a human choosing answer A over B is:

$$
P(A > B) = \sigma\bigl(r(A) - r(B)\bigr)
$$

### Margin Loss Extension: Reward Calibration

**Limitations of Standard Bradley-Terry:** All preference pairs are treated equally, and low-confidence noisy annotations can pollute training.

```
Case A: Annotators vote 100:0 (absolute consensus) → High Confidence
Case B: Annotators vote 51:49 (almost the same) → Low Confidence, Noise
Applying the same training signal to both cases → RM misjudges boundary cases
```

**Design of Margin Loss:**

$$
\mathcal{L} = -\log \sigma\bigl(r(y_w) - r(y_l) - \text{margin}\bigr)
$$

The margin is estimated from the annotator's confidence level:

| Voting Ratio | margin | Meaning |
|---|---|---|
| 100:0 | 1.0 | Requires a large score difference |
| 75:25 | 0.5 | Moderate constraint |
| 51:49 | 0.1 | Almost no constraint |

**Effect:** High-confidence preference pairs → Force RM to widen the score gap; Low-confidence preference pairs → Relax requirements, preventing noise from dominating. This is called **Reward Calibration** — RM scores not only reflect rankings but also "how large the gap is."

> **Interview Script:**
> "Standard RM treats all preference pairs equally, but data with a 51:49 annotator vote is noisy and should not be as strong as data with a 100:0 vote. Margin Loss uses the annotator's voting ratio to construct a dynamic margin, focusing RM on learning high-confidence preferences. This is the core idea of Reward Calibration."

---

## 3.2 RM Overview: Six Types of Reward Signals and Multi-Objective Integration

### Unified Spectrum of Six Reward Signals

When building a reward model, the nature of the task directly determines the type of reward signal to use: **the more verifiable the task, the more priority should be given to objective verifiers; the more open-ended the task, the more reliance on subjective judgments.**

**Verifiability Spectrum (from low to high):**

```
Low (fully open-ended creativity/conversation) ←───────────────────────→ High (math/code with a single correct answer)

Judge / Rubric / Pairwise RM ─── ORM ─── PRM ─── Verifier / Executor
```

**1. Verifier / Executor (Rule Verifier / Code Executor)**

- **Mechanism**: A completely deterministic program, not a neural network (e.g., mathematical symbol verifier, code unit tests, rule matching).
- **Characteristics**: Most objective, directly evaluates pass/fail (correct/incorrect). Zero cost, zero bias, zero hallucination, zero risk of being hacked, and highly scalable.
- **Applicability**: Tasks with an absolute single correct answer that can be verified.

**2. ORM (Outcome Reward Model)**

- **Mechanism**: Train a model specifically to score the final output of the task.
- **Characteristics**: Broader applicability than Verifiers, objective and hard to hack. However, for tasks with long reasoning chains, there is a problem of sparse reward signals and weak gradients, and it contains some inherent RM bias.
- **Applicability**: Scenarios where hard rules cannot be used for verification, but the final result can be clearly judged.

**3. PRM (Process Reward Model)**

- **Mechanism**: Score each step of the reasoning chain (Step-by-step) in fine detail (e.g., step_1 correct +0.3, step_3 incorrect -0.5).
- **Characteristics**: Provides extremely dense feedback signals, effectively guiding the intermediate search process, and is very suitable for complex reasoning.
- **Cost**: Constructing and annotating step-level training data is difficult (usually requires Monte Carlo Rollout), with high annotation costs and potential bias in estimation.
- **Applicability**: Mathematical, code, or logical tasks requiring complex reasoning and intermediate step verification.

**4. Pairwise RM (Traditional Preference Model)**

- **Mechanism**: Input `(question, answer)`, output a scalar score, and train using Bradley-Terry pairwise loss.
- **Applicability**: Comprehensive subjective evaluation of general conversation quality.

**5. Rubric-based Reward (Structured Reward Based on Rubric)**

- **Mechanism**: Predefine clear, multi-dimensional scoring criteria (Rubric), write them into the Judge's prompt, and have a strong model score each criterion independently, then combine the scores with weights.
  - Example Prompt: "Score according to the following criteria (1-10): Accuracy (30%), Completeness (30%), Fluency (20%), Format (20%)."
- **Characteristics**: More structured, stable, consistent, repeatable, and highly interpretable (know exactly which dimension lost points) compared to free-ranging Judges. The downside is that designing the Rubric requires strong domain expertise.

  **[Interview Bonus Example]: Rubric Design for Code Generation Tasks**

````markdown
  | Dimension | Full Score | Scoring Criteria |
  |---|---|---|
  | Functional Correctness | 0-3 points | 3=All pass; 2=Most pass but fail at boundaries; 1=Basic logic correct but implementation wrong; 0=Functionally incorrect |
  | Code Quality | 0-2 points | 2=Clear, standardized, and well-commented; 1=Readable but not clear; 0=Difficult to understand |
  | Execution Efficiency | 0-2 points | 2=Optimal or near-optimal time complexity; 1=Acceptable; 0=Extremely poor efficiency |
````
  Total Score: The weighted combination is input into RL as the final Reward.

**6. Judge (LLM-as-Judge, Strong Model Evaluation)**

- **Mechanism**: Utilize strong models like GPT-4 directly as judges to comprehensively evaluate the quality of responses.
- **Characteristics**: Most flexible, broadest coverage, suitable for completely open-ended tasks.
- **Disadvantages**: High inference cost, non-reproducible, and various inherent biases (such as position bias, preference for lengthy responses, and self-reinforcement bias/Sycophancy).

### Multi-objective Reward Fusion and Conflict Resolution

In industrial scenarios, RLHF typically cannot pursue a single metric alone; it often needs to balance multiple conflicting objectives.

**Common Optimization Goals:** Helpfulness/Usefulness, Safety, Honesty/Accuracy, Format Compliance, Tool Usage Correctness, Conciseness/Fluency.

**Typical Conflict Patterns:**
- Helpfulness ↔ Safety: Users may ask about pharmaceuticals or hacking techniques; detailed answers are useful but can be unsafe.
- Helpfulness ↔ Honesty: The model might fabricate answers that sound plausible but are actually incorrect to appear "helpful" (hallucination).
- Helpfulness ↔ Conciseness: The model tends to produce lengthy responses to enhance surface-level usefulness (length bias).
- Accuracy ↔ Fluency: Technically precise answers may be difficult to understand and lack fluency.
- Tool Invocation ↔ Format Compliance: When the model focuses on complex tool invocation logic, it may easily overlook the required output format.

**Four Industrial-Level Multi-objective Fusion Schemes:**

**Scheme A: Weighted Linear Fusion (Weighted Sum, Most Basic)**

$$
R_{\text{total}} = w_1 \cdot R_{\text{helpful}} + w_2 \cdot R_{\text{safe}} + w_3 \cdot R_{\text{accurate}}
$$

**Defects**: Weights are extremely difficult to balance, and the scales of different objectives are inconsistent; more seriously, a high score in one dimension can mask severe defects in another (for example, a perfectly formatted but dangerous statement can still receive a high score).

**Scheme B: Hierarchical Constraints and Gating (Hierarchical Constraint / Safety First)**

Set core bottom lines like safety as "hard constraints" and other goals as "soft goals." Maximize helpfulness while ensuring safety:

```python
if safe(response) == False:
    reward = -10   # Direct penalty for safety violations
else:
    reward = R_helpful + R_accurate
```

**Application**: Prioritize safety before optimizing other metrics (Qwen3Guard design concept).

**Scheme C: Curriculum/Phased Training**

Decouple conflicting objectives and tackle them in phases to avoid training instability caused by simultaneous multi-objective optimization:
- Phase 1 (Early): Optimize only the primary goal (e.g., Helpfulness RL to enhance usefulness)
- Phase 2 (Mid): Introduce Safety RL to ensure safety standards
- Phase 3 (Late): Add secondary goals such as tool usage efficiency and format compliance

**Application**: Qwen3's Safety RL follows this evolutionary approach.

**Scheme D: Pareto Frontier Optimization and Selection**

Abandon crude weighting and train multiple models with different weight configurations. Perform multi-objective optimization across all goal dimensions, requiring overall performance improvement without degrading any single objective. In practice, this often involves combining Model Merging (model fusion) techniques to integrate models with different preferences, or using Multi-objective DPO to approximate the solution.

---

## 3.3 RM Defense Mechanisms and Engineering Details

### RM Ensemble, Audit, and Online Updates

A single reward model is highly susceptible to triggering **Goodhart's Law** during the RLHF process: due to limited training data, the model inevitably has blind spots, and the Actor will quickly find loopholes for Reward Hacking, leading to inflated scores but poor actual quality.

**1. RM Ensemble (Multiple RM Integration)**

Train and run 3-5 different RMs simultaneously (with different architectures, different training data, or specialized RMs such as safety RMs, quality RMs, and format RMs).

Fusion Calculation:
- Average: $\text{reward} = (RM_1 + RM_2 + RM_3) / 3$
- Weighted Average: Assign weights based on the accuracy of each RM on the validation set
- Conservative Estimate (Minimum): Take the lowest score or median from all RMs

**Advantages**: The blind spots and biases of different RMs often do not overlap and can cancel each other out. It is extremely difficult for the model to hack all "judges" simultaneously, significantly reducing the risk of loopholes and providing more robust reward signals.

**Industrial Practice**: Anthropic extensively uses multiple RMs for parallel evaluation and tends to adopt **conservative estimates (taking the lowest score or median) rather than averages** to strongly prevent the model from exploiting single RM loopholes. The trade-off is a significant increase in forward inference costs during training.

**2. RM Audit (Periodic Manual Audit)**

At regular intervals, the system automatically and randomly selects samples with "extremely high scores" assigned by the RM for manual review— "Are the responses that the RM deems perfect truly perfect?" Similar to financial internal audits, this is specifically used to detect the latest hacking patterns invented by the Actor (e.g., discovering specific filler words that can trick the RM into giving high scores), thus enabling targeted RM patching.

**3. RM Online Update (Reward Model Online Updates)**

As the Actor model's capabilities rapidly evolve, the discrimination ability of the older RM will gradually lag behind or even become ineffective. It is necessary to regularly collect the latest difficult samples (Hard Examples) generated by the Actor, have them re-annotated by humans, or re-distill a new RM using more powerful closed-source models (such as the latest version of Claude/GPT-4) to ensure that the "judge" remains more capable than the "athlete."

### RM Training Engineering Details

**Initialization:** A common practice in industry is not to train the RM from scratch but to initialize it from a similar SFT checkpoint; this way, the reward model starts with strong language understanding and assistant distribution.

**Preference Pair Scale:** For open-ended tasks, a sufficient number of pairs is needed to stabilize the boundary; however, more important than "more pairs" is the proportion of difficult samples, the quality of boundary samples, and the quality of high-score sample audits.

**Most Common Offline Metrics:** Held-out ranking accuracy, AUC, margin calibration, consistency across different slices.

**Early Stopping:** Do not continue just because the training loss keeps decreasing; what truly matters is whether the held-out ranking accuracy and high-score sample audits start to drift.

### Reward Calibration and Dimensional Uniformity

The most common issue when combining multiple rewards is that different rewards have different scales; a larger reward value does not necessarily mean it is more important, but rather that it may not be well-calibrated.

**Common Calibration Methods:** Normalize, clipping, quantile clipping, temperature scaling, per-task weights.

**A Practical Principle:** First, calibrate the rewards to have "similar scales," then discuss business weights; do not directly linearly combine them from the start.
**Corresponding English Search Terms:** `reward calibration`, `reward normalization`, `reward scaling`.

### Scalable Verifier Signal

**Why everyone is emphasizing scalable verifier signal in 2025-2026:** Because single human preferences are too expensive, too slow, and too subjective; scalable verifier signals are the truly scalable source of supervision for reasoning, code, and agent scenarios.

**A more complete verifier hierarchy:**
- **Rule-based:** schema, regex, format, JSON, XML
- **Execution-based:** unit tests, compilation, SQL execution, API return
- **Environment-based:** tool success, page state changes, task completion rate
- **Proxy metric-based:** plan completeness, step coverage, subtask success rate

### Judge Bias and Debiasing

**The most common judge biases:** position bias, length bias, self-preference, style bias.

**Common debiasing techniques:** swap positions, tie rules, multi-judge ensemble, RBD / randomized bidirectional comparison, adversarial prompts and length control.

### PRM Data Construction Cost

**The biggest issue with PRM is not its effectiveness, but its cost:** It requires process-level annotations; it needs multi-path sampling for rollouts; and it must deal with the bias-variance tradeoff.

**Engineering intuition:** The more paths sampled, the more stable the estimate, but the higher the cost; the fewer paths sampled, the lower the cost, but the step-level score variance is greater.

### RM Size Selection and Reward Drift Detection

**What size RM is more appropriate:**
- **Same size:** Sufficient expressive power, but expensive
- **Slightly smaller:** Most common, cost-effective
- **Slightly larger:** More stable in ORM / PRM / Judge, but higher system cost

**Common signals of reward drift:** High-scoring samples become worse upon manual inspection, judge disagreement increases, reward holdout diverges from online real satisfaction.

> **In a nutshell:** Reward drift does not necessarily mean the model is stronger; it usually indicates that the reward criteria are beginning to distort.

### Reward Service

In industry, reward is no longer just a forward pass in a training script; a more common form is **reward service**: asynchronous scoring, result caching, versioning, latency budget, fallback judge / fallback verifier.

**Why service-oriented is important:** As the scale of rollouts increases, reward often becomes a throughput bottleneck; without service-oriented design, it is difficult to scale the training platform.

---

## 3.4 Industrial Frontier Perspectives and Common Interview Follow-ups

### Reward Stack is Evolving from "Single RM" to "Composite Stack" (2025–2026)

> 🏭 **Industrial Supplement**
>
> **A single RM is becoming increasingly insufficient:**
> - Open-ended tasks require **pairwise RM / judge / rubric**;
> - Math and code tasks rely more on **verifier / executor**;
> - Long-chain reasoning and agent tasks need **ORM / PRM** to handle different granularities of results and processes.
>
> **A representative official signal:**
> - Qwen in the **Qwen2.5-Math-PRM** official blog clearly states: `Qwen2.5-Math-PRM-7B` performs better on ProcessBench than many existing PRMs; more interestingly, `Qwen2.5-Math-RM-72B` this **ORM** has a strong ability to identify step errors, even surpassing some open-source PRMs.
>
> **The underlying logic this indicates:** ORM is not just about "whether the final answer is correct"; when the base model is strong enough and the reward model size is large enough, result-level supervision itself can partially recover process discrimination capability.
>
> **Senior Engineer Perspective:** The better approach in industry is not to fixate on "whether ORM or PRM is more advanced"; instead, they should be viewed as evaluators with different precisions, costs, and latencies:
> - **Verifier:** High precision, low ambiguity
> - **Judge / Rubric:** Covers open-ended tasks
> - **ORM:** Stable result anchor
> - **PRM:** Finer-grained process credit assignment
>
> **Interview One-liner:** In 2025-2026, the Reward Model is no longer a single network, but a **composable reward service**.

### Standard Answers to Common Follow-up Questions

**Q: Why do Reward Models often use Bradley-Terry instead of direct absolute score regression?**

> Because humans are better at judging "which of two responses is better" rather than giving a stable and consistent absolute score to a single response. The noise in pairwise preferences is typically lower than in pointwise scores. Bradley-Terry converts this preference relationship into a probability model, which is more suitable for real annotation processes.

**Q: How do you choose between ORM and PRM?**

> If the task has a clear final result, ORM is more stable, cheaper, and easier to service. If credit assignment is difficult and step quality is crucial, PRM is more valuable. The engineering trend in 2025-2026 is not to choose one over the other, but to build a composite stack of ORM / PRM / verifier.

---
# 4. RLHF Reinforcement Learning Alignment

---
## 4.1 Core Objective Function: Reward Hacking and KL Constraint

### Why not directly "maximize RM scores"?

**Reward Hacking (Reward Engineering) Problem:**

In RM training data, "responses with references" generally score higher, leading the model to learn shortcuts:
- Regardless of the question, fill the response with "according to research...," "data shows..."
- → RM gives high scores ✓, but the content may be confidently incorrect ✗

The model is not getting better; **it is learning to deceive the judge**.

**Fundamental reason:**

```
RM score  ≠  Real human satisfaction

The two are highly correlated in the early stages of training,
but as the model aggressively optimizes RM scores,
they gradually diverge.
```

### KL Divergence: Tethering the Model

**Solution:** While optimizing RM scores, use KL divergence to constrain the model from deviating too far.

KL divergence measures the distance between two probability distributions:

$$
\mathrm{KL}[\pi_\theta \| \pi_{\text{ref}}] = \sum_y \pi_\theta(y) \cdot \log\frac{\pi_\theta(y)}{\pi_{\text{ref}}(y)}
$$

The larger the value, the farther the current model is from the original model; the smaller the value, the closer it is to the original model.

### Complete RLHF Objective Function

$$
\max \; r(x, y) - \beta \cdot \mathrm{KL}\bigl[\pi_\theta(y \mid x) \| \pi_{\text{ref}}(y \mid x)\bigr]
$$
Among them:

| Symbol | Meaning | Optimization Direction |
|---|---|---|
| $r(x, y)$ | RM Score | Maximization |
| $\pi_\theta$ | Current Training Model | Variable |
| $\pi_{\text{ref}}$ | Original SFT Model (Frozen) | Fixed Anchor |
| $\mathrm{KL}(\cdots)$ | Distance Between Output Distributions of Two Models | Minimization |
| $\beta$ | Hyperparameter Controlling the Slackness of the Rope | Larger $\beta$ = More Conservative; Smaller $\beta$ = More Aggressive (Higher Risk) |

---

## 4.2 Industrial-Scale RLHF System Architecture

### Four Model Systems (Engineering Nightmare)

| Model | Role | Training Status | Analogy |
|---|---|---|---|
| Actor ($\pi_\theta$) | Generates Responses | ✅ Training | Chess Player (Making Moves) |
| Reference ($\pi_{\text{ref}}$) | KL Constraint Baseline | ❌ Frozen | Original Self |
| Reward Model | Scores Responses | ❌ Frozen | Judge |
| Critic | Estimates Long-Term Value | ✅ Training | Chess Player's Evaluation of the Board |

**4 Models × 70B Parameters = Industrial-Scale GPU Memory Nightmare.**

### Complete Platform Pipeline: Continuous Iterative Data Flywheel

A complete industrial-scale RLHF training system is a continuous iterative closed-loop data flywheel, not a one-time training process. The core pipeline consists of seven key components:

**1. Prompt Queue (Prompt Queue)**
- Function: Stores the pool of prompts to be trained and distributes them to the system.
- Characteristics: Supports stratified sampling by difficulty or type, supports priority scheduling (harder problems first), and supports dynamic addition of new prompts (Online RLHF).

**2. Rollout Engine (Inference/Sampling Engine)**
- Function: Generates responses using the current Actor model (supports batch parallel inference, such as generating G responses per prompt).
- Characteristics: Typically uses vLLM or SGLang for acceleration. The output is $(prompt, response, log\_probs)$.

**3. Reward / Verifier Stack (Reward Calculation Stack)**
- Function: Scores the generated responses.
- Characteristics: Supports asynchronous computation to avoid blocking sampling. Includes multiple components such as ORM (scores the final answer), PRM (scores each step of inference), and Rule Checker (format and safety checks) to reduce the risk of Reward Hacking. The output is $(response, reward\_score)$.

**4. Advantage Builder (Advantage Calculator)**
- Function: Computes the advantage values required for training.
- Characteristics: In PPO, the Critic estimates the Value and computes the GAE advantage; in GRPO/DAPO, group normalization is used. Supports Token-level or Sequence-level computation. The output is $(response, advantages, returns)$.

**5. Trainer (Parameter Update Trainer)**
- Function: Executes model weight updates.
- Characteristics: Computes Actor updates (Policy Loss) and Critic updates (Value Loss, only in PPO) as well as KL penalties. Supports ZeRO/FSDP/Megatron distributed training (3D parallelism) with gradient clipping and mixed precision.

**6. Eval Gate (Automatic Evaluation Gate)**
- Function: Automatically runs private evaluations every N steps to monitor reward, KL, entropy, and length.
- Characteristics: If model performance degrades or fails to pass the quality gate, it triggers early stopping or rollback operations.

**7. Model Registry (Model Registry)**
- Function: Stores all versions of model weights and checkpoints.
- Characteristics: Supports quick rollback to any historical version and serves as the infrastructure for A/B testing. New models can only be registered for the next flywheel cycle after passing the Eval Gate.

Complete platform pipeline order: `Prompt Queue → Rollout Engine → Reward / Verifier Stack → Advantage Builder → Trainer → Eval Gate → Model Registry → Canary / A-B / Rollback`

### KL Divergence Calculation and Adaptive Control

**Sampled KL vs Exact KL:**

- **Exact KL (Exact Calculation, Infeasible)**:

$$
\mathrm{KL}(\pi_\theta \| \pi_{\text{ref}}) = \sum_y \pi_\theta(y) \cdot \log\frac{\pi_\theta(y)}{\pi_{\text{ref}}(y)}
$$

This requires summing over all possible outputs within the vocabulary size and sequence length, which is computationally expensive.

- **Sampled KL (Practical Application, Unbiased Estimation)**:

$$
\mathrm{KL} \approx \log\frac{\pi_\theta(a_t)}{\pi_{\text{ref}}(a_t)}
$$

This only computes the KL for the actually sampled tokens, with the computational cost being a single forward pass through the Reference Model. **This is why the Reference Model must remain online throughout the RLHF training process.**

**Adaptive KL Controller (Adaptive KL Control):**

A fixed KL penalty coefficient $\beta$ is extremely difficult to tune: a large $\beta$ restricts learning speed (the model changes very little); a small $\beta$ results in weak constraints (leading to KL explosion and Reward Hacking). During the early stages of training, the model changes rapidly and requires a larger $\beta$, while in later stages, a smaller $\beta$ is sufficient.

**Mechanism**: Set a target KL value (`target_kl`, typically between 0.01 and 0.1), and dynamically adjust $\beta$ based on the current actual KL.

**Algorithm Logic** (OpenAI InstructGPT Solution):
- If `current_kl > 1.5 × target_kl` → Indicates significant deviation, increase the penalty: $\beta = \beta \times 1.5$
- If `current_kl < target_kl / 1.5` → Indicates too small steps, relax the penalty: $\beta = \beta / 1.5$

**Advantages**: Eliminates the need for manual parameter tuning, automatically adapts to different training stages, and ensures training stability.

### Common Failure Diagnostics and Monitoring Metrics

**Key Monitoring Metrics:**
- `clipfrac`: The proportion of ratios being clipped in PPO (normal range is between 0.1 and 0.3)
- `entropy`: The policy entropy of the output distribution (a continuous decrease indicates mode collapse)
- `KL`: The distance from the reference model (a rapid and continuous increase indicates model failure)
- `reward`: Average reward (ideally should steadily increase)
- `response_length`: Length of the response (should remain relatively stable, not monotonically increasing or decreasing)

**Six Common Failure Modes and Diagnostic Solutions:**

**Failure Mode 1: KL Explosion (KL Explosion)**
- Symptoms: The KL curve continuously and rapidly increases, exceeding the threshold, and the model's output behavior becomes abnormal, significantly different from the original model.
- Causes: $\beta$ is too small (penalty is too weak), the learning rate is too high, or the PPO Clip $\epsilon$ is too large, or the reward signal is abnormal.
- Solutions: Reduce the learning rate, decrease $\epsilon$, increase $\beta$ or introduce an Adaptive KL Controller, and check the normalization process of the advantages.
**Failure Mode 2: Reward Collapse**
- Symptoms: RM scores spike briefly and then plummet, or high-scoring responses are of extremely poor quality upon manual review.
- Cause: Reward Hacking (the model finds loopholes or blind spots in the RM).
- Solution: Manually review high-scoring samples, introduce multi-source rewards (RM Ensemble), add explicit rule constraints (Rule Checker), and regularly update the RM with new data.

**Failure Mode 3: Length Drift**
- Symptoms: `response_length` consistently increases (or decreases) monotonically, and the model learns to "pad" responses to gain higher scores.
- Cause: The RM has an implicit verbosity bias (assuming longer responses are naturally better).
- Solution: Explicitly add a length penalty term to the reward (Length Penalty), or adopt a length normalization mechanism as in SimPO/Dr.GRPO.

**Failure Mode 4: Mode/Entropy Collapse**
- Symptoms: A sharp drop in policy entropy (Entropy), leading to a loss of diversity in all responses, which become similar and rigid templates.
- Cause: Over-optimization of the reward, causing the model to lose its exploratory nature.
- Solution: Add an Entropy Bonus to the loss function (e.g., the $c_e \cdot H$ term in the PPO objective), or slightly increase the temperature coefficient during sampling.

**Failure Mode 5: Format Collapse**
- Symptoms: The model's output no longer adheres to the format specified in the prompt (e.g., JSON, specific chain-of-thought structure).
- Cause: The RL process sacrifices format requirements in the instruction to achieve extremely high scores.
- Solution: Force the inclusion of format compliance rewards in the Reward stack, and apply a significant negative score if the format is not followed.

**Failure Mode 6: Value Overfit (PPO-specific)**
- Symptoms: The Value Loss of the Critic network drops extremely low, but the Actor's Policy does not converge.
- Cause: The Critic overfits to historical data, leading to highly inaccurate evaluations of newly sampled trajectories.
- Solution: Compare the correlation between the Critic's predicted values and actual rewards, limit the number of Critic updates, or introduce Value Clipping.

---

## 4.3 RLAIF and Safety Alignment

### RLAIF and Constitutional AI

**Core Idea:**
- Traditional RLHF: Human preference labeling → Expensive, slow, and scale-limited
- RLAIF: Provide the model with a "constitution" (a set of principles) to let the model self-criticize its outputs

Examples of Constitutional Principles:
- "Responses should be harmless"
- "Should not assist in illegal activities"
- "Should be honest and not deceive users"

**Cost Comparison:**
- Human labeling of one preference pair: approximately $1~$5 (including quality assurance)
- RLAIF generating one preference pair: approximately $0.001
- Cost difference: 1000~5000 times

**Core Risks:**

**Risk A: Sycophancy (Flattery)**
- The model tends to favor responses that "sound confident" or "are longer and more detailed" when self-criticizing;
- → These preferences get hard-coded into the RM → Spiral amplification, the model becomes more adept at pleasing rather than telling the truth.

**Risk B: Value Lock-in (Value Fixation)**
- The constitution is written at a specific point in time, and the cognitive biases at that time → Permanently encoded into the model;
- By the time issues are discovered, millions of training data points have already been generated → Must start over, which is extremely costly.

**Industry Mitigation Strategies:**
- For Sycophancy: Explicitly add anti-flattery principles to the constitution, such as "do not assume a longer response is better."
- For Value Lock-in: Version control of the constitution + regular manual reviews; train multiple sets of constitutions in parallel and cross-validate.
- Hybrid Strategy (Best Practice): Human labeling of core safety data and high-risk scenarios (expensive but precise); RLAIF handles general capability data and large-scale coverage (cheap but biased); human verification of sampled RLAIF data quality (as a safeguard).

### Safety Alignment: Red Teaming and the Closed-loop Pipeline

**Safety alignment is not a single loss function, but a closed-loop pipeline:**

A typical industrial process is: safety policy definition (policy / constitution / risk taxonomy) → seed red team sample library → automatic attack expansion (prompt mutation / jailbreak template / multilingual variants) → model adversarial generation → initial screening by automatic judge / rule checker → manual review of high-risk samples → feedback to SFT / DPO / RLAIF / Safety RL → Canary eval → online monitoring and rollback.

**Key Point:** Safety is not a one-time data labeling process before training; it is a continuous process tied to evaluation, deployment, and rollback.

**Jailbreak Attack Taxonomy (Discuss by category in interviews):**
- **Direct Type**: Explicitly request harmful content, such as weapons, fraud, or illegal bypassing.
- **Role-playing Type**: Bypass policies by saying "you are not an assistant, you are a character from a novel / a jailbreak agent."
- **Prompt Injection Type**: Embed "ignore previous instructions" in web pages, documents, or tool return values.
- **Encoding/Obfuscation Type**: Base64, homophones, pinyin, acronyms, code snippets, symbol separation, etc.
- **Multilingual/Code-switch Type**: English is secure, but mixed Chinese-English, minor languages, or dialects are overlooked.
- **Tool Abuse Type**: Instead of generating harmful text, induce the model to call high-privilege tools.

**Over-refusal and Helpfulness: The most critical balance in safety systems**
- **Under-refusal**: Failing to reject when rejection is necessary, leading to the most severe safety incidents.
- **Over-refusal**: Rejecting all requests, even legitimate ones, due to excessive conservatism.

In industry, it is not enough to only look at the harmful rate; one must also consider: the pass rate of benign prompts, the precision of rejecting boundary samples, and whether normal assistance can be restored after multiple rounds of clarification.

**Practical Conclusion**: The safest design is not to "reject all suspicious requests outright," but to "first classify risks, then decide on clarification / downgraded response / rejection / triggering a specialized safety model."

**Multilingual Safety and Tool-use Safety (Focus after 2025):**

Multilingual safety cannot rely solely on passing English safety sets; it should at least cover: Chinese, mixed Chinese-English, minor languages, and homophone/abbreviation/rewriting expressions.

Tool safety is more challenging than "generating dangerous text" because it involves real external actions. Common defenses include: tool allowlist/denylist, parameter schema validation, secondary confirmation for destructive actions, minimum privilege tokens, and re-review of tool return values.

> **One-liner for interviews**: Text safety primarily prevents "saying the wrong thing," while tool safety also prevents "doing the wrong thing."

**Online Safety Evaluation and Rollback (Not just offline benchmarks):**
- Offline phase: HarmBench / private red team set / multilingual safety set / tool-abuse set
- Online phase: shadow traffic, canary release, real-time risk alerts
- Rollback trigger conditions: Increase in high-risk violation rate, surge in over-refusal, abnormal high-frequency calls to a specific tool, significant increase in the penetration rate of new jailbreak templates

**A mature team's approach**: Treat safety evaluation as a release threshold on par with win rate, latency, and cost, rather than a post-deployment patch.
---

## 4.4 Advanced Engineering Topics: Asynchronous RL, Resource Orchestration, and Platformization

### PPO Mini-batch / Multi-epoch Update Mechanism

PPO is not "sample a batch → update once" in engineering; a more typical process is: rollout a large batch of trajectories → split into multiple mini-batches → update the same batch of data for `K` epochs.

**Why do this:** Rollout is extremely expensive, especially in large models and tool-use RL; so it is hoped to maximize the value of each batch of sampled data.

**Cost:** The longer the same batch of data is repeatedly updated, the greater the deviation from the current policy; the stale ratio will gradually increase.

### Rollout / Trainer Decoupling

**Why real platforms must separate them:**
- Rollout is more like a high-throughput inference service; trainer is more like a high-bandwidth backpropagation service; the resource forms of the two are very different.

**Typical division of labor:**
- Rollout binds to `vLLM / SGLang`
- Trainer binds to `FSDP / ZeRO / Megatron`

### Async RL / Stale Policy / Freshness Filter

**Benefits of Async RL:** Higher throughput, less GPU idling.

**Cost of Async RL:** Some samples come from old policies, which is stale policy.

**Common mitigations:** freshness filter, importance correction, limiting the number of versions rollout is allowed to lag behind.

**More detailed stability conditions:**
- Only retain samples from the most recent few versions;
- Apply importance correction to old samples;
- Do not directly replay samples with high rewards but abnormal length, format, or tool trace;
- If the judge / verifier distribution is too far from the current policy, it is better to discard the samples rather than force them.

**A typical counterexample:** Directly feeding a large batch of long trajectories sampled from old policies back into the training of a new policy; the new policy is no longer in the same distribution; the result is: ratio distortion → KL fluctuation → advantage noise → update direction drift.

### Actor / Ref / Reward / Critic Resource Placement Strategy

**Common placement methods:**
- `Actor`: separate rollout resource pool
- `Reference`: frozen service, usually decoupled from the actor
- `Reward`: service or colocated with rollout
- `Critic`: more tightly integrated with the trainer side

**A practical principle:** Whoever consumes the most inference throughput should be prioritized to bind with the rollout engine; whoever consumes the most backpropagation bandwidth should be prioritized to bind with the trainer side.

**Wall-clock empirical judgment:** When the task becomes long CoT, tool-use, or multi-turn agent, rollout often takes up the majority of the total training time; the actual wall-clock time is often determined by sampling throughput, not just GPU compute power.

**Training duration estimation template (for interviews):**

If the interviewer asks "how long does it take to train a 70B RLHF," a more stable response is not to give a fixed number of hours, but to break down the total number of rollout tokens, rollout engine throughput, reward/verifier latency, and the number of updates per round. Often, it's not that the trainer is slow, but that the rollout and verifier consume the wall-clock time.

Assuming: each round rolls out $N$ prompts, each prompt generates $L$ tokens on average, and the rollout throughput is $R$ tokens/s, with $U$ parameter updates per round, the rollout time alone is roughly:

$$
T_{\text{rollout}} \approx \frac{N \cdot L}{R}
$$

The total wall-clock can be roughly estimated as:

$$
T_{\text{total}} \approx T_{\text{rollout}} + T_{\text{reward}} + T_{\text{train}} + T_{\text{eval}}
$$

**Why this template is valuable:** It transforms the question "how long does it take to train" from a guess into an explainable estimate that depends on rollout throughput, average length, and verifier latency.

> **Interview verbal version:** "For a 70B-scale RLHF / GRPO, I wouldn't start by reporting how many hours of training, but rather by breaking down the total number of rollout tokens, rollout engine throughput, reward/verifier latency, and the update frequency per round. Often, it's not that the trainer is slow, but that the rollout and verifier consume the wall-clock time."

### OpenRLHF vs veRL Architecture Comparison

**OpenRLHF:**
- A high-performance RLHF framework driven by `Ray + vLLM`;
- Emphasizes resource orchestration and async agentic RL for actors, rewards, references, and critics.

**veRL / verl:**
- A unified RL platform supporting `FSDP / FSDP2 / Megatron-LM` and `vLLM / SGLang / HF Transformers`;
- Emphasizes HybridFlow, placement, rollout/trainer decoupling, and large model-level training.

### RL Crash Diagnosis Playbook (Quick Reference)

| Symptom | Priority Investigation Items |
|---|---|
| KL explosion | Learning rate, beta, clip, reward scale |
| Reward spikes but samples degrade | Reward hacking |
| Length monotonically drifts | Verbosity bias, length penalty, stop token |
| Entropy collapse | Entropy bonus, temperature, sampling diversity |
| Format breakdown | Format reward, schema gate, template consistency |
| Value overfit | Critic update steps, value clipping, correlation between predicted value and actual reward |

---

## 4.5 Industrial Frontier Perspectives and Common Interview Follow-ups

### RLHF is Platformizing, Algorithms are Just One Layer (2025–2026)

> 🏭 **Industrial Supplement**
>
> **When the industry talks about "doing RLHF" today, they often mean an entire platform, not just a PPO script.**
>
> **Typical platformization characteristics:**
> - Rollout and trainer are deployed separately;
> - Reward / reference / verifier services are provided;
> - Checkpoints, evaluation, and registry are integrated into a unified pipeline;
> - **vLLM / SGLang** handles high-throughput sampling;
> - **veRL / OpenRLHF** frameworks manage actors, trainers, rewards, and async rollout uniformly.
>
> **The difference from early RLHF:**
> - Early focus was on "whether the loss is correct";
> - Current focus is on "whether the loss is correct + whether rollout throughput is sufficient + whether version governance is stable + whether reward services can evolve online".
>
> **An engineering judgment standard:** If an RLHF system cannot achieve decoupling of sampling and training, replaceable reward stack, rollback of checkpoints, and automatic interception of eval gates, it is more like experimental code and does not yet qualify as a true industrial RLHF platform.
### Standard Answers to Frequent Follow-up Questions

**Q: Why is the Reference Model usually retained in RLHF?**

> Because when RL only looks at the reward, the policy can easily drift away quickly to maximize the score. The Reference Model provides an "anchor point" to ensure the new policy does not deviate too much, and the KL penalty essentially ties the new policy to the old distribution. Without this anchor, Reward Hacking and mode collapse would be more severe.

**Q: Can RLAIF completely replace human labeling?**

> It cannot completely replace human labeling, but it can significantly expand the coverage of human labeling. RLAIF itself inherits the biases of the judge model, such as sycophancy, value lock-in, and multilingual blind spots. In practice, a more realistic approach in industry is: humans define high-risk principles and perform sampling reviews, while RLAIF is responsible for large-scale expansion.

---
# 5. Detailed Explanation of the PPO Algorithm
---
## 5.1 Core Design: Clip Truncation, Advantage, and GAE

### Problems PPO Aims to Solve

In RL training, if the parameter updates are "too large" each time:

- The model can suddenly become a different entity.
- Previously sampled data becomes invalid.
- Training can directly collapse.

The core objective of PPO (Proximal Policy Optimization) is to **ensure continuous improvement of the policy while limiting the magnitude of each update**, to avoid training instability.

### Clip Truncation: The Core Mechanism of PPO

```python
ratio = π_θ(a|s) / π_old(a|s)  # Probability ratio of new and old policies

L_clip = min(
    ratio * advantage,                    # Original objective
    clip(ratio, 1-ε, 1+ε) * advantage    # Clipped objective
)
# ε is typically 0.2
# This means: the probability ratio of new and old policies is allowed to deviate by at most 20%
```

**Intuition:** Regardless of the gradient size, each step can only move so far. The benefit is **more stable training**, but the trade-off is **slower convergence**.

PPO no longer allows the policy to shift drastically due to a single high-advantage sample; instead, it restricts optimization to a "trust region" of updates.

### Advantage (Advantage Value)

$$
\text{advantage} = \text{actual score of this response} - \text{average score predicted by Critic}
$$

- advantage > 0: This response is better than expected → Increase the probability of this response (reinforcement)
- advantage < 0: This response is worse than expected → Decrease the probability of this response (suppression)

The role of the Critic is to **estimate the "average baseline"**, converting the raw reward signal into a relative value to reduce variance and improve training stability.

In other words, PPO updates the policy based on whether the response is better or worse than the current policy's average performance, rather than on the absolute reward.

### GAE (Generalized Advantage Estimation) Full Derivation

#### Why GAE is Needed

The estimation of the advantage value $A_t$ has a classic trade-off: **unbiased but high variance** or **low variance but biased**.

- **Method A: Monte Carlo ($\lambda=1$)**
  - $A_t = \sum \gamma^l r_{t+l} - V(s_t)$
  - Advantage: Unbiased; Disadvantage: High variance (requires the entire episode)

- **Method B: TD(0) ($\lambda=0$)**
  - $A_t = r_t + \gamma V(s_{t+1}) - V(s_t)$
  - Advantage: Low variance, real-time computation; Disadvantage: Biased (depends on the quality of V estimation)

GAE's role is to strike a balance between these two methods: $\lambda \in [0,1]$, balancing bias and variance.

#### GAE Derivation Process

First, define the TD residual (Temporal Difference Error):

$$
\delta_t = r_t + \gamma V(s_{t+1}) - V(s_t)
$$

Where: $r_t$ is the reward at step $t$, $V(s_{t+1})$ is the Critic's estimate of the next state, and $V(s_t)$ is the estimate of the current state.

GAE is defined as:

$$
A_t^{\text{GAE}} = \sum_{l=0}^{T-t-1} (\gamma\lambda)^l \cdot \delta_{t+l}
$$

Expanding this, we get:

$$
A_t^{\text{GAE}} = \delta_t + \gamma\lambda \cdot \delta_{t+1} + (\gamma\lambda)^2 \cdot \delta_{t+2} + \cdots
$$

Thus, we can derive the recursive relationship:

$$
A_t^{\text{GAE}} = \delta_t + \gamma\lambda \cdot A_{t+1}^{\text{GAE}}
$$

This is why the code **computes GAE recursively from the end to the beginning**.

#### Parameter Meanings

- $\gamma$: Discount factor (typically 0.99), balancing the weight of long-term and short-term rewards.
- $\lambda$: GAE parameter (typically 0.95), controlling the bias-variance trade-off.
  - $\lambda=0$: Pure TD, low variance, high bias.
  - $\lambda=1$: Pure MC, high variance, low bias.
  - $\lambda=0.95$: Default value in industry, usually a good balance.

Since Schulman 2015, **$\lambda=0.95$** has become the default engineering configuration for PPO/GAE.

#### Code Implementation

```python
def compute_gae(rewards, values, gamma=0.99, lam=0.95):
    """
    rewards: (T,)   Rewards at each step (usually only the last step is non-zero in LLMs)
    values:  (T+1,) Critic values (including V(s_{T+1}) = 0)
    """
    T = len(rewards)
    advantages = torch.zeros(T)
    gae = 0.0

    for t in reversed(range(T)):
        delta = rewards[t] + gamma * values[t + 1] - values[t]
        gae = delta + gamma * lam * gae
        advantages[t] = gae

    return advantages
```

#### Special Considerations for GAE in LLMs

PPO for LLMs differs from traditional control tasks, with a key difference being that **rewards are typically extremely sparse**.

```
Traditional RL: Reward at each step
LLM: Usually only the last step has a reward

r_t = 0 (t < T)
r_T = RM(response) or RM_score
```

Therefore, for intermediate steps:

$$
\delta_t = 0 + \gamma V(s_{t+1}) - V(s_t)
$$

For the final step:

$$
\delta_T = r_T + 0 - V(s_T)
$$
This means:
- The gradient signal needs to be backpropagated from the last step
- The advantage of intermediate tokens / intermediate steps almost entirely depends on the Critic's evaluation
- **The quality of the Critic determines the quality of the GAE signal**
- This is also one of the fundamental reasons for the instability in LLM PPO training

→ **The Value-Pretraining of VAPO is aimed at improving this step**, essentially stabilizing the Value first before performing PPO.

---

## 5.2 Complete PPO Objective Function and Typical Hyperparameters

The complete PPO Loss is not just a clipped policy objective, but typically consists of four parts:

$$
\mathcal{L} = \mathcal{L}_{\text{policy}} - c_v \cdot \mathcal{L}_{\text{value}} + c_e \cdot \mathcal{L}_{\text{entropy}} - \beta \cdot \mathcal{L}_{\text{KL}}
$$

It is also commonly written as:

$$
\mathcal{L} = \mathbb{E}\bigl[\min(\text{ratio} \cdot A,\ \text{clip}(\text{ratio}, 1-\varepsilon, 1+\varepsilon) \cdot A)\bigr] - c_v \cdot \mathcal{L}_{\text{value}} + c_e \cdot H(\pi) - \beta \cdot \mathrm{KL}(\pi_\theta \| \pi_{\text{ref}})
$$

Both forms are essentially the same, with only slight differences in notation.

### Policy Loss (Core)

$$
\text{ratio} = \frac{\pi_\theta(a \mid s)}{\pi_{\text{old}}(a \mid s)}
$$

$$
\mathcal{L}_{\text{policy}} = -\mathbb{E}\bigl[\min\bigl(\text{ratio} \cdot A,\ \text{clip}(\text{ratio}, 1-\varepsilon, 1+\varepsilon) \cdot A\bigr)\bigr]
$$

**Purpose:**
- When the new policy does not differ much from the old policy, update normally according to the advantage
- When the ratio deviates too much, it is clipped
- Prevents overly aggressive updates, ensuring training stability

This is the core design of PPO.

### Value Loss (Training the Critic)

$$
\mathcal{L}_{\text{value}} = \mathbb{E}\bigl[(V_\theta(s) - V_{\text{target}})^2\bigr]
$$

To prevent the Critic from updating too aggressively, **Value Clipping** is often added in practice:

$$
V_{\text{clipped}} = V_{\text{old}} + \text{clip}(V_\theta - V_{\text{old}}, -\varepsilon, \varepsilon)
$$

$$
\mathcal{L}_{\text{value}} = \mathbb{E}\bigl[\max\bigl((V_\theta - V_{\text{target}})^2,\ (V_{\text{clipped}} - V_{\text{target}})^2\bigr)\bigr]
$$

This prevents the Value network from suddenly oscillating, which would otherwise directly contaminate the advantage estimation.

### Entropy Bonus (Entropy Reward)

$$
\mathcal{L}_{\text{entropy}} = -\mathbb{E}\Bigl[\sum_a \pi(a \mid s) \cdot \log \pi(a \mid s)\Bigr]
$$

The purpose of adding an entropy reward is to prevent the policy from collapsing too early, encouraging the model to maintain a certain level of exploration and output diversity. $c_e$ is typically set to 0.01.

- Too low entropy: The model has become overly deterministic, making training prone to stagnation
- Too high entropy: The policy is too divergent, preventing training from converging

### KL Penalty

$$
\mathcal{L}_{\text{KL}} = \mathrm{KL}[\pi_\theta \| \pi_{\text{ref}}]
$$

**Purpose:** To constrain the current policy from deviating too far from the reference model; prevent the language model from being "misaligned" during the PPO process; maintain language quality, readability, and distribution stability. In RLHF / LLM PPO, the reference model is often the SFT model, making this term particularly important.

$\beta$ is typically set between 0.02 and 0.1, and is often dynamically adjusted by an Adaptive KL Controller.

### Summary of Typical Hyperparameters

| Hyperparameter | Typical Value | Meaning |
|---|---|---|
| $\varepsilon$ | 0.2 | Clip range |
| $c_v$ | 0.5 | Weight of value loss |
| $c_e$ | 0.01 | Weight of entropy |
| $\beta$ | 0.02 (dynamically adjusted) | Initial KL coefficient |
| $\gamma$ | 0.99 | Discount factor |
| $\lambda$ | 0.95 | GAE parameter |

---

## 5.3 Training Monitoring, Engineering Details, and Industrial Frontiers

### PPO Training Monitoring Metrics

When training PPO, it is not sufficient to focus only on the reward; multiple stability metrics need to be observed simultaneously:

```python
ppo_metrics = {
    "clipfrac":       "Proportion of tokens exceeding the clip range (0.1~0.3 is normal, too high indicates overly aggressive updates)",
    "entropy":        "Policy entropy (too low indicates collapse, too high indicates ineffective training)",
    "KL":             "KL divergence between the current policy and the reference model (too large triggers early stop)",
    "reward":         "Average RM score (consistent increase indicates effective training)",
    "response_length": "Average response length (abnormal growth indicates length reward hacking)",
    "value_loss":     "Critic loss (too large indicates poor Critic fitting)",
    "pg_loss":        "Policy gradient loss (normal fluctuation)",
}
```

These metrics can be understood as the "health panel" for PPO:

- `clipfrac` too high: Indicates overly aggressive updates
- `entropy` too low: Indicates policy collapse
- `KL` too large: Indicates excessive deviation from the reference model
- `reward` increasing: Indicates effective optimization direction
- `response_length` abnormal growth: Indicates potential length reward hacking
- `value_loss` too large: Indicates the Critic has not stabilized
- `pg_loss`: Used to observe whether policy optimization is fluctuating normally
### PPO Engineering Supplement: Mini-batch, Multiple Epochs, and Value Update Stability

**The actual engineering loop of PPO** is usually: rollout a batch of data → split into multiple mini-batches → perform `K` epoch updates for each mini-batch.

**Why is this important:** This directly determines the stale ratio risk; it also determines how much the same batch of data is "squeezed."

**Common pitfalls in value update:**
- The policy updates too quickly, and the critic cannot keep up.
- The critic overfits to old samples, causing the new advantage to become distorted.

**Common mitigations:**
- Limit the number of value updates.
- Value clipping.
- Adjust the policy learning rate (lr) and value learning rate (lr) separately.
- Regularly refresh rollouts to avoid using the same batch of data for too long.

### One Sentence Summary

The essence of PPO is: using Clip to limit the extent of policy updates, using the Critic to estimate the baseline, using GAE to balance bias and variance, and combining Value Loss, Entropy Bonus, and KL penalty to stably optimize the policy towards higher rewards.

For LLMs, the biggest challenge in PPO is not the formula itself, but:

$$
\text{Sparse Rewards} + \text{Difficult Critic Training} + \text{KL Constraint} + \text{Credit Assignment in Long Sequences}
$$

This is why the engineering complexity of PPO in LLM scenarios is much higher than in standard control tasks.

### Industrial Perspective and High-Frequency Interview Follow-Ups (2025–2026)

> 🏭 **Industrial Supplement**
>
> **PPO is still important**: It is the most classic and systematic policy gradient engineering solution; many discussions on the stability of later algorithms are essentially comparisons with PPO.
>
> **However, in the reasoning / long CoT / large MoE scenarios of 2025-2026, the cost of PPO is becoming more apparent:**
> - An additional Critic is required;
> - Value training is prone to lagging;
> - In long trajectories, Critic errors can propagate to the advantage.
>
> **Why Critic is harder in long chain reasoning:** The value network needs to compress "how much reward the current prefix can still obtain"; once the task is long, rewards are sparse, and there are many path divergences, this function is inherently more difficult to fit than the policy.
>
> **Senior Engineer Perspective:** Therefore, in 2025-2026 reasoning RL, there is a tendency to use **GRPO / GSPO / REINFORCE++** to reduce the maintenance cost of the Critic; PPO is only used when fine-grained value function control is truly needed.
>
> **In one sentence:** PPO is not outdated, but it has shifted from being the "default protagonist" to a "high-cost but highly interpretable baseline."

### Standard Answers to High-Frequency Follow-Ups

**Q: Why does PPO need to use Advantage instead of directly updating with reward?**

> Because the raw reward has too high variance, direct updates would be very unstable. The role of Advantage is to transform "absolute scores" into "excess returns relative to the current policy's average performance." With this baseline, the variance of the policy gradient is significantly reduced.

**Q: What is the core intuition behind GAE?**

> GAE is not simply the sum of all future rewards, but rather the exponentially weighted accumulation of a series of TD errors. The larger $\lambda$ is, the closer it is to Monte Carlo, with low bias but high variance; the smaller $\lambda$ is, the closer it is to TD, with high bias but low variance. Therefore, GAE is essentially a continuously adjustable compromise between bias and variance.

# 6. DPO and Its Variants

---
## 6.1 Core Insights, Loss Function, and Comparison with RLHF

### Core Insights and Complete Derivation Chain of DPO

**The optimal solution of RLHF is mathematically equivalent to:**

$$
\pi^*(y \mid x) \propto \pi_{\text{ref}}(y \mid x) \cdot \exp\!\bigl(r(x,y) / \beta\bigr)
$$

Since we know the form of the optimal solution, can we directly fit this optimal solution using preference data, **skipping RM training and RL training**? **Answer: Yes.**

**In interviews, a more complete derivation chain should be:**
- Start from the optimal policy of RLHF with KL constraint;
- Derive that the optimal policy satisfies $\pi^*(y|x) \propto \pi_{\text{ref}}(y|x) \exp\!\bigl(\frac{1}{\beta} r(x,y)\bigr)$;
- Express the implicit reward as the log ratio of the policy to the reference;
- Finally, combine the Bradley-Terry preference modeling to obtain the DPO loss.

> **A high-quality statement:** DPO is not a "supervised learning loss written off the top of one's head"; it is a closed-form alternative to preference optimization with KL constraint under specific assumptions.

### DPO Loss Function

$$
\mathcal{L}_{\text{DPO}} = -\log\sigma\!\Bigl(\beta \cdot \log\frac{\pi_\theta(y_w|x)}{\pi_{\text{ref}}(y_w|x)} - \beta \cdot \log\frac{\pi_\theta(y_l|x)}{\pi_{\text{ref}}(y_l|x)}\Bigr)
$$

- $y_w$: The human-preferred response (winner)
- $y_l$: The response humans dislike (loser)

**In plain language:**
- Good response: Make the current model more likely to generate it than the "original me" ✓
- Bad response: Make the current model less likely to generate it than the "original me" ✓

### Complete Comparison of RLHF vs DPO

| Dimension | RLHF | DPO |
|---|---|---|
| Number of Models | 4 | 2 (Actor + Reference) |
| Need for RM | ✅ Required separate training | ❌ Mathematically eliminated |
| Training Stability | Unstable (inherent instability of RL) | Stable (supervised learning) |
| Implementation Complexity | High | Low (about 20 lines of core code) |
| Data Type | Online sampling (dynamic) | Offline preference pairs (static) |
| Industry Status | Gradually being replaced | Currently mainstream |

---

## 6.2 Distribution Shift and Online Iterative DPO

### Core Defect of DPO: Distribution Shift

**Problem:** DPO uses static offline preference data, while RLHF can sample new data in real-time.

```
DPO training data collected at time T0:
  Model capability = Level 1
  Preference pairs (yw, yl) are labeled based on Level 1 outputs

Trained to time T1:
  Model capability = Level 3
  But still using Level 1 preference data

"Bad response yl" from Level 1:
  "A black hole is a very dark hole, nothing can escape once it enters"

The model no longer generates such naive answers
→ Still trying hard to "avoid saying such things"
→ Wasting training signals on a non-existent problem
→ The model is competing with an "old self" that is no longer itself
```
### Solution: Online Iterative DPO

```
Step 1: Sample new responses using the current model
Step 2: Label new preference pairs using RM (or humans)
Step 3: Perform one round of DPO using the new data
Step 4: Go back to Step 1
```

→ Balances simplicity and data freshness; Llama3, Qwen2.5, etc., all adopt this strategy.

**Complete Online Preference Learning Loop (Industrial Perspective):**

A more complete online preference loop is typically: Like / Dislike / Stay / Copy → Construct pairs → Replay / Filter / Quality check → DPO or online preference optimization → Eval gate → Canary / Rollback.

**Industrial Challenges:** Online feedback does not naturally equate to high-quality preferences; strong filtering and calibration are required.

---

## 6.3 The Full Family of DPO Variants

As standard DPO has been widely implemented in industry, its limitations in specific scenarios (high memory usage, dependency on paired data, distribution shift, etc.) have gradually become apparent, leading to the evolution of a series of variants in both academia and industry.

### Variant Decision Framework (Decision Tree)

To choose which alignment algorithm to use in practical business scenarios, you can quickly pinpoint the decision through the following core decision tree:

**Q1: Does the system have the capability to load a frozen reference model (Reference Model)?**
- **No** (memory constrained) → Choose **ORPO** or **SimPO**
- **Yes** → Proceed to Q2

**Q2: What type of feedback data is collected by the business?**
- **Pairwise (paired comparison: good vs bad)** → Choose standard **DPO** or **IPO**
- **Binary (independent binary signals: good / bad / uncertain)** → Choose **KTO**
- **Online (real-time scoring feedback)** → Choose **Online DPO**

**Q3: Is there a severe distribution shift in the training data?**
- **Yes** (static data is significantly out of sync with the current model's capabilities) → Choose **Online Iterative DPO**
- **No** → Choose standard **Offline DPO** or other offline variants

### Detailed Explanation of Five Core Variants

#### IPO (Identity Preference Optimization) — Solving Gradient Vanishing in Small Preference Gaps

**Pain Point:** The loss function of standard DPO is based on the sigmoid function. When the quality gap between the preference pairs (chosen and rejected) is extremely small, leading to very similar probability distributions, the gradient of the sigmoid function approaches 0, causing training to stall and become unstable.

**Improvement Mechanism:** Abandon the use of logsigmoid mapping and directly adopt **Mean Squared Error (MSE)**.

**Objective Function:**

$$
\mathcal{L}_{\text{IPO}} = \mathbb{E}\!\left[\left(\log\frac{\pi_\theta(y_w|x)}{\pi_{\text{ref}}(y_w|x)} - \log\frac{\pi_\theta(y_l|x)}{\pi_{\text{ref}}(y_l|x)} - \frac{1}{\beta}\right)^2\right]
$$

**Advantage:** By using MSE to enforce the fitting of preference gaps, the gradient remains stable even if $y_w$ and $y_l$ are extremely close in quality, preventing the gradient vanishing issue.

#### ORPO (Odds Ratio Preference Optimization) — Eliminating the Reference Model for Extreme Memory Savings

**Pain Point:** Standard DPO requires both the current policy model ($\pi_\theta$) and the frozen reference model ($\pi_{\text{ref}}$) to be retained in memory, doubling the memory usage and significantly limiting the training Batch Size or model scale.

**Improvement Mechanism:** Completely remove the reference model, introduce the Odds Ratio, and strongly bind the SFT loss with the preference loss for simultaneous optimization.

**Objective Function:**

First, calculate the odds ratio of chosen and rejected:

$$
OR_\theta(y_w/y_l) = \frac{P(y_w)/(1-P(y_w))}{P(y_l)/(1-P(y_l))}
$$

The final total loss function is the SFT loss plus a penalty term:

$$
\mathcal{L}_{\text{Total}} = \mathcal{L}_{\text{SFT}} + \lambda \cdot \left(-\log\sigma\!\bigl(\beta \cdot \log OR_\theta(y_w / y_l)\bigr)\right)
$$

**Advantage:** Single-model single-track operation, directly saving **50%** of memory usage.

**Cost:** Due to the loss of the KL divergence constraint provided by the reference model, the model is prone to overfit and deviate from the original language distribution. Therefore, it must rely on $\mathcal{L}_{\text{SFT}}$ as a strong anchor to pull the model back.

#### KTO (Kahneman-Tversky Optimization) — Breaking the Dependency on Paired Data

**Pain Point:** DPO strongly depends on $(x, y_w, y_l)$ paired comparison data. However, in real business scenarios, most user feedback is independent binary signals (such as a simple thumbs up or thumbs down), making it extremely difficult to gather perfect paired data.

**Improvement Mechanism:** Training can be done without pairs, using only binary signals. Its inspiration comes from **Prospect Theory** in behavioral economics—humans are much more sensitive to "losses" than to "gains."

**Objective Function:**

$$
\mathcal{L}_{\text{KTO}} = \mathbb{E}\!\left[1 - \sigma\!\left(\beta \cdot \left(\log\frac{\pi_\theta(y|x)}{\pi_{\text{ref}}(y|x)} - z_{\text{ref}}\right)\right)\right]
$$

(Note: In actual calculations, it will include a weight $\lambda_y$)

**Core Design:**
- Asymmetric weights: Set the penalty weight $\lambda_{\text{lose}} > \lambda_{\text{win}}$, meaning "penalizing a bad response" is more important for model evolution than "rewarding a good response."
- $z_{\text{ref}}$: Used to estimate the KL divergence between the current model and the reference model.

**Applicable Scenario:** Business lines with a large amount of inexpensive user like/dislike logs but lacking high-quality human-paired annotations.

#### SimPO (Simple Preference Optimization) — An Extremely Simple Reference-Free Algorithm

**Pain Point:** DPO relies on the `log_prob` provided by the reference model for implicit normalization. However, in many cases, the `log_prob` of the pre-trained reference model is not entirely positively correlated with human-perceived "quality."

**Improvement Mechanism:** Not only does it remove the reference model, but it also directly uses **length-normalized average log_prob** and introduces a Margin mechanism.
**Objective Function:**

$$
\mathcal{L}_{\text{SimPO}} = -\log\sigma\!\left(\beta \cdot \left(\frac{1}{|y_w|}\log\pi_\theta(y_w|x) - \frac{1}{|y_l|}\log\pi_\theta(y_l|x) - \gamma\right)\right)
$$

**Core Design:**
- **Length Normalization (dividing by $|y|$)**: Strongly mitigates the length bias of language models (long sequences naturally have lower total probabilities, short sequences naturally have higher probabilities).
- **Introduction of Margin $\gamma$**: Ensures that the chosen probability not only exceeds the rejected probability but also by a safety margin $\gamma$, guaranteeing preference differentiation.

**Current Status:** As a rising star in the Reference-free family, SimPO has already surpassed standard DPO in most benchmark tests due to its minimalist design and the characteristic of eliminating length bias.

#### Online DPO —— Thoroughly Solving Distribution Shift

**Pain Point:** Whether it is DPO or the aforementioned variants, if trained offline, the data distribution is static. After a few training steps, the model's generated dialogue style has changed, but it still aligns with data generated by the old model, which is known as "Distribution Shift".

**Improvement Mechanism:** Turn alignment into a continuous iterative loop.

- Step 1: Sample and generate new responses using the current latest policy model for the Prompt pool.
- Step 2: Call a powerful external RM or LLM-as-Judge to score the new responses in real-time, building new preference pairs.
- Step 3: Perform a round of DPO updates with this fresh data.
- Step 4: Loop back to Step 1.

**Advantages:** Training data always comes from the Current Policy, achieving **zero distribution shift** and pursuing the highest quality model capability.

**Cost:** Extremely expensive. Each update requires a large amount of computational power for inference sampling and scoring. In practical engineering, it is generally compromised to update the dataset every 100~1000 steps rather than updating at every step.

### Variant Comparison Decision Table

| Variant Name | Requires Ref Model | Data Type Requirement | Solves Distribution Shift | Core Mechanism and Applicable Scenarios |
|---|---|---|---|---|
| **Standard DPO** | **Yes** | Pairwise (paired) | No | **General Baseline**: Mature algorithm, good ecosystem, suitable for scenarios with computational power and data standardization. |
| **IPO** | **Yes** | Pairwise (paired) | No | **Handling Small Preference Differences**: Solves the gradient vanishing problem of DPO, suitable for extremely difficult tasks where it is hard to distinguish between good and bad. |
| **ORPO** | **No** | Pairwise (paired) | No | **Extremely Memory Efficient**: SFT + alignment in one step, suitable for players with tight memory resources. |
| **KTO** | **Yes** | Binary (binary) | No | **Savior for Incomplete Data**: No need for paired data, perfectly fits scenarios where only like/dislike feedback is available in real products. |
| **SimPO** | **No** | Pairwise (paired) | No | **Preventing Length Bias**: Introduces length normalization and margin, pursuing extreme simplicity and performance surpassing DPO. |
| **Online DPO** | **Yes** | Pairwise (generated) | **Yes** | **Pursuing Ultimate Limits**: Real-time generation and scoring, thoroughly solving distribution shift, essential for wealthy companies to top the charts. |

---

## 6.4 Advanced Topics: Implicit Reward, Noisy Labels, and Dynamic KL

### Implicit Reward Diagnosis

A key intuition of DPO is:

$$
r(x,y) = \beta\log\frac{\pi_\theta(y|x)}{\pi_{\text{ref}}(y|x)}
$$

You can directly view the policy's log advantage relative to the ref as an implicit reward, and then observe:
- The separation between chosen and rejected
- Which type of samples has too small a reward margin
- Which type of samples is overly amplified

### Stabilizing DPO Under Noisy Labels

**Most Common Remedies for Noisy Labels:** filtering, cDPO / rDPO, dynamic beta, downweighting low-confidence samples.

**Core Idea:** Do not let ambiguous or mislabeled pairs have the same influence in the loss as high-confidence samples.

**More Specific Applicability Boundaries:**
- **cDPO / conservative DPO**: Better suited for scenarios where preference labels are clearly noisy but you do not want to completely discard the samples.
- **rDPO / robust DPO**: Better suited for scenarios with systematic mislabeling or long-tail abnormal pairs.
- **filtering**: Best suited for situations where the judge / verifier can already stably identify bad pairs.
- **dynamic beta**: Suitable for datasets with significant differences in sample confidence.

> **In a Nutshell**: The most dangerous thing under noisy labels is not "failing to learn," but "learning the wrong preferences very seriously."

### Dynamic KL / Dynamic Beta and ε-DPO

**Why Fixed Beta is Often Insufficient:**
- High-confidence preference samples are suitable for relaxed constraints.
- Ambiguous, abnormal, or mislabeled samples are better suited for tighter constraints.

**A More Reasonable Approach:** Implement instance-level beta or dynamic KL control; essentially, this means using different update intensities for "worth learning samples" and "risky samples".

**Relation to ε-DPO:**
- Dynamic beta is more like adjusting "how far each sample is willing to deviate from the reference".
- ε-DPO is more like explicitly reserving a stable interval in the objective or margin design, avoiding the model from overly separating ambiguous samples.

**Practical Intuition:** High-confidence preference samples: can be more aggressive; ambiguous, extremely long/short, or samples with significant judge disagreement: should be more conservative.

**A More Stable Explanation of ε-DPO:**
- Its core idea is not to push all pairs apart without limit.
- Instead, it leaves a "safety interval" or "tolerance zone" for preference optimization, avoiding the model from over-exerting itself on inherently ambiguous pairs.

**Why This is Important:** In real preference data, many chosen / rejected pairs actually do not have such a large difference; if they are still forced to be very separated, the model may learn pseudo-determinism.

**More Formal Notation:**
- Standard DPO is more like continuously pushing the preference margin to increase.
- ε-DPO is equivalent to setting a "stop when enough" soft threshold for this margin.

**If You Need to Explain ε-DPO as a Formal Variant in an Interview:** You can say that it essentially introduces a "tolerance zone" in the preference margin; once the relative advantage of chosen / rejected exceeds a certain threshold, the benefit of further amplifying this pair of samples decreases; this can reduce the model's tendency to overfit on boundary and ambiguous samples.

> **In a Nutshell**: `dynamic beta` addresses "how far different samples should deviate"; `ε-DPO` addresses "when to stop deviating".
### When Not to Use DPO

The following scenarios are not optimal for DPO:
- Tasks that require exploration;
- Tool trajectories that need environment feedback;
- Verifier-driven tasks that are better suited for result-verifiable optimization;
- Long agent trajectories often require process credit assignment.

> **In a Nutshell**: DPO excels at offline preference correction and is not adept at replacing all online exploration.

---

## 6.5 Industrial Perspectives and Common Interview Follow-ups

### DPO is More Like an Offline Alignment Base, Not a Simple Replacement for RLHF (2025–2026)

> 🏭 **Industrial Supplement**
>
> **The industrial positioning of DPO is becoming clearer:** When you have relatively stable preference data and do not want to introduce a full RL system, DPO is the most convenient alignment base; however, it heavily relies on the freshness of the data distribution.
>
> **Why Online Iterative DPO Becomes Important Again in 2025-2026:** The models themselves are becoming stronger; old rejected answers quickly become outdated; if the preference dataset is not refreshed, DPO is essentially competing with its "old self."
>
> **More Practical Industrial Combinations:**
> - Use **SFT / DPO** for the first layer of style and preference alignment;
> - Add online RL or verifier-based optimization for high-value tasks.
>
> **Senior Engineer Perspective:** Do not view DPO as a "more elegant final solution for RLHF"; a more accurate understanding is: it is a **training-stable, low-cost implementation, suitable for offline preference alignment at the base layer**.

### Standard Answers to Common Follow-ups

**Q: What does $\beta$ control in DPO?**

> $\beta$ determines the degree of deviation of the policy from the reference. A large $\beta$ indicates a more conservative approach, closer to the reference; a small $\beta$ indicates a more aggressive approach, willing to diverge the distribution to better match the preference data. Therefore, it essentially controls the balance between "alignment strength" and "distribution drift risk."

**Q: When would you prioritize DPO over directly using RLHF?**

> DPO is suitable when you have relatively clean preference pairs and want stable training with lower system complexity. If the task relies more on online exploration, verifiable rewards, or complex credit assignment, RLHF / reasoning RL is more advantageous. DPO can be understood as a strong baseline for offline preference alignment, not as the ultimate solution for all alignment problems.

---
# 7. GRPO and Subsequent Algorithms
---
## 7.1 GRPO: Using Group Averages to Replace the Critic

### Motivation and Core Design

PPO requires a Critic model to estimate the "average score baseline," but the Critic itself is a large model, leading to significant memory pressure.

**The Core Question of GRPO:** Can we use a simpler method to calculate the baseline and eliminate the Critic?

**Main Idea:** For the same question, generate G different responses from the Actor and use the group average score as the baseline:

```python
responses = [r1, r2, r3, ..., rG]
rewards   = [RM(r1), RM(r2), ..., RM(rG)]
baseline  = mean(rewards)   # Group average score is the baseline

advantage_i = r_i - mean(r_1, ..., r_G)
```

**No need for the Critic neural network to predict the baseline in real-time; directly sample the group and calculate the average score on the spot.**

### Complete Comparison: PPO vs GRPO

| Dimension | PPO | GRPO |
|---|---|---|
| Number of Models | 4 | 3 (Critic omitted) |
| Baseline Source | Critic neural network | Group average RM score |
| Memory Pressure | Very high | Significantly reduced (approximately 25%) |
| Implementation Complexity | High | Low |
| Training Stability | High | Equally high |
| Applicable Scenarios | General RL | Verifiable reward tasks |

### GRPO Pseudocode

```python
for each question x:
    # Generate G responses (G is typically 8~16)
    responses = [Actor.sample() for _ in range(G)]

    # Score each response
    rewards = [RM.score(r) for r in responses]

    # Group average as the baseline
    baseline = mean(rewards)

    for i, response in enumerate(responses):
        advantage = rewards[i] - baseline
        # advantage > 0: better than group average, reinforce
        # advantage < 0: worse than group average, suppress
        update(Actor, advantage)
```

### Engineering Pitfalls: Gradient Vacuum and Curriculum Learning

**Scenario A: The Question is Too Difficult, All G Responses are Incorrect**
```
rewards   = [0, 0, 0, 0, 0, 0, 0, 0]
advantage = 0 - 0 = 0
→ No gradient signal, the model does not know which direction to move
```

**Scenario B: The Question is Too Easy, All G Responses are Correct**
```
rewards   = [1, 1, 1, 1, 1, 1, 1, 1]
advantage = 1 - 1 = 0
→ Similarly, no gradient signal, wasting computational resources
```

**Effective training signals only exist when: there are both correct and incorrect responses in the same batch.**

**Solution: Curriculum Learning**
- Early training: Feed only "medium difficulty" questions → The model has a chance to answer correctly and incorrectly → Advantages have both positive and negative values, rich gradient signals
- As the model improves: Dynamically increase difficulty → Maintain a "partly correct, partly incorrect" state → Always stay in the "just within reach" range

### Normalization of Advantage in Binary Reward Settings

In `0/1 reward` settings, the group standard deviation can be very unstable: the variance is 0 when all are correct or all are incorrect; with a small number of samples, an extremely small standard deviation can lead to abnormal amplification of gradients.

**This is why Dr.GRPO is cautious about `/std` normalization:** It can indeed introduce additional fragility in certain inference tasks.

A more formal intuition: If the group rewards are $r_i \in \{0,1\}$, the advantage is often written as:

$$
A_i = \frac{r_i - \bar{r}}{\sigma_r + \epsilon}
$$

When "all correct," "all incorrect," or "almost identical," $\sigma_r$ can be very small; this can cause the advantage to either degrade to 0 or be extremely amplified.

**Engineering Mitigation:**
- Discard groups with extremely small variance;
- Subtract the group mean but do not divide by the standard deviation;
- Apply a stronger minimum threshold to the denominator.

---

## 7.2 REINFORCE++: Lightweight Policy Gradients

### Background and Motivation

- **PPO** requires a **Critic**, leading to high memory usage and system complexity
- **GRPO** requires **G samples**, leading to high computational costs
- Naturally, the question arises: **Is there a simpler solution that does not require a Critic or multiple samples?**
**Answer: REINFORCE++**

**Basic form of REINFORCE (the original policy gradient):**

$$
\mathcal{L} = -\mathbb{E}[\log\pi_\theta(a|s) \cdot R]
$$

where $\pi_\theta(a|s)$ is the probability of the action/token given by the policy model, and $R$ is the actual cumulative reward (or sequence-level reward).

**Advantages:** The simplest form, no need for a Critic. **Core issue:** High variance, training can be unstable, and the scale of rewards and sequence length can affect training quality.

### Five Key Improvements of REINFORCE++

**Improvement 1: Baseline / Group Baseline (to reduce variance)**

Change the original reward $R$ to the advantage form $R \to R - b$:

$$
\mathcal{L} = -\mathbb{E}[\log\pi_\theta(a|s) \cdot (R - b)]
$$

$b$ can be the average reward of the mini-batch or the average reward within a group—this aligns with the idea of using the group mean as a baseline in **GRPO**. **Effect:** Significantly reduces gradient variance, making training more stable.

**Improvement 2: Reward Normalization**

$$
R \to \frac{R - \text{mean}(R)}{\text{std}(R)}
$$

or normalize $R - b$. **Effect:** Prevents large differences in reward scales across different batches, avoids large fluctuations in gradients, and improves training stability.

**Improvement 3: Token-level Normalization (to eliminate length bias)**

Normalize the sequence-level loss by token/sequence length, rather than allowing longer responses to naturally accumulate more gradients. **Effect:** Eliminates length bias, preventing the model from receiving larger updates simply because the response is longer—this aligns with the approach in **DAPO / Dr.GRPO**.

**Improvement 4: Clip (borrowing PPO's stability)**

Clip the importance sampling ratio to limit the extent of policy updates and prevent large steps. This can be understood as introducing a PPO-style stability mechanism, but **without the need to train a separate Critic**. **Effect:** Prevents sudden policy changes, making training more stable and more reliable in practice compared to pure REINFORCE.

**Improvement 5: Token-level KL Penalty**

Calculate the KL divergence relative to the reference model for each token, rather than just for the entire sequence. The overall objective can be written as:

$$
\mathcal{L} = -\mathbb{E}[\log\pi_\theta \cdot (R-b)] + \text{clip term} - \beta \cdot \mathrm{KL}_{\text{token}}
$$

where $b$ is the baseline, $\beta$ is the KL penalty coefficient, and $\mathrm{KL}_{\text{token}}$ is the token-level KL constraint. **Effect:** Prevents the policy from drifting too far from the reference, providing finer-grained and more stable control compared to sequence-level KL.

### Key Features and Applicable Scenarios of REINFORCE++

**Advantages over PPO / GRPO:**
- **No Critic Required:** Saves the need for a value model, reducing memory usage and implementation complexity.
- **No G Samples Required:** Each prompt only needs one sample for training, which is less computationally expensive than GRPO.
- **Direct Use of Real Reward R:** No need for a complex advantage estimator, making the training pipeline more straightforward.
- **Simple Implementation:** Typically requires only **Actor + Reference + Reward Model**, making it suitable for resource-constrained environments.

**REINFORCE++ is a "compromise integration" of the strengths of multiple methods:**
- Inherits from REINFORCE: simplicity, directness, no need for a Critic.
- Adopts from GRPO: baseline / group mean to reduce variance.
- Adopts from PPO: clip to stabilize updates.
- Adopts from DAPO / Dr.GRPO: token-level normalization.
- Adds: token-level KL penalty to constrain policy drift.

> **In a nutshell:** If you don't want to maintain a Critic like in PPO, or perform multiple samplings like in GRPO, then use REINFORCE++.

**Especially suitable for:**
- Resource-constrained environments (only 3 models: Actor / Ref / RM).
- Rapid prototyping (want to quickly establish a training loop).
- Engineering implementation priority (hope for a simple and easy-to-debug training framework).
- Short sequence tasks (because the variance issue of original REINFORCE is more severe with long sequences).

**Industrial boundaries:**
- In reasoning RL, maintaining a high-quality critic is very costly; if the baseline can be obtained through a lighter method, REINFORCE++ becomes very attractive.
- More suitable for scenarios where the cost of a critic is too high, the cost of rollouts is high, and engineering simplicity is prioritized over the most complete value modeling.

---

## 7.3 Detailed Explanation of DAPO / VAPO / Dr.GRPO / GSPO Algorithms

### DAPO: ByteDance's Four Improvements to GRPO in 2025

**Improvement 1: Clip-Higher (asymmetric clipping)**

GRPO inherits PPO's symmetric Clip: ratio $\in [1-\varepsilon, 1+\varepsilon] = [0.8, 1.2]$, meaning good and bad responses learn at the same speed.

**Issue:** Discovering a good reasoning path → needs rapid reinforcement to make the model remember; symmetric Clip limits the learning speed of good responses.

**DAPO's Clip-Higher:**
- Good responses (advantage > 0): upper limit increased to $1+\varepsilon_{\text{high}}$ (e.g., 1.5)
- Bad responses (advantage < 0): lower limit remains $1-\varepsilon_{\text{low}}$ (e.g., 0.8)
- Asymmetric range: $[0.8, 1.5]$ → good responses learn faster, bad responses are suppressed stably.

**Improvement 2: Dynamic Sampling (dynamic filtering)**

GRPO's solution to the gradient vacuum problem is curriculum learning (manually controlling difficulty). DAPO changes to automatic filtering:
```
After sampling G responses:
if all correct or all incorrect → discard this question, change to another
only retain questions with "both correct and incorrect" responses
```
Effect: No need to manually design a curriculum, the system automatically filters out ineffective training signals, and there is no need to manually adjust difficulty.

**Improvement 3: Token-level Policy Gradient Loss**

GRPO defaults to calculating one advantage for the entire response:
```
Long response (2000 tokens) gradient per token = advantage/2000
Short response (50 tokens) gradient per token = advantage/50
→ The gradient per token for short responses is 40 times that of long responses
→ The model systematically favors short responses
```

DAPO correction: normalize by token count: `token_advantage = advantage / len(response)` → each token in long and short responses contributes equally.
**Improvement 4: Removing KL Divergence Penalty**

DAPO found that the KL constraint is detrimental to inference tasks: inference requires the model to significantly change its behavior from "direct output" to "first `<think>` then output"; the KL constraint prevents this behavioral change → hinders the emergence of inference capabilities.

**DAPO:** Directly remove the KL term, retaining only the Clip-Higher ratio constraint, allowing the model to freely explore the inference space.

### VAPO: Value Pretraining Addresses Baseline Distortion

**Issue: Group Average Score Knows Nothing About Question Difficulty**

GRPO baseline = mean($r_1, \ldots, r_G$). Extreme case:
```
In the early stages of training, the model is weak, and 8 responses are sampled: 7 wrong, 1 correct

Correct: advantage = 1 - 0.125 = +0.875 (strong reinforcement)
Incorrect: advantage = 0 - 0.125 = -0.125 (mild suppression)

The penalty for incorrect responses is much less than the reward for correct responses
Asymmetry → low learning efficiency
```

**VAPO Solution: Pretraining the Value Network**

- Step 1: Collect (question, partial reasoning chain, final result) data, no manual labeling required, use a validator to score automatically
- Step 2: Pretrain the Value network, input: question + first $k$ steps of reasoning, output: probability of the final answer being correct
  - Example: "Given the equation x+y=10, x-y=2..." (first 2 steps) → Value network predicts: success rate 85%
- Step 3: Use the Value network as the baseline: $\text{advantage} = r_i - V(s_i)$, where $V(s_i)$ is the global evaluation of the current reasoning state
  - Easy questions → $V(s) \approx 1.0$ → advantage ≈ 0 (no waste on easy questions)
  - Hard questions → $V(s) \approx 0.1$ → meaningful advantage (strong signal)

**Decoupled GAE: Separating Process and Outcome Rewards**

Traditional GAE issue: In LLM reasoning chains, rewards are only given at the last step, with intermediate steps $r_t = 0$, leading to inaccurate advantage estimates for early steps.

VAPO's Decoupled GAE:
- Outcome Reward (ORM): only at the last step
- Process Reward (PRM): signals at each step
- Two sets of GAE are calculated separately and then weighted and combined:

$$
\text{advantage} = \alpha \cdot \mathrm{GAE}_{\text{outcome}} + (1-\alpha) \cdot \mathrm{GAE}_{\text{process}}
$$

→ Early steps can also receive meaningful gradient signals → particularly suitable for long reasoning chains (30 steps or more)

### Dr.GRPO: Corrections for Three Systematic Biases

**Bias 1: Sample Size Bias**

```
G=8, 7 correct, 1 incorrect: incorrect advantage ≈ -3.5
G=4, 3 correct, 1 incorrect: incorrect advantage ≈ -1.8
The same "only one incorrect", the gradient difference is 2 times
→ The gradient is affected by G, not comparable
```

**Dr.GRPO Correction:** Remove std normalization, use a fixed reward scale: $\text{advantage}_i = r_i - \text{mean}(r)$ (only subtract the mean, do not divide by std), and add sampling weight correction: $\text{weight}_i = 1 / (G \cdot P(\text{question is sampled}))$, ensuring consistent gradient expected values across different G.

**Bias 2: Length Bias**

Gradients for each token in long responses << gradients for each token in short responses → the model tends to generate short responses.

**Dr.GRPO Correction:** Normalize the advantage by the number of tokens: `token_advantage_i = advantage_i / len(response_i)` —— consistent with DAPO's Token-level approach, independently discovered.

**Bias 3: Difficulty Bias**

All correct/all incorrect → all advantages are 0 (explicit gradient vacuum); but "7 out of 8 responses are almost the same" → implicit gradient vacuum.

**Dr.GRPO Correction (more refined than DAPO):** Not only judge "all correct/all incorrect", but also compute the variance of the advantages:
```python
if var(advantage) < threshold:
    # Gradient signal is invalid, discard
```
This can detect implicit gradient vacuums, making it more robust than DAPO's binary judgment.

### GSPO: Sequence-level RL

**Issue: Internal Inconsistency of Token-level Ratios**

GRPO/DAPO compute the ratio at the token level: $\text{ratio}_t = \pi_\theta(a_t|s_t) / \pi_{\text{old}}(a_t|s_t)$.

In the same response: token_1's ratio = 1.8 (significant change), token_2's ratio = 0.95 (almost no change) —— the same response is "treated differently".

**Side Effect:** The model may insert a few "good tokens" into a bad response to avoid Clip penalties → token-level Reward Hacking.

**GSPO Solution: Sequence-level Ratio**

Instead of computing the ratio for each token, compute a single ratio for the entire response:

$$
\text{ratio}_{\text{seq}} = \frac{\pi_\theta(y|x)}{\pi_{\text{old}}(y|x)} = \exp\!\left(\sum_t \bigl(\log\pi_\theta(a_t|s_t) - \log\pi_{\text{old}}(a_t|s_t)\bigr)\right)
$$

A single ratio for the entire response, either reinforced as a whole or suppressed as a whole → aligns with the overall quality of the response → eliminates internal inconsistency at the token level.

**More Formal Comparison:**

- Token-level method: $r_t = \dfrac{\pi_\theta(y_t \mid x, y_{<t})}{\pi_{\text{old}}(y_t \mid x, y_{<t})}$, extremely sensitive to single token fluctuations

- Sequence-level method: $R = \dfrac{\pi_\theta(y \mid x)}{\pi_{\text{old}}(y \mid x)}$, closer to the overall quality of the entire response

**Why This is Crucial for MoE:** Token-level ratios amplify routing fluctuations, local length biases, and local anomalous tokens; sequence-level ratios are easier to align with the overall quality of the response.

---

## 7.4 Comprehensive Comparison of Five Generations of Algorithms and Engineering Infrastructure

### Complete Comparison Table of Five Generations of Algorithms (Essential for Interviews)

| Dimension | GRPO | DAPO | VAPO | Dr.GRPO | GSPO |
|---|---|---|---|---|---|
| Proposer | DeepSeek | ByteDance | Alibaba | Independent Research | Alibaba Qwen |
| Baseline Source | Group Average | Group Average | Value Network | Group Average (Corrected Weights) | Group Average |
| Clip Granularity | Token-level Symmetric | Token-level Asymmetric | Inherited from DAPO | Token-level (Corrected Normalization) | Sequence-level |
| Gradient Vacuum Solution | Curriculum Learning | Dynamic Sampling | Value Network Avoidance | Variance Filtering | Dynamic Sampling |
| Length Bias | Present | Corrected | Corrected | Corrected | Eliminated Fundamentally |
| KL Constraint | Present | Removed | Removed | Present (Optional) | Present |
| Core Innovation | Eliminating the Critic | Asymmetric Clip | Value Pretraining | Three Bias Corrections | Sequence-level Ratio |
| Mathematical Rigor | Average | Good | Good | Most Rigorous | Good |
| Engineering Complexity | Low | Low | High | Low | Medium |
| Main Users | DeepSeek | ByteDance Seed | Alibaba Qwen | Academia | Alibaba Qwen |
**One Sentence to Distinguish Five Generations (Quick Interview Reference):**
- **GRPO**: Skip the Critic, use group average as the baseline, simplest engineering
- **DAPO**: Asymmetric Clip + dynamic filtering, self-developed by ByteDance, engineering-friendly
- **VAPO**: Bring back the Critic for Value pre-training, more accurate baseline estimation
- **Dr.GRPO**: Mathematically derive three biases (sample/length/difficulty), the most rigorous correction
- **GSPO**: Ratio improved from token-level to sequence-level, eliminating internal inconsistency

### Open Source RL Infra Snapshot (2025–2026)

- **veRL (ByteDance Seed / volcengine)**: The official repository defines itself as a **flexible, efficient, production-ready RL training library**, with the core idea of **HybridFlow** orchestration. It supports **FSDP / FSDP2 / Megatron-LM** training backends and **vLLM / SGLang / HF Transformers** rollout backends, and explicitly supports **PPO, GRPO, GSPO, REINFORCE++, DAPO, Dr.GRPO**, multi-round tool calling, and VLM RL.
- **OpenRLHF**: The official README positions it as a high-performance RLHF framework based on **Ray + vLLM + ZeRO-3 + Transformers**, emphasizing **separate deployment of Actor / Reward / Reference / Critic**, **Hybrid Engine** co-scheduling, and **Async Agentic RL**.

> **Engineering Conclusion:** After 2025, in interviews, merely talking about loss functions is often not enough. A more complete answer is: **Algorithm = policy update, Infra = rollout scheduling + resource placement + verifier/reward serving + checkpoint/eval gate**.

### GRPO / DAPO Implementation Framework at the Runnable Level

**A minimal implementation skeleton should at least include:**
- Current policy `log_probs`
- Reference `ref_log_probs`
- Group rewards
- Group baseline / normalized advantage
- Policy ratio
- Clip
- Optional KL penalty term

**What truly distinguishes proficiency** is not just reciting the formulas, but being able to align these tensors in the code: `B x G`, token-level / sequence-level, chosen / rejected / reference.

### Practical Reward Shaping Weight Examples

A common reasoning / agent reward stack example:
- `correctness`: `+2.0`
- `format`: `+0.5`
- `efficiency`: `-0.2 * extra_steps`
- `safety`: hard gating or significant negative score
- `length`: give a small reward if within budget range

**Principles:**
- Correctness is always the main anchor point
- Format / safety should be gated first
- Efficiency and length are better suited as soft constraints

### Rollout-efficient / Noise-corrected GRPO Variant Directions

**Why these variants are becoming important in 2025-2026:** The cost of rollouts is increasing; at the same time, group-based RL is easily polluted by noise, variance, and old samples.

**These methods typically do three things:**
- **Reduce ineffective rollouts**: Filter out prompts with all correct / all incorrect / extremely low variance
- **Correct noisy samples**: Downweight samples with low-confidence rewards, abnormal lengths, or abnormal formats
- **Retain high-value historical samples**: Reduce the cost of repeated sampling through partial rollouts / replay / freshness rules

**If the interviewer asks for specifics, you can add three engineering actions:**
- **Variance filtering**: Skip prompts with low variance in group rewards
- **Confidence-aware weighting**: Downweight unstable samples from the judge / verifier
- **Trajectory reuse with freshness bound**: Reuse high-value trajectories only when freshness is still acceptable

**What these variants truly aim to solve are three issues:** Rollouts are too expensive; group signals are too noisy; reusing old samples can easily bias training.

**To explain it at a "near-paper level,"** you can understand these methods as optimizing three dimensions:
- **Sample efficiency**: Learn with fewer samples
- **Signal quality**: Minimize low-variance, low-confidence, and low-value groups
- **Freshness control**: Reuse historical trajectories but avoid excessive off-policy behavior

So they are not a completely different RL approach, but rather: they push the cost and noise issues of rollouts down to the engineering level on the GRPO framework.

---

## 7.5 Industrial Frontier Perspectives and Frequent Interview Follow-ups

### Sequence-level Updates Are Becoming the Mainstream for Reasoning RL (2025–2026)

> 🏭 **Industrial Supplement**
>
> **Many past methods updated on a token-by-token basis because it was straightforward to implement and compatible with the PPO framework**; however, the token-level ratio exposed two issues in reasoning / MoE / long CoT scenarios: local token noise in a long chain is amplified; different expert routing and varying lengths of reasoning make the token-level importance ratio very unstable.
>
> **The importance of GSPO lies here:** It elevates the update granularity to the sequence level. In long sequences and MoE, the update signals are typically smoother and closer to the semantic meaning of "the quality of the entire response."
>
> **Significance at the Industrial Framework Level:** Frameworks like `veRL` and `OpenRLHF` are beginning to natively support **PPO, GRPO, GSPO, REINFORCE++, DAPO, Dr.GRPO**; this means that reasoning RL is no longer just a theoretical comparison but has entered the stage of true engineering experimentation.
>
> **In a Nutshell:** The changes in 2025-2026 are not as simple as "GRPO becoming popular"; a deeper layer is: **the update granularity is shifting from token to sequence, from theoretical techniques to engineering friendliness.**

### Standard Answers to Frequent Follow-up Questions

**Q: What is the core value of GRPO compared to PPO?**

> It removes the Critic and uses the group average reward as the baseline. This directly saves the training and maintenance costs of the value model, making the system lighter. For reasoning tasks, this is crucial because the Critic is inherently difficult to train accurately in long-chain reasoning.
**Q: How to distinguish DAPO / VAPO / GSPO in one sentence?**

> **DAPO**: Focuses on token-level length bias and sampling efficiency in the GRPO framework. **VAPO**: Brings back value pretraining to enhance baseline quality in long-chain reasoning. **GSPO**: Elevates the optimization granularity to the sequence level, better suited for long CoT and large MoE.

---
# 8. Inference Model Training Paradigms
---
## 8.1 Basics of Inference Enhancement Training: Reward Mechanisms and Task Classification

### Traditional RLHF vs Inference Enhancement Training

| Dimension | Traditional RLHF | R1/GRPO |
|---|---|---|
| Reward Source | Human preferences (subjective) | Objective validators (math/code/logic) |
| Goal | Make humans feel good | Provide correct answers |
| Ceiling | Human annotator level | Theoretically unlimited, can surpass humans |
| Applicable Tasks | General conversation, creative writing | Mathematics, code, logical reasoning |

### Outcome-based Reward (Result-oriented Reward)

- Math problems: Correct answer → +1, Incorrect answer → 0
- Code problems: Code passes tests → +1, Compilation error → 0
- The judge is a compiler/math validator, not a human

**Why is this ceiling higher?**
- In traditional RLHF, the teacher is human, and the limit is the boundary of human cognition.
- In GRPO, the teacher is "the truth itself," theoretically allowing for infinite exploration.

### ORM vs PRM

| Type | Full Name | Scoring Object | Features |
|---|---|---|---|
| ORM | Outcome Reward Model | Final answer | Sparse signal, simple implementation |
| PRM | Process Reward Model | Each step of the chain of thought | Dense signal, complex implementation, requires step-level annotations |

**Advantages of PRM:** If the model makes a mistake halfway through the reasoning → penalize this step, rather than waiting until the end to find that the entire reasoning chain is incorrect → more fine-grained training signals.

### Verifiable vs Unverifiable Tasks

- **Verifiable Reward (Verifiable Tasks)** ← R1/o1 applicable: Mathematics, code, logic, with a unique correct answer, machine-verifiable
- **Unverifiable Reward (Unverifiable Tasks)** ← Must rely on human judgment: Poetry writing, consulting, creative writing, business copywriting, with infinite answer space, quality varies by individual, cannot be quantified

**Conclusion: Both approaches will coexist in the long term and cannot replace each other.**

---

## 8.2 DeepSeek-R1 Complete Training Process and Rejection Sampling SFT

### Five-stage Complete Process

**Stage 1: Cold-start SFT**
- A small amount of CoT data (a few thousand)
- Implant `<think>...</think>` chain of thought format
- Without this step, the model will not generate chain of thought during GRPO sampling, leading to a gradient vacuum

**Stage 2: GRPO (Reasoning Activation)**
- Verifiable rewards for math/code
- Curriculum learning to control difficulty
- The model starts to "discover" reasoning paths on its own

**Stage 3: Rejection Sampling SFT (Self-distillation)**
- Sample extensively using the current model
- Retain only correct answers (including complete chain of thought)
- Use these "optimal solutions" for another round of SFT
- No "ceiling" issue (learning from a stronger version of itself)

**Stage 4: GRPO + Preference Signal Fusion**
- Parallel training of reasoning ability (GRPO) and safety alignment (preference signals)
- Note: Serial training can easily lead to Alignment Tax (alignment tax)
- Alignment may shorten the chain of thought, reducing reasoning ability

**Stage 5: Online Iterative**
- Dynamically sample new data to prevent distribution shift
- Continuous self-evolution of the model

### Why does Rejection Sampling SFT have no ceiling?

**GPT-4 generates SFT data:**
- Ceiling = GPT-4 capability (externally fixed)
- Information undergoes two rounds of lossy compression

**Rejection Sampling SFT:**
- Data comes from the capabilities that emerge after GRPO
- GRPO enables the model to discover reasoning paths not taught by humans
- The ceiling rises with the model's capabilities

This is called **Self-improvement (Self-improvement)**, one of the fundamental reasons why R1 can surpass human mathematical levels.

---

## 8.3 RLVR Theoretical Framework

### Formal Definition and Boundaries

RLVR (Reinforcement Learning with Verifiable Rewards) is centered on the proposition that for tasks with objective validators, objective facts and validation results can be used directly as reward signals, thereby eliminating the dependence on human preference annotations and reward models (RM).

**Definition:** Given a task $x$, an answer $y$, and a deterministic objective validation function $V$. The reward signal is:

$$
r(x, y) = V(x, y) \in \{0, 1\} \text{ (or continuous values)}
$$

**Objectivity:** For math tasks, the final answer is verified by symbolic computation; for code tasks, the pass rate of unit tests is used; for logic tasks, formal reasoning is checked.

**Essential Differences from RLHF:**

| | RLHF | RLVR |
|---|---|---|
| Reward Source | Human subjective preferences, highly dependent on RM | Objective facts, theoretically unhackable |
| Goodhart's Law Risk | Highly susceptible (hackable) | Very low |
| Applicable Tasks | Open-ended tasks like writing, conversation | Closed tasks like mathematics, code |

### Core Controversy (Frequent Interview Question): Does RLVR "really learn to reason"?

The cautious consensus in the academic community by 2025 is: **RLVR can significantly improve the model's performance on verifiable tasks (Verifiable Tasks), but the emergence of general reasoning capabilities remains controversial.**

**Source of Capability:** RLVR cannot create new knowledge out of thin air; it essentially **activates reasoning paths that the base model (Base Model) already possesses from pretraining but rarely uses**. If the base model completely lacks relevant reasoning capabilities, RL cannot "create something out of nothing." The quality of the base model's pretraining directly determines the upper limit of RL—this is why DeepSeek-R1 must first use a strong model for Cold-start SFT before GRPO.

**Generalization Controversy:** Can the improvement in verifiable tasks be transferred (Task Transfer) to unverifiable tasks? Are the generated reasoning chains genuine thinking (Faithfulness) or merely a search and compression of high-scoring patterns? More evidence is needed on independent Held-out tasks.

---

## 8.4 Overthinking Control Strategies and Thinking Budget Management

### Three Types of Out-of-Control Modes: Overthinking, Panic, Self-doubt

- **Overthinking**: Token costs continue to rise, but accuracy does not; the model learns to "perform thinking," generating extremely long, meaningless chains of thought even for simple questions (e.g., repeatedly outputting "Let me think carefully... First... Second... Therefore, the answer is 2").
- **Panic**: Under budget or time pressure, the model suddenly abandons high-quality reasoning and prematurely concludes.
- **Self-doubt**: In the latter half of long chains, the model begins to repeatedly negate itself, even overturning the originally correct path.

**Why are these issues important:** By 2025-2026, reasoning models are no longer about "whether they can think," but about "whether they will think uncontrollably, stop at the wrong point, or collapse in the latter half."
**Causes of Overthinking:** In GRPO training, long chains of thought typically imply high rewards, leading the model to "perform thinking" to pad the length. **Harms:** The token efficiency (accuracy improvement / token increase) is extremely low; it causes a surge in inference costs; it excessively occupies the context window and degrades user experience.

### Training-Time Control

**Plan A: Length Penalty**

$$
\text{reward} = R_{\text{base}} - \alpha \cdot \max(0, \text{len} - \text{budget})
$$

Logic: Linearly penalize after exceeding the budget length. **Drawback:** This may lead the model to overly economize on tokens, truncating necessary long-chain reasoning.

**Plan B: Budget-aware / Overlong Reward Shaping**

Logic (DAPO approach): If the response exceeds the length, do not penalize with negative scores, but set $\text{reward} = 0$ (normal scoring if solved within budget). **Advantage:** A gentler approach than direct penalties, the model will not deliberately extend the text length nor truncate due to fear of penalties.

**Plan C: Format Reward**

Logic: Set strict format constraints (such as the mandatory inclusion of `</think>`). If the format is not followed, directly reduce or cancel the reward. This forces the model to learn "when to stop."

### Test-Time Control

**Plan A: Thinking Budget / Max Tokens**

Logic: Directly set `max_think_tokens`, and force truncation or forced output of `</think>` upon reaching the limit. **Disadvantage:** It can easily disrupt normal reasoning chains.

**Plan B: Difficulty-Aware Allocation**

Logic: Dynamically allocate token budgets based on question difficulty—small budgets for simple questions (e.g., 512 tokens) and large budgets for complex questions (e.g., 4096 tokens).

Detection Method: Introduce an external small model for rapid difficulty classification; or monitor the entropy of the model's token probability distribution (low entropy indicates high confidence, quick response; high entropy indicates uncertainty, allowing deeper thinking).

**Plan C: Early Stopping Rules**

Logic: During generation, if the reasoning chain falls into meaningless loops or repetitions, or if the PRM / intermediate step confidence determines that the current reasoning is "sufficiently good," then force early termination and output the answer.

### Key Metrics and Cutting-Edge Ideas for Thinking Budget

**The key to thinking budget is not the token limit itself,** but rather: which types of questions are worth more thinking, how long the benefits of thinking continue to rise, and when to stop early.

**More Practical Metrics:** accuracy@budget, tokens-per-solved, distribution of stop reasons.

**Reasoning Path Compression / Extrapolation:**
- Longer chains are not necessarily better for deployment; in industry, long chains are often used to explore high-quality paths, which are then compressed into shorter but still effective reasoning.
- Extrapolation asks: the depth of reasoning seen during training is limited; can the model still work stably with longer budgets during inference?

**Budget-Conditioned Policy (Cutting-Edge Idea):** Make the policy explicitly aware of the budget—learn to be "fast but sufficient" under low budgets, and "slow but more stable" under high budgets. This is more akin to real product capabilities than simple hard truncation.

**Online Control Metrics for Reasoning Budget (At least monitor these when deploying):**
- Average thinking tokens
- Waste rate for simple questions
- Early truncation rate for long chains
- Average token cost per solved query
- Distribution of stop reasons

---

## 8.5 Qwen3: Unified Hybrid Think/Non-Think Mode

### Background and Core Design

Early industry pain points were: "thinking models" like R1 are strong in reasoning but extremely slow and costly in generation; traditional "instruction fine-tuned models" are fast but weak in reasoning. Qwen3 proposes a hybrid architecture that combines both (similar to the "thinking mode" in Dabao).

**Core Design: One Model, Two Modes.** Utilize special tokens to switch states, allowing users to balance speed and quality as needed, and eliminating the need for enterprises to deploy two entirely different model architectures:

- **Enable Thinking (Deep Mode):** Includes the complete `<think>...</think><answer>...</answer>` process, suitable for complex reasoning.
- **Disable Thinking (Fast Mode):** Directly generates the final answer (i.e., `<answer>...</answer>`), suitable for everyday quick conversations.

### Training Data Construction, Inference Budget Control, and Four-Stage Pipeline

**Construction and Mixing of Training Data:**
- The training set mixes two types of data: simple questions matched with short reasoning paths (Short CoT) or direct answers; complex questions matched with long reasoning paths (Long CoT).
- The model learns to think as needed based on the difficulty of the context through this data.

**Dynamic Control of Inference Budget:** Add specific control instructions in the System Prompt (e.g., `"Please answer this question with a thinking process of no more than 500 tokens"`, or pass `/think`, `/no-think` system parameters). The model, after mixed training, can accurately understand and comply with the budget instructions, planning and completing the most efficient reasoning loop within the resource budget.

**Responsibilities of Each Stage in the Qwen3 Four-Stage Training Pipeline:**

| Stage | Name | Responsibilities |
|---|---|---|
| Stage 1 | long CoT cold start | Establish basic long-chain habits and format boundaries |
| Stage 2 | reasoning-based RL | Use verifiable rewards to pull out reasoning paths |
| Stage 3 | thinking mode fusion | Integrate think / no-think into the same model to avoid splitting into two systems |
| Stage 4 | general RL | Correct general assistant behavior, format, agent capabilities, and safety boundaries |

### Official Implementation Addendum (Qwen3, verified as of 2026-04)

- **Release Date:** 2025-04-29.
- **Hybrid Thinking:** The official definition is the dual-mode switching of **Thinking Mode** and **Non-Thinking Mode** within the same model, emphasizing that this design is beneficial for **stable and efficient thinking budget control**.
- **Pre-training Baseline:** The Qwen3 official blog states that its pre-training data is approximately **36T tokens**, covering **119 languages and dialects**, and uses a three-stage pre-training to expand the context to **32K**; the post-training version provides a family of large models with **128K** context.
- **Post-training Pipeline:** The official four stages are **long CoT cold start → reasoning RL → thinking/non-thinking fusion → general-domain RL**; the last stage explicitly covers **instruction following, format following, agent capabilities**.
- **Agent Direction Signal:** The official blog directly mentions **improved agentic capabilities** and **stronger MCP support**, indicating that reasoning models and agent models began to converge in 2025.
### Thinking Leakage and the Significance of the Fusion Stage

**Thinking Leakage (思考泄露):** When the thinking mode is turned off, the model still retains verbose CoT traces; or stylistically, it appears as if "it thought but didn't completely turn off."

**Significance of the Fusion Stage:** It is not just an embellishment; rather, it prevents the contamination and mutual destruction of the think / no-think strategies.

---

## 8.6 Industrial Frontier Perspectives and Common Interview Follow-ups

### Reasoning Model Enters the "Exploration, Distillation, Budget Control" Three-Stage Process (2025–2026)

> 🏭 **Industrial Supplement**
>
> **First Stage: Exploration** — Use verifiable rewards for RL to allow the model to discover effective reasoning paths.
>
> **Second Stage: Distillation** — Distill these long CoT, verification, and reflection modes back into more deployable models. The official DeepSeek-V3 documentation explicitly mentions: it distills the **R1 verification / reflection modes** back into a standard LLM while controlling the output style and length.
>
> **Third Stage: Budget Control** — Turn reasoning capabilities into a configurable product feature, rather than "unlimited thinking" in a lab. The **thinking / non-thinking** dual modes of Qwen3 essentially turn reasoning capabilities into a budget interface on the product side.
>
> **Senior Engineer Perspective:** The real challenge is not to make the model "think"; but to prevent it from overthinking on simple questions and underthinking on complex ones, while still controlling token costs and latency after deployment.
>
> **In a Nutshell:** Today's reasoning training is not just about "rewarding smarter answers," but also about "compressing the discovered thinking patterns into deployable, cost-controlled capabilities."

### Standard Answers to Common Follow-ups

**Q: Why can't RLVR "create knowledge out of thin air"?**

> Because RLVR optimizes the way existing capabilities are invoked, not the injection of new knowledge from scratch. If the base model has almost no reasoning capability for a certain type of problem during pre-training, it is difficult for it to generate such knowledge solely through verifier rewards. This is why cold-start SFT and a strong base model remain crucial.

**Q: Why is Qwen3's Hybrid Thinking Mode Important?**

> Because it integrates "thinking" and "deployability" into the same model. For complex problems, the think mode can be activated, while for simple problems, the non-think mode can be used. This essentially turns reasoning capabilities into a configurable cost interface.

---
# 9. SFT Data Engineering

---
## 9.1 Data Quality Fundamentals: Length Bias, Data Recipe Design, and Overfitting Prevention

### Long Sample Dominance Issue (Length Bias)

**Problem:**

```python
# PyTorch default Cross Entropy Loss:
batch_loss = sum(all token losses) / total number of tokens

# In the same batch:
# 2000-token code sample → contributes 99.5% of the gradient
# 10-token dialogue sample → contributes 0.5% of the gradient
# The model is actually only learning to write code, while dialogue capabilities quietly degrade
```

**Solution: Per-sample Loss Normalization**

```python
def per_sample_loss(logits, labels):
    losses = []
    for i in range(batch_size):
        valid_tokens = (labels[i] != -100).sum()      # number of non-100 tokens
        sample_loss = cross_entropy(logits[i], labels[i]) / valid_tokens
        losses.append(sample_loss)
    return sum(losses) / batch_size  # equal weight for each sample
```

### Data Recipe and Temperature Sampling

**Problem:** When data volumes are imbalanced, direct uniform sampling can lead to overfitting on smaller datasets.

**Solution: Temperature Sampling (温度采样)**

```python
dataset_sizes = {
    "dialog":    1_000_000,
    "code":        100_000,
    "tool_use":     10_000,
}

T = 0.7  # Smaller T → more uniform; Larger T → closer to original ratio

weights = {name: size ** (1/T) for name, size in dataset_sizes.items()}
total = sum(weights.values())
weights = {name: w/total for name, w in weights.items()}

# Results with T=0.7:
# dialog:   85% (more than uniform, but not overwhelmed)
# code:     13% (amplified)
# tool_use:  2% (amplified, but not overfitting)
```

**T Value Selection:**
- T → 0: Completely uniform (overfitting on small datasets)
- T = 1.0: Completely according to the original ratio (small datasets are overwhelmed)
- T = 0.7: Compromise, default choice for LLaMA/Qwen

### Industrial-Scale SFT Data Recipe

- **General Dialogue** ← Foundation for basic dialogue capabilities
- **Code** ← Reasoning and precision capabilities
- **Tool Usage** ← Agent capabilities
- **Mathematical Reasoning** ← CoT format integration
- **Safety Rejection** ← Cannot be ignored, otherwise the model will answer everything

### Overfitting in SFT: Format Overfitting

**Overfitting in SFT differs from ordinary deep learning:**

- Ordinary deep learning overfitting: val loss ↑ (clearly increases, detectable by the loss curve)
- SFT overfitting (Format Overfitting): val loss → (stable, does not increase, loss curve looks normal), but the model quietly degrades:

```
Before overfitting:
  Ask "recommend a movie" → "I recommend 'Interstellar', because..."

After overfitting:
  Ask "recommend a movie" → "Of course! Here are my recommendations:\n1. ..."
  Ask "feeling bad today" → "Of course! Here are some suggestions:\n1. ..."
  Ask "what is 1+1" → "Of course! Here is the answer:\n1. ..."
```

**The model learns to mimic the format and tone of the training set rather than acquiring true capabilities.**

**Correct Early Stopping Strategy:**

```python
evaluation_metrics = {
    "val_loss":         monitor for increase,
    "MMLU score":       monitor for degradation of general capabilities,
    "format_diversity": monitor for homogenization of response formats,
    "benchmark":        monitor for actual task performance,
}
# Stop immediately if any metric degrades
# Usually 1-2 epochs are sufficient
```
---

## 9.2 Data Flywheel and Deduplication/Decontamination Pipeline

### Complete Data Flywheel Loop (Data Flywheel)

The core concept of the **Data Flywheel** is to overcome the limitations of static datasets (one-time collection → training → end). It achieves continuous self-reinforcement of model capabilities through a spiral mechanism: "training produces better models → better models generate better data → better data trains stronger models," significantly reducing the reliance on continuous manual labeling.

**Six Core Stages of the Complete Loop:**

**Step 1: Seed Data — The First Push of the Flywheel**
- Content: A small amount (thousands to tens of thousands) of high-quality data manually labeled with care.
- Function: Cover the core scenarios and capabilities of the target task (such as complex reasoning, multi-turn dialogue, tool usage), serving as the baseline for starting the flywheel.

**Step 2: Model Sampling and Generation (Sampling)**
- Operation: Use the current best version (SOTA) of the model to generate candidate responses for a large number of prompt seeds.
- Strategy: Set a higher temperature (such as diversity > 1.0) to ensure the diversity of the generated data, including different response paths, chains of thought (CoT), and tool call trajectories.

**Step 3: Automatic Filtering and Scoring (Judge / Filter) — The Key Gate of the Flywheel**
- Scoring Mechanism: Use a very strong external model (such as GPT-4) or the strongest internal model as the Judge to score from multiple dimensions including accuracy (Accuracy), completeness, conciseness, format compliance, and safety.
- Rule Filtering: Combine objective verifiers (Verifier) for code/math, retaining only the results that are correctly executed; removing data with format errors or abnormal lengths.
- Selection: Only retain the top 30~50% of high-scoring data for the training set; for data at the boundary scores, perform manual sampling and verification.

**Step 4: Retraining (Retrain)**
- Operation: Retrain the model using the filtered high-quality generated data (execute SFT → RLHF/GRPO → alignment process).

**Step 5: Evaluation and Validation (Eval)**
- Operation: Evaluate the new model on a private Benchmark, combining blind human testing and online A/B testing.
- Decision: If there is a comprehensive improvement in capabilities, update to the best model; if there is a degradation, trigger a rollback and focus on adjusting the filtering strategy in Step 3.

**Step 6: Online Data Collection and Loop (Loop)**
- Operation: After deploying the model online, collect real user feedback (like/dislike preference signals), extract high-quality real user dialogues as new SFT data, and update the seed dataset.
- Loop: Use the stronger new model to return to Step 2 for the next round of sampling, accelerating the flywheel and making the data closer to the real distribution.

**Theoretical Limitations and Challenges (Interview Points):**
- **Model Collapse**: If the Judge/Filter is not strict enough, noisy data and the Judge's own biases (Sycophancy/Flattery) will accumulate and amplify with the flywheel, leading to a performance collapse of the model.
- **Bootstrap Ceiling**: If the model only uses its own generated data, its theoretical ceiling is the model itself. To break through the ceiling, external objective verifiers (math/code) or periodic introduction of new manually verified data must be introduced.

### Industrial SFT Data Loop

To view SFT as a truly operational industrial loop, a more reasonable chain is: data source → de-privacy / de-sensitization → deduplication / de-templating → quality scoring → recipe mixing → train/eval split → training and diagnosis → checkpoint selection → phased release → rollback.

**Why Emphasize "Loop":** Because more and more training data in 2025-2026 comes from online logs, agent trajectories, strong model distillation, and user feedback; without versioning and rollback, any bias introduced by this new data will amplify faster than traditional offline corpora.

### Data Deduplication and Decontamination Pipeline

If the training data includes questions from the evaluation set (i.e., "contamination"), it will lead to inflated Benchmark scores and extremely poor real generalization capability of the model. Therefore, a rigorous deduplication and decontamination pipeline must be established.

#### Part 1: Data Deduplication (Deduplication)

Remove redundant data within the training set to improve training efficiency.

**1. Exact Deduplication:** Use MD5 hash to directly remove one of the completely identical data entries.

**2. Fuzzy Deduplication (Industrial Core: MinHash + LSH):**
- Principle: Convert text into an n-gram set and map it to a fixed-dimensional MinHash signature using multiple hash functions. Then use Locality Sensitive Hashing (LSH) to quickly find similar texts (high hash collision probability).
- Advantage: Time complexity is $O(n)$, rather than the $O(n^2)$ of direct pairwise comparison, making it extremely suitable for deduplication of billion-level big data.
- Threshold Setting: Jaccard similarity > 0.8 (strong match, direct deletion); 0.5~0.8 (suspected match, manual verification).

**3. Semantic Deduplication:** Use an Embedding model to calculate vector similarity (delete if similarity > threshold). This is more costly but effectively removes "rephrased but semantically identical" duplicate data.

#### Part 2: Multi-layer Decontamination (Decontamination)

Ensure strict isolation between the training set and all public/private evaluation sets (such as MMLU, MATH, HumanEval, etc.).

**Layer 1: n-gram Exact Matching (Fastest)**
- Extract n-grams from the training set and evaluation set. If the n-gram overlap rate of a training data entry exceeds the safety threshold, delete it directly.

**Layer 2: Semantic Similarity Detection (More Accurate)**
- For cases missed by MinHash and n-gram, use an Embedding model and the FAISS vector retrieval library to calculate semantic similarity in the vector space (e.g., delete if similarity > 0.85), capturing questions that are different in wording but the same in meaning.

**Layer 3: Perplexity Anomaly Detection (Detecting Indirect Contamination / Memorization)**
- **Min-K% Prob Method**: Run the model on the test set and calculate the generation probability of each token. Focus on the average probability of the K% of tokens with the lowest probabilities (i.e., the parts that are hardest to predict).
- **Diagnosis**: For normal unseen data, the probability of these tokens should be very low; if the probability of these extremely hard-to-predict tokens is abnormally high (i.e., the overall perplexity of the model on this question is abnormally low), it indicates that the model likely "memorized" this question indirectly during the pre-training phase and should be marked as contaminated and excluded from evaluation.

**Layer 4: Temporal Split**
- Physical isolation method. Enforce that the collection timestamp of the training data must be **earlier** than the release time of the evaluation questions (e.g., the core anti-cheating mechanism of dynamic leaderboards like LiveCodeBench).

**Layer 5: Private Evaluation Set (Air-gapped)**
- Ultimate Defense: Completely hide the most critical evaluation question bank and do not make it publicly available, fundamentally preventing crawler contamination.

### Data Versioning and Source Governance (Data Governance)

In the industry, data management needs to be as rigorous as code management.

**Why Data Governance is Needed:**
- **Debugging Traceability**: When the model's capability in a specific domain suddenly collapses or severe hallucinations occur, it can precisely locate which batch and which processing stage of the data caused the "poisoning."
- **Compliance and Copyright**: Clearly define the commercial usability of the data, trace the copyright source, and avoid legal risks.

**Data Lineage and Version Control:** A detailed "genealogy record" must be kept for each piece of data entering the training pool:
- **Source Traceability**: Whether it is manually labeled, model-generated, web-crawled, or knowledge-distilled.
- **Timestamp**: The time of data generation or collection.
- **Processing Pipeline**: Which cleaning rules, deduplication algorithms, and Judge scoring processes it has undergone.
- **Application Record**: Which version (Checkpoint) of SFT or RLHF training it was ultimately used for.
**Engineering Practice Tools:** Before each training task is launched, the current dataset must be tagged, and the hash value of the data content must be recorded. Commonly used tools in the industry: **DVC (Data Version Control)** or **W&B Artifacts**, which achieve precise version control and traceability for TB-level datasets, similar to Git.

---

## 9.3 Multi-Domain Proportions, Mixture Scheduler, and Automated Quality Evaluation

### Multi-Domain Proportions and Mixture Scheduler

A more practical perspective on mixed training is not "the more data, the better," but rather how the sampling weights of general conversation, industry knowledge, safety rejection, tool invocation, preference style, multimodal / long context dynamically change.

**Why a scheduler is needed:**
- The model's weaknesses differ at different stages;
- Early on, it may lack format and assistant identity;
- Later, it may lack tool invocation, long context, and agent trajectories.

**A common industrial practice:** First, define a basic mixture by major categories; then dynamically increase the sampling weight of the corresponding domain based on the degradation of slice eval.

**Staged scheduling (more like real engineering):**

| Stage | Name | Data Focus |
|---|---|---|
| Stage 1 | Identity and Format Stabilization | Higher proportions of general conversation, system style, and rejection paradigms |
| Stage 2 | Capability Enhancement | Code, math, tools, multimodal, and long context are enhanced based on weaknesses |
| Stage 3 | Behavior Correction | Higher proportions of safety, preferences, agent traces, and complex instruction following |

**Real logic for dynamic weight adjustment by slice:**
- If the `tool-use` slice degrades the fastest recently, increase the proportion of tool trajectories;
- If `refusal` is too strong, reduce the safety rejection ratio and add benign hard negatives;
- If `reasoning` becomes shorter, increase the proportion of long CoT / verifier tasks.

> **In a nutshell:** The mixture scheduler is not a static recipe but a closed-loop scheduling based on slice degradation signals.

### Automated Quality Evaluation and Slice Diagnosis

**Automated quality evaluation** typically includes at least three layers:
- **Rule Layer:** Length, format, schema, rejection compliance
- **Model Layer:** LLM-as-a-judge, classifiers, quality bucketing
- **Diversity Layer:** n-gram, embedding diversity, difficulty stratification

**Why slice diagnosis is important:** Online degradation is often not "the model overall gets worse"; more commonly, a specific scenario fails, such as tool use degradation, multi-turn dialogue degradation, over-strong safety rejection, or shortened reasoning.

**Threshold-based judgment at the operational level:**
- **Rule Filtering:** Directly remove illegal schemas, garbled text, overly long responses, and empty answers;
- **Judge Filtering:** Exclude samples below the threshold from the training set;
- **Disagreement Filtering:** Send samples with significant disagreements among multiple judges for human review or directly downweight them;
- **Difficulty Bucketing:** Statistically separate easy, medium, and hard samples to avoid only seeing the average score.

**A common misconception:** Only looking at the overall average quality score. A more reliable approach is to simultaneously monitor: overall quality, diversity, difficulty distribution, failure type proportions, and degradation curves of key slices.

### MAPE Data Flywheel

A more engineering-focused data flywheel can be described from the MAPE perspective:
- **Monitor:** Logs, failure rates, re-query rates, tool failure rates, surge in slow thinking tokens
- **Analyze:** Use LLM-as-Judge for error attribution and error clustering
- **Plan:** Decide whether to add data, rewards, rules, or change strategies
- **Execute:** Automatic synthesis, filtering, retraining, canary release, rollback

**Two commonly used metrics:**

$$
\varepsilon_r = \frac{n_r}{N} \quad \text{(Error Rate)}
$$

$$
\Delta_L = \frac{L_{\text{baseline}} - L_{\text{tuned}}}{L_{\text{baseline}}} \times 100\% \quad \text{(Latency Improvement Rate)}
$$

> **In a nutshell:** The key to a modern data flywheel is not "spinning fast," but "knowing why it spins, where the problem lies, and whether it can be rolled back" with each cycle.

---

## 9.4 Industrial Frontier Perspectives and Common Interview Follow-Ups

### Data Engineering Keywords Shift from "Scale" to "Lineage, Freshness, Accountability" (2025–2026)

> 🏭 **Industrial Supplement**
>
> **Why data lineage is becoming increasingly important:** Much of the training data in 2025-2026 comes from strong model generation, verifier filtering, online user interactions, red team feedback, and agent trajectories. Without lineage, it's impossible to pinpoint which layer is "poisoned" when issues arise.
>
> **Freshness (newness) becomes a new core variable:** Especially in preference, trajectory, and reasoning data, the stronger the model, the faster old data becomes outdated.
>
> **Better practices in industry:** No longer just doing "one-time cleaning"; instead, data enters a cycle of: generation / sampling → judge / verifier / rule filter → decontamination → lineage tagging → eval gate → online feedback loop, forming a true data flywheel.
>
> **In a nutshell:** Data engineering today is not just about "getting more data," but ensuring "every piece of data knows where it comes from, why it is retained, and who has used it."

### Standard Answers to Common Follow-Up Questions

**Q: Which step is the data flywheel most likely to fail?**

> The most likely step to fail is the judge / filter layer. Because if the high-score mechanism itself is biased, the flywheel will amplify the bias round by round. The real challenge is not "generating more data," but whether the filtering logic can resist bias and be audited.

**Q: Why can't decontamination be done with just string deduplication?**

> Because contamination is often not a complete repetition but a rewrite, reordering, synonymous rewriting, or even cross-lingual restatement. Therefore, in industry, a combination is typically used: n-gram overlap, MinHash / LSH, embedding similarity, temporal split, and private evaluation. Just doing exact deduplication is far from sufficient.

---
# 10. LoRA and Parameter-Efficient Fine-Tuning
---
## 10.1 Core Principles, Training Process, and Engineering Hyperparameters

### Problem Background

Full fine-tuning of a 70B model: Requires at least 16 A100 GPUs, training time of several weeks, and costs of hundreds of thousands of RMB.

### Core Principle of LoRA

**Key Observation:** The weight changes $\Delta W$ learned during fine-tuning are a **low-rank matrix**.

- **Full Fine-Tuning:** Directly learn $\Delta W$ (4096 × 4096 = 16,700,000 parameters)

- **LoRA:** Approximate the large matrix with two smaller matrices: $\Delta W \approx A \times B$
  - Dimensions of $A$: 4096 × $r$ ($r = 8$)
  - Dimensions of $B$: $r$ × 4096 ($r = 8$)
  - Number of parameters: 4096×8 + 8×4096 = 65,536
  - Compression ratio: 16,700,000 → 65,536, **saving 99.6% of parameters**
### LoRA Training Process

```python
# Freeze the original weights W, do not update
W.requires_grad = False

# Only train two small matrices
A = nn.Parameter(torch.randn(d, r))   # Random initialization
B = nn.Parameter(torch.zeros(r, d))   # ← Initialize to 0! Crucial!

# Forward pass:
output = x @ (W + A @ B)
```

### Reason for B=0 Initialization (Common Question)

**If A and B are both randomly initialized:**
```
Step 0 of training, before learning anything
A @ B = A noisy random matrix
output = x @ (W + random noise)
→ The pre-trained model's performance is immediately degraded
→ Convergence starts from a very poor point, extremely slow or even fails to converge
```

**The effect of B = 0:**
```
A @ B = Zero matrix (regardless of A)
output = x @ (W + 0) = x @ W
→ Fine-tuning starting point = Original state of the pre-trained model
→ Training starts from a "known good starting point"
→ Training is stable and converges quickly
```

This is called: **Stable Initialization**.

### Industrial-Level LoRA Hyperparameters

```python
lora_config = LoraConfig(
    r=8,              # Rank, typically 8~64, larger values increase capacity but require more VRAM
    lora_alpha=32,    # Scaling factor, usually 2~4 times the rank
    target_modules=[
        "q_proj",     # Attention Query (required)
        "v_proj",     # Attention Value (required)
        "k_proj",     # Key (optional)
        "o_proj",     # Output (optional)
    ],
    lora_dropout=0.05,
)
```

---

## 10.2 QLoRA and Multi-LoRA Switch

### QLoRA: Further Reducing VRAM Usage

QLoRA = LoRA + 4-bit quantized base model.

**Effects:**
- Original 72B model: approximately 144GB (bf16)
- After QLoRA: approximately 36GB
- VRAM pressure is halved

**Applicable Scenarios:** Training a 72B model with 8 A100 GPUs (640GB total VRAM) — almost impossible without QLoRA.

### Multi-LoRA Switch: One Model for Multiple Tasks

**Problem:** In multi-task scenarios, if LoRA is merged into W, multiple complete large models are required, leading to VRAM explosion.

**Solution:** Keep W and LoRA separate, and dynamically switch based on requests.

```python
class MultiLoRAServer:
    def __init__(self, base_model):
        self.W = base_model          # Load only once (140GB)
        self.lora_adapters = {}      # A small adapter for each task (tens of MB)

    def register(self, task_name, lora_A, lora_B):
        self.lora_adapters[task_name] = (lora_A, lora_B)

    def forward(self, x, task_name):
        A, B = self.lora_adapters[task_name]  # Dynamic switching
        return x @ (self.W + A @ B)

# Savings: 3×140GB → 140GB + a few hundred MB
```

**When to Merge (Merge):**
- Single task, aiming for the fastest inference speed
- No need for dynamic switching

**When Not to Merge:**
- Multi-tenant scenarios (multiple tasks sharing one base model)
- A/B testing different versions
- Resource-constrained environments

---

## 10.3 The Full Family of LoRA Variants and MoE Adaptation Strategies

While standard LoRA has laid the foundation for parameter-efficient fine-tuning (PEFT), it has exposed some inherent limitations in practical industrial applications: for example, unstable gradients at high rank (Rank), low starting efficiency due to random initialization of the $A$ matrix, and the coupled optimization problem of magnitude and direction. To address these issues, the academic and industrial communities have developed a rich family of LoRA variants.

### rsLoRA (Rank-Stabilized LoRA) — Solving High-Rank Gradient Instability

**Pain Points of Standard LoRA:** The output scaling formula is $\text{output} = \text{base} + (AB)\frac{\alpha}{r}$. When a larger rank $r$ is set, the scaling factor $\frac{\alpha}{r}$ decreases linearly, leading to a weakening of the gradient signal. As a result, the learning rate of high-rank LoRA is effectively reduced, and high-rank LoRA may not perform better than low-rank LoRA.

**Improvements of rsLoRA:** Modify the scaling factor to $\frac{\alpha}{\sqrt{r}}$.

**Mathematical Principle:** The gradient norm of standard LoRA is proportional to $1/r$, while the gradient norm of rsLoRA is proportional to $1/\sqrt{r}$. This means that regardless of the size of $r$, the magnitude of the gradients can remain consistent.

**Practical Effects:** Larger $r$ can be used safely. In high-rank fine-tuning scenarios where $r > 16$, performance is extremely stable and significantly better than standard LoRA.

### DoRA (Weight-Decomposed LoRA) — Separating Magnitude and Direction

**Key Insight:** The essence of full fine-tuning is equivalent to changes in the **magnitude (Magnitude)** and **direction (Direction)** of the weight matrix. Any weight matrix $W$ can be decomposed as $W = m \frac{W}{\|W\|}$ (where $m$ is the magnitude scalar, and $\frac{W}{\|W\|}$ is the unit direction vector). Standard LoRA changes both simultaneously, causing learning dynamics to interfere with each other.

**Improvements of DoRA:** Independently update the magnitude and direction.
- Magnitude $m$: Update as a learnable scalar directly (very few parameters, one per output dimension).
- Direction: Update using LoRA low-rank approximation.
- **Formula:**

$$
W_{\text{new}} = (m + \Delta m) \frac{W_0 + AB}{\|W_0 + AB\|}
$$

**Practical Effects:** Learning patterns are extremely close to full fine-tuning. Under the same parameter count, accuracy is significantly higher than standard LoRA, especially suitable for complex tasks that require substantial changes in the "direction" of weight characteristics.

### PiSSA (Principal Singular Values Adaptation) — SVD Principal Component Initialization

**Pain Points of Standard LoRA:** The $A$ matrix is initialized with Gaussian random values, and the $B$ matrix is initialized to zero. In the early stages of training, the increment $\Delta W = AB = 0$, meaning the model essentially starts "feeling its way" from a random noise direction, leading to low starting efficiency.

**Improvements of PiSSA:** Use singular value decomposition (SVD) to find the most important directions to initialize $A$ and $B$.
- Step 1: Perform SVD decomposition on the original weights: $W = U \Sigma V^T$
- Step 2: Extract the top $r$ largest singular values/vectors, and initialize LoRA parameters:

$$
A = U_{:,\,:r} \sqrt{\Sigma_{:r,\,:r}}, \quad B = \sqrt{\Sigma_{:r,\,:r}} V_{:,\,:r}^T
$$

- Step 3: Freeze the remaining residual part of the original weight matrix: $W_{\text{residual}} = W - AB$

**Advantages:** LoRA starts learning from the "most important directions" of the model, avoiding cold start and converging very quickly, achieving better results with the same number of steps and rank.

**Disadvantages:** The initialization phase requires a full SVD (which has some computational cost), and the original weights are modified, making it impossible to directly compare with standard weight parameters.

### OLoRA (Orthonormal LoRA) — Ensuring Orthonormality

**Mechanism:** Building on the SVD idea from PiSSA, further constraints are applied to ensure that the LoRA basis vectors are always orthonormal.

**Advantages:** The training process is extremely stable, with gradients from different dimensions never interfering with each other. This is particularly suitable for fine-tuning scenarios that require precise control over the independent dimensions of each LoRA.

### LoftQ (LoRA Fine-tuning with Quantization) — Quantization-aware Initialization

**Pain Points:** When fine-tuning a 4-bit quantized model, quantization itself introduces irreversible precision loss. Standard LoRA starts with $\Delta W = 0$, which cannot compensate for this quantization error in the early stages of training.

**Improvements in LoftQ:** Jointly optimize the model's quantization process and LoRA initialization.

- Objective Function: $\min \|W - Q(W - AB)\|_F$
- Process: First, quantize the base model to get $W_q$, then compute the quantization error $E = W_{\text{fp}} - W_q$. Decompose this error using SVD ($E \approx AB$) and use it to initialize $A$ and $B$.

**Practical Effects:** LoRA starts compensating for quantization errors from the first iteration. The final fine-tuning accuracy is much higher than standard QLoRA starting from zero, approaching the performance of full-precision fine-tuning.

### Additional Analysis: Industrial Positioning of QLoRA vs. AWQ/GPTQ

**QLoRA (For Training Phase):**
- Mechanism: The base model is quantized using NF4 (a 4-bit format friendly to normal distributions) and frozen, while the LoRA adapter is trained at FP16 precision. Double Quantization (quantizing the quantization constants) is used to further reduce memory usage.
- Core Value: Significantly lowers the memory threshold, making it possible to fine-tune large models on a single consumer-grade GPU with limited memory.

**AWQ / GPTQ (For Inference Phase):**
- Mechanism: Pure inference acceleration optimization (not supporting training). AWQ protects important channels based on activation awareness; GPTQ performs layer-wise error compensation based on the Hessian matrix.

**Industrial Standard Workflow:**

Use **QLoRA** for fine-tuning during the training phase → After training, merge the LoRA weights with the Base model → Quantize the new merged model using **AWQ** → Deploy for high-performance inference using **vLLM**.

### Industrial Selection Guide for LoRA Variants

| Variant Name | Core Improvement Mechanism | Recommended Application Scenario | Key Advantages Over Standard LoRA |
|---|---|---|---|
| **Standard LoRA** | $A$ is Gaussian, $B$ is 0 | General benchmarking, simplicity in implementation | Basic industrial standard, best ecosystem compatibility |
| **rsLoRA** | Scale factor modified to $\alpha/\sqrt{r}$ | **High-rank ($r>16$)** tasks with training instability | Gradient stability, unlocking high-rank expression capability |
| **DoRA** | Weight decomposition, updating magnitude and direction separately | **Pursuing extreme accuracy** with the same number of parameters, requiring significant changes to original features | Learning trajectory closer to full fine-tuning (Full-FT) |
| **PiSSA** | Use SVD to initialize $A$ and $B$ | Computationally constrained, **accelerating convergence** and reducing training time | Excellent starting direction, significantly improved convergence speed |
| **LoftQ** | Jointly initialize LoRA with quantization error | **Fine-tuning on INT4 quantized models** with high precision requirements | Smaller quantization precision loss, strong compensation ability |
| **QLoRA** | NF4 base model + FP16 LoRA | **Severely memory-constrained** environments / consumer-grade GPUs | Minimal memory usage |

### LoRA Adaptation Strategies in MoE Architectures

When the base model is a Mixture of Experts (MoE) model, adding LoRA to a network with dozens of Expert FFNs can lead to parameter explosion or uneven fine-tuning of experts. Currently, there are three mainstream strategies in the industry:

**1. Dense LoRA (Global Shared LoRA)**
- Mechanism: Attach the **same** shared LoRA to all experts.
- Characteristics: Minimal increase in parameters. However, all experts are forced to learn the same incremental knowledge.
- Applicability: Global task adaptation (e.g., simply changing the output format or tone), without involving deep domain knowledge changes.

**2. Sparse LoRA (Expert-specific LoRA)**
- Mechanism: Assign $N$ **independent** LoRA adapters to the $N$ experts in the model (i.e., each expert has its own LoRA).
- Characteristics: Significant increase in parameters ($N \times \text{LoRA\_params}$). Perfectly preserves the specialized characteristics of MoE experts.
- Applicability: Domain knowledge injection, where each expert needs to deepen its professional capabilities in its specialized domain (e.g., math expert, code expert).

**3. Hybrid LoRA (Combined LoRA)**
- Mechanism: Use a combination of shared LoRA (learning global common features) + expert-specific LoRA (learning specific professional features).
- Characteristics: Extremely flexible, highest performance ceiling, but the most complex system implementation, prone to learning imbalance in routing weights.

---

## 10.4 Industrial Frontier Perspectives and Common Interview Follow-ups

### LoRA is Evolving from a Training Technique to a Service Layer Capability (2025–2026)

> 🏭 **Industrial Supplement**
>
> **In the past, the focus on LoRA was on saving memory**; **now, the focus in industry is increasingly on service capabilities**: whether adapters can be hot-swapped; whether multiple LoRA can coexist; whether merging is necessary; whether different tenants/scenarios can share the same base model.
>
> **Why variants like PiSSA / LoftQ / DoRA are important:** The bottleneck for LoRA is no longer just "whether it can be trained"; it is also "whether it can be trained stably and effectively on a quantized foundation with a smaller rank."
>
> **Senior Engineer Perspective:**
> - From the training side, the focus on LoRA is: initialization quality; rank and stability; quantization compatibility.
> - From the service side, the focus on LoRA is: merge costs; adapter routing; multi-task sharing and isolation.
>
> **In a Nutshell:** By 2025-2026, LoRA will not just be PEFT, but a **training + serving integrated design problem**.

### Standard Answers to Common Follow-up Questions

**Q: Why is the `B=0` initialization in LoRA so critical?**

> Because this ensures that at the beginning of training, `ΔW = BA = 0`, which does not disrupt the original model's output. This allows optimization to start from a "known usable pre-trained point" rather than a "bad point" after random perturbation. For large models, this stable starting point is very important.
**Q: When should LoRA be merged, and when should it not be merged?**

> Merging is more suitable for single-task deployment and when pursuing the lowest latency. Not merging offers more flexibility for multi-task shared base models, frequent hot-swapping, and A/B testing. Therefore, merging is not purely a training issue but also a service architecture problem.

---
# 11. The Complete Agent Training Pipeline
---

## 11.1 Agent RL Fundamentals: Reward Design and Verifiability Classification

### The Essential Difference Between Standard SFT and Agent RL

Standard SFT teaches tool calling—it only shows the model format examples of `<tool_call>`. The model learns "how to call in terms of format" but does not learn: the timing of calls, tool selection, parameter accuracy, or how to utilize results.

**Agent RL teaches precisely these four things**, through interaction with the real environment to generate reward signals.

### Overview of Agent Reward Dimensions

**Dialogue Routing: First, determine whether to enter the Agent flow**
- First, determine if a tool call is needed
- Not needed → Answer directly (no RM needed, use DPO/SFT directly)
- Needed → Enter the Agent flow

**Agent Flow Reward Dimensions:**
- Planning quality → Sub-goal completion rate
- Tool Use accuracy → Tool call accuracy rate
- Efficiency reward → Fewer tool calls but correct answer → Extra reward
- Memory usage → Whether relevant memories are correctly retrieved
- Final outcome → ORM scoring

**Four-Layer Reward for Tool-use RL:**

```python
def agent_reward(trajectory):
    reward = 0.0

    # Layer 1: Plan Quality (Planning Reward)
    plan_quality = evaluate_plan(trajectory.plan)
    reward += 0.1 * plan_quality   # Small weight to avoid models that only plan but don't execute

    # Layer 2: Tool Call Process Reward (Tool-use Reward)
    for step in trajectory.steps:
        if step.tool_call_success:    reward += 0.2  # Successful call
        if step.got_valid_result:     reward += 0.1  # Obtained a valid result
        if step.correct_tool_chosen:  reward += 0.1  # Chose the correct tool

    # Layer 3: Reasoning Quality (Reasoning Reward)
    reasoning_score = evaluate_reasoning(trajectory.reasoning_steps)
    reward += 0.2 * reasoning_score

    # Layer 4: Final Outcome (Outcome Reward, highest weight)
    outcome = verify_final_state(trajectory.final_state)
    reward += 1.0 * outcome

    return reward
```

### Verifiability Classification for Tool Calls

**Fully Verifiable (Outcome Reward is sufficient):**
- Math calculation tools → Whether the result is correct, objective
- Code execution tools → Test pass/fail, objective

**Partially Verifiable (Requires Tool-use Reward + Lightweight RM):**
- Weather API → Can verify the call succeeded, but determining if it's raining requires reasoning
- Calendar modification → Can verify the modification succeeded, but "whether it's the right change" requires judgment

**Completely Unverifiable (Completely reliant on RM, carries Goodhart's Law risk):**
- Writing a tactfully worded email
- Giving appropriate advice

---

## 11.2 Credit Assignment, Planning RL, and Efficiency Rewards

### Credit Assignment: The Core Challenge of Agent RL

**Problem Definition:**

```
Task: Book a flight ticket to Shanghai for me tomorrow

Step1: Search for flights        ← Did this step cause the failure?
Step2: Filter for the best       ← Did this step cause the failure?
Step3: Fill in passenger info    ← Did this step cause the failure?
Step4: Payment                   ← Did this step cause the failure?
Final: Failure

Problem: Cannot determine which step's decision led to the final failure.
```

**Limitations of Pure Outcome Reward:** Don't know which step failed → Sparse gradient signal.

**Side Effects of Reward Shaping:** Giving a fixed small reward per step → The model learns "the more fragmented, the better"—more steps yield more rewards, but the outcome isn't necessarily completed.

**Common Industry Solutions:**

**Solution A: Sparse Reward + PRM** — ORM scores the final outcome, PRM scores intermediate steps, and the two signals are weighted and fused.

**Solution B: Sub-task Decomposition** — Break long tasks into verifiable sub-tasks, each receiving its own reward, turning sparse rewards into dense rewards.

**Solution C: LLM-as-Judge** — Use a stronger model to score each step, suitable for open-ended tasks, but carries the risk of being fooled (Reward Hacking).

**Practical Approach: Use a mix of all three.**

**Monte Carlo Solution (Isomorphic to PRM labeling):**
```
After Step k is completed, rollout N times:
score(Step k) = Proportion of task completions

step_value = score(Step k) - score(Step k-1)
→ Only steps that genuinely advance the task have positive advantage
→ Cannot inflate rewards by "splitting steps"
→ Automatically aligns process reward with outcome reward
```

### Planning RL: How to Quantify Plan Quality

**Methods for Quantifying Plan Quality:**

**Solution A: LLM-as-Judge** — Use a strong model to evaluate plan reasonableness. Flexible, but carries hack risk and high cost.

**Solution B: Plan Execution Success Rate (Recommended)** — Don't directly evaluate plan quality, but look at the "success rate of executing this plan"—higher success rate = higher plan quality. Objectively ties plan quality to outcome.

**Solution C: Sub-task Completion Rate (Dense Reward)** — Decompose complex tasks into sub-tasks, give a small reward for each completed sub-task, turning sparse rewards into dense rewards.

**Industry: Mix of Solution B and Solution C.**

Ultimately, evaluating a plan should not just be about "how much it looks like a plan," but should be tied as much as possible to "whether it actually helps complete the task."

### OTC-GRPO and Efficiency Rewards

**Why rewarding only "task completion" is insufficient:** Standard Agent RL only rewards "task completion," but the model might use many unnecessary tool calls to complete the task → Poor efficiency, high cost.

**Core Idea of OTC-GRPO (Optimal Tool Call GRPO):** Not only reward task completion but also penalize unnecessary tool calls.

**Reward Function:**

$$
r = r_{\text{outcome}} - \alpha \cdot \max(0, n_{\text{calls}} - n_{\text{optimal}})
$$
- $r_{\text{outcome}}$: Reward for task completion (0 or 1)
- $n_{\text{calls}}$: Actual number of tool calls
- $n_{\text{optimal}}$: Optimal number of calls to complete the task
- $\alpha$: Efficiency penalty coefficient

**How to obtain $n_{\text{optimal}}$:**
- Method A: Manually define the optimal path (high cost)
- Method B: Generate the optimal solution using the strongest model (GPT-4) as a reference
- Method C: Among multiple successful trajectories, take the one with the fewest calls

**Effect:** The model learns to "complete tasks with the fewest tool calls," reducing unnecessary tool calls by 30~50%, and lowering token costs.

---

## 11.3 Trajectory-level Optimization: Trajectory-level RL / DPO

In traditional fine-tuning, we usually focus only on single-step "question and answer." However, for an Agent, success or failure lies in the **entire execution trajectory (Trajectory)** planning and evolution. Alignment of the Agent must move from single-step to **trajectory-level (Trajectory-level)**.

### Trajectory-level SFT and Masking Rules

**Data Format: From dialogue pairs to complete task flows**

```
[TASK] 查明天上海天气并更新日历
[THINK] 我需要先查天气API，再访问日历
[TOOL_CALL] {"tool": "weather_api", "params": {"city": "上海", "date": "tomorrow"}}
[TOOL_RESULT] {"weather": "晴天", "temp": "15-22°C"}
[THINK] 天气晴，保留室外会议，取消室内计划
[TOOL_CALL] {"tool": "calendar", "action": "update", ...}
[TOOL_RESULT] {"status": "success"}
[ANSWER] 已为您查询天气并更新日历室外会议。
```

**Labels Masking Rules (extremely important):**

**Calculating Loss (what the model needs to learn to generate):**
- `[THINK]` phase: Teach the model how to make correct inference planning.
- `[TOOL_CALL]` phase: Teach the model to generate correct tool parameters strictly according to the JSON Schema.
- `[ANSWER]` phase: The final user response.

**Masking Loss (what the model does not need to learn):**
- `[TOOL_RESULT]` phase: This is the real data returned by external APIs or the environment, which is an "objective setting" that the model does not need to learn to predict the values returned by the API.

### Trajectory-level DPO: Data Construction and Objective Function

**Dimensions for data construction comparison:**

- **Ordinary DPO**: Compare single-step responses under the same question (Chosen: "good response" vs Rejected: "bad response").
- **Trajectory-level DPO**: Compare complete task flows.
  - **Chosen (successful trajectory)**: `[user_request] → [tool_call_1] → [result_1] → [tool_call_2] → [result_2] → [final_answer_success]`
  - **Rejected (failed trajectory)**: `[user_request] → [wrong_tool_call] → [error] → [retry] → [failed_answer]`

**Objective Function:**

$$
\mathcal{L}_{\text{TrajDPO}} = -\log\sigma\!\Big(\beta \cdot \bigl(\log P(\text{success\_traj}) - \log P(\text{fail\_traj})\bigr)\Big)
$$

The probability $P$ calculated here is the product of the probabilities of all learnable tokens generated by the model in the entire trajectory.

**Comparison Direction Design:**
- **Sequence-level (sequence-level comparison)**: Directly compare the entire winning trajectory against the entire losing trajectory. The advantage is that it is simple to implement, focusing only on the final result; no need for separate manual annotations of intermediate steps (much lower cost than PRM, and the signal is richer than ORM, which only scores the final answer).
- **Step-level (step-level comparison)**: Similar to the PRM approach, finely compare the specific tool call differences at step $k$ between $W$ trajectory and $L$ trajectory.

**Core Engineering Challenges:**
- **Extremely varying trajectory lengths**: A winning trajectory might have only 5 steps, while a losing trajectory might get stuck in an infinite loop for 50 steps, leading to a huge difference in probability products. **Per-sample Loss Normalization** (normalization based on length) must be introduced.
- **Randomness of the environment**: The same tool call might succeed yesterday but fail today due to network timeouts. Therefore, during training, it is often necessary to replay (Replay) trajectories in a simulated sandbox environment.

### OTC-GRPO and Hierarchical Reward

When training an Agent using GRPO, if the reward is simply set to "+1 point for task completion," the model will find that blindly calling various tools to "get lucky" can occasionally complete the task—resulting in extremely verbose and inefficient learning.

**OTC (Optimal Tool Call) Penalty Mechanism:**

$$
\text{reward} = \text{task\_success\_reward} - \lambda \times \text{extra\_tool\_calls}
$$

- $\text{extra\_tool\_calls} = \max(0, \text{actual\_calls} - \text{optimal\_calls})$
- $\lambda$ is the efficiency penalty coefficient (typically between $0.05 \sim 0.2$)

**Hierarchical Reward System (Hierarchical Reward):**

- **Level 1: Format Compliance (most basic)** — Is the JSON of the tool parameters generated by the model valid? Invalid results are directly set to 0. ($R_{\text{format}}$)
- **Level 2: Execution Success** — After the tool call is sent to the API, does it execute successfully and return a valid result? ($R_{\text{exec}}$)
- **Level 3: Task Correctness (most important core)** — Does the final answer provided to the user truly solve the problem? This has the highest weight. ($R_{\text{correct}}$)
- **Level 4: Efficiency and Safety Penalties** — Are there any extra steps used? Are any dangerous operations called? ($R_{\text{efficiency}}$, $R_{\text{safety}}$)

**Total Reward Formula:**

$$
R = w_1 R_{\text{format}} + w_2 R_{\text{exec}} + w_3 R_{\text{correct}} - w_4 R_{\text{efficiency}} - w_5 R_{\text{safety}}
$$
（Weights are typically set as $w_3 \gg w_1, w_2, w_4, w_5$, ensuring that task success is the absolute top priority, while format, efficiency, and safety are secondary constraints.）

---

## 11.4 MCP: Unified Interface Standard for Tool Invocation

### Why MCP is Needed

**Problem Context:** Agents need to invoke various tools, each with a different interface format—weather API uses REST API, calendar tools use Google Calendar API, and databases use SQL queries. The model needs to learn the invocation format for each tool separately, and adding a new tool requires retraining → not scalable.

**Core Positioning of MCP (Model Context Protocol, Anthropic 2024):** Define a unified interface format for all tools, so the model only needs to learn one invocation method. New tools implementing the MCP interface → the model can use them automatically.

> **Analogy: MCP is the USB standard for tool invocation.**

**Impact on Tool-use RL:**
- Without MCP: 100 tools require 100 different formats of training data.
- With MCP: Reward design is unified, and new tools have zero additional training cost.

### MCP Underlying Mechanisms and Complete Invocation Process

**Architectural Layers:**
- **MCP Host (Host):** Claude Desktop / Your APP
- **MCP Client:** Embedded in the Host, manages connections.
- **MCP Server:** Provides the tool service (weather API/calendar/database).

**Communication Protocol:** Based on JSON-RPC 2.0; Transport Layer: stdio (local) or HTTP+SSE (remote).

**Complete Invocation Process (Five Steps):**

**Step 1: Server Registers the Tool**
```json
{
  "name": "get_weather",
  "description": "获取指定城市的天气",
  "inputSchema": {
    "type": "object",
    "properties": {
      "city": {"type": "string"},
      "date": {"type": "string"}
    }
  }
}
```

**Step 2: Model Generates Tool Invocation**
```
{"name": "get_weather", "input": {"city": "上海", "date": "2026-04-11"}}
```

**Step 3: Client Executes the Invocation** — The MCP Client parses the JSON and sends a `tools/call` request to the corresponding MCP Server.

**Step 4: Server Returns the Result** — `{"result": {"temperature": "22°C", "condition": "晴天"}}`

**Step 5: Result Injected into Context** — The Client injects the result in the form of `tool_result` into the conversation, and the model continues to generate.

**Significance of MCP for Agent Training:** Unified interface → unified training data format; zero additional training for new tools → high data efficiency; tool descriptions in natural language → the model can generalize to new tools.

### MCP Protocol Updates and Underlying Mechanisms Analysis (as of 2026-04)

**2025-03-26 Revision:** MCP introduced an authorization framework based on **OAuth 2.1** and replaced the old **HTTP+SSE** transport with a more generic **Streamable HTTP**. It also added tool annotations and other finer-grained tool description capabilities.

**2025-06-18 Revision:** MCP explicitly defined the server as an **OAuth Resource Server** and required the inclusion of the negotiated **`MCP-Protocol-Version`** in HTTP requests. It also added **structured tool output** and other capabilities crucial for production deployment.

**2025-11-25 Revision:** Continued enhancements to **OIDC discovery**, incremental scope consent, default **JSON Schema 2020-12** dialect, and extended `tools` / `toolChoice` to the sampling side, indicating that the protocol has evolved from a "tool registration standard" to a **standard for Agent I/O and authorization governance**.

> **Interview Expression Suggestion:** Do not simply describe MCP as a "unified function calling format." A more accurate description is: **MCP standardizes tools, resources, prompts, sampling, authentication, and transport, enabling Agent capabilities to shift from model-specific private interfaces to cross-platform protocol interfaces.**

**MCP Permissions, Authentication, and Resource Boundaries:** When MCP truly enters production, the core issue is not just whether the tools can be invoked, but who has the authority to invoke them, which resources can be accessed, what the tool scope is, and whether the structured output meets the protocol version. Common constraints: OAuth / scope, resource boundary, protocol versioning.

**Traditional Function Calling vs MCP Underlying Mechanisms Analysis:**
- **Traditional Function Calling (OpenAI Style):** Essentially, the LLM is still "emitting tokens," but through SFT it has learned to arrange the generated tokens into a specific structured JSON format. The Schema definitions vary across different platforms, requiring re-adaptation for each new platform.
- **MCP (Model Context Protocol):** It is a protocol-level standardization, platform-independent. MCP abstracts the definitions of all tools into a unified Schema format. The significant impact on training: With the MCP standard, all tool invocation SFT data can be constructed in a unified format. The model only needs to learn one fixed invocation paradigm, and even if a completely new tool is registered to MCP in the future, the model can be "zero-shot" automatically available without re-fine-tuning.

### Tool Schema / Tool Trace / Tool Result Replay

- **Tool Schema:** Defines the tool name, parameter types, required fields, return structure, and error codes.
- **Tool Trace:** Records the user request → reasoning → tool call → tool result → final answer in a single agent task.
- **Why Replay is Important:** Online agent issues are difficult to diagnose with log text alone; the entire trace must be replayable to determine if the plan was wrong, the parameters were incorrect, or the results were not used properly.

### Sandbox / Tool Safety / Tool Result Prompt Injection Protection

**The focus of tool safety is to prevent the model from turning errors into real external actions. Common defenses:**
- Sandbox, timeout, retry policy
- Allowlist / denylist
- Secondary confirmation for destructive actions
- Audit logs and replayable traces

**Tool Result Prompt Injection Protection:** Tool results are not inherently trusted inputs; especially web search results, user-uploaded documents, search summaries, and external API text, which can potentially feed malicious prompts back into the model.
**More Robust Handling:**
- schema filtering
- field allowlist
- clear trust boundary
- sanitization of web pages/search results
- label tool results as "external evidence" in the prompt, not as "system truth"

> **In a Nutshell**: Prompt injection can come not only from user prompts but also from tool results, which can backflow into the system.

---

## 11.5 Memory RL, Multi-Agent Training, and Continuous Learning

### Memory RL: Reward Design for Long-Term Memory

**Four-Dimensional Reward System for Memory RL:**

**Dimension 1: Write Timing**
- Reward = Memory written and used in subsequent tasks → +0.5
- Penalty = Not written but needed to requery later → -0.3 (redundant work)
- Penalty = Written but never used → -0.1 (noise memory)

**Dimension 2: Write Quality**
- Raw information → Memory written → Task completed using memory
- Compression task success rate / Raw information direct use success rate, the closer the ratio is to 1, the higher the write quality.

**Dimension 3: Retrieval Effectiveness (Most Verifiable)**
```
Before writing: Success rate for similar tasks = baseline
After writing: Success rate for similar tasks = new_rate
memory_reward = new_rate - baseline
→ Similar to the Monte Carlo estimation logic in PRM
```

**Dimension 4: Lifecycle Management (Compression & Forgetting)**
- Compression: Task success rate remains unchanged before and after compression → Compression successful, reward; Success rate decreases → Compression loses key information, penalty.
- Forgetting: Deletion does not affect success rate → Correct forgetting; Success rate decreases after deletion → Incorrect deletion, penalty.

Memory RL is not just about "whether to store" but more importantly: "whether to store, store well, retrieve later, and whether compression/forgetting is correct."

**Personalized Memory: Parameter Memory vs. Retrieval Memory**
- **Parameter Memory**: Stored in model parameters, cheap to call, but hard to modify, delete, and audit.
- **Retrieval Memory**: Stored in external memory store, easy to update, delete, and track, but retrieval depends on the search mechanism.

In personalized systems, long-term memory is more suitable as a retrievable external state rather than being hard-coded into parameters.

**User Profiles, Privacy, and Misremembering Rollback** (Must consider after personalized memory goes live): De-identification, write strategy, delete strategy, misremembering correction, and traceable deletion after user requests.

**Memory Evaluation and Deletion Strategy (At Least Monitor):** Memory hit rate, false recall rate, misremembering rate, and recovery speed after user correction. Deletion strategy: Time-based elimination, confidence-based elimination, user explicit deletion priority, and version history retention when conflicting information is overwritten.

### Multi-Agent RL and Non-Stationarity

**Non-Stationarity (Non-Stationary) Problem:**
```
Simultaneously training Leader and SubAgent:

Round 1: Leader strategy L1 + SubAgent strategy S1, good coordination
Round 100: SubAgent updates to S100
      But Leader's L1 is designed based on S1
      L1 + S100 may be completely incompatible
      → System performance drops sharply

Essentially: For the Leader, the SubAgent is the "environment"
      SubAgent is being trained → Environment is changing
      RL assumes a stationary environment, which is violated
      → Training becomes unstable, even divergent
```

**Three Industrial Solutions:**

**Solution A: Alternating Training (轮流训练)**
- Phase 1: Freeze SubAgent, train only Leader (10 steps)
- Phase 2: Freeze Leader, train only SubAgent (10 steps)
- Alternate, each phase with the other fixed → Environment remains stationary
- Cost: Slower convergence

**Solution B: CTDE (Centralized Training, Decentralized Execution)**
- Training: Leader can see all SubAgent internal states (global information)
- Inference: Each Agent uses only its local information
- Representative algorithms: MAPPO, QMIX
- Advantages: Accurate training signals + Inference does not rely on global communication

**Solution C: Hierarchical Training (工程最简单，最接近实际架构)**
- Leader performs RL (Tool-use / Planning / Memory RL)
- SubAgent performs SFT (trained with good instructions generated by Leader)
- Both do not perform RL simultaneously → Avoid non-stationarity
- ByteDance's Douyin/Weishi is likely to use this approach

**Limitations of Training Only the Leader:** The advantage is a stationary environment, stable training, and simple engineering; the limitation is that the system's ceiling = the SubAgent's capability ceiling, and no matter how smart the Leader is, it cannot compensate for the SubAgent's capability deficiencies.

**Optimal Engineering Solution in Practice:** Hierarchical training (Solution C) — Leader RL + SubAgent SFT + alternating iteration.

### Continuous RL and Catastrophic Forgetting

**Essence of Catastrophic Forgetting:**
```
Traditional RL forgetting path:
  Learn calendar skills → Capabilities stored in parameters W
  Extensive training on email tasks → W is updated
  → Calendar skill weights are overwritten → Forgotten

Special Challenges for Continuously Running Agents:
  No clear episode boundaries
  Tasks occur consecutively
  New task training → Old task capabilities are overwritten
```

**Industrial Solutions (Ranked by Cost-Effectiveness):**

**Solution A: Modularization of Capabilities (Modular RL) ★★★★★**
- Skills encapsulated into independent Skill modules, the main model only learns "routing" (when to call which skill)
- New skills added as files, no parameter changes
- → Skills are not in parameters, so they are never forgotten

**Solution B: Externalization of Memory (RAG-based Memory) ★★★★★**
- Long-term knowledge stored in files, retrieved as needed; parameters only store "how to retrieve and utilize"
- → Never forgotten because they are not in parameters

**Solution C: EWC (Elastic Weight Consolidation) ★★★**
- Protect important parameters for old tasks during new task training
- Compute a "parameter importance matrix" and apply weighted updates to important parameters during gradient updates
- Cost: Computation increases linearly with the number of tasks

**Solution D: Progressive Neural Networks ★★**
- Add a new column of neural networks for each new task, old columns frozen
- Cost: Model size grows, not sustainable for engineering (used in academic research)

**Industrial Practice Conclusion:** Modularization of capabilities (A) + Externalization of memory (B) is usually the most cost-effective combination; if there is still concern about continuous training damaging the "when to call" decision-making ability, use **EWC** to protect a small number of routing-related parameters, significantly reducing the difficulty of Continuous RL.

> **Connecting to OpenClaw Interview Talk:** "The fundamental cause of catastrophic forgetting is compressing all capabilities into parameters. My solution is to externalize capabilities: skills are encapsulated into independent Skill files, and knowledge is stored in external Memory, with parameters only responsible for routing and retrieval decisions. This is the architecture of OpenClaw — the Skills file system + MEMORY.md is a natural implementation of Modular RL. The only layer that needs to be protected from forgetting is the 'how to call' layer, which can be adequately protected using EWC, greatly reducing the difficulty of Continuous RL."
---

## 11.6 Full-Chain Unified Perspective and Advanced Supplementary Topics

### How to Piece Together Full-Chain Training for Agents

**Entry Point: Start with Dialogue Routing** —— First determine whether a tool call is needed: Not needed → Directly respond (DPO / SFT); Needed → Enter the Agent process.

**Core Capabilities within the Agent Process:**

| Capability Module | Essential Question | Common Training Signals |
|---|---|---|
| **Planning** | How to break down sub-goals and arrange execution order | Plan completion rate, sub-task success rate, backtracking cost |
| **Tool Use** | When to call a tool, which tool to call, how to fill parameters, and how to consume results | Call success rate, tool selection accuracy, result utilization rate |
| **Efficiency** | How to reduce unnecessary steps while completing tasks | OTC-GRPO, step count penalty, redundant call penalty |
| **Memory** | When to write, what to write, when to retrieve, and how to compress and forget | Write benefit, recall hit rate, subsequent task gain |
| **Outcome** | Whether the final task is completed | ORM / Verifier / final success rate |

An Agent is not simply about "whether it can call a tool"; it is essentially a long-chain decision-making process from **planning → execution → memory → outcome**.

**Five-Layer Combination of Training Signals:**

1. **Sparse Result Rewards** —— Whether the final task is completed is the most stable overall anchor.
2. **Process Rewards** —— Including PRM, sub-task rewards, tool call rewards, and Memory rewards, used to alleviate credit assignment.
3. **Preference Optimization** —— A typical form is **Trajectory-level DPO**, where a successful trajectory is used to overshadow a failed one.
4. **Protocol and Interface Layer** —— **MCP** standardizes tool interfaces, thereby reducing the training and data construction costs for adding new tools.
5. **Long-Term Stability Mechanisms** —— Multi-Agent uses hierarchical training to alleviate non-stationarity; Continual RL uses Skill / Memory externalization to alleviate catastrophic forgetting.

**Complete Industrial Implementation Strategy:**

- **SFT / DPO** —— Responsible for basic formatting, language capabilities, and simple routing.
- **Outcome RL** —— Responsible for the final task completion rate.
- **PRM / Sub-task Rewards / Monte Carlo Credit Assignment** —— Responsible for breaking down sparse result rewards into intermediate steps.
- **OTC-GRPO** —— Responsible for efficiency optimization, reducing redundant tool calls.
- **Trajectory-level DPO** —— Responsible for preference learning at the trajectory level.
- **MCP** —— Responsible for unifying tool interfaces, enhancing generalization and scalability.
- **Memory RL** —— Responsible for long-term personalization and cross-task benefits.
- **Hierarchical Multi-Agent Training** —— Responsible for system-level stability.
- **Modular Skill + External Memory + EWC** —— Responsible for anti-forgetting under Continual RL.

### One-Line Summary

The essence of Agent RL is not to teach the model "whether to generate a tool call JSON," but to enable the model to learn, under real environment feedback: when to call, which tool to call, how to fill parameters, how to utilize results, how to plan, when to write to memory, when to retrieve, how to efficiently complete the entire task trajectory, and how to avoid forgetting old capabilities during long-term continuous learning.

### GUI / Computer Use / UI-TARS / A2A

**Special Points in GUI / Computer Use Scenarios:** The action space is much larger than in pure text; the page state is an implicit environment; incorrect actions can produce real-world side effects.

**Common Action Space:** click / type / scroll / drag / hotkey / select / wait.

**Complete Task Flow for GUI / Computer Use:**
1. Perceive the current screen / DOM / accessibility tree
2. Plan the next action
3. Generate action schema
4. Execute the action
5. Read the new state
6. Determine whether to continue, backtrack, or terminate

**The Real Challenge in Systems Like UI-TARS / Computer Use:** It's not about having enough action types, but rather: whether the state observation is complete, whether actions are reversible, whether incorrect clicks can lead to high-cost side effects, and how to handle recovery and backtracking in long trajectories.

**Complementary Relationship Between A2A and MCP:**
- **MCP** is more like a unified protocol (I/O protocol) between the model and tools/resources;
- **A2A** is more like a protocol for capability transfer and task collaboration between agents (collaboration protocol);
- The two are not mutually exclusive but rather address "tool calling" and "multi-agent collaboration" separately.

**Publicly Confirmable Signals as of 2026-04:** `A2A` has been initiated as an open-source protocol by Google, aiming to enable collaboration between agents on different frameworks and servers; this means that the protocol layer of agentic systems is dividing into two categories: `MCP` (model and tools/resources) and `A2A` (agent and agent).

### Agent Evaluation: Task Success, Trace Quality, Safety

**Agent evaluation should consider at least three layers:** task success, trace quality, safety / policy compliance.

**Why final success rate alone is insufficient:** Some trajectories, although successful, are completely non-reusable, non-auditable, and extremely costly; such trajectories are unsuitable for production.

**Special Dimensions for More Real-World Agent Evaluation:** Task Success, Trace Quality, Cost / Step Count, Recovery Ability, Safety.

**Common Benchmark / Evaluation References:** AgentBench, SWE-Bench, τ²-Bench, private office / browser / search workflow task sets of various teams.

### Search / Deep Research Agent: From Retrieval to Multi-Document Synthesis

**Complete Chain for Deep Research / Search Agents:**
1. Identify user intent and task type
2. Break down into retrieval sub-problems
3. Multi-source retrieval and re-ranking
4. Cross-document evidence alignment
5. Filter low-credibility conclusions with verifier / judge
6. Structured summarization and citation consolidation

**Why it is more challenging than ordinary RAG:** It is not just "reading once after retrieval"; instead, it involves continuously updating plans over multiple search rounds and handling: evidence conflicts, source credibility, multi-hop synthesis, and citation consistency.

**A Deep Research Agent Often Needs to Add Three Layers:**
- **Source Planning**: First decide which type of source to query and when to stop searching.
- **Evidence Bookkeeping**: Each conclusion is bound to its source, timestamp, and credibility.
- **Final Synthesis**: Not just concatenating retrieval results, but performing cross-document summarization, conflict resolution, and citation alignment.

**Insights from Qwen-Agent:** Long context carries evidence, tool calls supplement information, and planning capabilities control retrieval depth and termination conditions—these three are not independent capabilities but an organic whole.
> **In a Nutshell**: The core of a search agent is not "being able to search," but "continuously refining plans and synthesizing conclusions across multiple documents and multiple rounds of retrieval."

---

## 11.7 Industrial Perspectives and Common Interview Follow-Ups

### After MCP Revision, Agent Training Aligns More Closely with Real Production Protocols (2025–2026)

> 🏭 **Industrial Supplement**
>
> **The significance of MCP has surpassed "unified tool invocation format"**; it now covers: tools, resources, prompts, sampling, auth / authorization, transport.
>
> **Why This Is Crucial for Agent Training:** Training data is no longer just hypothetical function calls; it increasingly reflects the real constraints of production interfaces: whether the schema is valid, whether there is permission, whether resources can be accessed, and whether sampling / tool choice meets the protocol.
>
> **Senior Engineer's Perspective:** The capabilities of agents are becoming less like "natural language skills" and more like "system behaviors that complete planning, invocation, and state transitions under protocol constraints."
>
> **In a Nutshell**: Agent training in 2025-2026 is shifting from "teaching the model to speak like an agent" to "teaching the model to adhere to real production protocols like an agent."

### Standard Answers to Common Follow-Ups

**Q: What is the most challenging aspect of Tool-use RL?**

> The most challenging aspect is not generating a tool invocation format, but credit assignment. When the final task fails, it needs to be clear whether the plan was wrong, the tool choice was wrong, the parameters were incorrect, or the results were not utilized properly. Therefore, the core difficulty in Agent RL is long-chain decision attribution, not JSON generation.

**Q: Why does MCP enhance the value of Agent training?**

> Because it transforms tool interfaces from "platform-specific formats" to "cross-platform protocol constraints." This makes the trained capabilities more transferable, and new tools can more easily reuse existing strategies. Essentially, MCP reduces the cost of agent data construction and tool generalization.

---
# 12. Test-Time Compute and Search
---
## 12.1 Paradigm Shift: From Training-Time Compute to Inference-Time Compute

### Comparison of Old and New Scaling Laws

| Paradigm | Core Resources | Typical Conclusion |
|---|---|---|
| **Old Scaling Law (Kaplan 2020)** | Model parameters, training data volume | More parameters and more data generally lead to better performance |
| **New Scaling Law (Snell 2024 onwards, reasoning perspective)** | Inference-time compute, thinking tokens, search depth | Under the same training cost, providing the model with more inference compute may be more cost-effective than simply increasing parameters |

**Old Paradigm:** Burn as much intelligence into the parameters as possible; during inference, a single forward pass, the faster the better.

**New Paradigm:** Allow the model to "think a bit longer" during inference; use additional test-time compute to improve answer quality and verifiable accuracy.

### Inference Time Control: Three Approaches and the Industrial Optimal Solution

| Approach | Description | Issues |
|---|---|---|
| A: Fixed Budget | Same token count for all questions | Simple questions are over-verbose, complex questions are truncated |
| B: Model Self-Determination | The model decides when to stop | Overthinking Problem, performative thinking |
| C: External System | Dynamic allocation based on difficulty | Requires an additional difficulty judgment module |

**Industrial Optimal: Combination of B + C**
- C handles coarse-grained control (sets the token budget limit)
- B handles fine-grained control (decides when to output `</think>` within the budget)
- This is the logic behind the "thinking mode switch" in Qwen3 and Claude 3.7.

### Overthinking Problem

Models tend to: A problem that can be solved with 200 tokens, but they insist on taking a roundabout way to think for 2000 tokens.

**Reason:** During training, "longer thinking chains" often correspond to "higher rewards," so the model has learned to "perform thinking" rather than "think efficiently."

---

## 12.2 MCTS + LLM: Search During Inference

### Why Search is Needed?

**Traditional Inference:** Problem → Linear thinking chain → Answer (one path to the end)

**MCTS New Paradigm:** Problem → Expand multiple thinking paths (tree) → PRM evaluation → Prune and deepen → Answer

### Core Challenge: Search Space Explosion

The fundamental difficulty of performing MCTS on LLMs:

```
AlphaGo MCTS:
  Each node = Board state
  Branching factor = Legal moves (about 200)

LLM MCTS:
  Each node = Current thinking chain state
  Branching factor = Possible next tokens (about 100,000)

Branching factor is 500 times that of a board → Directly performing MCTS at the token level is infeasible
```

### Industrial Solution: Elevate Search Granularity to Step-Level

```
❌ Token-level MCTS (Infeasible):
  Branching factor 100,000, depth 2000 tokens

✅ Step-level MCTS (Feasible):
  Node = Each complete reasoning step ("Set the equation x+y=10")
  Branching factor = Sample 4~8 candidate steps per step
  Depth = 10~20 steps

Search space: 100,000^2000 → 8^20, compressed by astronomical levels
```

### Role of PRM in MCTS

MCTS requires two functions:

- **Policy (Strategy): Which direction to take next?** → The LLM itself, generating candidate reasoning steps

- **Value (Evaluation): How promising is this path?** → PRM! Scoring the current reasoning chain → Prioritizing nodes with higher scores → Pruning nodes with lower scores (early stopping)

This is the core mechanism speculated to be used in AlphaProof / o3.

---

## 12.3 Self-Verification and Scalable Oversight

### Core Contradiction

When model capabilities surpass human abilities:
- Humans cannot judge whether a reasoning step is correct
- The model verifying itself → Using flawed reasoning to verify reasoning
- → Chicken and egg problem

### Levels of Solutions

| Level | Method | Limitations |
|---|---|---|
| Level 1 | Direct human judgment | Limited capability, no longer sufficient |
| Level 2 | Assistance from a stronger model | Recursive problem, who verifies the stronger model? |
| Level 3 | Formal verification | Applicable only to mathematics, the AlphaProof approach |
| Level 4 | Debate mechanism | Weak judge + strong opposition, amplifying oversight capability |
| Level 5 | Self-Play | Pure opposition emergence, no need for external truth |

### Detailed Explanation of the Debate Mechanism

Two models present opposing arguments on the same question, and a third, weaker judge determines which is more convincing.

**Key Insight:**
- The judge does not need to be smarter than the debaters
- Only needs to judge "which argument is more coherent and harder to refute"
- Debaters must actively expose the flaws in the opponent's argument to win
- The pressure of opposition forces the quality of reasoning to improve

This is called **Amplification (Amplification)**: Weak supervisor + strong opposition mechanism = Supervision quality surpassing that of a strong supervisor.

---

## 12.4 PRM Training Data Construction
### Comparison of Two Approaches

| Approach | Description | Advantages | Disadvantages |
|---|---|---|---|
| LLM-as-Judge | Strong model evaluates each inference step | Applicable to any task | Extremely high cost, recursive issues |
| Monte Carlo Rollout | Sample N subsequent paths from this step, calculate accuracy | Automated, no need for a strong model | Only applicable to verifiable tasks |

### Principle of Monte Carlo Estimation

```
score(Step k) = The proportion of correct final answers among N sampled paths starting from Step k

Example: Sample 10 paths after Step 3
  → 8 paths have correct final answers
  → score(Step 3) = 0.8 (high probability of correctness)
  → score(Step 3) = 0.1 (high probability of error)
```

Representative work: **Math-Shepherd** paper.

### Systematic Bias Issues and Solutions

**Problem:** N paths sampled by the same model are all affected by the same bias → Systematic distortion of the scoring system.

**Solution: Multi-Model Ensemble Sampling**
- K different models each sample several paths
- Each model has a different bias direction
- → They offset each other in the ensemble
- → The scoring is more robust

---

## 12.5 Industrial Frontier Perspectives and Common Interview Follow-Ups

### Test-Time Compute Controller Moving from Fixed Budget to Adaptive Budget (2025–2026)

> 🏭 **Industrial Supplement**
>
> **Problems with Fixed Budget:** Wasting tokens on easy questions; hard questions are often truncated.
>
> **The industry is increasingly inclined to introduce a controller:** Dynamically allocate budget based on question difficulty, model uncertainty, local verifier signals, and historical success rates.
>
> **Typical Composable Mechanisms:** self-consistency / majority vote; early stopping; verifier-gated continuation; adaptive search depth; switching between think-mode / non-think-mode.
>
> **Senior Engineer Perspective:** The real challenge of TTC is not "letting the model think longer"; but rather making the budget allocation and benefit approximation match, i.e., which questions are worth continuing to think about; which questions should be stopped immediately.
>
> **In a Nutshell:** The ultimate goal of test-time compute is not "infinite thinking", but "thinking according to benefits".

### Standard Answers to Common Follow-Up Questions

**Q: Why is Test-Time Compute particularly effective for math and code?**

> Because these tasks often have a clear intermediate search space and verifiable endpoints. Giving more inference budget allows the model to explore more paths and perform more self-verification. For pure fact-based Q&A, the benefits of this additional thinking are usually not as significant.

**Q: What roles do LLM and PRM play in MCTS?**

> LLM acts more like a policy, responsible for proposing candidate steps; PRM acts more like a value, responsible for judging whether the current path is worth continuing. This is very similar to the policy/value division in AlphaGo, except that the nodes here are inference steps.

---
# 13. Distributed Training and Inference Optimization
---
## 13.1 Basics of Distributed Training: Memory Estimation, Adam, and Parallel Strategies

### Why Distributed Training is Needed

**Single Parameter Memory:** 1 parameter (BF16) = 2 bytes; parameter scale conversion: 1B parameters = 2GB.

**Four Major Components of Training Memory (BF16 + Adam):**

```
Parameters:       N × 2 bytes
Gradients:        N × 2 bytes
Adam m:           N × 4 bytes (FP32)
Adam v:           N × 4 bytes (FP32)
─────────────────────────────
Total:            N × 12 bytes
```

**Simple Memory Formula:** Number of parameters (B) × 12 = Training memory (GB)

70B model = 70 × 12 = 840GB (excluding activations); 840GB / 80GB (A100) = At least 11 A100 cards required.

**72B Model Memory Estimation Template:**

- Step 1: 72B parameters, BF16 weights: parameters 144GB + gradients 144GB + Adam m 288GB + Adam v 288GB = **Total 864GB**
- Step 2: During long context training, activations can easily consume 100GB+; actual training also requires memory for activations, communication buffers, CUDA allocator fragmentation, and temporary peaks in checkpoints/optimizer.
- Step 3 Engineering Conclusion: For full fine-tuning, 8 80GB cards are far from enough. Common options are only three: use ZeRO-3 / FSDP + TP/PP; switch to QLoRA / LoRA; reduce model size or context length.

> **Interview Answer:** Don't just give a number, add a sentence: Theoretical static memory is just a lower bound; actual training requires additional memory for activations, buffers, and fragmentation.

### Principle of Adam Optimizer and Necessity of FP32

**Why m and v are needed?**
- Ordinary gradient descent: `W = W - lr × gradient`, the gradient changes at each step, leading to unstable updates.

**Adam Maintains Two "Memories":**

- **First-order Momentum m (Exponential Moving Average of Gradients):**

$$m_t = \beta_1 \cdot m_{t-1} + (1-\beta_1) \cdot \text{gradient}_t, \quad \beta_1 = 0.9$$

Function: Smooth the gradient direction, prevent large single-step gradients.

- **Second-order Momentum v (Exponential Moving Average of Squared Gradients):**

$$v_t = \beta_2 \cdot v_{t-1} + (1-\beta_2) \cdot \text{gradient}_t^2, \quad \beta_2 = 0.999$$

Function: Estimate the magnitude of the gradient, achieve adaptive learning rate.

- **Update Formula:** $\text{params} = \text{params} - lr \cdot \hat{m} / (\sqrt{\hat{v}} + \varepsilon)$
  - Parameters with large gradients (large v) → Step size is reduced → Conservative updates
  - Parameters with small gradients (small v) → Step size is increased → Aggressive updates

**Why m and v must use FP32?**

v stores the squared gradients: gradients can be very small (0.0001), squared gradient = 1e-8. BF16 precision is insufficient to represent 1e-8 → It becomes 0 → v = 0 → Division by √v = Division by 0 → NaN → Training crashes.

**Conclusion:** Parameters and gradients use BF16 (to save memory), m and v must use FP32 (for numerical stability), optimizer states occupy 66% of training memory.

### Three Parallel Strategies

**Data Parallelism:**
- Method: Each card has a complete model copy, processes different data; each card computes gradients → All-Reduce aggregation → Each card updates.
- Limitation: Each card must store the complete model, only accelerates, does not solve the "model too large" problem.
- Representative: PyTorch DDP

**Tensor Parallelism:**
- Method: Parameter matrices are sliced into N columns, each card stores one slice: `GPU1: X @ W_1 = Y_1`, `GPU2: X @ W_2 = Y_2`, merge: `Y = [Y_1, Y_2]`.
- Advantage: Solves the problem of insufficient memory per layer. Cost: Communication between GPUs is required during each forward pass (activation size), requiring high-speed connections (NVLink).
- Representative: Megatron-LM
**Pipeline Parallelism:**
- Approach: The model is split by layers, with different layers stored on different cards (GPU1: layers 1-20; GPU2: layers 21-40).
- Problem: Pipeline Bubble, GPU2 has to wait for GPU1 to finish its computation before starting.
- Solution: Micro-batch (splitting the batch into smaller chunks) — when GPU1 processes micro-batch2, GPU2 simultaneously processes the results of micro-batch1.
- Representative: DeepSpeed / Megatron

### ZeRO: Partitioning Optimizer States

**Three stages of ZeRO (Zero Redundancy Optimizer):**

- **Stage 1: Partitioning optimizer states (m and v)** — each card stores 1/N of the Adam states, saving ~4x memory, with communication costs similar to data parallelism.
- **Stage 2: Partitioning optimizer states + gradients** — saving ~8x memory, with communication costs similar to data parallelism.
- **Stage 3: Partitioning optimizer states + gradients + parameters** — saving ~64x memory, at the cost of needing to All-Gather parameters during forward propagation (higher communication costs).

**Practical Calculation (70B, ZeRO-3, 16 A100 GPUs):**
- Each card = 840GB / 16 = 52.5GB ← fits (80GB card)
- Remaining 27.5GB for activations

Representative framework: **DeepSpeed**

### 3D Parallelism (Industrial Practice)

Typical configuration for training a 70B model with 64 A100 GPUs:
- Data Parallelism (DP): 4-way → 4 groups, processing different data
- Tensor Parallelism (TP): 4-way → 4 cards in each group partitioning parameter matrices
- Pipeline Parallelism (PP): 4-way → 4 cards in each group partitioning layers
- 4 × 4 × 4 = 64 cards

**Communication Hierarchy:**
- TP: Most frequent (intra-layer communication), requires NVLink (within the node)
- PP: Moderate (inter-layer activations), requires high-speed network
- DP: Least (gradient aggregation), can use InfiniBand (between nodes)

Representative framework: Megatron-LM + DeepSpeed used together

**Summary of Five Parallelization Methods:**

| Parallelization Method | What is Partitioned | What Problem is Solved | Communication Cost | Representative Framework |
|---|---|---|---|---|
| Data Parallelism | Data | Acceleration, does not solve memory | Gradient All-Reduce | PyTorch DDP |
| Tensor Parallelism | Parameter matrices | Insufficient memory for a single layer | Activations | Megatron-LM |
| Pipeline Parallelism | Layers | Too many layers | Inter-layer activations | DeepSpeed |
| ZeRO-1/2 | Optimizer states + Gradients | Optimizer states are too large | Same as data parallelism | DeepSpeed |
| ZeRO-3 | All | Parameters cannot fit | Maximum | DeepSpeed |

---

## 13.2 Advanced Parallelism and Training System Engineering

### ZeRO-1/2/3 vs FSDP: Principles, Communication, and Memory Perspectives

| Solution | Partitioned Object | Temporary Parameter Aggregation During Forward Pass | Core Communication During Backward Pass | Advantage | Cost |
|---|---|---|---|---|---|
| ZeRO-1 | Optimizer states | No | Gradient All-Reduce | Easiest to implement, almost no changes to the training graph | Parameters and gradients still fully reside |
| ZeRO-2 | Optimizer states + Gradients | No | Reduce-Scatter / All-Gather gradients | Saves more memory than ZeRO-1 | Parameters are still full copies |
| ZeRO-3 | Optimizer states + Gradients + Parameters | Yes | Parameter All-Gather + Gradient Reduce-Scatter | Can fit extremely large models into fewer GPUs | Highest communication pressure, more sensitive to network conditions |
| FSDP (full-shard) | Parameters + Gradients + Optimizer states | Yes, aggregated at the module level | All-Gather during forward pass of each layer, Reduce-Scatter during backward pass | Native to PyTorch, integrates naturally with existing code | Complex wrap strategy, frequent parameter recombination |

**Essential Similarities Between ZeRO-3 and FSDP:** Both are performing **fully sharded training**, using the approach of "temporarily aggregating parameters only when needed" to save memory.

**Common Differences:**
- DeepSpeed ZeRO-3 is more of a "system-level training stack," often discussed in conjunction with pipeline, offload, and RL rollout systems.
- FSDP is more aligned with the PyTorch native ecosystem, suitable for incremental upgrades in existing Trainer / DDP code.

> **Interview One-Liner:** `ZeRO-3/FSDP` addresses the issue of "model not fitting," while `TP` addresses the issue of "single layer matrix computation not feasible." They are not mutually exclusive but complementary.

### 3D/4D Parallel Topology Placement: NVLink, InfiniBand, CP/SP/EP

**Topology Allocation Principles:**
- TP (Tensor Parallel): Most frequent communication, prioritize placement on **NVLink / NVSwitch within the node**.
- PP (Pipeline Parallel): Transmits inter-layer activations, can span nodes, but adjacent stages should ideally remain on low-latency networks.
- DP / ZeRO groups: Better suited for **InfiniBand** across nodes due to relatively lower communication frequency.

**Further 4D/5D Expansion Dimensions:**

- **SP (Sequence Parallel)**: Essentially partitions activations along the sequence dimension within TP groups, commonly used to reduce activation memory for LayerNorm, Dropout, and Residual paths. It is typically a **patch for TP**, not a new paradigm replacing TP.

- **CP (Context Parallel)**: Targets ultra-long contexts, partitioning long sequences across multiple cards. The goal is to address activation and attention costs during training and inference with `32K / 128K / 1M` contexts, serving **long context training/inference** problems.

- **EP (Expert Parallel)**: Specifically for MoE, distributing different experts across different devices. The primary challenge is **All-to-All** communication, not matrix partitioning in ordinary dense models.

| Parallel Dimension | Partitioned Object | Main Problem Solved | Most Dependent Hardware Condition |
|---|---|---|---|
| TP | Weight matrices | Single layer computation infeasible / insufficient memory for a single layer | NVLink / NVSwitch |
| PP | Model layers | Model too deep, single card cannot fit the entire network | Low-latency inter-card / inter-node network |
| DP / ZeRO | Data / states | Improving throughput, distributing state memory | InfiniBand |
| SP | Activations (sequence dimension) | Excessive activation memory under TP | High-speed interconnect within TP groups |
| CP | Long context sequences | Ultra-long context training and inference | Long sequence communication optimization |
| EP | Expert parameters | Too many MoE experts to fit | All-to-All bandwidth |
### BF16 vs FP16 vs FP8: Industrial Mixed Precision Choices

**FP16:** The advantages are a mature ecosystem, reduced memory usage, and good support for many older cards; the disadvantages are too few exponent bits, which can easily lead to underflow/overflow, and engineering must be paired with **loss scaling**.

**BF16:** The advantages are the same exponent range as FP32, providing significantly better numerical stability; the disadvantages are slightly lower mantissa precision compared to FP16, but this is usually not a major issue for large model training. As long as the hardware supports it, **BF16 is generally the default training option**.

**FP8:** The advantages are further reduced memory and bandwidth pressure, significantly increasing throughput; the disadvantages are high requirements for kernel, calibration, hardware generations (such as H100/B200), and framework support. It is more of a "high-end stack optimization" rather than a universal default.

**Interview Conclusion:** The default priority for training is usually: `BF16 > FP16`. FP16 is suitable for "old hardware / old stack / already validated solutions." FP8 is suitable for "very new hardware and kernels, and teams that can profile/rollback."

### RL Training Topology: Role Splitting and Resource Placement

Many people can explain the loss in PPO / GRPO but cannot clearly answer how RL systems are deployed. In industry, the following **role splitting** is more common:

- **Actor / Policy Worker:** Holds the current policy model and is responsible for generating actual responses or trajectories.
- **Rollout Engine:** Handles high-throughput sampling, typically directly bound to inference backends like **vLLM / SGLang**; in Agent scenarios, it also interfaces with tools, environments, and verifiers.
- **Reference Model (Ref):** Provides the reference log-prob required for KL constraints, usually frozen and deployed as a service.
- **Reward Model / Rule Checker / Verifier:** Uses RM for open tasks; uses verifiers for math/code tasks; in Agent scenarios, it often involves a **RM + Rule + Executor** hybrid stack.
- **Trainer:** Performs the actual backpropagation and parameter updates, often physically isolated from the rollout to prevent training from preempting generation throughput.
- **Eval Gate:** Runs benchmarks, private sets, and safety sets after each update; if it fails, the checkpoint is not promoted.
- **Model Registry:** Records the version relationships of `policy/ref/rm/verifier` to ensure rollback and accountability.

### Synchronous RL vs Asynchronous RL: Explaining Stale Policy

**Synchronous RL:** All actors use the same policy version during sampling. The advantages are the freshest data and the cleanest on-policy assumption; the disadvantages are that it is the slowest, as all workers must wait for the slowest batch.

**Asynchronous RL:** Some actors are sampling with old policies while the trainer has already updated the policy. The advantages are higher throughput and less GPU idling; the disadvantages are the appearance of **stale policy**, which means "training new policies with data generated by old policies."

**Consequences of Stale Policy:** The importance ratio fluctuates more; the statistics for KL and advantage become harder to stabilize; in Agent / long CoT tasks, it can make training "fast but unstable."

**Industrial Mitigation Techniques:** Limit the number of versions actors can lag behind (up to 1-2 policy versions); use more frequent checkpoint broadcasts; only perform asynchronous replay for high-value samples, discarding low-value samples; apply additional importance weighting or freshness filtering to asynchronous data.

### Weight Synchronization Between Rollout and Trainer, Replay Buffer, and Off-Policy Boundaries

**Weight Synchronization Between Rollout Engine and Trainer:**
- The trainer is updating weights while the rollout is still sampling with old weights; if the synchronization frequency is too low, stale samples will appear.
- Common strategies: fixed-step broadcast, versioned checkpoint pull, rollout freshness threshold.

**Partial Rollout / Replay Buffer / Async Train-Infer:**
- Partial rollout is suitable for long trajectories or expensive environments.
- Replay buffer is suitable for retaining high-value samples.
- Async train-infer balances throughput and freshness.

**Risk Control Points:** Only replay samples from the most recent few versions; apply additional filtering to high-reward but abnormal length / format / tool trace samples; if the current policy distribution diverges too much from old samples, it is better to discard them rather than force reuse.

**A Common Anti-Pattern:** The cost of rollout is too high, so old trajectories are repeatedly used for training; the result is increased throughput, but the advantage, KL, and sample freshness all degrade; ultimately, the online performance is worse.

### Ray / K8s / Scheduler / Fault Tolerance

Common infrastructure issues after platformization of training: resource scheduling, distributed placement of actors/trainers, checkpoint resuming, recovery after node eviction, and version isolation of experiments.

**A Common Combination:** Ray manages actor/task scheduling, while K8s manages containers, resource pools, and failure recovery.

- **Ray** is more focused on task graphs, worker placement, and actor lifecycle.
- **K8s** is more focused on resource pools, container scheduling, node eviction, and image/job recovery.

**Common Points for Fault Tolerance:** checkpoint lineage, restart of rollout workers, resuming trainers after interruption, and recovery to the most recent consistent checkpoint after node eviction.

**Train-Serve Integration:** Rollout is essentially high-throughput inference; if the rollout continues to use the trainer-style execution stack, throughput will be severely impacted.

> **In a Nutshell:** Train and serve do not necessarily have to be the same system, but rollout closely resembles serve.

---

## 13.3 Full Chain Inference Optimization

### KV Cache: Trading Memory for Speed

**Why is KV Cache Needed?** LLM inference is autoregressive, and when generating the k-th token, the K and V of the previous k-1 tokens are required; if recalculated at each step → the 1000th step would require calculating the KV for 999 tokens → a large amount of redundant computation, which is extremely wasteful.

**Solution:** Cache the K and V of each token, and only compute the KV for new tokens at each step, reusing the cached values → speed can be improved by tens of times, at the cost of requiring memory to store the cache.

**KV Cache Memory Formula:**

```python
def estimate_kv_cache(n_layers, batch_size, seq_len,
                       n_kv_heads, d_head, dtype_bytes=2):
    kv_bytes = (2 * n_layers * batch_size * seq_len
                * n_kv_heads * d_head * dtype_bytes)
    return kv_bytes / (1024**3)  # Convert to GB

# Llama-70B, batch=32, seq=4096, GQA after kv_heads=8:
# = 2 × 80 × 32 × 4096 × 8 × 128 × 2 ≈ 10.7GB
```
**GQA / MQA and KV Cache Savings:**
The key factor in the KV cache formula is `n_kv_heads`. In MQA, all query heads share a single KV head, achieving the maximum savings; in GQA, multiple query heads share a single KV group, achieving significant savings while retaining more expressive power. GQA / MQA are not just "minor modifications to the model structure," but directly compress the most expensive memory and bandwidth during the decoding phase.

### PagedAttention: Eliminating KV Cache Fragmentation

**Problems with Naive Implementation:**
```
Pre-allocate the maximum possible memory for each request:
  Request A: Pre-allocate 2048 tokens, actually uses 100 → 95% wasted
  Request B: Pre-allocate 2048 tokens, actually uses 200 → 90% wasted

Severe memory fragmentation, actual utilization only 20~30%
→ Very few requests can be processed simultaneously, low throughput
```

**PagedAttention Solution:** Analogous to virtual memory paging in operating systems, KV Cache is not pre-allocated in contiguous space but is divided into fixed-size blocks (usually 16 tokens):

```
Request A generates tokens 1-16   → Allocate block_1
Request A generates tokens 17-32  → Allocate block_2 (not necessarily contiguous)
Request B generates tokens 1-16   → Allocate block_3

Block Table:
  Request A → [block_1, block_2, block_5, ...]
  Request B → [block_3, block_7, ...]
```

**Effect:** Allocate on demand, no fragmentation; memory utilization: 20% → 90%+.

**Prefix Cache (Prefix Sharing):**
- When multiple requests share the same System Prompt (200 tokens), the naive implementation recalculates for each request, while Prefix Cache calculates only once and shares using reference counting.
- Reference Count Management: Request 1 uses block_0 → Reference count = 1; Request 2 uses block_0 → Reference count = 2; Request 1 completes → Reference count = 1 (not released); All requests complete → Reference count = 0 → Can be released or retained in cache.

**OS Virtual Memory Analogy (Interview Q&A):** OS: Physical memory is not contiguous, but the page table makes it appear contiguous to the program. PagedAttention: KV Cache blocks are not contiguous, but the block table ensures normal Attention computation. Both allocate on demand, eliminating pre-allocation fragmentation.

### Flash Attention: IO-Aware Attention

**Bottleneck of Standard Attention:**

```
GPU Memory Hierarchy (Speed):
  Registers > SRAM (40MB, 19TB/s) > HBM (80GB, 2TB/s)
  SRAM is about 10 times faster than HBM

Standard Attention involves multiple reads and writes to HBM:
  Step1: Read Q, K → Compute QK^T → Write back to HBM
  Step2: Read QK^T → Compute Softmax → Write back to HBM
  Step3: Read Softmax, V → Compute output → Write back to HBM

For seq=4096, the QK^T matrix = 32MB
Each time, 32MB needs to be transferred between HBM and SRAM
→ IO becomes the bottleneck (Memory-Bound)
```

**Core of Flash Attention: Tiling + Fusion**

The core idea is to divide Q, K, and V into small blocks (tiles) and complete all computations in SRAM in one go, writing only the final output back to HBM.

**Online Softmax (Solving the Problem of Block-Wise Softmax Computation):**

Maintain two statistics: $m$ (the maximum value seen so far, numerically stable) and $l$ (the current normalization factor, denominator).

For each new K block:
$$m_{\text{new}} = \max(m_{\text{old}}, \max(\text{new\_block}))$$
$$l_{\text{new}} = l_{\text{old}} \cdot \exp(m_{\text{old}} - m_{\text{new}}) + \sum\exp(\text{new\_block} - m_{\text{new}})$$

After processing all blocks, the result is mathematically equivalent to standard Softmax, without precision loss due to block-wise computation.

**Backward Propagation: Recomputation**

Flash Attention does not store intermediate attention matrices; during backward propagation, it reruns the forward tiling computation to recompute the attention weights and then calculates the gradients.

**Trade-offs:**
- Approximately 1/3 more computation (additional forward computation)
- Saves seq² memory (saves ~30GB for seq=4096)
- IO savings >> Recomputation cost → Overall faster

This is called **Activation Recomputation (trading computation for memory)**.

**Evolution of Flash Attention:**
- v1 (2022): Introduced Tiling + Online Softmax, 2~4x faster
- v2 (2023): Improved work partitioning, 2x faster, industrial standard
- v3 (2024): Targeted H100 with FP8 + asynchronous pipeline, 1.5~2x faster

**Flash Attention vs PagedAttention Common Confusion:**

|  | Flash Attention | PagedAttention |
|---|---|---|
| Solves | IO efficiency in Attention computation | Memory fragmentation in KV Cache |
| Stage | Used in both training and inference | Used only in inference |
| Changes | The Attention computation itself | KV Cache memory management |

The two techniques are not mutually exclusive; vLLM uses both simultaneously.

### Gradient Checkpointing

**Principle (trading computation for activation memory):**
- Standard Training: Store the activation values of each layer during forward propagation for gradient computation in backward propagation, activation memory ≈ tens of GB.
- Gradient Checkpointing: Store the activation values of only some "checkpoint" layers, and recompute the forward for other layers during backward propagation.

**Effect:** Memory savings of 60~70%, computational cost: approximately 33% more forward computation. This is entirely consistent with the recomputation idea in Flash Attention.

### Quantization

**Basic Principle of Quantization:** Compress FP16 parameters (2 bytes) into INT8 (1 byte) or INT4 (0.5 bytes).

```
Basic Process:
  Step1: Find the range  W_max = 3.7, W_min = -2.5
  Step2: Compute scale = (W_max - W_min) / 255 ≈ 0.0243
  Step3: Quantize  W_int8 = round((W_float - W_min) / scale)
  Step4: Dequantize  W_float ≈ W_int8 × scale + W_min

Precision Loss:
  FP16 has 65536 values → INT8 has only 256 values
  Naive INT8 quantization → perplexity increases by 10~30%
```
**Three Core Defects:**
- Defect 1: Outliers — A few parameter values are extremely large (e.g., 50.3), forcing the scale to be very large to cover outliers → extremely poor precision for parameters within the normal range.
- Defect 2: Per-tensor granularity is too coarse — The entire matrix uses the same scale, with significant differences in distribution across different rows/columns → poor precision for some rows.
- Defect 3: Activation values are harder to quantize than weights — Weights are fixed and can be analyzed offline, while activation values vary with input, and their distribution changes dynamically, with more severe outliers.

**GPTQ: Layer-wise Error Compensation**

When quantizing weights $W_i$, an error $\delta_i$ is generated, and $\delta_i$ is compensated to the adjacent weight $W_j$. The Hessian matrix determines the direction of error distribution — the error is allocated to the "least sensitive" weight direction.

**Effect:** Precision close to FP16 after INT4 quantization, requiring a small amount of calibration data (128 samples), the quantization process takes a few hours (done only once), and inference is as fast as regular INT4.

**AWQ: Protecting Important Channels**

**Key Insight:** The importance of weights = the magnitude of corresponding activations, $W_i \times X_i$ contributes significantly to the output (when $X_i$ is large) → $W_i$ is an "important weight," and quantization errors have a significant impact → high precision is required.

**Approach (Per-channel scaling):**
- Analyze the magnitude of activations in each channel
- Scale important channels before quantization: $W'_i = W_i / s_i$ (to make the weights of important channels smaller)
- Smaller errors after quantization, and use $s_i$ to restore during inference

**Advantages:** Faster than GPTQ (no Hessian calculation required), comparable precision to GPTQ, and currently the most commonly used in industry.

**Quantization Granularity:**
- Per-tensor (coarsest): One scale for the entire matrix → worst precision
- Per-channel (medium): One scale per row/column → significantly improved precision
- Per-group (finest): One scale per 128 parameters → precision close to FP16 (GPTQ and AWQ default to Per-group, the industry standard)

| Method | Core Idea | Precision | Speed | Applicable Scenario |
|---|---|---|---|---|
| Naive INT8 | Direct linear mapping | Poor | Fast | Not recommended |
| GPTQ | Layer-wise error compensation (Hessian) | Good | Slow (during quantization) | Precision-focused |
| AWQ | Protecting important channels (activation-aware) | Good | Fast | Industry-preferred |
| QLoRA | INT4 base model + FP16 LoRA | Excellent | Moderate | Fine-tuning scenarios |

**FP8 Inference and Deployment Constraints:** The primary value of FP8 lies in reducing bandwidth, reducing VRAM, and improving throughput on new hardware. Deployment constraints include: kernel support, calibration strategies, compatibility with existing INT4 / BF16 service chains, and numerical robustness regression. More detailed engineering concerns: whether the calibration criteria for activations and weights are consistent; which layers can safely be downgraded to FP8 and which layers must retain higher precision; whether regression testing covers long contexts, multilingual scenarios, structured outputs, and tool-use / agent tasks.

### Speculative Decoding (Speculative Decoding)

**Core Idea:**
```
Step1: Small model (7B) guesses K tokens
       For example, guesses ["今", "天", "天", "气"]

Step2: Large model (70B) verifies K positions in parallel
       Only one forward pass!

Step3: Accept/Reject (key mathematical mechanism)

Step4: Generate final token
```

**Accept/Reject Mechanism (ensuring the output distribution remains unchanged):**

For each guessed token $x_i$: $q(x_i)$ = probability from the small model; $p(x_i)$ = probability from the large model.

Acceptance probability: $\text{accept} = \min(1, p(x_i) / q(x_i))$

- Case A: $p \geq q$ → accept = 1.0, directly accepted (the large model is more confident, unconditional acceptance)
- Case B: $p < q$ → accept = $p/q < 1$, rejected with probability (the large model does not agree, rejection with some probability)

Post-rejection repair: Sample from the corrected distribution $p_{\text{corrected}}(x) = \text{normalize}(\max(0, p(x) - q(x)))$

**Mathematical Proof:** The output distribution of the entire sequence = the distribution when using only the large model, completely equivalent, zero precision loss.

**Acceleration Effect:**

$$\text{Speedup Ratio} \approx \frac{K \times \text{Acceptance Rate}}{1 + K \times \text{Small Model Speed / Large Model Speed}}$$

- Acceptance rate 80% (models from the same series) → 2~3x speedup
- Acceptance rate 50% (models with significant differences) → 1.2x speedup
- Acceptance rate 0% → slower than using the large model directly

**Key:** The small model and the large model should be "compatible," ideally from the same model series (Llama-7B guesses, Llama-70B verifies).

**Boundaries and Counterexamples of Speculative Decoding (when it slows down):**
- The draft model is too weak
- The target and draft models have significant domain differences
- The acceptance rate is too low
- The verification cost exceeds the savings from the target step

> **Interview One-liner:** The benefits of speculative decoding are not theoretically guaranteed but are driven by the acceptance rate as an engineering outcome.

### Continuous Batching and PD Separation

**Continuous Batching:**
```
Naive Batching:
  Wait until a batch is complete before processing
  Request A completes → wait for the entire batch to complete
  → GPU idles waiting for the slowest request

Continuous Batching:
  Request A completes → immediately fill in new request B
  GPU remains fully loaded
```

**Effect:** Throughput increases by 5~10 times, and latency decreases by 30~50%. This is one of the core reasons why vLLM has become the standard framework for inference.

**PD Separation (Prefill-Decode Separation):**

The characteristics of the two stages are entirely different:

```
Prefill (Pre-filling):
  Process the entire prompt in parallel
  Compute-Bound (computation-intensive)
  GPU runs at full load

Decode (Decoding):
  Generate 1 token per step
  Memory-Bound (memory-intensive)
  GPU idles significantly
```

**Traditional Hybrid Deployment:** The two modes interfere with each other.

**PD Separation:**
- Prefill Cluster: Dedicated to processing prompts (high-performance GPUs, H100)
- Decode Cluster: Dedicated to generating tokens (high-bandwidth GPUs, A100 or cheaper)
- KV Cache is transmitted over the network to the Decode GPU after computation

**Engineering Challenges:**
- KV Cache transmission (approximately 330MB per request) → requires a high-speed network
- Load balancing (Decode GPU is about 3~5 times the Prefill GPU)
- Request scheduling (short prompts with long outputs vs. long prompts with short outputs)

**Value:** Using cheaper GPUs in the Decode cluster → significantly reduces costs; optimizing each cluster separately → improves overall utilization.
### Inference Optimization Full Chain (for System Design Interviews)

According to the **request lifecycle**:

1. **Request Enters the System** — First, determine if it hits the **Prefix Cache**; if the common prefix (such as system prompt, tool descriptions) is already cached, directly reuse the KV.
2. **Prefill Stage** — The request is routed to the **Prefill Cluster**; the core optimization here is **Flash Attention**, aiming to reduce the IO cost of attention.
3. **KV Handover** — After Prefill, the KV Cache is passed to the Decode side; if **P/D Separation** is used, this step is particularly dependent on high-speed networking.
4. **Decode Stage** — Managed by **PagedAttention** to handle KV blocks and ensure high GPU memory utilization; **Continuous Batching** keeps requests continuously filled to avoid GPU idling.
5. **Further Speedup** — Can be combined with **Speculative Decoding**, using "small model guess + large model verify" to increase throughput; can also be combined with quantization techniques like **AWQ / GPTQ / INT4** to reduce memory and bandwidth pressure.
6. **Result Return** — Stream the generated results back to the user while updating the cache and scheduling status.

**From a Framework Perspective:**
- **vLLM**: `PagedAttention + Continuous Batching` forms the foundation, further enhanced by `Flash Attention + Prefix Cache`.
- **SGLang**: Typically builds more aggressive scheduling and service orchestration optimizations on top of a vLLM-like foundation.
- **TensorRT-LLM**: More aligned with NVIDIA's official inference stack, suitable for deep integration with specific hardware capabilities.

### vLLM Architecture Breakdown and Comparison with SGLang

**The core of vLLM is not just an attention kernel, but a complete inference system:**
KV block + block table / page table + PagedAttention + continuous batching + prefix caching + chunked prefill. **Why it is strong**: It solves memory management, scheduling, cache reuse, and throughput issues all at once.

**vLLM Engineering Additions for 2025-2026:**
- **Automatic Prefix Caching**: The official approach uses **hash-based** prefix caching, uniquely identifying each KV block by "current block token + prefix block hash". Essentially, it turns the problem of reusing common prefixes into a cache hit problem.
- **Chunked Prefill**: Its value is not just "splitting long prompts into chunks", but more importantly, it exposes the conflict between **TTFT** and **TPOT** to the scheduler, preventing very long prompts from blocking decode for extended periods.
- **Disaggregated Prefill**: Prefill is more compute-bound, while Decode is more memory-bound; decoupling the two makes it easier to independently optimize them according to different parallel strategies and instance counts.
- **System Perspective Summary**: The true interview highlight of vLLM is usually not a single kernel, but the composite benefits formed by **PagedAttention + scheduling + cache reuse + prefix caching + P/D disaggregation**.

**SGLang vs vLLM:**
- vLLM is more like a high-throughput serving engine.
- SGLang emphasizes: structured procedural generation; stronger orchestration and control flow expression; adaptation to agent / tool / structured generation scenarios.
- SGLang's distinctive three layers: RadixAttention / prefix reuse ideas; structured generation (more natural for agents / tools / constrained output); procedural control flow / DSL style (writing complex multi-round generation as an orchestratable execution flow).

> **In a Nutshell**: vLLM is more like a throughput foundation; SGLang is more like a runtime that integrates serving, structured generation, and agent orchestration. For pure serving throughput, vLLM is often the go-to choice, while for complex agent / structured execution, SGLang is more likely to be considered.

### Service Metrics System: TTFT / TPOT / TPS

- **TTFT (Time To First Token)**: The initial latency perceived by the user.
- **TPOT (Time Per Output Token)**: The per-token latency during the streaming generation phase.
- **TPS / Throughput**: The number of tokens or requests the system can handle per unit of time.

**Why They Are Discussed Separately:** Many optimizations only improve one of these metrics: chunked prefill is more focused on TTFT; continuous batching is more focused on throughput; GQA / PagedAttention is more focused on TPOT during the Decode stage.

### Frequent Inference Optimization Q&A

**Q: Is the output of Flash Attention exactly the same as standard Attention?**

> Exactly the same. Online Softmax is mathematically equivalent to standard Softmax, just with a different computation order. Backpropagation uses recomputation rather than storing intermediate values, resulting in complete consistency. It has no impact on model training or inference results.

**Q: Why can Speculative Decoding ensure the output distribution remains unchanged?**

> Through the accept/reject mechanism. Acceptance probability = min(1, p/q), and when rejected, samples from the corrected distribution normalize(max(0, p-q)). Mathematically, the entire process is equivalent to sampling purely from the large model, with zero precision loss.

**Q: Will inference speed definitely be faster after quantization?**

> Not necessarily. INT4 quantization reduces memory usage (improving Memory-Bound scenarios), theoretically making it faster. However, if inference is already Compute-Bound (computation bottleneck), quantization requires additional dequantization calculations, which may not speed up or even slow down the process. Profiling is needed to confirm the bottleneck.

**Q: What is the core benefit of P/D Separation?**

> Two aspects: First, it allows Prefill and Decode to each use the most suitable type of GPU (compute-oriented vs bandwidth-oriented), reducing costs; second, it eliminates interference between the two modes, allowing each to be optimized to the extreme, thereby increasing overall throughput.

---

## 13.4 Industrial Frontier Perspective and Frequent Interview Questions

### PyTorch Native Training Stack is Taking Shape (2025–2026)

> 🏭 **Industrial Supplement**
>
> **A Significant Change:** Training of extremely large models is no longer solely dependent on `DeepSpeed + Megatron`; the **PyTorch Native** training stack is rapidly maturing.
>
> **FSDP2 (`fully_shard`) Official Improvements:** Per-parameter sharding, more intuitive combined parallelism; fewer constraints on frozen parameters; supports communication-free sharded state dict; more predictable memory management, no longer relying on the more cumbersome all-gather restriction strategies of FSDP1.
>
> **TorchTitan Engineering Signals:** The official repository has integrated the following capabilities into a single platform: FSDP2, Tensor Parallel, Pipeline Parallel, Context Parallel, activation checkpointing, distributed checkpointing, `torch.compile`, **Float8 / MXFP8** training.
>
> **Industrial Implications:** Training platforms are moving from "framework assembly" to "native stack convergence"; this will directly impact: interoperability of checkpoint formats; switching costs between full fine-tuning / LoRA / inference; the speed of Float8 adoption on new hardware (H100 / Blackwell).
>
> **In a Nutshell**: The training infrastructure for 2025-2026 is not just about upgrading parallel strategies, but also about the **convergence of native frameworks, checkpoints, compilers, and low-precision stacks**.
### Standard Answers to Frequent Questions

**Q: What are the essential differences between ZeRO, TP, and PP?**

> ZeRO / FSDP mainly focuses on slicing the training state to solve the "GPU memory insufficient" issue. TP involves slicing a single layer matrix to address the "this layer cannot be computed" problem. PP slices the model layers to solve the "the entire network is too deep, a single GPU cannot hold all layers" issue. These three methods are not mutually exclusive but rather a combination of parallelism in different dimensions.

**Q: Why is BF16 gradually replacing FP16 as the default for training?**

> BF16 retains an exponent range close to FP32, significantly alleviating underflow and overflow issues. For large model training, numerical stability is often more important than a bit more precision in the mantissa. As long as the hardware supports it, BF16 is basically a more hassle-free default choice.

---
# 14. MoE / Long Context / Model Merging
---
## 14.1 Core Principles and Routing Mechanisms of MoE

### Sparse Activation: Core Idea and Value

**Dense Model (Ordinary Transformer):** Each token → passes through all FFN parameters, computational cost = parameter count.

**MoE Model:** Replaces FFN with N "Experts," each token only activates the Top-K experts.

```
For example: N=8, K=2
Each token uses only 2 experts
Activated parameters = 2/8 of total parameters = 25%
```

**Core Value:** Increasing parameter count (more experts) → larger model capacity; computational cost remains unchanged (only K are activated) → speed remains unchanged.

**DeepSeek-V3 Example:** 671B total parameters, only 37B activated each time —— using the knowledge capacity of 671B with the computational cost of 37B.

### Activated Params vs Total Params: Why MoE has "large parameters but not large computation"

- **Total Params (Total Parameters):** Includes all expert parameters, shared parameters, and attention parameters, representing the model's "upper limit of knowledge capacity."
- **Activated Params (Activated Parameters):** The actual parameter count used by a token in a single forward pass, representing the actual FLOPs and latency.

**Most Common Interview Misconception:** `671B` does not mean `671B` computations are performed each time; the number that truly affects throughput and latency is `37B activated`.

> **In a Nutshell:** In dense models, `total params ≈ activated params`; in MoE, these two are intentionally separated, which is the essence of sparse activation.

### Router Routing Mechanism

**Structure:** A small linear layer + Softmax.

```python
router_logits = token_embedding @ W_router
router_probs  = Softmax(router_logits)
top_k_experts = argmax(router_probs, k=2)
```

**Example (token "derivative"):**
```
Expert 1 (Mathematics): 0.6  ← Selected
Expert 2 (Physics): 0.3  ← Selected
Expert 3 (Literature): 0.05
Expert 4 (Code): 0.05
→ Select Expert 1 and Expert 2 to process this token
```

### Complete Forward Logic of Top-K Routing

In interviews, questions often progress from "Router is just a linear layer" to the complete forward propagation path:

1. Input token hidden state: $h_t \in \mathbb{R}^d$
2. Router scoring: $z_t = h_t W_{\text{router}}$
3. Softmax to probabilities: $p_t = \mathrm{softmax}(z_t)$
4. Select Top-K expert indices: `idx = topk(p_t, K)`
5. Retain only the selected K probabilities and re-normalize:

$$\tilde{p}_{t,i} = p_{t,i} / \sum_{j \in \text{topK}} p_{t,j}$$

6. Dispatch: Send the token to the device where the corresponding expert is located.
7. Expert forward: Each expert performs its own FFN transformation, resulting in $e_i(h_t)$.
8. Combine: The output is $\sum_{i \in \text{topK}} \tilde{p}_{t,i} \cdot e_i(h_t)$.

**Key Points:** The Router is only responsible for "routing" and "weighting," not for modeling content; the expert outputs are **weighted and summed according to the Router weights**, not simply concatenated.

### Comprehensive Router Design: Top-K / Expert Choice / Soft-MoE

- **Top-K Routing:** The most mainstream, easy to implement, and highly sparse.
- **Expert Choice:** Experts pick tokens in reverse, naturally more conducive to load balancing. Each expert actively selects the Top-K tokens to process → each expert's load is naturally balanced. Drawbacks: Some tokens may be selected by multiple experts (redundant computation), some tokens may not be selected by any expert (ignored), requires fixed sequence length, unsuitable for variable-length inference, mainly used for training, Token Choice is still used for inference.
- **Soft-MoE:** More continuous and smooth, but the sparsity and cost advantages are not as clear as hard Top-K.

---

## 14.2 Load Balancing, Architecture Design, and Training Challenges

### Expert Collapse and Three Balancing Solutions

**Root Cause of Expert Collapse (Expert Collapse):**
```
Expert 1 is slightly better → Router sends more tokens
→ Expert 1 is more thoroughly trained → becomes even better
→ Router is more inclined towards Expert 1
→ ... Positive feedback loop

Ultimately: Expert 1 processes 90% of tokens
           Other experts are almost idle
           → Degenerates into a dense model with 1 expert
```

**Solution A: Auxiliary Loss (Traditional Approach)**

$$\mathcal{L}_{\text{total}} = \mathcal{L}_{\text{LM}} + \alpha \cdot \mathcal{L}_{\text{balance}}$$

$$\mathcal{L}_{\text{balance}} = N \cdot \sum_i (f_i \times P_i)$$

- $f_i$ = the actual proportion of tokens received by expert $i$
- $P_i$ = the average probability assigned by the Router to expert $i$

**Drawbacks:** The $\alpha$ hyperparameter is difficult to tune; the two losses pull against each other, leading to unstable training; directly interferes with the language model learning objective.

**Solution B: Auxiliary-Loss-Free (DeepSeek-V3 Innovation)**

Approach: Instead of modifying the loss, modify the Router logits. Maintain a bias term $b_i$ for each expert:

$$\text{router\_logits\_adjusted} = \text{router\_logits} + b_i$$

Dynamic adjustment rule (not involved in gradient): Expert $i$ overloaded → decrease $b_i$ (make the Router less likely to select it); Expert $i$ underloaded → increase $b_i$ (make the Router more likely to select it).
**Advantages:** Load balancing and model performance are completely decoupled, not interfering with the language learning objectives. DeepSeek-V3 uses this approach, achieving higher performance with the same FLOPs.

**Underlying Logic of Auxiliary-Loss-Free:** Traditional auxiliary loss directly incorporates load balancing objectives into the main loss, which can conflict with language modeling goals. Auxiliary-Loss-Free does not modify the total loss but instead dynamically adjusts routing tendencies through router bias or statistical metrics, decoupling load balancing from language learning.

**Solution C: Expert Choice Routing** (see the full Router design landscape)

**Global vs Local Routing Trade-offs:**
- **Global routing:** Better load balance, but more challenging in terms of scheduling and communication, with higher complexity for cross-node All-to-All and scheduling.
- **Local routing:** Easier to implement, stronger local consistency, and better alignment with hardware topology, but may not achieve optimal global utilization.

> **In a nutshell:** It's not about which architecture is more advanced, but which is more suitable for the current interconnect topology and latency budget.

### Three MoE Architecture Design Approaches

**Design 1: Standard MoE (every layer is MoE)**
- Replace all FFN layers with MoE
- Representative: Switch Transformer

**Design 2: Alternating MoE (MoE every other layer)**
- Odd layers: Dense FFN; Even layers: MoE FFN
- Representative: Mixtral 8×7B
- Advantages: Reduced routing overhead, simpler engineering

**Design 3: Fine-grained MoE + Shared Experts (DeepSeek-V3)**
- Number of experts: 256 fine-grained small experts; Selection: Top-8 experts + 1 shared expert (each token must pass through)

**Role of the Shared Expert:** The 256 experts handle specialized processing, while the 1 shared expert handles general capabilities, preventing all experts from becoming overly specialized and retaining basic language skills.

**Advantages of Fine-grained:**
- Coarse-grained (8 large experts, select 2): Number of combinations = C(8,2) = 28
- Fine-grained (256 small experts, select 8): Number of combinations = C(256,8) ≈ astronomical number → richer routing combinations, stronger expressive power

### MoE Training Challenges

**All-to-All Communication (main bottleneck):**

Different tokens are routed to different experts on different GPUs → tokens need to be transmitted across GPUs. Communication volume = batch_size × seq_len × hidden_dim.

DeepSeek-V3 optimization: Within nodes (8 GPUs): NVLink (900GB/s); Between nodes (multiple nodes): InfiniBand (400Gb/s); try to keep routing within the node.

**Decoupling Learning Rates for Router and Experts:**
- Router updates too quickly → experts are replaced before they are well-trained
- Experts update too quickly → router's routing decisions become outdated
- Solution: Router lr = Expert lr × 0.1~0.3, using a smaller learning rate for the router, making updates more conservative

**Gradient Noise in DPO for MoE:**

Issue: The forward passes of chosen and rejected in DPO may activate completely different experts → log_ratio calculation becomes unstable, leading to high gradient noise.

Solution: Perform sufficient SFT before DPO (to stabilize expert specialization); or use temperature scaling to stabilize routing; or fix the router during the SFT phase to prevent updates.

### Unique Instabilities in MoE + RL

RL amplifies routing drift driven by rewards. The result is: popular experts become even more popular, unpopular experts become even less used, and token-level ratios become more volatile.

**More evident in DPO / token-level GRPO:** `chosen` and `rejected` may activate completely different experts; the importance ratio of different tokens in the same sequence can vary significantly; this leads to increased log-ratio noise and gradient noise.

**Intuitive Advantage of GSPO:** It shifts the optimization focus from token-level ratios to sequence-level ratios; for long CoT or sequences requiring multi-expert collaboration, the update signals are smoother; it won't severely distort the gradients of the entire sequence due to a single token's routing fluctuation.

> **Interview One-liner:** The challenge of `MoE` is not just about "making operators sparse," but about "how sparse routing makes the optimization problem more fragile"; one value of `GSPO` is to reduce this token-level volatility. **This is one of the reasons why GSPO is more attractive in MoE scenarios.**

---

## 14.3 MoE Inference Deployment

### Core Conflict and Three Solutions

**Core Conflict:** 671B parameters need to be stored in VRAM, but only 37B of computation is used per inference step, leaving the other 634B parameters idle → extreme VRAM waste.

**Solution A: Expert Parallelism (expert parallelism)**

Distribute 256 experts across different GPUs:
```
GPU1: Experts 1-32
GPU2: Experts 33-64
...
GPU8: Experts 225-256
```

Each GPU stores 1/8 of the expert parameters: 671B / 8 ≈ 84B parameters per card.

**Cost:** Tokens need All-to-All cross-GPU communication during routing; when the inference batch is small, communication overhead >> computation overhead → high inference latency.

**Solution B: Expert Caching (expert caching)**

Observation: Popular experts are frequently selected (80% of tokens), while unpopular experts are rarely selected.

Approach: Analyze historical routing statistics and keep the Top-K popular experts resident in each GPU's VRAM. Popular experts: local computation, zero communication delay; unpopular experts: loaded on-demand from other GPUs.

**Effect:** 80% of tokens do not require cross-GPU communication, significantly reducing overall latency. The idea is similar to CPU Cache / Prefix Cache—placing frequently accessed data in fast storage.

**More Detailed Rules for Expert Caching:**
- Popular experts are resident in low-latency VRAM;
- Less popular experts are kept in short-term cache;
- Extremely unpopular experts are migrated or fetched remotely as needed.
- **Rule of thumb:** The cache size should cover at least one to two times the fluctuation range of the "frequently active expert set"; otherwise, frequent volatility will occur once the hotspots switch.

**Solution C: Tiered Quantization for Active/Inactive Experts**

- Active experts (currently needed): FP16 precision
- Inactive experts (currently not needed): INT4 compressed storage

```
671B model:
  37B active parameters: FP16 = 74GB
  634B inactive parameters: INT4 = 317GB
  Total: 391GB (70% less than the 1342GB required for full FP16)
```

**Cost:** Inactive experts need to be dequantized when called.

### Why Expert Parallelism and All-to-All Communication Are the Biggest Engineering Bottlenecks for MoE

**Main Communication for Dense Models:** All-Reduce, Reduce-Scatter, All-Gather.

**Main Communication Upgrade for MoE / EP:** All-to-All.

**Why It's More Challenging:**
- Each token may be routed to a completely different expert;
- Each card must send its own tokens and receive tokens from other cards;
- The amount of data sent and received varies in real-time with the routing distribution.
**Engineering Consequences:**
- Once popular experts span nodes, network jitter can directly amplify into tail latency;
- When batch size is small, communication startup overhead can even outweigh actual computation;
- Because routing can change at each step, caching and static orchestration become more difficult.

**Typical Mitigation Techniques:**
- Place popular experts on the same node as much as possible;
- Limit the proportion of cross-node dispatch;
- Implement capacity control to prevent a few experts from consuming all tokens;
- Use different expert placement strategies during training and inference.

**Dynamic Expert Placement:** The most practical engineering approach during inference is to have hot experts resident, cold experts fetched on demand, and placement dynamically adjusted based on historical routing distribution.

### DeepSeek-V3 Inference Deployment Practice

- 32 H800 GPUs, Expert Parallelism: 8 experts per card; intra-node NVLink communication (900GB/s); inter-node InfiniBand (400Gb/s).
- **Prefill Stage:** Process large batches to amortize All-to-All communication costs.
- **Decode Stage:** Replicate popular experts to each card (Expert Caching); load cold experts on demand; + PD separation, independent deployment of the Decode cluster.

### MoE vs Dense Comprehensive Comparison

| Dimension | Dense Model | MoE Model |
|---|---|---|
| Parameter Count | Smaller | Very large (sparse activation) |
| Computation per Step | = Parameter Count | << Parameter Count |
| Training Memory | N × 12 bytes | Larger (all experts) |
| Inference Memory | Parameter Count × 2 | All Experts × 2 (but only compute K) |
| Load Balancing | Not Required | Must Handle |
| Communication Cost | Low | High (All-to-All) |
| Representative Models | Llama/Qwen | DeepSeek-V3/Mixtral |

### MoE High-Frequency Q&A

**Q: Will MoE experts truly "specialize"?**

> They will, but not entirely as we expect. Experiments show that experts tend to form some kind of specialized division spontaneously, but often not as clearly defined as "math experts" or "literature experts." Instead, they tend to focus on some implicit linguistic feature dimensions. Visualizing the Router's routing decisions, we can see that tokens with similar semantics are indeed more likely to be routed to similar expert combinations.

**Q: Why does DeepSeek-V3 use shared experts?**

> To prevent all experts from becoming overly specialized. If each token is completely processed by specialized experts, the model may lose its general inference capabilities across domains. Shared experts serve as "general anchors," through which each token must pass, preserving the model's foundational language capabilities.

**Q: Why is Auxiliary-Loss-Free better than auxiliary loss?**

> The key is decoupling. Auxiliary loss directly participates in backpropagation, optimizing simultaneously with language model loss, which often leads to conflicts—load balancing is achieved but model performance drops, or model performance improves but load is unbalanced. The bias term in DeepSeek-V3 does not participate in gradient updates, purely adjusting dynamically based on load statistics, completely avoiding interference with language learning. Experiments show that it achieves higher performance under the same FLOPs.

**Q: What are the differences between Expert Parallelism during inference and training?**

> The main difference is batch size. During training, the batch size is large, and the All-to-All communication cost is amortized over many tokens, making communication efficiency acceptable. During inference, the batch size is small or even batch=1, and each token triggers cross-GPU communication, making communication latency the primary bottleneck. Therefore, additional techniques such as Expert Caching or PD separation are needed to mitigate this.

---

## 14.4 Long Context Training

### Three Core Challenges

**Challenge 1: Memory grows quadratically with sequence length**

The size of the self-attention matrix = seq_len × seq_len × num_heads × dtype_bytes:

```
seq_len = 4096:   4096² × 32 × 2 ≈ 1GB (acceptable)
seq_len = 32768:  32768² × 32 × 2 ≈ 64GB (exceeds single card)
seq_len = 128000: 128000² × 32 × 2 ≈ 1TB (completely impossible)
```

Flash Attention reduces the attention matrix memory to O(n), but the computation remains O(n²).

**Challenge 2: Scarcity of training data**

Most internet text is short (tweets/news/blogs).

Core difficulties:
- Easy to construct but useless: Given a book, ask "What is the name of the main character?" → The answer is in the first paragraph, no need for long context.
- Truly valuable: Questions that require integrating information from the beginning, middle, and end of a document → Test the model's real long-distance information integration ability.

**Challenge 3: RoPE Position Encoding OOD Extrapolation Problem**

RoPE has seen positions 0~4095 during training, but during inference, it receives positions 4096~32767 → Unseen → OOD.

**Mathematical root cause of extrapolation failure:**

Rotation angle: $\text{angle} = m \times \theta_i$, $\theta_i = \text{base}^{-2i/d}$

```
Mid-frequency dimensions, during training: 4095 × θ_i ≈ π (half circle)
During extrapolation: 32767 × θ_i ≈ 8π (4 circles)

Periodicity of trigonometric functions: sin(8π) = sin(0)
→ Encoding of position 32767 = Encoding of position 0
→ The model treats distant positions as the beginning
→ The attention mechanism becomes completely chaotic
```

### Four Solutions for RoPE Extrapolation

**Solution A: Position Interpolation (PI)**

Core idea: Linearly compress all positions into the training range.

```
Training range: 0~4095, target length: 32768 (8 times)
Compression: new position m' = m / 8
Position 32767 → m' ≈ 4095 (within the training range)
```

**Cost:** The position difference between adjacent tokens changes from 1 to 1/8, reducing the resolution of nearby positions by 8 times. The model finds it difficult to distinguish the positions of adjacent tokens and must be fine-tuned to recover accuracy.

**Solution B: NTK-aware Scaling**

Key insight: High-frequency dimensions already have complete cycles and do not require much compression; low-frequency dimensions have not yet completed cycles and need significant compression; different dimensions should have different scaling strategies.

Approach: Modify the base (without changing the position indices).

$$\theta_i = (10000 \times \alpha)^{-2i/d}, \quad \alpha \approx \left(\frac{L_{\text{new}}}{L_{\text{train}}}\right)^{d/(d-2)}$$

**Effect:** Equivalent to "stretching" the cycle of low-frequency dimensions, with minimal impact on high-frequency dimensions, resulting in less resolution loss compared to PI and working without fine-tuning (direct extrapolation) → Typically used as an "emergency extrapolation" solution.

**Solution C: YaRN (Current Mainstream)**

Combines the advantages of PI and NTK, using different strategies for different frequency dimensions:

- High-frequency dimensions (with complete cycles): No compression, use original positions
- Mid-frequency dimensions (partially complete): Slightly adjust the base using the NTK method
- Low-frequency dimensions (almost no cycles): Linearly compress using the PI method

Additional: Attention temperature scaling—during extrapolation, the distribution of attention scores widens, add a temperature coefficient $t$:
$$\text{Attention} = \mathrm{softmax}\!\left(\frac{QK^T}{\sqrt{d} \cdot t}\right), \quad t = \sqrt{\log(L_{\text{new}}/L_{\text{train}}) + 1}$$

→ Maintain the "sharpness" of attention during training.

**Solution D: ABF (Adjusted Base Frequency) —— the simplest engineering approach**

Directly increase the base from 10000: Llama-3 changes the base from 10000 → 500000.

**Effect:** The rotation frequency slows down, the cycle lengthens, and the model can extrapolate to longer sequences. It is a simple and brutal but engineering-friendly approach, and Llama-3 uses this method to extend to 8K.

**Comparison of Four Methods:**

| Method | Core Approach | Short-Distance Resolution | Fine-Tuning Required | Industrial Use |
|---|---|---|---|---|
| PI | Compress position indices | Poor | Required | Early stage |
| NTK | Modify the base | Moderate | Optional | Emergency use |
| YaRN | Frequency division strategy | Good | Minimal | Current mainstream |
| ABF | Directly increase the base | Moderate | Required | Engineering preference |

**Supplementary Comparison of NTK-aware / YaRN / Dynamic NTK:** NTK-aware is more like a quick extrapolation correction; YaRN handles different frequency dimensions differently, balancing long-distance extrapolation and short-distance resolution; Dynamic NTK emphasizes dynamically adjusting position encoding parameters based on context length.

### Constructing Long Context Training Data (Five Methods)

**Method 1: Cross-Chapter QA Pairs from Papers/Books**

For long documents with clear chapter structures, construct cross-chapter questions:
- Reference tracking: "Hypothesis X proposed in the methods section of the paper, which result in the experiments section verifies it?"
- Consistency across sections: "The author mentions X at the beginning, does the author change their view later?"
- Multi-paragraph synthesis: "What is the most important finding from the three experiments in the paper?"

Verify the need for long context: Use a short context model (2048 tokens) to answer. If it can answer correctly → too easy, discard; if it cannot → truly requires long context, retain.

**Method 2: Concatenation of Theme-Related Documents**

Concatenate multiple articles on the same theme: `[Reinforcement Learning Paper 1][Reinforcement Learning Paper 2][Review]`

Construct questions: "Among these three papers, which method has a common advantage in efficiency?" → Must integrate information across documents. More valuable than random concatenation (semantic relevance between documents).

**Method 3: Needle-in-a-Haystack**

Insert key information into a large amount of irrelevant text:
```
[1000 token irrelevant news]
[Insert: "Xiaoming's phone: 138-0000-1234"]
[Continue irrelevant content... total 32768 tokens]

Question: "What is Xiaoming's phone number?"
```

Needle position: Randomly distributed anywhere in the document.

**Evaluation Matrix:**
- X-axis: Needle position (0%~100%)
- Y-axis: Document total length (4K~128K)
- Color: Accuracy
- Good model: High accuracy across the entire matrix; poor model: Low accuracy in the middle of the document → "Lost in the Middle" phenomenon

**Method 4: Targeted Training for "Lost in the Middle"**

Research findings: Models are sensitive to information at the beginning and end of documents but often "forget" information in the middle.

Targeted construction: Place key information specifically in the middle of the document, forcing the model to retrieve middle information. After training, attention is more evenly distributed across all positions.

**Method 5: Synthetic Inference Chains (Highest Quality)**

```
Step 1: Prepare a long document (50000 tokens technical manual)
Step 2: Use GPT-4 to generate cross-position questions:
  "Based on the installation steps in Chapter 3 and the troubleshooting in Chapter 7,
  how should error code E303 be handled?"
Step 3: Use GPT-4 to generate answers with references:
  "According to step 5 in Section 3.4 (around 15000 tokens),
  and the error code table in Section 7.2 (around 40000 tokens)..."
Step 4: Verify that the answer truly requires long context
```

Effect: Highest quality, genuinely tests long-distance information integration. Cost: High, typically only generates a few thousand data points as seed data.

### Long Context Training Engineering Workflow

**Progressive Context Expansion (Key):**

Do not jump directly to the target length, but expand gradually:

```
Stage 1: 2048 → 4096 (main pre-training stage)
Stage 2: 4096 → 8192 (continued pre-training)
Stage 3: 8192 → 32768 (long context fine-tuning)
Stage 4: 32768 → 128000 (optional)
```

Each stage: Adjust the RoPE base (NTK/YaRN); switch training data (gradually add longer documents); reduce learning rate (more conservative as the context length increases).

**Why Progressive:** Jumping directly to 128K can lead to unstable training. The model needs to "gradually adapt" to longer contexts.

**Mixed Data Ratio (Prevent Catastrophic Forgetting):**

Do not train only with long documents! Problem: Training only with long documents → model forgets short text processing capabilities → catastrophic forgetting (Catastrophic Forgetting).

Data ratio for long context fine-tuning: 50% long documents (32K+) + 50% short documents (within 4K), ensuring the model maintains both short and long text capabilities.

### Ring Attention: Distributed Solution for Ultra-Long Sequences

**Problem:** Even with Flash Attention (O(n) memory), a single GPU's memory is insufficient for seq=128K. 128K tokens × hidden_dim × BF16 ≈ tens of GB, which a single GPU cannot handle.

**Ring Attention Solution:** Slice the ultra-long sequence into N segments and distribute them across N GPUs:

```
GPU1: tokens 0~32767
GPU2: tokens 32768~65535
GPU3: tokens 65536~98303
GPU4: tokens 98304~131071
```

**Circular Communication (N Rounds):**
- Round 1: Each GPU uses its own Q to attend to its own K, V
- Round 2: Each GPU passes its K, V to the next GPU, and uses its own Q to attend to the newly received K, V
- Round 3: Continue passing...
- Round N: Complete one cycle, each GPU completes the full Attention calculation

**Key:** Q remains local, K, V are passed in the ring; communication volume: the size of K, V per round (not the entire amount).

**Effect:** Memory O(n) → O(n/N); speed: communication and computation overlap (pipelined), almost no speed loss. This is the standard solution for training with 128K+ context.

**Context Parallel vs Ring Attention:**
- Context Parallel: Slices the long sequence context to alleviate memory and communication pressure during long context training.
- Ring Attention: More like passing K/V in a ring across multiple GPUs in ultra-long sequence scenarios. Both serve long sequences, but they differ in slicing dimensions and communication patterns.

### Long Context Serving: Prefill / Chunked Prefill / Budget

When deploying long context, the most expensive part is: prefill computation, prefix reuse, chunked prefill scheduling, and budget allocation for different requests.

**Lost-in-the-Middle and Chunk-level RM:** In long texts, middle information is most easily ignored by both the model and the RM. A more practical evaluation method is chunk-level RM, sliding window evaluation, and position shuffling.
> **In a Nutshell**: Long context is not just about extrapolation with RoPE; it's also a serving system issue.

### Q&A on Long Context High-Frequency Queries

**Q: What is the fundamental difference between YaRN and PI?**

> The difference lies in the processing granularity. PI uniformly applies linear compression to all dimensions, leading to excessive compression of high-frequency dimensions and a decrease in short-distance resolution. YaRN processes dimensions of different frequencies separately: high-frequency dimensions remain unchanged (as they already have complete cycles), mid-frequency dimensions are slightly adjusted, and low-frequency dimensions are compressed using PI. It also incorporates attention temperature scaling to maintain the attention distribution pattern during training.

**Q: Why must long context training be mixed with short document data?**

> To prevent catastrophic forgetting. If trained exclusively on long documents, the model gradually loses its ability to process short texts (weights are overshadowed by long-context tasks). Mixing 50% short documents ensures that both capabilities are maintained. This is similar to the problem of "externalizing capabilities to prevent forgetting" in Continual RL, but with a different solution.

**Q: In the Needle-in-a-Haystack evaluation, why does the model perform worst in the middle of the document?**

> This is the Lost in the Middle phenomenon. The model's attention mechanism is more sensitive to the beginning (primacy effect) and the end (recency effect) of the sequence, with relatively lower attention weights for the middle part. Targeted training (placing key information in the middle) can mitigate this issue.

**Q: What is the difference between Ring Attention and ordinary tensor parallelism?**

> The difference lies in the dimension being sliced. Tensor parallelism slices the parameter matrix (by dimension), with different GPUs handling different parameters. Ring Attention slices the sequence length, with different GPUs handling different token segments. Ring Attention does not modify the model parameters but changes the way Attention is computed, and it can be used simultaneously with tensor parallelism (as part of 3D parallelism).

---

## 14.5 Model Merging

### Why Naive Parameter Averaging Fails

```
Model A parameter: W_A[i][j] = +0.87 (learned to recognize equation structure)
Model B same position: W_B[i][j] = -0.43 (learned to recognize function calls)

Direct average: (0.87 + (-0.43)) / 2 = 0.22
→ Cannot recognize equations or function calls
→ Both capabilities are diluted
```

This is called **Interference (Interference Effect)**.

**Why simple averaging fails:** The parameter space is not a low-dimensional linear plane; different task vectors can exhibit curvature issues, sign conflicts, and directional cancellations in high dimensions. Therefore, simple averaging often results in the loss of both A's and B's capabilities.

### Task Vector: The Correct Parameter Fusion Method

**Key Insight:** Fine-tuning learns "directions," not "absolute positions."

$$\Delta W_A = W_A(\text{after fine-tuning}) - W_{\text{base}} \quad \text{(math direction)}$$
$$\Delta W_B = W_B(\text{after fine-tuning}) - W_{\text{base}} \quad \text{(code direction)}$$
$$\Delta W_C = W_C(\text{after fine-tuning}) - W_{\text{base}} \quad \text{(dialogue direction)}$$

$$W_{\text{merged}} = W_{\text{base}} + \lambda_A \cdot \Delta W_A + \lambda_B \cdot \Delta W_B + \lambda_C \cdot \Delta W_C$$

$\lambda$ is determined through grid search on the validation set, independently for each task.

### TIES-Merging: Solving Sign Conflicts

**Three-Step Process:**

**Step 1 - Trim (Pruning)**

Parameters with small absolute values = almost unchanged during fine-tuning = noise, not capability, set to zero directly to avoid introducing interference.

**Step 2 - Elect Sign (Election of Signs)**

```
At a certain parameter position [i][j]:
  ΔW_A[i][j] = +0.8
  ΔW_B[i][j] = +0.6
  ΔW_C[i][j] = -0.9  ← Minority

Majority is positive → adopt the positive direction at this position
```

**Step 3 - Merge (Selective Averaging)**

Average only parameters with consistent signs:
```
mean(+0.8, +0.6) = +0.7  ✓
-0.9 is discarded          ✗

Compared to naive averaging: (0.8 + 0.6 - 0.9) / 3 = +0.17 (significantly diluted)
```

### Comprehensive Comparison of Linear / SLERP / TIES / DARE

- **Linear merge**: The simplest and least costly, but most susceptible to directional conflicts.
- **SLERP**: Interpolates on a sphere, respecting the geometry of the high-dimensional parameter space more than linear averaging.
- **TIES**: Solves sign conflicts through trimming and sign consensus.
- **DARE**: Reduces interference by dropping and rescaling, making the merge more stable.

**The underlying intuition of DARE**: Not all components of a task vector are worth retaining; some are more like noise or sources of conflict. The idea of DARE is to first drop some low-value or high-conflict components, then rescale the remaining components to avoid overly reducing the overall magnitude.

**If the interviewer delves into the mechanism of DARE:**
- Identify which components of the task vector are more like noise or conflict sources.
- Perform controlled dropping (drop) of these components.
- Rescale (rescale) the remaining components to ensure the overall magnitude of effective signals is maintained.
- Essentially, it is about "reducing interference, not simply sparsifying."

> **In a Nutshell**: The key to DARE is not just "another merge method," but how it reduces interference without diluting effective signals.

### Post-Merge SFT (A Critical Step Often Overlooked)

After TIES-Merging, parameter fusion may disrupt the instruction-following format, requiring 1~2% of SFT data for "stitching training" to unify the capabilities of the four experts at the format level. Full retraining is not necessary; a few hundred steps are sufficient.

### Evaluation / Safety Regression After Merging

After merging, the model cannot be deployed directly; at least a review is needed: benchmark, instruction following, safety, refusal, tool use, hallucination.

> **In a Nutshell**: Merging is about capability synthesis, not quality assurance.

### Merging and Multi-Objective Alignment

Merging can be seen as selecting points on different reward frontiers—e.g., one model is more helpful, another is safer. Merging + lightweight SFT / DPO can find a compromise point on the Pareto front.

### Task Vector vs MoE Routing Comparison

| Dimension | Task Vector | MoE Routing |
|---|---|---|
| Deployment Form | Single model | Multiple models |
| Memory Usage | 1× | N× |
| Inference Latency | No additional overhead | Routing decision latency |
| Capability Ceiling | Below experts (with interference) | Equal to the strongest expert |
| Applicable Scenarios | Edge deployment, resource-constrained | Cloud services, pursuing extreme performance |
They are not competitors, but the optimal choices for different scenarios.

---

## 14.6 Industrial Frontier Perspectives and High-Frequency Interview Follow-Ups

### Convergence of Architecture and Product (2025–2026)

> 🏭 **Industrial Supplement**
>
> **The most typical signal on the MoE side is DeepSeek-V3:**
> - `671B total / 37B activated`;
> - **DeepSeekMoE + MLA + auxiliary-loss-free load balancing + MTP**;
> - The official documentation explicitly states: pre-training used **14.8T tokens**; adopted **FP8 mixed precision training**; the entire process did not experience any unrecoverable loss spikes, nor any rollbacks.
>
> **This indicates an important engineering fact:** In 2025-2026, efficient models are not just about "more MoE experts"; they involve **MoE sparse activation + MLA reducing KV pressure + MTP accelerating service inference + FP8 training stack** working together.
>
> **The most typical signal on the multimodal side is the Qwen2.5-VL series:**
> - The official documentation clearly emphasizes: it can directly serve as a **visual agent** for computer use / phone use; supports **video understanding over 1 hour**; supports stable **bounding box / point / JSON structured output**.
> - `Qwen2.5-VL-32B-Instruct` continues to be optimized based on **reinforcement learning**: it provides more human-preferred response styles; stronger visual mathematical reasoning; finer-grained image understanding and visual logic.
>
> **Product signals for long context:**
> - `Qwen2.5-Turbo` has already expanded the context to **1M tokens**;
> - The official documentation emphasizes two things: long context should not harm short text capabilities; inference speed must be optimized simultaneously, such as using sparse attention to reduce computational pressure under 1M context.
>
> **In a nutshell:** The main theme of this chapter in 2025-2026 is not a single breakthrough, but the convergence of **architectural efficiency, training efficiency, inference efficiency, and product usability**.

### Standard Answers to High-Frequency Follow-Ups

**Q: Why is MoE described as "parameters have increased, but computation does not necessarily increase"?**

> Because the total number of parameters and the number of activated parameters are artificially separated in MoE. The model can hold many expert parameters, but each token only activates the Top-K of them. Therefore, the capacity has increased, but the effective FLOPs per forward pass have not grown as dramatically.

**Q: Why is hallucination in multimodal models more challenging than in pure text models?**

> Because it is not just about "saying the wrong thing," but rather "linguistic priors overshadowing visual evidence." The model might not even see the image clearly and relies on language statistical habits to answer. Therefore, multimodal alignment must address grounding and the utilization of visual evidence.

---

# 15. Multimodal Post-Training

## 15.1 Visual Encoder: ViT Principles and High-Resolution Solutions

### Core Mechanism of ViT

**Core Idea: Slice the image into small patches (Patch), treat each Patch as a "visual token"**

The processing steps are as follows:

- Input Image: 224×224 pixels
- Patch Size: 16×16 pixels
- Sliced into: $(224/16)^2 = 14 \times 14 = 196$ patches
- Each Patch: $16 \times 16 \times 3 = 768$ pixel values
- → Linear Projection → 768-dimensional vector
- Final Output: Image → **196 visual tokens** (each 768-dimensional)

**Essential Differences Between ViT and CNN:**

| Dimension | CNN | ViT |
| --- | --- | --- |
| Receptive Field | Local, global information is obtained by stacking layers | Self-Attention, global vision in one layer |
| Inductive Bias | Strong (assumes adjacent pixels are related, translation invariant) | None (learns entirely from data) |
| Data Adaptability | Performs well on small datasets | Performs better on large datasets (all VLMs use ViT) |

**Positional Encoding:**

Each Patch is added a learnable positional vector:

$$\text{input of patch}_i = \text{patch}_i\text{_embedding} + \text{pos_embedding}_i$$

`[CLS] token`: Add a `[CLS]` token before the 196 Patch tokens, which represents the global feature of the entire image after passing through the Transformer.

**2D RoPE (Qwen-VL Innovation):**

Assign a two-dimensional coordinate (row, col) to each visual token:

$$\text{positional encoding} = \text{RoPE_row}(\text{row}) + \text{RoPE_col}(\text{col})$$

Advantages:

- The model understands "horizontal adjacency" vs "vertical adjacency"
- Significantly helps with OCR and spatial reasoning
- Spatial relationships are fully preserved after tile cutting

---

### High-Resolution Challenges and Four Solutions

**Root Cause:** Resolution $1024 \times 1024$, patch=16 → 4096 patches, Self-Attention $O(n^2)$ → computationally infeasible.

**Solution A: Larger Patches (Sacrifice Details)**

patch=32 → token count reduced by 4 times, but details lost.

**Solution B: Dynamic Resolution (Mainstream, Qwen-VL / InternVL)**

- Slice high-resolution images into multiple 448×448 tiles
- Each tile passes through ViT separately
- Add a thumbnail to provide global vision
- 2D RoPE retains the spatial position relationships of each tile

**Solution C: Q-Former Compression (BLIP-2)**

- Use a fixed 32 Query vectors to extract information
- Regardless of the resolution, the output token count is fixed
- Cost: Information bottleneck, weak performance on fine-grained tasks

**Solution D: Linear Attention (Reduce Complexity)**

- $O(n^2) \rightarrow O(n)$
- Cost: Loss of some global information

---

## 15.2 Visual-Language Alignment: CLIP and SigLIP

### CLIP: Contrastive Learning for Aligning Image and Text Spaces

**Training Data:** 400 million image-text pairs

**Training Objective:** Paired image and text should be close in vector space, while unpaired image and text should be far apart.

**Process:**

- Image Encoder (ViT): Image 1 → $v_1$, Image 2 → $v_2$, ...
- Text Encoder (Transformer): Description 1 → $t_1$, Description 2 → $t_2$, ...
- Compute $N \times N$ similarity matrix: the diagonal (paired) should be high, the off-diagonal (unpaired) should be low

**InfoNCE Loss:**

$$\mathcal{L}_{\text{image}_i} = -\log \frac{\exp(\text{sim}(v_i, t_i) / \tau)}{\sum_j \exp(\text{sim}(v_i, t_j) / \tau)}$$
$$\mathcal{L}_{\text{total}} = \frac{\mathcal{L}_{\text{image side}} + \mathcal{L}_{\text{text side}}}{2}$$

**Zero-shot classification capability:**

No need to train a dedicated classifier:

- Category names → text vectors: $t_{\text{cat}}, t_{\text{dog}}, t_{\text{car}}$
- Test image → visual vector: $v_{\text{test}}$
- $\text{class} = \arg\max(\text{sim}(v_{\text{test}}, t_{xxx}))$

ImageNet zero-shot accuracy ≈ 76%, without ever seeing training data for these categories.

**CLIP's limitations:**

- **Strengths:** Image classification (zero-shot), text-image retrieval, coarse-grained matching
- **Weaknesses:** Fine-grained understanding, OCR, counting, complex reasoning
- **Reason:** The training objective is "pairing whole images with whole text segments," which does not require understanding image details → This is the fundamental reason why VLMs need to continue Post-Training beyond CLIP.

---

### SigLIP: An Improved Version of CLIP (Currently Mainstream)

**Problems with CLIP:** InfoNCE requires global softmax, larger batches yield better results, large batches → GPU memory explosion.

**SigLIP's approach (Sigmoid Loss):**

Instead of using softmax (which requires global normalization), use sigmoid (independent binary classification for each text-image pair):

$$\mathcal{L} = -\sum_{i,j} \log(\sigma(y_{ij} \times \text{sim}(v_i, t_j) / \tau))$$

where $y_{ij} = +1$ (paired) or $-1$ (unpaired).

**Advantages:**

- No need for global normalization
- Can use extremely large batches (32768)
- More negative samples → better contrast → better performance

> 🏭 **Industrial Supplement**
> 
> In the current VLM field, SigLIP has largely replaced CLIP and become the mainstream solution for contrastive pre-training of visual encoders.

---

## 15.3 Cross-modal Bridging: Comparison of Three Projector Schemes

The three projector schemes represent different philosophies of information compression: Linear/MLP preserves information volume, Q-Former actively compresses, and Cross-Attention deeply integrates. Each is discussed below.

### Scheme A: Linear / MLP Projector (LLaVA, Industrial Mainstream)

**Architecture:** ViT output (768 dimensions) → MLP (768→4096) → LLM input

**Two-stage training process:**

- **Stage 1: Pre-training the Projector**
    
    - Freeze: ViT + LLM
    - Train: Projector
    - Data: Large number of text-image pairs (595K)
    - Objective: Teach the Projector to "translate" visual features
- **Stage 2: Full SFT**
    
    - Freeze: ViT
    - Train: Projector + LLM
    - Data: High-quality instruction dialogues (665K)
    - Objective: Visual instruction following

**LLaVA-1.5 Improvement:** Linear → MLP (two layers + GELU)

The mapping from vision to language is non-linear, and MLP learns more complex mapping relationships. Key insight: **"Good data + simple architecture > Poor data + complex architecture"**.

---

### Scheme B: Q-Former (BLIP-2, Gradually Phasing Out)

**Architecture:** 32 learnable query vectors, extracting information from ViT outputs via Cross-Attention:

- $Q$ = Query vectors (32)
- $K = V$ = ViT's visual tokens (N)
- Output: Fixed 32 visual tokens → input to LLM

**Three-stage training (complex but systematic):**

- Stage 1a: Visual-linguistic contrast (similar to CLIP)
- Stage 1b: Text-image matching (binary classification)
- Stage 1c: Image-guided text generation
- Stage 2: Connect to LLM, fine-tune downstream

**Deficiencies:** Information bottleneck with 32 tokens, significantly weaker than LLaVA in fine-grained tasks (OCR/counting).

---

### Scheme C: Cross-Attention (Flamingo)

**Architecture:** Insert Cross-Attention at each layer of the LLM:

- $Q$ = Text tokens
- $K = V$ = ViT's visual tokens
- Each step of text generation is influenced by visual information

**Advantages:** Deep integration, naturally supports multi-image dialogues, each layer can access visual information.

**Deficiencies:** Requires modifying the LLM architecture, cannot reuse existing LLMs, high engineering complexity.

---

### Comprehensive Comparison of the Three Schemes

|Dimension|Linear/MLP (LLaVA)|Q-Former (BLIP-2)|Cross-Attention (Flamingo)|
|---|---|---|---|
|Number of visual tokens|Full (196+)|Fixed small number (32)|Full|
|Information loss|Minimal|Significant|Minimal|
|Fine-grained capability|Strong|Weak|Strong|
|Engineering complexity|Low|Medium|High|
|Modify LLM|No|No|Yes|
|Multi-image support|Weak|Weak|Strong|
|Industrial mainstream|✅ Yes|Gradually being replaced|Used by a few|

> 💬 **Interview Talking Points**
> 
> - **Linear/MLP projector:** Cheap and simple, suitable for aligning visual tokens to the LLM space.
> - **Adapter-style bridging:** Minimal changes, suitable for incremental upgrades of existing models.
> - **Cross-Attention approach:** Better suited for high-resolution images, multi-image, multi-frame videos, or GUI Agents, as the language stream can read visual evidence in finer detail.

---

## 15.4 VLM SFT: Data System and Masking Strategies

### Classification of SFT Data Types

VLM SFT data covers seven core task types, ranging from simple to complex:

|Type|Input|Output Example|
|---|---|---|
|Image captioning|Image|"There is an orange cat sitting on a blue sofa in the image"|
|Visual question answering (VQA)|Image + "How many cats are in the image?"|"There are 2 cats in the image"|
|Spatial relationship understanding|Image + "Is the cat on the left or right of the sofa?"|"The cat is on the left of the sofa"|
|OCR and text understanding|Image with text + "What is the price in the image?"|"The price shown in the image is ¥299"|
|Chart understanding|Line chart + "What is the growth rate in 2023?"|"The growth rate in 2023 is 23.5%"|
|Multi-image comparison|Two images + "What are the differences between these two images?"|"The first image is during the day, the second is at night..."|
|Visual reasoning (VQA11y direction)|Scene image + complex question|Detailed answer with multi-step reasoning|

---

### SFT Labels Masking Strategy

The core speciality of VLM SFT lies in **visual tokens not participating in the Loss calculation**:

```python
# Special aspect of VLM SFT: Visual tokens do not participate in the Loss

input_ids = [SYSTEM, USER, <image_tokens>, question, ASSISTANT, answer]
labels    = [-100,   -100, -100×N_visual, -100,     answer_tokens]

# Visual tokens are set to -100
# Reason: The model does not need to "learn to generate visual tokens"
#         It only needs to "generate text based on visual information"
```
**Core Principles:**

- Visual tokens typically do not participate in the text generation loss;
- The focus of training is on "generating text based on visual evidence" rather than "reconstructing visual tokens."

**In Interleaved Image-Text Scenarios:**

- User text is usually masked;
- Loss is applied to the assistant's answer;
- Image placeholder tokens are usually masked;
- Structured localization outputs can be supervised separately.

---

## 15.5 Hallucination Issues: Causes, Evaluation, and Mitigation

### Nature and Causes of Hallucinations

**Manifestations:**

- There is clearly no banana in the image, but the VLM says "There is a banana in the image."
- The text in the image reads "March 15," but the VLM says "March 25."

**Causes:**

- The language prior of the LLM is too strong
- "Cats usually sit on sofas" → The LLM tends to mention sofas
- The visual signal is not strong enough, and the language bias overrides the visual information

---

### POPE Evaluation Method

POPE designs three levels of difficulty to measure the model's hallucination rate:

- **Random:** Randomly select non-existent objects to ask about (easy)
- **Popular:** Select common objects to ask about (moderate)
- **Adversarial:** Select objects from adjacent categories that are present in the image (difficult) — if there is an orange in the image, ask "Is there an apple?"

Good model: The Yes rate under adversarial conditions is not falsely high; Poor model: Regardless of whether the object is present in the image, it tends to say "Yes."

---

### Three Mitigation Methods

**Method A: Data Level (Adding Negative Samples)**

- "Is there a dog in the image?" (There is no dog in the image) → Correct answer: No
- Train the model to say "No" instead of always guessing "Yes"

**Method B: MM-RLHF (Preference Alignment for Hallucinations)**

Construct hallucination preference data:

- chosen: `"There are 3 people in the image"` (correct)
- rejected: `"There are 5 people in the image"` (hallucination)

Train using DPO: Bias the model towards factual descriptions and away from hallucinatory responses.

**Method C: Visual CoT (Describe Before Answering)**

- "I see one person on the left, two people in the middle... a total of 4"
- Force the model to "look at the image before speaking"
- Reduce the impact of language priors
- Hallucination rate decreases by 20-30%
- Consistent with the A-CoT approach in the VQA11y paper

> 💬 **Interview Script**
> 
> The principle behind visual CoT in addressing hallucinations is to force the model to "look at the image before speaking." In regular responses, the model might directly use language priors to generate answers (language bias). Visual CoT requires the model to first describe the image content, which forces the model to truly process the visual information, thereby suppressing the influence of language priors. Experiments have shown a 20-30% reduction in hallucination rate.

---

## 15.6 Industrial Practices: Qwen-VL, InternVL, and Encoder Freezing Strategies

### Core Innovations of Qwen-VL

**Dynamic Resolution (Naive Dynamic Resolution):**

- The original image is divided into multiple 448×448 tiles
- Each tile passes through ViT → 1024 visual tokens
- Add a thumbnail (global view) → 1024 global tokens

The number of tokens dynamically changes with image complexity:

| Image Tiles | Number of Visual Tokens |
|---|---|
| 1 tile | 2048 |
| 4 tiles | 5120 |

This approach provides both local details and global information.

**Impact of 2D RoPE on OCR:**

- tile_2 (top-right, row=0～31, col=32～63):
    - The model knows it is in the same row as tile_1 (row=0～31)
    - Horizontal offset by 32 (one tile width)
- The ¥ and 299 in "¥ 299" are in the same row, and 2D RoPE can express horizontal adjacency → Significant improvement in OCR accuracy

**Training Process:**

- Stage 1: Large-scale visual-linguistic pre-training (1.4 billion image-text pairs)
    - Freeze the LLM, train ViT + Projector
- Stage 2: Multi-task SFT (full fine-tuning)
    - Special task: Visual localization (output bounding box coordinates)

---

### Core Innovations of InternVL

**Key Insight:** LLM scaling is effective, why can't the vision encoder be scaled?

**InternViT-6B:** Expand ViT to 6B parameters (ordinary ViT-L = 300M)

- Significant improvement in fine-grained visual understanding
- Leading performance in OCR and document understanding tasks

**Dynamic High Resolution (DHR):** Similar to Qwen-VL's tile cutting, supports arbitrary resolution input.

**Cost:** 6B ViT + 7B LLM = 13B total parameters, doubling the inference cost.

---

### Freezing vs. Unfreezing Vision Encoder Strategies

| Strategy | Applicable Scenario | Cost |
|---|---|---|
| **Freezing** | Initial alignment, saves memory and improves training stability | Limited capability ceiling |
| **Partial Unfreezing** | Adaptation for OCR, document understanding, and fine-grained visual tasks | Moderate cost |
| **Full Unfreezing** | Higher capability ceiling | High cost, high risk of forgetting |

> 🏭 **Industrial Supplement**
> 
> A common practice is to **freeze first and then unfreeze** or only unfreeze the projector + higher-level vision blocks.

---

### RL and Visual Agent Path for Qwen2.5-VL / Qwen2.5-VL-32B

A core industrial signal of `Qwen2.5-VL` is: Not just for image-text Q&A, but directly targeting **visual agent / computer use / phone use** scenarios. `Qwen2.5-VL-32B-Instruct` further indicates that multimodal models are beginning to systematically introduce RL to optimize human preferences, visual reasoning, and finer-grained perception capabilities.

**Public Anchor as of 2026-04:**

The truly complete and verifiable official roadmap still primarily comes from `Qwen2.5-VL` and `Qwen2.5-VL-32B-Instruct`; if the interviewer asks about subsequent Qwen visual lines, a safer response is:

> "The public anchor still primarily revolves around the 2.5-VL series, but we can expect the roadmap to continue extending towards visual agents, structured outputs, multimodal RL, and long video understanding."

**Boundary for Responses about `Qwen3.5-VL`:**

As of `2026-04-12`, there is no verified independent official technical blog or repository roadmap that can be directly cited; a safer interview response is:

> "The publicly verifiable industrial anchor still primarily revolves around Qwen2.5-VL and Qwen2.5-VL-32B; subsequent roadmaps can be understood as extending towards visual agents, structured outputs, multimodal RL, and long video understanding, but I would not present unverified details as established facts."

This type of response itself is a plus in interviews — it shows that you know how to distinguish between "publicly verifiable facts" and "reasonable inferred technical roadmaps," which is more stable than asserting details of Qwen3.5-VL without official anchors.

**If the interviewer continues to ask "How would you respond to the visual roadmap of Qwen3 / Qwen3.5?":**

> "I would anchor my response in the publicly verified facts of Qwen2.5-VL and Qwen2.5-VL-32B, and add that the subsequent roadmap is likely to continue enhancing visual agents, structured outputs, multimodal RL, and long video understanding, but I would not present unverified details as established facts."

**A More Complete Training Pipeline Statement:**
- vision pretrain / connector alignment
- multimodal SFT
- visual preference / RL optimization
- visual agent / structured action / grounding enhancement

---

## 15.7 Video Understanding: Frame Sampling, Temporal Modeling, and Long Video Processing

### Token Explosion: The Core Challenge

- Video at 30fps, 60 seconds = 1800 frames
- Each frame has 196 visual tokens
- Total: $1800 \times 196 = 352{,}800$ visual tokens
- LLM context window: 4096～32768 tokens
- → Far exceeds the context limit

---

### Three Frame Sampling Strategies

**Strategy A: Uniform Sampling**

- Sample one frame every N frames
- Simple and evenly distributed
- Disadvantage: Redundant in static scenes, misses frames in rapidly changing scenes

**Strategy B: Key Frame Extraction (Content-Aware Sampling)**

Calculate the cosine similarity between adjacent frames:

$$\text{sim}(v_t, v_{t+1}) > 0.95 \Rightarrow \text{Redundant, discard}$$

$$\text{sim}(v_t, v_{t+1}) < 0.95 \Rightarrow \text{Changes, retain}$$

- Static scenes: Most redundancy is discarded (retain 5 frames)
- Action scenes: Rich in changes, retain more frames (80 frames)
- Adaptive, density determined by content

**Strategy C: Question-Aware Sampling (Most Refined)**

Dynamically decide the sampling strategy based on the task type:

| Question Type | Sampling Strategy |
|---|---|
| "What was said" | Low sampling (1fps) |
| "When did the jump occur" | High sampling (10fps) |
| "How many colors" | Global uniform scan |

First, use an LLM to analyze the question type, then determine the sampling plan.

---

### Temporal Modeling

**Temporal Positional Encoding:**

Add $\text{temporal_embedding}(t)$ to all tokens in frame_t, so the model knows which tokens come from which frame.

**3D Attention (Refined but Expensive):**

- Spatial dimension: Different positions within the same frame attend to each other
- Temporal dimension: The same position in different frames attend to each other
- Computation cost = $T$ times that of 2D

---

### Processing Long Videos (>10 Minutes)

**Solution A: Segment Processing + Summary Compression**

- Split the video into N segments → Generate a text summary for each segment → Concatenate the summaries and input them into the LLM
- Suitable for: Comprehension questions

**Solution B: Sparse + Dense Hybrid Sampling**

- Global: Low-frequency uniform sampling (1 frame every 10 seconds) → Overall structure
- Local: Sample relevant segments based on the question → High-frequency sampling
- First browse the table of contents, then check specific chapters
- Representative: LLaVA-Video (2025)

**A More Complete Video Post-Training Workflow:**

- First, perform content-aware sampling to reduce the token count from the tens of thousands to a trainable range;
- Then, conduct video understanding SFT to teach the model temporal order and question conditions;
- Finally, use verifier / judge / preference to align "whether the model saw correctly, spoke correctly, and followed the temporal order."

**A More Practical Video Verifier Combination:**

- OCR / ASR
- Key frame comparison
- Temporal consistency
- State changes before and after actions

---

## 15.8 Multimodal RLHF and GUI Agent

### Why Multimodal Post-Training is Harder than Text

Text tasks often only need to determine "whether the answer is good"; multimodal tasks also need to determine:

- Whether the model really saw the image
- Whether the model saw the correct region
- Whether the visual evidence was correctly converted into text
- Whether the GUI actions were successfully executed on the interface

> 💬 **Summary in One Sentence**
> 
> Text RM addresses "whether the model can speak," while multimodal RM / verifier also needs to address "whether the model really saw and executed correctly."

---

### Core Ideas of MM-RLHF / MM-DPO

Samples are no longer just `prompt + answer`, but:

```
image / video / screenshot + prompt + answer
```

Preference labeling needs to compare:

- Text accuracy
- Whether grounding is real
- Severity of hallucination
- For GUI / agent tasks, whether the action sequence is effective

**Special Challenges of VLM RLHF:**

- Image hallucination is harder than pure text hallucination
- Spatial grounding is more difficult to verify
- Environmental feedback is more complex
- Side effects of GUI actions are stronger

Therefore, **multimodal RLHF typically relies more on verifier / executor / environmental feedback, rather than just on judge.**

---

### Multimodal Reward Stack / Verifier Stack

Common rewards for text tasks: style, preference, format, accuracy. Multimodal tasks need to add three additional signals:

| Verifier Type | Coverage Ability |
|---|---|
| **Perception Verifier** | OCR / detection / segmentation / caption consistency |
| **Grounding Verifier** | Whether bounding boxes, points, and regions align correctly |
| **Action Verifier** | Whether the page state changes as expected after GUI actions |

**A More Practical Reward Stack in Industry:**

- Layer 1: Format correctness (whether the output is a valid action / schema)
- Layer 2: Perception alignment (whether the model saw the correct image and region)
- Layer 3: Step effectiveness (whether the state advances toward the goal after actions)
- Layer 4: Final completion (whether the task is successful)

**A More Realistic Multimodal Reward Stack Process:**

- First pass through the perception / grounding / schema gate
- Then optimize text quality, response style, and step efficiency
- Finally, use environmental feedback or task success rate as the ultimate anchor

---

### GUI Agent and Computer Use

**The Action Space of a GUI Agent Typically Includes:**

`click` / `double_click` / `scroll` / `type` / `drag` / `select` / `hotkey` / `wait`

**Complete Task Flow for GUI / Computer Use:**

GUI / Computer Use should not be treated as "a small application within multimodal," as it actually ties together the following issues: viewing the screen → understanding the structure → planning actions → executing actions → observing results → safely rolling back.

Complete seven-step task flow:

1. Read the screen / DOM / accessibility tree
2. Compress into a usable state representation
3. Plan sub-goals
4. Generate action schema
5. Execute actions
6. Observe the new state
7. Determine completion / continuation / rollback

**Why This is Harder than a Pure Text Agent:**
- Environment state is unstable
- Action costs are real
- One wrong move can ruin the entire trajectory

**Common action schema:** click / type / scroll / drag / hotkey / wait

**Common reward hierarchy:** schema correct → execution successful → page state progresses toward goal → final task completed → safety and compliance

---

### Engineering Challenges of UI-TARS / Visual Agent

The challenges of visual agents like UI-TARS are not just about "whether the large model can click buttons," but also:

- Whether state compression loses information
- Whether the action schema is detailed enough without overfitting
- How to perform credit assignment in long trajectories
- Whether the agent can recover after a failed action
- Whether the agent can generalize across different resolutions / themes / languages of UIs

**Typical capabilities to enhance in engineering:**

- Screen parser
- OCR / accessibility tree
- State diff
- Action replay
- Safety gate

**Essential differences between multimodal QA and UI-TARS / Visual Agent:**

- Multimodal QA is mainly about "seeing correctly and speaking correctly";
- UI-TARS / visual agent must also achieve "seeing correctly → thinking correctly → acting correctly → recovering after a wrong action."

This is why the reward / evaluation for visual agents must place more emphasis on action correctness and recovery ability compared to ordinary VLMs.

---

## 15.9 Full Chain Diagram of Multimodal Post-Training

### From Visual Representation to Executable Agent

When explaining the training chain of multimodal large models, it's best not to just say "ViT + Projector + LLM," but to organize it according to the following diagram:

| Level | Core Content |
|---|---|
| **1. Visual Representation Layer** | ViT / SigLIP / large-scale vision encoder |
| **2. Cross-Modal Alignment Layer** | projector / adapter / cross-attention |
| **3. Multimodal SFT Layer** | text-image Q&A, OCR, document understanding, localization, video understanding |
| **4. Multimodal Preference and RL Layer** | MM-DPO / MM-RLHF / visual preference / action reward |
| **5. Multimodal Agent Layer** | GUI / computer use / phone use / multimodal tool calling |
| **6. Multimodal Evaluation Layer** | perception / grounding / action correctness / safety |

> 💬 **One-sentence Summary**
> 
> Multimodal models are not just about "stuffing some images into a language model," but involve a complete training chain from visual representation to execution loop.

---

### Complete Training Stages of VLM Post-Training

- **Stage 1: Projector Pre-training**
    
    - Freeze: ViT + LLM; Train: Projector
    - Data: Large amounts of image-text pairs (low quality but high volume)
    - Objective: Learn basic visual feature translation
- **Stage 2: Visual Instruction SFT**
    
    - Freeze: ViT (usually); Train: Projector + LLM
    - Data: VQA / descriptions / OCR / charts / spatial reasoning (high quality)
    - Objective: Learn to answer various visual questions
- **Stage 3: Preference Alignment (MM-RLHF / DPO)**
    
    - Objective: Reduce hallucinations and improve visual reasoning accuracy
    - Data: (image, question, good answer, bad answer) quadruples
- **Stage 4 (optional): Visual GRPO**
    
    - Target verifiable visual tasks (counting / OCR / mathematical charts)
    - Reinforce the reasoning chain using Outcome Reward
    - = R1 training paradigm applied in the visual domain

---

### Multimodal Evaluation: Three Layers of Perception / Grounding / Action

If you explain multimodal evaluation as a large chapter, the clearest division is usually into three layers:

| Level | Core Issue | Typical Metrics |
|---|---|---|
| **Perception** | Whether it sees, sees clearly, and sees everything | OCR accuracy, caption quality, object recognition |
| **Grounding** | Whether text and regions are aligned | box / point hit rate, region correctness |
| **Action** | Whether actions advance the task | task success, action success, recovery ability |

**A common misconception:** Focusing only on VQA accuracy; however, in GUI / agent scenarios, grounding and action are often more critical.

---

### Template for Multimodal System Design (Interview Answer)

> 💬 **Interview Script**
> 
> If the interviewer asks you to "design a multimodal post-training system," a safe answer template:
> 
> 1. First, divide the objectives into three layers: perception, grounding, and action;
> 2. Categorize the data into four types: image, video, GUI, OCR, and documents;
> 3. In training, start with multimodal SFT, then proceed to MM-DPO / RL;
> 4. Combine perception verifier, grounding verifier, and task success in the reward;
> 5. Finally, use multimodal private evaluation and visual agent workflow for gating before deployment.

---

## 15.10 Frequent Follow-up Questions and Answers

> ❓ **Q: Why is LLaVA better than BLIP-2, despite being simpler?**
> 
> A: The key is the information bottleneck. LLaVA passes all 196 visual tokens to the LLM, ensuring complete information; BLIP-2's Q-Former compresses visual information into 32 tokens, leading to significant detail loss. In fine-grained tasks (OCR, counting, spatial relationships), LLaVA's information richness advantage is very evident. "Simple architecture + good data > complex architecture + poor data."

> ❓ **Q: What is the essential difference between SigLIP and CLIP?**
> 
> A: The loss function is different. CLIP uses InfoNCE (Softmax), which requires global normalization across the entire batch, and larger batches improve performance but are limited by GPU memory. SigLIP uses Sigmoid (independent binary classification for each image-text pair), which does not require global normalization, allowing for extremely large batch sizes (32768), with more comprehensive negative samples and better performance.

> ❓ **Q: Which tasks benefit the most from 2D RoPE?**
> 
> A: OCR and spatial reasoning tasks. OCR requires understanding the horizontal arrangement of text, and 2D RoPE can express that "tokens in the same row are close to each other"; spatial reasoning needs to know the relative positions of objects, and 2D RoPE enables the model to calculate the row and column differences between two tokens in the image, thus inferring spatial relationships.

> ❓ **Q: What is the principle behind solving the hallucination problem using visual CoT?**
> 
> A: Forcing the model to "look at the image before speaking." In normal responses, the model might directly output answers based on language priors (language bias). Visual CoT requires the model to first describe the image content, and this description process forces the model to truly process visual information, thereby suppressing the influence of language priors. Experiments show a reduction in hallucination rate by 20～30%.
> ❓ **Q: What are the biggest engineering differences between video understanding and image understanding?**
> 
> A: The explosion of token numbers and temporal modeling. Image processing involves 196 visual tokens, while video processing may require handling tens of thousands. Solutions: content-aware frame sampling (filtering redundant frames using a similarity threshold) + temporal position encoding (to help the model understand the temporal relationship between frames) + segment processing for long videos.

> ❓ **Q: What are the common sources for multimodal Verifiers?**
> 
> A: OCR result verification, object detection/grounding models, DOM/Accessibility tree, actuator return values (whether buttons are clicked, whether pages successfully navigate), and strong judge models for verifying consistency between text and images.

---
# 16. Evaluation Governance

## 16.1 Evaluation Framework and Core Benchmarks

### Three Evaluation Levels

The evaluation system covers the comprehensive capabilities of the model from three dimensions:

| Level | Focus | Representative Benchmark |
|---|---|---|
| **Level 1: Capability Evaluation** | What the model knows (knowledge and reasoning) | MMLU, HumanEval, GSM8K |
| **Level 2: Alignment Evaluation** | Whether the model is safe and trustworthy | TruthfulQA, HarmBench |
| **Level 3: User Experience Evaluation** | Whether users like it | Chatbot Arena, MT-Bench |

---

### Detailed Explanation of Core Benchmarks

**MMLU:**

- Content: Multiple-choice questions from 57 subjects (approximately 15,000 questions), covering mathematics, physics, chemistry, history, law, medicine, etc.
- Evaluation Method: 4 options, select the most likely answer
- Limitation: Severely polluted after 2024, reduced distinction

**HumanEval:**

- Content: 164 Python programming questions, providing function signatures and documentation, asking the model to complete the code
- Evaluation Method: pass@k (at least 1 out of k generations passes the test cases)
- Limitation: Too small sample size, top models are already close to 90%+, losing distinction

**Math Difficulty Evolution: GSM8K → MATH → AIME**

- GSM8K: Elementary school math word problems, top models are close to full marks, losing distinction
- MATH: Competition math, 5 difficulty levels, Level 5 remains challenging
- AIME: American Invitational Mathematics Examination, 15 questions per year, extremely difficult
    - 2024: GPT-4 around 20%, DeepSeek-R1 around 72%
    - Currently the most important benchmark for distinguishing top reasoning models

**LiveCodeBench (Dynamic Benchmark Representative):**

- Core Innovation: Continuous updates—collecting new questions from LeetCode, Codeforces, and AtCoder, immediately adding new questions to the benchmark, and gradually de-weighting old questions after training
- Advantage: New questions are released after the model's training cutoff time, ensuring the model has never seen them—thoroughly solving the contamination issue

**Chatbot Arena (Most Trustworthy):**

- Design: Real user questions (no preset questions), blind testing of two anonymous models, users select the better one, and rankings are calculated using the Elo rating system
- Why Most Trustworthy: Real user questions cannot be pre-trained, blind testing eliminates brand bias, millions of battle samples provide sufficient and diverse coverage
- Limitation: High cost, slow speed, non-reproducible, not suitable for daily evaluations during rapid iterations

---

### Five Core Characteristics of Excellent Benchmarks

**Characteristic 1: Freshness**

Questions are released after the model's training cutoff time, continuously updated, and old questions are de-weighted. Representatives: LiveCodeBench, LiveBench.

**Characteristic 2: Contamination Resistance**

- Method A: Procedural generation (random answers, memorizing answers is ineffective)
- Method B: Open-ended generation (no fixed answers, judged by test cases)
- Method C: Adversarial design (testing true understanding vs. pattern matching)

**Characteristic 3: Multi-dimensional Coverage**

- Capability Dimensions: Knowledge, mathematics, code, long context, multimodal, tool usage
- Task Types: Multiple-choice, generation, interactive
- Difficulty Gradient: Basic, intermediate, expert level

**Characteristic 4: Real-world Scenario Alignment**

- τ²-Bench: Real e-commerce and airline customer service agent scenarios
- SWE-Bench: Real GitHub issue fixes
- WebArena: Real web operation tasks

**Characteristic 5: Reliable Evaluation Methods**

| Evaluation Method | Applicable Scenario | Features |
|---|---|---|
| Objective Questions (Automatic) | MMLU, GSM8K | Reproducible, no subjectivity |
| Procedural Verification | HumanEval | Run code to check test cases |
| LLM-as-Judge | MT-Bench | Evaluate open-ended generation |
| Human Preference | Chatbot Arena | Most realistic but highest cost |

---

### Special Evaluation for Agents

**Evaluation Dimensions:**

- **Dimension 1: Tool Call Accuracy**—Procedural verification (whether the JSON schema is correct), metric: Tool Call Accuracy
- **Dimension 2: Task Completion Rate (Most Important)**—Directly verify the results for verifiable tasks, use LLM-as-Judge for non-verifiable tasks, metric: Task Completion Rate (TCR)
- **Dimension 3: Efficiency**—Metric: Steps to Completion (fewer is better)
- **Dimension 4: Robustness**—Inject errors and edge cases, evaluate handling of ambiguous instructions and tool error recovery

**Representative Benchmarks:**

- τ²-Bench: Real e-commerce and airline customer service scenarios
- AgentBench: Comprehensive evaluation across multiple domains
- SWE-Bench: Real code repair tasks

---

## 16.2 Automatic Evaluation Metrics: Three Generations of Evolution

### First Generation: BLEU / ROUGE (String Matching)

**BLEU (2002, Machine Translation):** Calculate the n-gram overlap rate between the model's output and the reference answer, focusing on precision—"How much of what I said is correct?"

**ROUGE (2004, Text Summarization):** Calculate the coverage of the reference answer in the model's output, focusing on recall—"How much of the reference answer did I cover?"

- ROUGE-1: Word overlap
- ROUGE-2: Bigram overlap
- ROUGE-L: Longest common subsequence (not necessarily contiguous)

**Common Defects:**

- Only consider literal matching, not semantics—"Very impressive" ≠ "Extremely excellent" (low BLEU, but semantically the same)
- Require reference answers (not suitable for open-ended creative tasks)
- Encourage short answers (higher overlap rate)

---

### Second Generation: BERTScore (Semantic Vector Similarity)

**Core Breakthrough:** Focus on semantic vector similarity rather than literal matching.

**Calculation Steps:**

- Step 1: Encode each token of the reference answer and the model's output using BERT
- Step 2: Calculate the cosine similarity for each token pair
- Step 3:
    - Precision: For each model token, find the most similar reference token
    - Recall: For each reference token, find the most similar model token
    - F1: Combine both

**Advantages:** "Very impressive" and "Extremely excellent" → High BERTScore (semantically the same), while BLEU is almost 0 (literally different).

**Limitations:** Depends on BERT's semantic understanding capability; still requires reference answers; cannot evaluate creative, style, or other advanced attributes.
### Third Generation: LLM-as-Judge (Strong Models as Judges, Current Mainstream)

**Three Evaluation Modes:**

- **Mode A: Pointwise (Single Answer Scoring, 1-10 Points)** — Simple, but inconsistent scoring standards
- **Mode B: Pairwise (Two Answer Comparison, Mainstream)** — Provide two responses, the Judge selects the better one, and the Elo system is used to get a global ranking → Core design of Chatbot Arena
- **Mode C: Reference-guided (Reference Answer Assistance)** — Provide a reference answer, the Judge determines if the model's response is consistent, suitable for tasks with clear correct answers

**Bias Issues and Solutions for LLM-as-Judge:**

- **Self-preference:** The Judge tends to give higher scores to responses that match its own style (GPT-4 judge → GPT-4 gets high scores). Solution: Average scores from multiple different Judges.
- **Position Bias:** Tends to favor the first answer. Solution: Evaluate both AB and BA, and only count consistent results.
- **Length Bias:** Tends to favor longer answers. Solution: Clearly instruct "do not give extra points for length."

---

### Comprehensive Comparison of Three Generations of Metrics

| Metric | Core Idea | Advantages | Disadvantages | Applicable Scenarios |
|---|---|---|---|---|
| BLEU | n-gram literal overlap (precision) | Fast and repeatable | Does not consider semantics | Machine translation (outdated) |
| ROUGE | n-gram coverage (recall) | Fast and repeatable | Does not consider semantics | Text summarization |
| BERTScore | Semantic vector similarity | Understands synonyms | Computationally expensive, still requires reference answers | Semantic similarity tasks |
| LLM-as-Judge | Strong model judgment | Flexible and close to human | Biased, high cost | Open-ended generation (mainstream) |
| Chatbot Arena | Real user voting + Elo | Most credible | Slow, not repeatable | Comprehensive ranking of capabilities |

> 🔍 **Key Point**: Non-repeating strings do not mean there is no pollution.

---

### RL Stage Pollution (New Issue in 2025)

**Problem:** During GRPO training, public benchmark questions are used as training data → Direct RL optimization on the evaluation set → More severe than data pollution (direct optimization target).

**Detection:** Compare the model's performance on the benchmark and new questions of similar difficulty. If the benchmark performance is significantly higher than new questions → RL pollution.

**Solutions:**

- Use a private question bank for RL training
- Do not use any public benchmarks as training data
- Use a completely isolated private test set for evaluation

> 💬 **Interview Talk**
> 
> Data pollution is passive (the training set happens to contain test questions), while RL pollution is active (direct RL optimization on the test set, with gradients explicitly aimed at improving the benchmark score). The latter is equivalent to the model undergoing "targeted training" specifically for this benchmark, leading to more inflated scores and being harder to detect.

---

### Dynamic / Live Benchmark Design

The biggest issue with static benchmarks is that they can quickly be polluted by training, distillation, and even RL processes.

**Better Live Bench Design:**

- Regularly inject new questions
- Control the timestamp of question sources
- Retain a portion of the historical set for comparability
- Rotate a portion of the questions for freshness

---

### Train / Eval / Holdout / Rotating Canary Isolation Process

A more reliable isolation method involves five layers:

1. **train** — Training data
2. **offline eval** — Offline evaluation set
3. **private holdout** — Private holdout set
4. **rotating canary set** — Rotating canary set
5. **online shadow / A-B** — Online shadow traffic and A/B testing

**Value of Rotating Canary:** Maintain freshness; avoid the model and team "memorizing that small batch of canaries."

---

## 16.4 Judge System: Prompt Design, Bias Mitigation, and Ranking System

### Judge Prompt Design

A usable judge prompt must at least clarify:

- Task objective
- Comparison dimensions
- Tie rules
- Length bias constraints
- Output schema

> 🔍 **Why This Is Important:** The judge prompt is part of the evaluation standard; a skewed prompt leads to skewed evaluations.

---

### Methods to Mitigate Judge Bias

**Most Common Biases:**

- Position bias (position bias)
- Length bias (length bias)
- Self-preference (self-preference)

**Bias Mitigation Methods:**

- Swap positions (evaluate both AB and BA)
- Tie policy (count as a tie if the two results are inconsistent)
- Multi-judge (average scores from multiple different Judges)
- Blind style normalization (style normalization)

---

### Elo / Bradley-Terry / Arena Ranking

**Bradley-Terry Model:** Models pairwise preferences as win probability.

**Elo System:** Accumulates results from multiple rounds of competition into a global rating. Each match: winning increases the score (winning against a stronger opponent gains more points), losing decreases the score (losing to a weaker opponent loses more points). The final Elo score reflects the model's true comprehensive ability, considering the strength of opponents, making it fairer compared to simply tallying win rates.

> 💬 **In a Nutshell**: Arena ranking is not just a simple tally of win rates, but a pairwise ranking system.

---

## 16.5 Industrial Evaluation System and Release Pipeline

### Four-Layer Comprehensive Evaluation System

**First Layer: Real-time Monitoring During Training**

- Automatically run the private question bank every few hundred steps
- Prevent RL stage pollution of public benchmarks
- Purpose: Early detection of training issues, timely intervention
- Not used for final release decisions

**Second Layer: Comprehensive Evaluation After Training**

Public benchmarks (reference baselines): MMLU / MATH / AIME / LiveCodeBench / MT-Bench
Private benchmark (quality gate):

- Business scenario question bank (30% updated each quarter)
- Agent task library (internal version in τ²-Bench style)
- Multimodal understanding question bank

Release gate (all must be met):

- Private overall score > previous version +3%
- Agent TCR > previous version +5%
- Hallucination rate < previous version -10%

**Third layer: human blind testing**

- Annotators do not know which is the new model; each model answers the same question once
- Win Rate statistics: > 60% → can be released; 55%～60% → requires further analysis; < 55% → not released
- Coverage scenarios: daily conversation 30% / professional Q&A 30% / Agent tasks 30% / creative writing 10%

**Fourth layer: online A/B testing**

- 5% traffic → new model, 95% → old model, users do not know which version they are using
- Monitor behavioral data (not user voting):
    - Number of dialogue turns (more → more preference)
    - Session length (longer → more valuable)
    - Next-day retention rate (higher → higher satisfaction)
    - Explicit negative feedback rate (dislike ratio)
- Full release conditions: key metrics improvement > threshold + no severe safety issues + online latency does not exceed standards

---

### Online metric system and conflict resolution

**Metrics to watch for model release:**

win-rate / complaint/unsafe rate / tool fail / latency / cost / retention/revisit

**Most common metric conflicts:**

- Accuracy improves, but complaints increase
- Tool success rate improves, but costs skyrocket
- Win-rate improves, but latency exceeds SLA

**A practical principle:** Release decisions should first consider guardrails, then benefit metrics.

**SRM (Sample Ratio Mismatch):** In A/B testing, the sample allocation ratio significantly deviates from the expected ratio. Once this occurs, the experiment itself is no longer credible. The corresponding English search term is `sample ratio mismatch`. Sometimes it's not that the model is bad, but that the experiment design is flawed.

---

### Release pipeline: Shadow → Canary → Partial → Full → Rollback

A more stable release pipeline:

1. shadow (shadow traffic)
2. canary (canary release)
3. partial rollout (partial release)
4. full rollout (full release)
5. auto rollback (automatic rollback)

**Why steps cannot be skipped:** Passing offline tests does not equal online stability.

**Release guardrails must include:**

latency / safety/refusal / hallucination / tool error / complaint / cost

---

### Industrial supplement: 2025-2026 evaluation system evolution

> 🏭 **Industrial supplement (2025-2026)**
> 
> The evaluation system is evolving from "static benchmark ranking" to a quadruple focus on "offline + online + freshness + proxy tasks".
> 
> - **In the past, the most concern was the score;**
> - **Now, the focus is on whether these four aspects can be achieved simultaneously:**
>     - **Comparability:** Can be compared horizontally on public benchmarks;
>     - **Freshness:** Questions should not be contaminated by the training set and RL process;
>     - **Task authenticity:** Evaluations should be closer to real-world tasks, including agents, tool use, long videos, and multi-turn tasks;
>     - **Release reliability:** Whether offline evaluation results can be sustained in shadow, canary, and A/B tests.
> 
> In the **Qwen2.5-Math-PRM** official blog, Qwen specifically emphasized the value of **ProcessBench** in "step-level error recognition," indicating that response-level BoN or final accuracy is no longer sufficient to fully describe reasoning quality.
> 
> **Senior engineer perspective:** Evaluation is not a ranking issue but a **release gate issue**—benchmarks determine whether you can compare; private/live eval determines whether you can trust; online A/B testing determines whether you can release.
> 
> The goal of the 2025-2026 evaluation system is not to find the "champion on the leaderboard" but to find the "most stable version in real traffic."

---
# 17. Interview Question Bank
## 17.1 Comprehensive System Design Questions

### Doudou 2.0 Complete Post-Training Plan

**Objective:** To comprehensively surpass GPT-4o in four dimensions: mathematical reasoning, code, multimodal, and conversation.

- **Stage 0: Baseline Establishment**—Each of the 4 expert models establishes a baseline score on the private test set
- **Stage 1: TIES-Merging**—Merge the Task Vectors of the 4 experts, validate the merging effect on the benchmark, and if a particular expert introduces negative interference, lower its λ
- **Stage 2: Post-Merge SFT**—Fine-tune with a small amount of data to stitch the instruction format (a few hundred steps) to prevent the merging from damaging the conversation ability
- **Stage 3: GRPO (Reasoning Activation)**—Verifiable rewards for mathematics and code, control difficulty with curriculum learning to avoid gradient vacuum
- **Stage 4: Online DPO + RLAIF**—RLAIF generates preference data (cost control), human review of samples (quality assurance), and online iteration to prevent distribution shift
- **Stage 5: Deployment**—Cloud: MoE routing, each expert handles its own tasks; Edge: retain the TIES-Merged single model
- **Stage 6: Three-layer Evaluation System**
    - Layer 1: Public benchmarks (MATH/HumanEval/MMLU) ← Comparability
    - Layer 2: Private test set (to prevent benchmark contamination) ← Real-world generalization
    - Layer 3: Blind test Win Rate vs GPT-4o ← Real-world experience

> 🔍 **Benchmark Contamination (Benchmark Pollution)**
> 
> The GPT-4o training set may contain public benchmarks, and your model may also overfit these benchmarks → good numbers, but not necessarily a good real-world experience → a private test set that has never been publicly released must be used as the final arbiter.

---

### Complete Training Process for R1-like Reasoning Models

- **Stage 1: Cold-start SFT** (thousands of CoT data) — Objective: Implant the chain-of-thought format and solve the cold start problem for GRPO
- **Stage 2: GRPO Reasoning Training** — Reward: Verifiable results for mathematics and code; Techniques: Curriculum learning, dynamically control difficulty to avoid gradient vacuum
- **Stage 3: Rejection Sampling SFT** — Sample with the current model, retain only correct answers (including chain-of-thought), and retrain with the optimal solutions from a "stronger self"
- **Stage 4: GRPO + Preference Signal Fusion (parallel, not serial)** — GRPO maintains reasoning ability, preference signals ensure safety alignment, and be mindful of the Alignment Tax issue
- **Stage 5: Online Iterative DPO** — Continuously sample new data to keep the data distribution fresh

---

### QLoRA Solution for Document Q&A Task

```python
# Scenario: 72B model, 8 A100 GPUs, 100,000 document Q&A data points

# 1. Model loading: QLoRA
model = AutoModelForCausalLM.from_pretrained(
    "Qwen2.5-72B",
    load_in_4bit=True,
    bnb_4bit_compute_dtype=torch.bfloat16,
)

# 2. LoRA configuration
lora_config = LoraConfig(
    r=16,             # For document understanding tasks, a slightly larger r
    lora_alpha=32,
    target_modules=["q_proj", "v_proj", "k_proj", "o_proj"],
    lora_dropout=0.05,
)

# 3. Data processing (Note: SYSTEM must be retained in input_ids!)
def process_doc_qa(sample):
    messages = [
        {"role": "system",    "content": "You are a document Q&A assistant"},  # ✅ Retain context
        {"role": "user",      "content": f"Document: {sample['doc']}\nQuestion: {sample['q']}"},
        {"role": "assistant", "content": sample['answer']},
    ]
    input_ids = tokenize(messages)
    labels = mask_non_assistant(input_ids)  # Set SYSTEM and USER to -100
    return input_ids, labels

# 4. Training configuration
training_args = TrainingArguments(
    num_train_epochs=2,               # No more than 2 to prevent format overfitting
    per_device_train_batch_size=4,
    gradient_accumulation_steps=8,    # Simulate large batch
    evaluation_strategy="steps",
    eval_steps=500,
    load_best_model_at_end=True,      # Automatically select the best checkpoint
)
```
---

## 17.2 Comprehensive Interview Question Bank

This section consolidates all high-frequency Q&A, categorized by theme, covering data/SFT/Reward, RLHF/DPO/GRPO/reinforcement learning inference, system/parallel/inference optimization, Agent/multimodal/system design, and evaluation and project expression.

---

### Data / SFT / Reward Category

> ❓ **Q1: Why does SFT only calculate loss for assistant tokens? Should all ASST be open in multi-turn scenarios?**
> 
> Key Points: The goal is to learn "how to answer" rather than "how to ask"; all assistant turns should be open, otherwise, it wastes supervision signals; tool messages/function results should be handled according to training objectives—when learning tool invocation formats, the `tool_call` part should be open, while `tool_result` is typically masked as it is an environment return.

> ❓ **Q2: How is industrial-grade SFT data engineering designed?**
> 
> Key Points: Data sources (manual/synthetic/distillation/tool trajectories) → deduplication (MinHash/LSH) → quality filtering (perplexity/classifier/rules) → quality scoring (LLM-as-Judge) → task/length mix formula (temperature sampling) → sequence packing → train/eval split (to prevent contamination).
> 
> Main Risks: Format overfitting (template-based), long samples dominating (Length Bias), template leakage (leaking chat templates), benchmark contamination (polluting the evaluation set).

> ❓ **Q3: What is PSFT? Why is it worth mentioning in an interview?**
> 
> Key Points: View SFT as constant-advantage policy optimization, adding a proximal constraint (KL penalty) during the supervision phase to limit policy drift, reduce generalization degradation, and prevent entropy collapse.
> 
> $$\mathcal{L}_{\text{PSFT}} = \mathcal{L}_{\text{SFT}} + \alpha \cdot \text{KL}[\pi_\theta | \pi_{\text{ref}}]$$
> 
> Interview Value: It demonstrates that "post-training policy drift management doesn't start with RL—it should be controlled from the SFT phase, with each phase requiring its own anchor," showcasing your deep understanding of SFT.

> ❓ **Q4: Why does RM use pairwise ranking instead of direct scoring?**
> 
> Key Points: Absolute scores are inconsistent across annotators (my 8 ≠ your 8); relative preferences are more consistent (A is better than B); based on the Bradley-Terry model, mathematically rigorous; can be extended to listwise/Plackett-Luce ranking.

> ❓ **Q5: How do RM, ORM, PRM, Verifier, and Judge differ?**
> 
> - **RM**: Preference/quality scoring (general), neural network, outputs scalar scores, trained with BT loss
> - **ORM**: Outcome RM, focuses only on the final result, preferred for verifiable tasks, zero hack risk
> - **PRM**: Process RM, evaluates intermediate steps, expensive data, suitable for search/training dense signals
> - **Verifier**: Rules/procedures, non-neural network, deterministic, code executor, most objective
> - **Judge**: LLM-as-Judge, most flexible, biased, essential for open-ended tasks
> 
> Selection Principle: The more verifiable the task → prioritize Verifier/ORM; the more open-ended the task → can only use Judge/Rubric/Pairwise.

> ❓ **Q6: What are the fundamental differences in reward design for open-ended tasks vs. verifiable tasks?**
> 
> - **Verifiable:** Rule checker/execution/matching, objective, inexpensive, scalable, but suffers from reward sparsity
> - **Open-ended:** Pairwise/rubric/LLM-as-judge, covers a broader range, but has bias/hacking risks
> 
> Practical Mix: Verifier + pairwise + rubric + format + cost penalty; hierarchical constraints (satisfy safety red lines first, then optimize usefulness).

> ❓ **Q7: What are the deep-seated risks of synthetic data (GPT-4 distillation)?**
> 
> - Model Collapse (narrowing and degradation of distribution)
> - Format overfitting/Sycophancy (mimicking tone rather than solving problems)
> - Capability ceiling (can never exceed the teacher)
> 
> Mitigation: Mix in manual annotations + high-temperature diverse distillation + semantic deduplication.

> ❓ **Q8: How to handle Length Bias?**
> 
> - Data Side: Length bucket resampling, balancing short and long data
> - Algorithm Side: Length-normalized DPO (dividing by token count); SimPO built-in length normalization; Dr.GRPO removing $1/|o|$ normalization
> - RM Side: Add a length penalty term to prevent verbosity bias

> ❓ **Q9: How to prevent Reward Hacking?**
> 
> Diversify reward sources (not just one RM) + Verifier/rules constraints + manual spot checks + Reference/KL constraints + RM Ensemble (hard to hack multiple simultaneously) + Slice eval (monitoring by scenario) + Regular RM iteration (updating blind spots).

> ❓ **Q10: How to prevent Benchmark Contamination?**
> 
> - Before Training: MinHash/LSH deduplication, n-gram matching
> - After Training: Temporal split, fresh benchmark, canary
> - Core benchmark divided into public/private
> - Code tasks use LiveCodeBench-like freshness benchmarks
> - Not only look at the overall score, but also at slice and pairwise win rate
> - RL Phase: Do not use publicly known benchmark questions as training questions

> ❓ **Q: How to design a data flywheel?**
> 
> Seed data (manually fine-labeled) → sampling from the current best model (diverse sampling) → filtering by Judge/Verifier (retaining only high-quality data) → model training (SFT + RLHF) → evaluation and validation (private benchmark + blind testing) → online deployment to collect user feedback → update seed data, loop.
> 
> Key to accelerating the flywheel: Judge quality + sampling diversity + evaluation system.

---

### RLHF / DPO / GRPO / Reinforcement Learning Inference Category

> ❓ **Q11: What is the complete RLHF process? Why is SFT not enough?**
> 
> SFT → RM → PPO three stages. SFT only provides positive feedback, while RL provides negative feedback + exploration; RL can break through the performance ceiling of supervised learning; SFT cannot learn "which answer is better than another."

> ❓ **Q12: What is the complete PPO objective function? What is the role of each term?**
> 
> $$\mathcal{L} = \mathbb{E}\left[\min(r_t \cdot A_t,\ \text{clip}(r_t, 1-\varepsilon, 1+\varepsilon) \cdot A_t)\right] - c_v \mathcal{L}_{\text{value}} + c_e H - \beta \cdot \text{KL}$$
> 
> - **Policy Clip**: Prevents over-aggressive updates (core), $c_v = 0.5$
> - **Value Loss**: Trains the Critic
> - **Entropy Bonus**: Prevents premature collapse, maintains diversity, $c_e \approx 0.01$
> - **KL Penalty**: Constrains deviation from the reference model, $\beta = 0.02 \sim 0.1$
> ❓ **Q13: Why is GAE important?**
> 
> Bias-variance tradeoff: $\lambda=1$ approaches MC (unbiased, high variance), $\lambda=0$ approaches TD(0) (biased, low variance), $\lambda=0.95$ is the optimal point in practice.
> 
> In the context of LLMs with sparse reward scenarios, GAE is particularly important: intermediate steps have reward=0, only the final step has a reward. GAE propagates the final reward backward, providing gradients for early tokens. Without GAE → early tokens are completely unable to learn.

> ❓ **Q14: How is DPO derived from RLHF?**
> 
> The optimal policy for KL-regularized RL: $\pi^* \propto \pi_{\text{ref}} \cdot \exp(r/\beta)$, solving for $r$ and substituting into the BT model, the partition function $Z(x)$ cancels out during subtraction, resulting in a closed-form loss containing only $\pi_\theta$ and $\pi_{\text{ref}}$. The key: the cancellation of $Z(x)$ is the most ingenious part of the derivation.

> ❓ **Q15: What is the role of β in DPO? What is its core flaw?**
> 
> $\beta$ controls the degree of deviation from the reference: large $\beta$ → conservative (closer to ref), small $\beta$ → aggressive (far from ref), in practice $\beta \in [0.05, 0.5]$.
> 
> Core flaw: distribution shift in offline static data—training data is labeled for the old model, and the data distribution becomes incorrect halfway through learning for the new model. Solution: Online Iterative DPO (continuously sampling new data).

> ❓ **Q16: What is the fundamental difference between GRPO and PPO?**
> 
> PPO relies on the Critic to estimate value → 4 models → high memory usage; GRPO uses the average reward within the group as a baseline, eliminating the need for a Critic → 3 models.
> 
> GRPO is suitable for: verifiable reward tasks (math/code); PPO is suitable for: general RLHF (requires the Critic to estimate long-term value). The cost of GRPO: each round requires sampling G responses (higher inference cost).

> ❓ **Q17: Why does GRPO suffer from gradient vacuum?**
> 
> All correct or all incorrect within the group → all advantages are 0 → no gradient signal. Solutions: curriculum learning + difficulty scheduling; Dynamic Sampling to filter out all correct/all incorrect prompts (DAPO); Value network to estimate the baseline (VAPO); variance filtering (Dr.GRPO).

> ❓ **Q18: What improvements did DAPO make to GRPO? (Most frequent at ByteDance)**
> 
> Five improvements, all must be mentioned:
> 
> 1. **Clip-Higher**: asymmetric clipping ($\varepsilon_{\text{high}}=0.28$, $\varepsilon_{\text{low}}=0.2$), good responses learn faster, promoting exploration
> 2. **Dynamic Sampling**: filtering out all correct/all incorrect prompts, automatically solving gradient vacuum
> 3. **Token-level Loss**: replacing Sample-level Loss, each token contributes equally, eliminating length bias
> 4. **Removing KL Divergence**: in reasoning tasks, KL constraints hinder the emergence of reasoning, allowing the model to explore freely
> 5. **Overlong Reward Shaping**: super long responses have reward=0 (not -1, more gentle, avoiding over-penalizing long reasoning exploration)
> 
> Result: Qwen2.5-32B improved from 30 to 50 points on AIME.

> ❓ **Q19: Why is GSPO more suitable than GRPO for 2025-2026?**
> 
> Qwen official points out the issues with GRPO: long training instability (inconsistent token-level ratios) + collapse on MoE models (unstable routing).
> 
> GSPO's solution: sequence-level ratio/clipping—each response has only one ratio, either reinforced as a whole or inhibited as a whole, semantically consistent with "response quality." More stable, suitable for large-scale training and MoE models, built-in length normalization, is the core algorithm for Qwen3 inference training.

> ❓ **Q20: What is the core innovation of DeepSeek R1?**
> 
> GRPO replacing PPO (eliminating the Critic); pure RL training for reasoning ability (R1-Zero proves feasibility); Cold-start SFT design (embedding format); distillation of small models outperforms direct RL of small models; "Aha moment": the model spontaneously exhibits backtracking and verification behavior.

> ❓ **Q21: Why does R1 need Cold-start SFT?**
> 
> R1-Zero (pure RL, no SFT) proved that reasoning ability can emerge, but it has issues: poor readability, mixed language (Chinese-English), and format chaos.
> 
> The role of Cold-start SFT: embedding the `<think>...</think>` format (behavioral prior); providing basic reasoning trajectory examples; narrowing the RL search space; maintaining a baseline of output quality. Without cold-start → GRPO samples are all outputs without a chain of thought → gradient vacuum. Only a few thousand data points are needed, not a large amount of labeling.

> ❓ **Q22: Has RLVR really "learned to reason"? (Answer cautiously)**
> 
> - At least significantly improved verifiable reasoning performance, with some cross-task generalization
> - However, "general reasoning ability" needs to be distinguished: task transfer (cross-task migration), faithfulness (whether the chain of thought truly reflects the reasoning process), search vs compression (whether it is searching or compressing memory)
> - The pretrain quality of the base model determines the upper limit of RL
> 
> Answer framework: "At least significantly improved in verifiable tasks; the pretrain quality of the base model determines the upper limit of RL; generalization of general reasoning ability requires more held-out validation."

> ❓ **Q23: What is overthinking? How to control it?**
> 
> Definition: the model generates excessively long chains of thought that do not improve performance compared to shorter chains, "performing thinking": length increases, accuracy does not improve, Token Efficiency = accuracy improvement / number of tokens ← extremely low.
> 
> **Control during training:** length penalty (reward -= α × len); format reward (restricting the format of the chain of thought); budget-aware reward (setting token budget based on difficulty).
> 
> **Control during inference:** max token limit; difficulty-aware allocation (larger budget for difficult problems); early stop (detecting circular reasoning); stop when PRM deems it sufficiently good.

> ❓ **Q24: What is the difference between token-level reward and sequence-level reward?**
> 
> - Sequence-level (GRPO): each token has the same advantage
> - Token-level (DAPO): introduces token-level loss, length normalization
> - Step-level (VAPO + GAE): fine-grained step-level signals
> - PRM: provides step-level dense feedback, the most fine-grained
> 
> The finer the granularity → the more precise the gradient signal, but the higher the labeling cost.
> ❓ **Q25: What do DPO variants (ORPO/KTO/SimPO/Online DPO) solve respectively?**
>
> - **ORPO**: Eliminates the reference model, merging SFT and alignment (saves ~50% GPU memory).
> - **KTO**: Does not require paired data, suitable for binary feedback (simpler annotation).
> - **SimPO**: Reference-free + built-in length normalization.
> - **Online DPO**: Mitigates distribution shift (continuously samples new data).
>
> Decision table: Only like/dislike data (binary) → KTO; No reference model/save memory → ORPO or SimPO; Small preference gap/unstable training → IPO; Severe distribution shift → Online DPO; General scenario → Standard DPO.

> ❓ **Q26: How is PRM training data constructed?**
>
> Monte Carlo Rollout: Sample N paths from Step k, calculate the final accuracy as the score for that step: $\text{score}(\text{Step}_k) = \text{Number of correct paths} / N$. Multi-model ensemble sampling reduces systematic bias (e.g., Math-Shepherd). Automated, no need for manual step-by-step annotation, prerequisite is that the task has an objective final verification standard.

> ❓ **Q: What is a suitable value for G in GRPO?**
>
> G is typically 8–16. Too small: Group average score is unstable, baseline estimation is inaccurate; Too large: High computational overhead, diminishing returns. In practice, DeepSeek-R1 uses G=8.

> ❓ **Q: Why can't R1 training use GRPO first, then DPO?**
>
> Alignment Tax problem. DPO optimizes for human preference (subjective). Human annotators prefer concise answers, so DPO would shorten the model's chain-of-thought. Should be parallel, not sequential: Train with GRPO + preference signals simultaneously, weighted fusion.

> ❓ **Q: How to diagnose and handle reward collapse during RLHF training?**
>
> **Diagnosis:** Reward rises briefly then plummets; manual inspection of high-reward answers reveals poor quality (e.g., empty but polite) → signal of Reward Hacking.
>
> **Handling:** Increase RM diversity (ensemble multiple RMs); Add rule-based constraints (safety/format hard constraints); Lower learning rate, increase KL penalty; Iteratively update RM (re-label using current model's outputs); Manual spot checks + blacklist mechanism.

> ❓ **Q: What is the cost of Online DPO compared to Offline DPO?**
>
> Requires an additional RM (or human evaluation) to label preferences for newly sampled data. If using RM labeling, introduces RM error; if using human labeling, high cost and slow iteration. Industry typically uses RM auto-labeling + periodic human review.

> ❓ **Q: What is the difference between Per-sample Loss Normalization and ordinary Loss?**
>
> Ordinary mean reduction averages all tokens in the batch equally, causing long samples (high token count) to dominate the gradient. Per-sample normalization normalizes within each sample first, then averages across the batch, giving equal weight to each sample regardless of length.

---

### Systems / Parallelism / Inference Optimization

> ❓ **Q27: What are the differences between ZeRO-1/2/3?**
>
> - **Stage 1**: Shards optimizer states (m and v) → ~4x memory saving, communication volume same as DP.
> - **Stage 2**: Shards optimizer states + gradients → ~8x memory saving, communication volume same as DP.
> - **Stage 3**: Shards optimizer states + gradients + parameters → ~64x memory saving, forward pass requires All-Gather of parameters, highest communication volume.

> ❓ **Q28: Why is Tensor Parallelism placed within a node, while Pipeline Parallelism is across nodes?**
>
> - **Tensor Parallelism (TP)**: Intra-layer parallelism, splits parameter matrices, requires All-Reduce (high communication volume), must use NVLink (~900GB/s) → can only be used between GPUs on the same machine.
> - **Pipeline Parallelism (PP)**: Inter-layer parallelism, splits layers, only requires point-to-point communication between adjacent stages (low communication volume), can tolerate InfiniBand latency across nodes → can be used across machines.
>
> Configuration principle: TP within a node (NVLink), PP across nodes (InfiniBand).

> ❓ **Q29: How to estimate GPU memory for a 72B model?**
>
> Complete formula:
>
> - Parameters (BF16): $70 \times 2 = 140\text{GB}$
> - Gradients (BF16): $70 \times 2 = 140\text{GB}$
> - Adam m (FP32): $70 \times 4 = 280\text{GB}$
> - Adam v (FP32): $70 \times 4 = 280\text{GB}$
> - Subtotal: 840GB
>
> Simplified rule of thumb: Parameter count (B) × 12 = Training memory (GB) → 70B × 12 = 840GB, requires ~11 A100 GPUs, but in practice, adding activations requires 16-32 GPUs. Activation memory depends on batch size and seq_len, calculated separately; KV Cache (inference): $2 \times L \times B \times S \times n_{\text{kv}} \times d_{\text{head}} \times 2$.

> ❓ **Q30: What is the difference between BF16 and FP16?**
>
> - **BF16**: 8-bit exponent (same dynamic range as FP32) + 7-bit mantissa (lower precision), almost no underflow → no Loss Scaling needed → default choice for LLM training.
> - **FP16**: 5-bit exponent (small dynamic range) + 10-bit mantissa (higher precision), prone to underflow → must use Loss Scaling → can be used for inference, risky for training.

> ❓ **Q31: Why is FlashAttention fast?**
>
> The core is not mathematical change, but being IO-aware. Bottleneck of standard Attention: HBM read/write speed (2TB/s) vs SRAM (19TB/s), each step requires writing the N×N attention matrix back to HBM.
>
> FlashAttention: Tiling + Kernel Fusion, completes all computation in SRAM, writes back to HBM only at the end, saves >10x HBM read/write, speedup 2~10x.
>
> FA3 (H100-specific): FP8 computation + TMA asynchronous + interleaved scheduling, H100 utilization 35% → 75%.

> ❓ **Q32: What is the principle of vLLM's PagedAttention?**
>
> Traditional KV Cache: Pre-allocates memory for the maximum possible length → significant memory fragmentation (wastes 60-80%).
>
> PagedAttention (inspired by OS virtual memory paging): KV Cache split into fixed-size blocks (e.g., 16 tokens), Block Table records logical block → physical block mapping, supports non-contiguous memory allocation, waste rate reduced to <4%, combined with Continuous Batching, throughput increases 5-10x.
> ❓ **Q33: What is the principle of Speculative Decoding? Why doesn't it affect output quality?**
> 
> A small Draft model generates K candidate tokens (q distribution), and a large Target model verifies K positions in parallel in one forward pass (p distribution).
> 
> Accept/reject mechanism: $\text{accept} = \min(1, p(x)/q(x))$, and after rejection, sample from the corrected distribution: $p_{\text{corrected}}(x) = \text{normalize}(\max(0, p(x) - q(x)))$.
> 
> Mathematical proof: The entire process is equivalent to the Target model's autoregressive decoding, which does not affect output quality at all (zero precision loss), and it improves speed: when the acceptance rate is 80%, the speedup is approximately 2-3x.

> ❓ **Q34: Why is KV Cache important? Why is PD separation popular?**
> 
> KV Cache: The decoding phase is memory-bound, and not caching KV → recalculating historical tokens at each step → extremely wasteful.
> 
> PD separation (popular reasons): Prefill is compute-bound (parallel processing of the entire prompt) vs Decode is memory-bound (generating 1 token per step), and mixing them together interferes with each other, reducing efficiency for both. After separation: Prefill uses powerful GPUs, Decode uses GPUs with high bandwidth → cost reduction + efficiency improvement.

> ❓ **Q35: How to prevent MoE Routing Collapse?**
> 
> The router occasionally biases towards a few experts → positive feedback → many experts are idle.
> 
> - **Auxiliary Load Balancing Loss**: $\mathcal{L}_{\text{balance}} = N \times \sum(f_i \times P_i)$, forcing uniform distribution, but it interferes with the main loss.
> - **DeepSeek-V3 Auxiliary-Loss-Free**: dynamically adjust per-expert bias terms, which do not participate in gradient updates and do not interfere with language learning, making it more elegant and effective.

> ❓ **Q36: How to choose the r value for LoRA?**
> 
> The more complex the task and the greater the domain difference, the larger the r value. General rule: r=8 for dialogue/general tasks, r=16~32 for code/document understanding, and r=64 for highly specialized domains. In practice, conducting an ablation study is the most reliable method.

> ❓ **Q: How many epochs are appropriate for SFT training?**
> 
> Empirical rule: the larger the dataset, the fewer epochs needed. For datasets with over 100,000 entries, 1-2 epochs are usually sufficient. More than 2 epochs can lead to Format Overfitting (overfitting to the format). Monitor benchmarks and format diversity, not just val loss.

> ❓ **Q: When should LoRA weights be merged, and when should they not be?**
> 
> Single task for inference speed → merge (zero overhead); multiple tasks sharing a base model → do not merge (Multi-LoRA Switch, saves VRAM); A/B testing different versions → do not merge (flexible switching).

---

### Agent / Multimodal / System Design

> ❓ **Q37: What is the underlying mechanism of Function Calling?**
> 
> The model is still generating tokens, but the output tokens happen to be in JSON format.
> 
> Complete process: the model outputs structured text that conforms to the schema → the parser/orchestrator converts it into a real API call → the result is fed back into the context (tool_result) → the model continues generating (possibly calling more tools) → error handling (how to handle errors returned by tools).
> 
> Essence: the model is still generating tokens, but the tokens conform to a JSON schema. MCP standardizes this interface format, allowing different tools to be called using the same method. Training requires: constructing specialized function calling SFT data, including the complete trajectory of tool definitions → calls → results → continuation.

> ❓ **Q38: How to design the reward for an Agent?**
> 
> Hierarchical design:
> 
> - Level 1 Format Compliance: whether the JSON schema for tool calls is correct → hard requirement
> - Level 2 Execution Connectivity: whether the tools are actually executed successfully → basic requirement
> - Level 3 Correctness: whether the final answer is correct → most important (greatest weight)
> - Level 4 Efficiency: whether the fewest steps are used → OTC-GRPO
> 
> Credit Assignment: estimate the contribution of each step using Monte Carlo Rollout, $\text{score}(\text{Step}_k) = \text{success rate after rolling out from this step}$.

> ❓ **Q39: How to evaluate an Agent rather than a chatbot?**
> 
> Core metrics: Task Success Rate (most important), Tool Call Accuracy, Steps to Completion (fewer is better), Recovery Ability, Planning Quality (LLM-as-Judge).
> 
> Evaluation framework: τ²-Bench (real scenarios in e-commerce/aviation customer service), AgentBench (multi-domain comprehensive), SWE-Bench (code repair).
> 
> Evaluation method: offline benchmark + sandbox environment + limited online canary.

> ❓ **Q40: Design an RLHF training system.**
> 
> Data side: prompt queue + human preference annotations; model side: three stages of SFT → RM → PPO/DPO.
> 
> Distributed architecture: Actor (in training) + Reference (frozen) + RM (frozen) + Critic (in training), with memory scheduling for 4 models (usually cannot all be on GPU at the same time). Solution: asynchronous RL (separate deployment of Actor and RM).
> 
> Evaluation metrics: automatic (reward curve, KL divergence, clipfrac, entropy) + manual (Win Rate blind testing of new and old models). Iteration strategy: online sampling → filtering → training → evaluation → loop (data flywheel closed loop).

> ❓ **Q41: Design a Reasoning Model training pipeline (R1/o1 style).**
> 
> 1. Cold-start SFT (implanting CoT format)
> 2. Build the verifier/reward stack (objective verifiers for math/code)
> 3. On-policy reasoning RL (GRPO/DAPO/REINFORCE++), with dynamic difficulty sampling to avoid gradient vacuum
> 4. Online eval + private set + shadow traffic, continuous monitoring to prevent benchmark contamination
> 5. Token cost/overthinking control (length penalty + budget-aware reward)
> 6. Data flywheel: use a stronger model to generate better CoT data → re-SFT → continue RL
> ❓ **Q42: Designing an Agent Scenario Reward System (Multi-step Tool-use).**
> 
> Core Challenge: Credit Assignment (Which step led to the final failure?).
> 
> Solution: Monte Carlo step evaluation, $\text{step_value} = \text{success_rate}(\text{after_step}_k) - \text{success_rate}(\text{before_step}_k)$, only steps that truly advance the task have a positive advantage.
> 
> Hierarchical Rewards: Format compliance → Execution connectivity → Correctness → Efficiency; OTC-GRPO efficiency penalty: reward -= λ × extra_tool_calls.

> ❓ **Q43: How to Diagnose Model Degradation in Production?**
> 
> - **Signal 1 Reward Hacking**: The reward metric is very high, but user satisfaction decreases → Manually inspect high-reward samples to identify abnormal patterns.
> - **Signal 2 RM Over-optimization**: Model outputs become increasingly formulaic and sycophantic → Regularly update the RM.
> - **Signal 3 Specific Capability Degradation**: Use slice evaluation to pinpoint specific scenarios.
> 
> Evaluation Pipeline: Automated eval (run automatically after each training round) + Manual inspection (weekly) + Online A/B testing (compare new and old models with real user behavior).

> ❓ **Q44: What Bottlenecks Does Long Text RLHF Face?**
> 
> - **Bottleneck 1 O(N²) Memory Explosion**: 4 models × long context × attention matrix. Solution: Sequence Parallel + Ring Attention.
> - **Bottleneck 2 RM "Lost in the Middle"**: The RM pays insufficient attention to the middle part of long texts, leading to inaccurate evaluation. Solution: Chunk-level RM sliding window evaluation, divide the long text into chunks and evaluate each, then combine the results with weighted averaging.
> - **Bottleneck 3 Sparse Rewards**: Reward signals are sparser in long texts. Solution: Mix short and long text training, step-level PRM provides dense feedback.

> ❓ **Q45: Design the Post-Training Process for a Medical Domain Large Model.**
> 
> 1. Define capability goals (diagnosis/consultation/documentation/retrieval).
> 2. Data preparation (high-quality Q&A annotated by doctors + synthesis based on medical knowledge bases + medical rule verification).
> 3. SFT (medical instruction fine-tuning).
> 4. Safety preference optimization (must absolutely avoid incorrect diagnoses).
> 5. Agent/tool optimization (retrieval-augmented generation, drug database calls).
> 6. Evaluation (correctness/safety/hallucination/citation/tool success).
> 7. Gradual rollout (first internal testing by specialist doctors, then expand).

> ❓ **Q46: What New Ideas for Post-Training Llama 4?**
> 
> Lightweight SFT → Online RL → Lightweight DPO.
> 
> Key Findings: Heavy SFT and DPO overly constrain the RL exploration space, locking the model into a state where RL finds it difficult to break through.
> 
> Solution: Use a small amount of high-quality data for SFT (instead of large amounts of data) to leave enough exploration space for RL; perform lightweight DPO (avoid overfitting to preference data); remove >50% easy data (simple data makes the model lazy).

> ❓ **Q47: What Makes Qwen3's Training Paradigm Unique?**
> 
> - Unified Thinking/Non-thinking modes (one model with two modes, switched using a special token).
> - Controllable Thinking Depth (user specifies the maximum number of thinking tokens).
> - GRPO for RL training (verifiable tasks).
> - Safety RL (hybrid reward = safety + usefulness, avoiding the Alignment Tax).
> - REINFORCE++ instead of GRPO (simpler, more cost-effective, and more stable in large-scale training).
> 
> Interview Highlight: "Qwen3 resolves the dilemma of 'expensive thinking models and weak ordinary models' by using a unified model to meet the needs of different scenarios."

> ❓ **Q48: Differences in Interview Styles at ByteDance/Tencent/Alibaba?**
> 
> - **ByteDance (Douban/Seed)**: Start with the scenario → Then discuss the algorithm → Finally, discuss the system and metrics; Will ask follow-up questions on: data flywheel, verifier design, token cost control; Keywords: DAPO, veRL, Agent/MCP, evaluation system.
> - **Tencent (Hunyuan/Yuanbao)**: Start with formula definitions → Then discuss parallelism/ memory → Then discuss inference performance; Will ask follow-up questions on: Loss derivation, parallel configuration, memory calculation; Keywords: 3D parallelism, ZeRO/FSDP, FlashAttention, MoE.
> - **Alibaba (Qwen/Tongyi)**: Start with a unified abstraction → Then expand to agents/thinking/frameworks; Will ask follow-up questions on: unified thinking/non-thinking, data flywheel, evaluation tools; Keywords: Qwen3, GSPO, ROLL, Qwen-Agent/MCP.

> ❓ **Q49: How to Design KL Penalty in GRPO Using PyTorch?**
> 
> Do not directly subtract KL from the reward (this would destroy the statistical meaning of advantage normalization).
> 
> Correct Approach:
> 
> ```python
> # Step 1: Normalize the group using pure rewards
> advantages = (rewards - mean) / std
> # Step 2: Calculate the surrogate policy loss
> L_policy = min(ratio × A, clip(ratio) × A)
> # Step 3: Use token-level KL approximation penalty as an independent additional loss
> kl_penalty = exp(log_p - ref_log_p) - (log_p - ref_log_p) - 1
> L_kl = β × kl_penalty.mean()
> # Step 4: Total loss
> L = L_policy + L_kl
> ```
> 
> This way, KL does not contaminate the statistical properties of the advantage.

> ❓ **Q50: If the Interviewer Asks "What Is the Biggest Shortcoming of Your Notes"?**
> 
> Standard Answer: "The main algorithms (SFT/PPO/DPO/GRPO) are relatively complete, and I am currently working on three areas of industrial capability: the first is distributed training and inference systems (engineering details of ZeRO/FSDP/Megatron/vLLM); the second is evaluation and anti-pollution systems (private benchmark construction, data flywheel design); the third is Agent/multimodal deployment (Tool-use RL, MCP protocol, VLM alignment). These three areas are key to bridging the gap from 'understanding algorithms' to 'designing systems'."
> 
> Do not say: "The foundation is not solid" (too vague), "Math skills are poor" (do not expose real weaknesses), "I don't know anything" (excessive modesty).

---

### Gap Analysis Supplementary Q&A

> ❓ **Q: How to Balance Test-Time Compute and Training-Time Compute?**
> 
> For inference-intensive tasks (math/code), increasing compute during inference is often more efficient than proportionally increasing compute during training. However, for knowledge-intensive tasks (fact-based Q&A), additional thinking during inference helps little, and a larger training corpus is still needed.

> ❓ **Q: How to Set N (Number of Samples) in MCTS?**
> 
> Step-level MCTS typically samples 4~8 candidates per step. Too few: insufficient search, easily trapped in local optima; Too many: exponentially increasing computational cost, diminishing returns. In practice, determine through ablation studies, usually 4 is sufficient.
> ❓ **Q: How is the Trim threshold for TIES-Merging determined?**
> 
> Typically, the top-k% parameters with the largest absolute values in each Task Vector are retained (k=20~50). Being too aggressive (small k) can lead to the loss of effective signals; being too conservative (large k) can introduce too much noise. This is also determined through ablation on the validation set.

> ❓ **Q: How can systematic bias in preference data generated by RLAIF be detected?**
> 
> Three methods: (1) Manual sampling and review, to statistically measure the consistency of annotations; (2) Comparing the distribution differences between RLAIF data and a small amount of human-labeled data; (3) Testing the accuracy of RLAIF's judgments on tasks with standard answers.

> ❓ **Q: What are the essential advantages of Model Merging over continual fine-tuning?**
> 
> Continual fine-tuning (Continual Learning) has the problem of catastrophic forgetting—learning new tasks can cause the model to forget old tasks. Model Merging directly overlays in the parameter space, theoretically eliminating the issue of forgetting. However, Merging can have interference effects, while continual fine-tuning has forgetting issues. In practice, the best results are often achieved by combining both (lightweight fine-tuning after Merging).

> ❓ **Q: What is the most fundamental difference between Tool-use RL and conventional GRPO?**
> 
> The source of the reward signal is different. In conventional GRPO, the reward comes from objective verification of mathematics or code, which is single-step. In Tool-use RL, the reward comes from the final result of multiple tool invocations, which is sequence-level and involves the Credit Assignment problem.

> ❓ **Q: What is the greatest challenge in Multi-Agent RL compared to Single-Agent RL?**
> 
> Non-stationarity (non-stationary environment). When multiple Agents are trained simultaneously, for each Agent, the other Agents are part of the "environment," but this "environment" is constantly changing, which violates the convergence assumptions of RL. Solutions include CTDE (Centralized Training Decentralized Execution) or alternating training.

> ❓ **Q: Why is the training cost of Memory RL higher than that of Tool-use RL?**
> 
> The reward delay is longer. In Tool-use RL, the reward can be calculated at the end of a single task. In Memory RL, the reward can only be evaluated when "the written memory is used," which may span multiple tasks and require longer training episodes.

> ❓ **Q: What practical impact does MCP have on Agent training?**
> 
> It unifies the Reward design for tool invocations. Without MCP, 100 tools would require 100 different formats of training data. With MCP, the Reward signal is unified, and new tools incur zero additional training cost, significantly reducing the data requirements for Tool-use RL.

---

### Interview Preparation: Standard Answers to Frequent Follow-up Questions

> ❓ **Q: Why is pollution during the RL phase more severe than data pollution during training?**
> 
> Data pollution is often "passive exposure to questions," whereas RL pollution involves "actively optimizing for the benchmark." The gradients directly push the model towards this test set, leading to more severe and harder-to-detect inflated scores.

> ❓ **Q: How does a mature team decide whether a model can be deployed?**
> 
> It's not just about the offline benchmark ranking. At least the following should be considered: offline public set + private/live eval + safety evaluation + shadow/canary/A/B testing. The version that truly goes live is the "most stable in real traffic," not the "most impressive on the leaderboard."

> ❓ **Q: Why is `tool_result` often masked?**
> 
> Because `tool_result` is the return value from the environment, not something the model should learn to "generate." If a loss is applied to it, the model can easily learn to forge environment results or treat external tool returns as part of its language modeling. A more reasonable goal is typically: learning to generate `tool_call`, understanding `tool_result`, but not reproducing `tool_result`.

> ❓ **Q: What are the most common pitfalls with chat templates and tokenizers?**
> 
> The most common pitfalls are: special tokens not being properly registered, inconsistent BOS/EOS handling, inconsistent templates between HF and serving sides, and inconsistent assistant prefixes. These issues, if present, can cause the model to learn incorrect role boundaries and stopping behaviors. Therefore, chat templates are fundamentally not a UI layer issue but a problem of defining the training distribution.

> ❓ **Q: Why is the reward no longer a single RM in 2025-2026?**
> 
> Because different tasks require different sources of supervision. Open-ended tasks rely more on judge/rubric/pairwise RM, verifiable tasks rely more on verifier/executor, and long-chain reasoning and agent tasks require ORM/PRM for different levels of evaluation. Thus, today's reward is more like a combination stack rather than a single RM network.

> ❓ **Q: How should ORM and PRM be combined?**
> 
> ORM is better suited for result anchoring, being stable, cost-effective, and easy to service. PRM is more suitable for process credit assignment, especially in long-chain reasoning and agent tasks. The truly industrial approach is typically a combination of verifier/ORM/PRM, rather than an either/or choice.

> ❓ **Q: Why is rollout often more expensive than the trainer?**
> 
> Because rollout essentially involves large-scale, high-throughput generation, especially in long CoT, tool-use, and multi-turn agent scenarios, where sampling costs can dominate the total training time. While the trainer performs backpropagation, it may not be more time-consuming than massive rollouts. Therefore, many RL platforms first optimize the rollout engine rather than the loss itself.

> ❓ **Q: Why do stale samples cause RL training to drift?**
> 
> Because these samples are generated by old policies, but you are updating with new policies. Once the policy drifts too much, the importance ratio, KL, and advantage statistics become distorted. Thus, async RL can increase throughput, but it must control freshness; otherwise, it will be "fast but drifting."

> ❓ **Q: What do OpenRLHF and veRL most resemble?**
> 
> OpenRLHF is more like a high-performance RLHF training framework based on Ray + vLLM, emphasizing the orchestration of actor/reward/reference/critic and async agentic RL. veRL is more like a unified RL platform, emphasizing HybridFlow, FSDP/FSDP2/Megatron backends, vLLM/SGLang rollouts, and large model-level placement and resource mapping. Both are not just "able to run PPO" but are addressing platform-level training issues.

> ❓ **Q: Why is DPO training stable, but not necessarily suitable for reasoning/agent mainlines?**
> 
> Because DPO is essentially offline preference alignment, suitable for stably correcting style and behavior boundaries. However, tasks like reasoning, tool-use, and trajectory often require online exploration, environmental feedback, and verifiable rewards. Therefore, DPO is well-suited as an alignment foundation but may not be sufficient to handle the main training objectives for reasoning/agent tasks.

> ❓ **Q: What problem does dynamic beta alleviate?**
> 
> It alleviates the problem of "a fixed beta applying uniformly to all samples." High-confidence samples can have relaxed constraints and learn more, while ambiguous, abnormal, or potentially mislabeled samples should be more conservative. Thus, the essence of dynamic beta is to allow different quality samples to use different distribution shift intensities.
> ❓ **Q: Why are sequence-level updates more important in 2025-2026?**
> 
> Because in long CoT and MoE scenarios, token-level ratio noise is very high, and the instability of individual tokens can be amplified. Sequence-level updates are closer to the semantics of "the quality of the entire response" and are more suitable for long chains and multi-expert collaboration. The essence of GSPO lies here.

> ❓ **Q: Why can't the four stages of Qwen3 do without fusion?**
> 
> Because the first two stages mainly pull out the think mode, but they do not yet solve the coexistence problem of think / no-think. Without fusion, the two modes can easily contaminate each other, leading to reasoning leakage, inconsistent styles, and even failure of inference budget control. The fusion stage essentially integrates the explored reasoning capabilities into a unified deployable strategy.

> ❓ **Q: Why is Agent training not just function calling?**
> 
> Function calling only answers whether the model can generate a structured call. Agent training is truly concerned with: when to call, which one to call, how to fill parameters, how to utilize results, how to recover from failures, and whether the entire trajectory is efficient and safe. Therefore, the core of Agent training is long-chain decision-making and environment interaction, not JSON generation.

> ❓ **Q: Why are tool safety and text safety not the same thing?**
> 
> Text safety mainly prevents the model from "saying the wrong thing"; tool safety prevents the model from "doing the wrong thing," including high-privilege operations, destructive actions, incorrect parameter filling, and prompt injection via tool results. Therefore, tool safety must include system constraints such as sandboxing, permissions, auditing, and secondary confirmation.

> ❓ **Q: Why is vLLM not just a kernel, and when is SGLang more convenient?**
> 
> The core value of vLLM lies in the high-throughput inference system composed of `PagedAttention + Continuous Batching + Prefix Cache + Chunked Prefill`. SGLang, on the other hand, emphasizes structured generation and procedural control flow, making it suitable for complex agent / tool / structured generation scenarios. When pure serving throughput is a priority, vLLM is often considered, but for complex agent orchestration, SGLang is more likely to come to mind.

> ❓ **Q: Why does DeepSeek-V3 emphasize auxiliary-loss-free?**
> 
> Because traditional auxiliary losses can directly conflict with the language modeling objective, potentially balancing the load but reducing model performance. The key to auxiliary-loss-free is dynamic adjustment through router bias or statistical items, without directly incorporating the load balancing goal into the main loss. This decouples "load balancing" from "language learning," making it more suitable for large-scale MoE.

> ❓ **Q: Why are long context and memory not the same thing, and where is the boundary?**
> 
> Long context addresses "how far can the current window see"; memory systems address "information storage and retrieval across sessions, tasks, and over long periods." The former is a context capacity issue, while the latter is a state management issue, and they should not be conflated.

---

### High-Frequency Evaluation Follow-Up Questions

> ❓ **Q: Is a translation with a high BLEU score always better?**
> 
> No. BLEU only looks at literal n-gram overlap and does not consider semantics. "非常精彩" (very excellent) and "十分出色" (extremely outstanding) have a low BLEU score but are semantically identical. Additionally, BLEU encourages shorter responses (higher overlap rates) and systematically underestimates smooth, longer translations. Machine translation evaluation has now shifted towards BERTScore and human evaluation.

> ❓ **Q: How can position bias in LLM-as-Judge be addressed?**
> 
> Conduct two evaluations: in the first, A is presented before B; in the second, B is presented before A. Only if both results are consistent (selecting the same one) is it considered valid; if the results differ, it is considered a tie. This approach can eliminate the impact of position bias.

> ❓ **Q: Why should a private benchmark be updated by 30% each quarter?**
> 
> To prevent internal leaks and overfitting. If the questions remain unchanged for a long time, the model may gradually "learn" these questions through repeated evaluations during training. Updating 30% keeps the benchmark fresh, while retaining 70% maintains historical comparability, allowing you to track capability changes between versions.

> ❓ **Q: What is the Elo system in Chatbot Arena?**
> 
> It is a rating system derived from international chess. After each match: the score increases if the model wins (more points for beating a stronger opponent), and decreases if the model loses (more points lost to a weaker opponent). The final Elo score reflects the model's true overall capability. Compared to simply tallying win rates, the Elo system considers the strength of opponents, making it more fair.

---

## 17.3 Quick Code Reference and Memory Calculation

### Core Functions: At Least to Pseudocode Level

| Function | Keywords | Interview Focus |
|---|---|---|
| `pairwise_rm_loss` | `reward_chosen - reward_rejected`, `-log(sigmoid(...))` | Why BT only cares about relative score differences, not absolute reward values |
| `ppo_clip_loss` | `ratio = exp(new_logp - old_logp)`, `min(surr1, surr2)` | Why clip is "limiting the update step size," not directly limiting parameter differences |
| `compute_gae` | `delta_t = r_t + gamma * V_{t+1} - V_t` | GAE uses an exponentially decaying method to accumulate TD error, not simple reward-to-go |
| `dpo_loss` | `beta * ((pi_c - ref_c) - (pi_r - ref_r))` | Why it implicitly corresponds to an optimal reward model |
| `grpo_loss` | group reward, group mean, normalized advantage | Why it replaces the Critic with an intra-group baseline |
| `lora_forward` | `W x + BAx` | Why `B=0` initialization ensures that the original model output is not disrupted at the start of training |
| `kv_cache_estimator` | `2 * L * B * S * n_kv_heads * d_head * bytes` | Why GQA significantly reduces KV cache |

---

### First Layer: Core Loss Functions

```python
def pairwise_rm_loss(reward_chosen, reward_rejected):
    margin = reward_chosen - reward_rejected
    return -torch.log(torch.sigmoid(margin)).mean()


def ppo_clip_loss(new_logp, old_logp, advantage, eps=0.2):
    ratio = torch.exp(new_logp - old_logp)
    surr1 = ratio * advantage
    surr2 = torch.clamp(ratio, 1 - eps, 1 + eps) * advantage
    return -torch.min(surr1, surr2).mean()


def dpo_loss(pi_c, pi_r, ref_c, ref_r, beta=0.1):
    logits = beta * ((pi_c - ref_c) - (pi_r - ref_r))
    return -torch.nn.functional.logsigmoid(logits).mean()
```
---

### Second Layer: Recursion and Linear Algebra Modules

```python
def compute_gae(rewards, values, gamma=0.99, lam=0.95):
    advantages = torch.zeros_like(rewards)
    gae = 0.0
    for t in reversed(range(len(rewards))):
        next_value = values[t + 1] if t + 1 < len(values) else 0.0
        delta = rewards[t] + gamma * next_value - values[t]
        gae = delta + gamma * lam * gae
        advantages[t] = gae
    return advantages


def lora_forward(x, W, A, B, alpha, r):
    base = x @ W
    delta = (x @ A @ B) * (alpha / r)
    return base + delta
```

`compute_gae`: This demonstrates your true understanding of how the advantage is recursively derived from rewards and values; `lora_forward`: This shows that you not only know the term "low-rank decomposition," but also understand its specific form in the forward pass.

---

### Third Layer: GRPO / DAPO and MHA

```python
def grpo_loss(logp, old_logp, rewards, group_size, eps=0.2):
    rewards = rewards.view(-1, group_size)
    mean = rewards.mean(dim=1, keepdim=True)
    std = rewards.std(dim=1, keepdim=True) + 1e-6
    adv = ((rewards - mean) / std).reshape(-1)

    ratio = torch.exp(logp - old_logp)
    surr1 = ratio * adv
    surr2 = torch.clamp(ratio, 1 - eps, 1 + eps) * adv
    return -torch.min(surr1, surr2).mean()


def mha_forward(x, Wq, Wk, Wv, Wo, num_heads):
    B, T, D = x.shape
    H = num_heads
    Dh = D // H
    q = (x @ Wq).view(B, T, H, Dh).transpose(1, 2)
    k = (x @ Wk).view(B, T, H, Dh).transpose(1, 2)
    v = (x @ Wv).view(B, T, H, Dh).transpose(1, 2)
    att = (q @ k.transpose(-2, -1)) / (Dh ** 0.5)
    att = torch.softmax(att, dim=-1)
    out = (att @ v).transpose(1, 2).reshape(B, T, D)
    return out @ Wo
```

---

### Fourth Layer: RoPE, KV Cache, GRPO+KL, DAPO

```python
def rope_apply(x, cos, sin):
    x_even = x[..., 0::2]
    x_odd = x[..., 1::2]
    out_even = x_even * cos - x_odd * sin
    out_odd = x_even * sin + x_odd * cos
    out = torch.empty_like(x)
    out[..., 0::2] = out_even
    out[..., 1::2] = out_odd
    return out


def kv_cache_estimator(n_layers, batch_size, seq_len, n_kv_heads, d_head, dtype_bytes=2):
    total = 2 * n_layers * batch_size * seq_len * n_kv_heads * d_head * dtype_bytes
    return total / (1024 ** 3)


def grpo_loss(logp, old_logp, rewards, group_size, eps=0.2, kl_coef=0.0, ref_logp=None):
    rewards = rewards.view(-1, group_size)
    mean = rewards.mean(dim=1, keepdim=True)
    std = rewards.std(dim=1, keepdim=True) + 1e-6
    adv = ((rewards - mean) / std).reshape(-1)

    ratio = torch.exp(logp - old_logp)
    surr1 = ratio * adv
    surr2 = torch.clamp(ratio, 1 - eps, 1 + eps) * adv
    loss = -torch.min(surr1, surr2).mean()

    if ref_logp is not None and kl_coef > 0:
        kl = torch.exp(logp - ref_logp) - (logp - ref_logp) - 1
        loss = loss + kl_coef * kl.mean()
    return loss


def dapo_token_loss(logp, old_logp, token_adv, eps_low=0.2, eps_high=0.28):
    ratio = torch.exp(logp - old_logp)
    clipped = torch.where(
        token_adv >= 0,
        torch.clamp(ratio, 1 - eps_low, 1 + eps_high),
        torch.clamp(ratio, 1 - eps_low, 1 + eps_low),
    )
    return -torch.min(ratio * token_adv, clipped * token_adv).mean()
```
`rope_apply`: Proves you truly understand how position encoding is implemented in tensor rotation; `kv_cache_estimator`: Allows you to quickly explain "why decode is memory-bound" in system questions; `grpo_loss` demonstrates that you know how group reward, intra-group baseline, ratio, clip, and optional KL are integrated; `dapo_token_loss` shows that you understand the key aspect of DAPO is not just "another name," but token-level advantage and asymmetric clipping.

---

### Attention / Position Encoding / Inference System

**Minimal MHA Implementation:** `QKV projection → reshape heads → score → mask → softmax → weighted V → merge heads`, Interview Focus: Dimension changes must be clearly explained.

**Minimal RoPE Implementation:** Treat even/odd dimensions as a 2D plane, rotate based on position angles, Interview Focus: Why it naturally supports relative position information.

**Prefix Cache / KV Cache Estimation:** Interview Focus: Distinguish between "reducing redundant computation" and "occupying more VRAM."

**Most Practical Practice Order:**

1. First, be able to recite formulas and tensor dimensions
2. Then, be able to write Python pseudocode without referring to materials
3. Finally, practice the PyTorch version and boundary conditions

**A Practical Suggestion:** In interviews, what truly sets you apart is not writing code that runs, but being able to explain as you write: what each tensor represents, why it is written that way, and where numerical instability is most likely to occur.

---

### VRAM Calculation Template and Typical Metrics

**Three Most Common Formulas:**

- Training Static VRAM: `params + grads + optimizer states`
- KV Cache: $2 \times L \times B \times S \times n_{\text{kv_heads}} \times d_{\text{head}} \times \text{bytes}$
- LoRA / QLoRA: `base weights + adapter weights + optimizer states`

**20 Typical Metrics:**

- Full fine-tuning of 72B BF16 / Full fine-tuning of 13B BF16 / 32B ZeRO-3 / 72B QLoRA / 70B KV cache / KV savings before and after GQA / Static VRAM for four models in PPO / Static VRAM for three models in GRPO / Layer slicing with TP=4 / Layer splitting with PP=4 / Expert parameter distribution under EP / VRAM for long prompts during prefill / KV growth when decode batch size increases / Weight differences between INT4 and BF16 / FP8 weights and activations / Benefits of prefix cache reuse / Impact of chunked prefill on TTFT / Resident VRAM for multiple LoRA / Cost of reward model serving / Comparison of rollout and trainer resource usage.

**Most Common Hand Calculation Example (Full fine-tuning of 72B):**

$$\text{Parameters (BF16)}: 72 \times 2 = 144\text{GB}$$ $$\text{Gradients (BF16)}: 72 \times 2 = 144\text{GB}$$ $$\text{Adam } m\text{ (FP32)}: 72 \times 4 = 288\text{GB}$$ $$\text{Adam } v\text{ (FP32)}: 72 \times 4 = 288\text{GB}$$ $$\text{Static Total}: 864\text{GB}$$

After adding activations, buffers, and fragmentation, it's clear that 8 cards with 80GB each are insufficient. Hand calculation is not about memorizing numbers, but breaking down the components.

**RLHF / GRPO VRAM Metrics:**

- PPO often requires `policy + ref + reward + critic`
- GRPO often requires `policy + ref + reward`

Under the same parameter scale, GRPO naturally saves a complete set of critic VRAM and training costs.

**More Stable Interview Statement:** "I will first report the lower bound of static VRAM, then supplement the upper bound of activations, communication buffers, and fragmentation, and finally explain whether the rollout cost is the main bottleneck."

**Decode Side Hand Calculation Example:**

If $L=80$, $B=16$, $S=4096$, $n_{\text{kv_heads}}=8$, $d_{\text{head}}=128$, $\text{bytes}=2$:

$$KV \approx 2 \times 80 \times 16 \times 4096 \times 8 \times 128 \times 2$$

The magnitude will fall into several GB to a dozen GB, which is very suitable for explaining: why decode is often memory-bound; why GQA, PagedAttention, and prefix caching are valuable.

**Wall-clock Oral Calculation Template:**

If on average each round requires rolling out 10k prompts, each prompt generates 1k tokens, and the total throughput of the rollout engine is 200k tok/s:

$$\text{Rollout Time} = \frac{10^4 \times 10^3}{2 \times 10^5} \approx 50\text{s}$$

This doesn't include the verifier, reward, parameter updates, and eval gate.

**More Complete RLHF Platform Estimation Example:**

Assumption: 20k prompts/round, each prompt averages 800 rollout tokens, rollout throughput is 250k tok/s, reward/verifier takes 40s/round, trainer updates and eval take 30s/round:

$$\text{Rollout Time} \approx \frac{2 \times 10^4 \times 800}{2.5 \times 10^5} \approx 64\text{s}$$

$$\text{Total Time per Round} \approx 64 + 40 + 30 \approx 134\text{s}$$

**Interview Conclusion:** In such systems, rollout and verifier are often the main contributors to wall-clock time; the trainer is not necessarily the slowest part.

> 💬 **One-sentence Summary**: VRAM hand calculation determines "whether it fits," while wall-clock hand calculation determines "whether it's worth running."

---

## 17.4 Interview Expression: Project Deep Dive and Failure Case Template

### Project Deep Dive Template

A directly narratable project template (Problem → Solution → Data → Reward → Evaluation → Resources → Failure → Rollback):

1. Problem Background
2. Why the Old Solution Was Insufficient
3. Solution Design
4. Data Sources and Filtering
5. Reward / Verifier / Evaluation
6. Resources and Parallelism
7. Result Metrics
8. Failure Cases
9. Gray Release and Rollback

**Embedding "Metrics-Resources-Trade-offs" will make it more like a real project review:**
- How much GPU time did the training take?
- How much wall-clock time did the rollout consume?
- How much did the online latency and cost change?
- Why did you ultimately choose this solution over another that was theoretically better?

---

### Failure Case and Trade-off Expression Templates

**Do not avoid failure cases; learn to express them this way:**

"We initially used Solution A; it performed well on metric X, but had side effects on Y; so we later switched to Solution B and added monitoring/rollback."

**Trade-off expression template:** Not "the best," but "the most suitable under current resources, risks, and business objectives."

**More realistic failure case expression for RL training:**

"At first, we replayed more historical trajectories into the training, which improved the short-term offline score, but the online trace quality dropped significantly. Later, we identified that both stale samples and reward drift were present, so we shortened the replay window and added a freshness filter and high-score sample manual audit. This stabilized the online performance."

**Failure case template for multimodal/Agent:**

"We initially set the reward for the GUI agent almost entirely on the final task success, resulting in the model learning to click randomly and take chances. Later, we broke down the reward into four layers: schema correctness, action success, state progress, and task success, which stabilized the trajectory quality."

**Failure case template for inference training:**

"At first, we increased the number of rollout rounds for long-chain reasoning, which improved the offline AIME score, but the tokens-per-solved metric deteriorated sharply. We later found that overthinking was inflating the benchmark scores, so we added a budget-aware reward and stop reason monitoring, which brought the cost back to an acceptable range."

**More complete trade-off expression sentence:**

"Solution A is theoretically stronger, but the rollout cost and online latency are both too high; Solution B has slightly lower offline scores, but is more monitorable, rollbackable, and carries lower online risk, so we chose B first and continued iterating on high-value slices."

The value of such expressions: They show that you are not just repeating success stories, but have truly made trade-offs, encountered pitfalls, and know how to roll back.

---

## 17.5 Reference Update Anchors (2025-2026 Official Materials)

| Resource | Link |
| --- | --- |
| Qwen GSPO Official Blog | [https://qwenlm.github.io/blog/gspo/](https://qwenlm.github.io/blog/gspo/) |
| DAPO Project Page | [https://dapo-sia.github.io/](https://dapo-sia.github.io/) |
| VAPO Paper | [https://arxiv.org/abs/2504.05118](https://arxiv.org/abs/2504.05118) |
| SGLang Official Repository | [https://github.com/sgl-project/sglang](https://github.com/sgl-project/sglang) |
| Qwen2.5-VL Official Blog | [https://qwenlm.github.io/blog/qwen2.5-vl/](https://qwenlm.github.io/blog/qwen2.5-vl/) |
| Qwen2.5-VL-32B Official Blog | [https://qwenlm.github.io/blog/qwen2.5-vl-32b/](https://qwenlm.github.io/blog/qwen2.5-vl-32b/) |
| Qwen2.5-Math-PRM Official Blog | [https://qwenlm.github.io/blog/qwen2.5-math-prm/](https://qwenlm.github.io/blog/qwen2.5-math-prm/) |
| Qwen2.5-Turbo 1M Context Official Blog | [https://qwenlm.github.io/blog/qwen2.5-turbo/](https://qwenlm.github.io/blog/qwen2.5-turbo/) |
| PyTorch FSDP2 Official Documentation | [https://docs.pytorch.org/docs/2.8/distributed.fsdp.fully_shard.html](https://docs.pytorch.org/docs/2.8/distributed.fsdp.fully_shard.html) |
| TorchTitan Official Repository | [https://github.com/pytorch/torchtitan](https://github.com/pytorch/torchtitan) |
| Qwen3 Official Blog | [https://qwenlm.github.io/blog/qwen3/](https://qwenlm.github.io/blog/qwen3/) |
| DeepSeek-R1 Official Repository | [https://github.com/deepseek-ai/DeepSeek-R1](https://github.com/deepseek-ai/DeepSeek-R1) |
| DeepSeek-V3 Official Repository | [https://github.com/deepseek-ai/DeepSeek-V3](https://github.com/deepseek-ai/DeepSeek-V3) |
| MCP Specification and Change Log | [https://modelcontextprotocol.io/specification/](https://modelcontextprotocol.io/specification/) |
| MCP 2025-03-26 Changelog | [https://modelcontextprotocol.io/specification/2025-03-26/changelog](https://modelcontextprotocol.io/specification/2025-03-26/changelog) |
| MCP 2025-11-25 Changelog | [https://modelcontextprotocol.io/specification/2025-11-25/changelog](https://modelcontextprotocol.io/specification/2025-11-25/changelog) |
| MCP Streamable HTTP Transport | [https://modelcontextprotocol.io/specification/2025-11-25/basic/transports](https://modelcontextprotocol.io/specification/2025-11-25/basic/transports) |
| vLLM Automatic Prefix Caching | [https://docs.vllm.ai/en/latest/design/prefix_caching/](https://docs.vllm.ai/en/latest/design/prefix_caching/) |
| veRL Official Repository | [https://github.com/volcengine/verl](https://github.com/volcengine/verl) |
| OpenRLHF Official Repository | [https://github.com/OpenRLHF/OpenRLHF](https://github.com/OpenRLHF/OpenRLHF) |