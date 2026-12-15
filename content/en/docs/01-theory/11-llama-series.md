---
type: Tutorial
status: Published
level: Intermediate
topic:
  - Foundation Models
  - Model Training
---
# LLaMA Series Comprehensive Deep Notes

> Covers LLaMA1 → LLaMA2 → CodeLlama → LLaMA3 → LLaMA4
> Includes model architecture, training methods, engineering practices, and cutting-edge explorations

---

## Table of Contents

1. [LLaMA1](#1-llama1)
2. [LLaMA2](#2-llama2)
3. [CodeLlama](#3-codellama)
4. [LLaMA3](#4-llama3)
5. [LLaMA4](#5-llama4)
6. [Evolution Overview](#6-evolution-overview)

---

## 1. LLaMA1

> Paper: LLaMA: Open and Efficient Foundation Language Models
> Positioning: An open-source and efficient foundation language model, the current mainstream open-source large models (Dense) are mostly based on the LLaMA architecture

### 1.1 Model Architecture

Compared to GPT, LLaMA1 has made the following four core modifications:

#### Pre-RMSNorm (Layer Normalization)

**Problems with traditional Post-LayerNorm:**
```
Input → Attention/FFN → Output → Then normalize
```
Analogy: Running 100 meters first, then measuring blood pressure—the value fluctuates due to intense exercise.

**Pre-RMSNorm in LLaMA1:**
```
Input → Normalize first → Then do Attention/FFN → Output
```
Analogy: Measure blood pressure first, then let you run—stability from the beginning.

**RMSNorm vs LayerNorm:**

| Comparison Item | LayerNorm | RMSNorm |
|-----------------|-----------|---------|
| Calculation Content | Mean + Variance | Only Variance (RMS) |
| Calculation Volume | Larger | Smaller |
| Implicit Assumption | None | Activation values naturally approach zero mean |

Rationale for removing mean calculation in RMSNorm: In deep networks, weight initialization (Xavier/He) + symmetric activation functions make the intermediate layer outputs naturally fluctuate around 0. Subtracting the mean has almost no additional effect but increases computation.

Formula:
$$y = \frac{x}{\sqrt{\frac{1}{d}\sum_{i=1}^{d}x_i^2 + \epsilon}}$$

---

#### SwiGLU (Activation Function)

**Standard FFN (ReLU):**
```
Output = ReLU(xW₁) · W₂
```
Analogy: A faucet with only an on/off switch, either fully open or completely closed.

**SwiGLU:**
```
Output = (xW₁ · SiLU(xW_gate)) · W₂
```
Analogy: A faucet + a control valve, the gate value determines how much information passes through each dimension.

**Parameter Compensation:** SwiGLU adds a W_gate matrix, and LLaMA compensates by reducing the intermediate dimension of the FFN:

```
Standard FFN:   2 matrices, intermediate dimension 4d
SwiGLU FFN:     3 matrices, intermediate dimension 8d/3 ≈ 2.67d
→ Parameter count is roughly the same
```

---

#### RoPE (Rotary Position Embedding)

**Problems with absolute position encoding:**
Assigning fixed labels to each position, the model is confused when it encounters position 2001 during inference—this position label has never been seen during training.

**Idea behind RoPE:** Instead of assigning labels to positions, encode position information into the rotation angles of vectors.

```
Word vector at position m: Rotate by m·θ degrees
Word vector at position n: Rotate by n·θ degrees

Attention dot product:
Q · K = (Vector rotated by mθ) · (Vector rotated by nθ)
      = Depends only on (m-n)θ  ← Relative distance!
```

**Multi-frequency design (analogous to a clock):**
```
Low dimensions → Small θ → Rotates quickly → Like a second hand → Perceives fine-grained differences at close distances
High dimensions → Large θ → Rotates slowly → Like an hour hand → Perceives coarse-grained differences at long distances
```
Multiple "pointers" stacked together can uniquely represent any position. If all dimensions use the same θ, the rotation resets at 2π, making positions 1 and 1+period indistinguishable to the model.

---

#### BPE Tokenizer

**Core Idea: Merge high-frequency character pairs**
```
Step 1: Count the frequency of adjacent character pairs
Step 2: Merge the highest-frequency character pairs into a new token
Step 3: Repeat until the vocabulary reaches the target size (32K for LLaMA1)
```

**Special Handling in LLaMA1:**

1. **Forced Splitting of Numbers:** All numbers are split into individual number tokens
   ```
   Ordinary BPE: "123456" → ["123", "456"]
   LLaMA1:       "123456" → ["1","2","3","4","5","6"]
   ```
   Reason: If "42" is seen during training and "43" is encountered during inference, the model won't recognize "43" if it is treated as a whole; splitting ensures that "4" and "3" are both recognized.
   Cost: The model needs to implicitly maintain carry state, making mathematical calculations more difficult.

2. **UTF-8 Byte Fallback:** Fallback to byte decomposition for unknown characters
   ```python
   "🔥" → ["<0xF0>","<0x9F>","<0x94>","<0xA5>"]
   ```
   Significance: Without a fallback mechanism, encountering rare characters would result in `<UNK>`, leading to information loss; with fallback, information is fully retained.

---

### 1.2 Training Method

A basic self-supervised learning model, without any form of task-specific fine-tuning.

#### AdamW Optimizer

**Problems with ordinary Adam:** Weight decay is added to the gradient, which is then "diluted" by Adam's adaptive learning rate, resulting in large weights not being effectively penalized.

**AdamW Fix: Decoupled Weight Decay**
```python
# Step 1: Normal Adam gradient update
weight = weight - lr * adam_update(gradient)

# Step 2: Independent weight decay (not scaled by Adam)
weight = weight - lr * λ * weight
```

**Specific Configuration for LLaMA1:**
```python
optimizer = AdamW(
    β1 = 0.9,           # Weight of historical gradient mean (90% history + 10% current)
    β2 = 0.95,          # Weight of historical gradient variance (more stable step size estimation)
    weight_decay = 0.1, # Prevent weights from becoming too large
    grad_clip = 1.0     # Gradient clipping to prevent gradient explosion
)
```

**Necessity of Gradient Clipping:**
```python
if gradient.norm() > 1.0:
    gradient = gradient / gradient.norm()
```
Triggering Scenario: Extreme samples appear in the training data (abnormally formatted code, articles with rare characters), causing the loss to spike and the gradient to explode. Without clipping, parameters would jump out of the reasonable range, leading to subsequent loss becoming NaN and the training process completely failing.

---

#### Cosine Learning Rate Schedule

**Why cosine over linear:**
```
Linear decay: Uniformly decreases, too fast in the early stages, model hasn't explored enough
Cosine decay: Slow in the early stages → Fast in the middle stages → Slow in the later stages, giving the model ample exploration space
```

**Complete Learning Rate Lifecycle:**
```python
def get_lr(step, warmup_steps, total_steps, lr_max, lr_min):
    # Stage 1: Warmup (linear increase)
    if step < warmup_steps:
        return lr_max * (step / warmup_steps)
    # Stage 2: Cosine decay
    progress = (step - warmup_steps) / (total_steps - warmup_steps)
    return lr_min + 0.5 * (lr_max - lr_min) * (1 + cos(π * progress))

# Curve shape:
# lr ↑   /﹨
# |    /   ﹨_
# |   /        ﹨___
# |——warmup——|———cosine decay———→ step
```
**The Role of Warmup:**
At the beginning of training, parameters are randomly initialized, and the gradient direction is unreliable. Using an extremely small learning rate allows the output distributions of each layer to stabilize, after which the learning rate can be gradually increased to take larger steps.

**Different Learning Rates for Different Model Sizes:**
```
7B/13B models: lr_max = 3×10⁻⁴
33B/65B models: lr_max = 1×10⁻⁴
```
Reason: Larger models have more layers, leading to more error accumulation during gradient propagation (multiple layers amplify errors) and more complex parameter coupling. Changing one parameter can trigger a longer chain reaction, and a large learning rate can easily cause the entire network to oscillate.

---

### 1.3 Training Data

Total: 1.4T tokens, all publicly available data, self-supervised learning.

| Dataset | Sampling Ratio | Epochs | Disk Size |
|---------|----------------|--------|-----------|
| CommonCrawl | 67.0% | 1.10 | 3.3 TB |
| C4 | 15.0% | 1.06 | 783 GB |
| Github | 4.5% | 0.64 | 328 GB |
| Wikipedia | 4.5% | 2.45 | 83 GB |
| Books | 4.5% | 2.23 | 85 GB |
| ArXiv | 2.5% | 1.06 | 92 GB |
| StackExchange | 2.0% | 1.03 | 78 GB |

**Why CommonCrawl Accounts for 67% (Rather Than More High-Quality Data):**

1. Data Volume Ceiling: Wikipedia only has 83GB, and repeated training would lead to severe overfitting.
2. Diversity is More Important Than Purity: CommonCrawl covers real-world human language scenarios, making the model "speak human language."
3. The Number of Epochs is the True Quality Weight: Wikipedia is trained for 2.45 epochs, while Github is only trained for 0.64 epochs.

**Insight from Github Data Not Completing a Full Epoch:** Insufficient utilization of code data and lack of synthetic data generation capabilities. LLaMA3 addresses this by expanding code data by 4 times and generating synthetic code.

**Why Code Data Can Improve Logical Reasoning:** Code naturally carries strict causal chains (if→then), explicit step-by-step breakdowns (step1→2→3), and zero-noise logic (right is right, wrong is wrong). After training, the model learns precise reasoning rather than fuzzy reasoning.

---

## 2. LLaMA2

> Paper: Llama 2: Open Foundation and Fine-Tuned Chat Models
> Key Changes: More training data, longer context, GQA, complete RLHF process

### 2.1 Model Architecture Changes

| Change Point | LLaMA1 | LLaMA2 |
|-------------|--------|--------|
| Context Length | 2K | 4K |
| Attention in Large Parameter Models | MHA | GQA |
| FFN Matrix Dimensions | Standard | Expanded (to enhance generalization) |
| Training Data | 1.4T | 2T |

#### GQA (Grouped Query Attention)

**Crisis of KV Cache:**
```
Each new token generated → Needs to read all historical K and V
→ The longer the sequence, the more VRAM the KV Cache occupies
→ 8 heads × sequence length × dimension × precision = VRAM explosion
```

**Comparison of Three Attention Mechanisms:**
```
MHA: 8 Query heads → Correspond to 8 K heads, 8 V heads (most expensive)
GQA: 8 Query heads → Share 2 K heads, 2 V heads (group sharing)
MQA: 8 Query heads → Share 1 K head, 1 V head (most economical but less effective)
```
Analogy: Each waiter in a restaurant has a complete menu (MHA) → A few waiters share one menu (GQA).

**Loss of Capability in GQA:** Loss of the ability of different heads to focus on different K and V.
- Short context, simple semantic tasks: The loss is negligible.
- Long context, tasks requiring simultaneous attention to multiple details (e.g., a 100-page legal contract): The loss is significant.

**KV Cache VRAM Calculation:**
```
VRAM = Layers × Groups × Sequence Length × Dimension × Precision Bytes × 2 (K and V)

LLaMA4 Scout (10 million tokens):
= 64 × 8 × 10,000,000 × 128 × 2 × 2
= 2,621,440,000,000 bytes ≈ 2.4 TB
Requires about 30 H100 cards
```

---

### 2.2 Training Data

Pre-training uses 2T tokens from publicly available sources, which is 1.4 times more than LLaMA1.

Core Philosophy: **"quality is all you need"**
- Initially used public data for SFT, later switched to proprietary annotated data.
- Different data sources and annotation providers significantly impact downstream fine-tuning results.
- Data validation is extremely important.

---

### 2.3 Post-Training Process

The complete process for Llama-2-chat:
```
Pre-training → SFT → Reward Model Training → RLHF (BoN + PPO) → Llama-2-chat
```

#### SFT Stage

**Key Insight: Ten Thousand Samples Are Enough**

Reason:
```
Pre-training Stage: The model has "seen" almost all human knowledge
True Role of SFT: Not to teach knowledge, but to teach "dialogue format and attitude"

Harm of Using Too Much SFT Data:
→ The model is overly constrained to the level of annotators
→ Annotator capability < Model potential upper limit
→ Potential is suppressed
```

**SFT vs RLHF:**
```
SFT = Mimicking humans → Upper limit is human
RLHF = Being evaluated by humans → Upper limit can surpass human
```

---

#### Reward Model Construction

**Data Must Come from Your Own Model:**
```
❌ Incorrect: Using GPT4's output
→ The reward model only learns to judge GPT4 style
→ Encountering LLaMA output = Out-of-distribution data → Scoring fails

✅ Correct: Using your own model's output
→ The reward model accurately perceives the boundaries of good and bad LLaMA outputs
```

**Sampling Strategy:** Use different temperatures for sampling from models of different sizes.
```
7B model: temperature=0.7 → Output is conservative
13B model: temperature=0.9 → Output is moderate
34B model: temperature=1.1 → Output is diverse
→ Covers samples of different difficulties, broadening the reward model's exposure
```

**LLaMA2 Reward Model Data Statistics:**

| Data Source | Comparison Quantity |
|------------|---------------------|
| Meta (Safety & Helpfulness) | 1,418,091 |
| StackExchange | 1,038,480 |
| Anthropic Helpful | 122,387 |
| OpenAI WebGPT | 13,333 |

The reason Meta collects the most data: It's not a resource issue, but **distribution matching**. Reward models trained on OpenAI data only understand the quality of GPT-style outputs, making LLaMA outputs out-of-distribution data.

---

#### Rejection Sampling (Reject Sampling)

```python
for prompt in prompts:
    outputs = model.generate(prompt, n=K)      # Generate K responses for the same prompt
    best = reward_model.pick_best(outputs)      # Reward model scoring
    sft_data.append(best)                       # Add the best response to the training set
```
Features: Model weights are not directly updated; the reward model is just a "filter" and cannot be cheated.

---

#### RLHF Iterations (5 Rounds)

**Philosophy of RLHF: Macro-level Gradient Descent**

| Micro Gradient Descent | Macro RLHF |
|------------------------|------------|
| Loss function | Human preference annotations |
| Gradient direction | Reward model signal |
| Learning rate | PPO update magnitude |
| One batch | One round of iteration data |
| Time granularity: milliseconds | Time granularity: days/weeks |

**Iteration Strategy:**
```
Rounds 1-4: BoN (Best of N)
→ The model is still weak, and the reward model is not accurate enough
→ BoN is just a filter and cannot be cheated
→ Allow the model and reward model to mature together

Round 5: PPO
→ The model and reward model are both stable enough
→ The gradient signal is reliable
→ Perform the final precise alignment
```

**Reasons for Not Using PPO Too Early: Reward Hacking**
```
PPO optimization goal: Maximize reward_model(output) score
Model finds shortcuts: Outputs overly long gibberish, repetitive flattering statements
→ High reward score, but humans find it terrible
```

**Fundamental Bottleneck of Diminishing Returns in RLHF Iterations: Upper Limit of Human Annotators' Discrimination Ability**
```
Early stage: Significant differences → Everyone can judge → Strong signal
Advanced stage: Minor differences → Requires domain experts → Ordinary annotators choose randomly
→ The reward model learns noise rather than signal
```

**Breakthrough Directions:**
1. AI Feedback (RLAIF): Use a stronger model as the judge
2. Task decomposition: Break down "which is better" into simpler judgments
3. Constitutional AI: Provide the model with a set of rules for self-evaluation

**Important Conclusion:** The first four iterations of LLaMA2 were simple BoN, and only the last one was PPO, indicating that the core of RLHF is HF (human feedback) rather than RL (reinforcement learning algorithms).

---

## 3. CodeLlama

> Paper: Code Llama: Open Foundation Models for Code
> Positioning: Code domain model trained based on LLaMA2

### 3.1 Core Positioning: Continue Pre-training

```
Training from scratch: Random initialization → Learning all knowledge from zero (20 years)
Continue pre-training: Based on LLaMA2 → Further training on code data (a few months)

Analogy: Training a programmer who starts coding from elementary school vs. having a Ph.D. switch to programming
```

**Necessity of Mixing Natural Language Data:** To prevent catastrophic forgetting (feeding only code data would make the model forget how to speak human language).

---

### 3.2 Training Process

```
Starting point: LLaMA2 (all sizes)
    ↓ 500B code data training (all sizes)
    ↓
    ├── 7B/13B → Infilling training
    │
    └── All sizes → Long context fine-tuning (20B tokens, 4K→100K)
                        ↓
              ┌──────────────────┐
              │                  │
         CodeLlama-Python    CodeLlama-Instruct
         (+100B Python data)  (+5B instruction fine-tuning data)
```

**Why Only Python Specialization:**

| Language | Usage Frequency in AI Scenarios | Value of Specialized Training |
|----------|---------------------------------|------------------------------|
| Python | Very high (training/inference/data pipeline) | Maximum |
| C++ | Moderate (CUDA low-level/inference engine) | Limited due to data volume |
| Java | Low (weak relevance to AI scenarios) | Near zero |

**Value Formula for Specialized Training:**
```
Benefit = Usage frequency of the language in the target scenario × Capability gap of the existing model in that language
```

---

### 3.3 Infilling Task (Code Filling)

**Why Infilling is Needed:**
```
Ordinary code generation (autoregressive): Can only generate from left to right, continuing from the beginning to the end
Real programming scenarios: Need to fill in the middle part ← Ordinary models are completely clueless 💀
```

**Data Construction (SPM Format):**
```python
# Randomly select a segment from the complete code for masking
original = "Complete code..."
prefix = the part before the mask
middle = the masked part (training target)
suffix = the part after the mask

# Input format:
input = f"<PRE> {prefix} <SUF> {suffix} <MID>"  # The model predicts the <MID> part
```

**Why SPM Instead of BERT's [MASK]:**
```
BERT [MASK]: Bidirectional attention, can only predict a single token, unsuitable for generating entire code segments
SPM:        Maintains autoregressive generation, places the suffix before the prefix in the input
            → The model sees the complete context and generates the missing middle part from left to right
            → "Transforming fill-in-the-blank into writing based on the answer range"
```

**Random Masking Strategy:**
```python
def create_infilling_sample(code):
    start = random.randint(1, len(lines)-2)    # Random starting line
    length = random.randint(1, len(lines)//2)  # Random masking length
    # Completely random position and length → The model must truly understand the code logic
```

**Why Only 7B/13B Models Do Infilling:**
```
7B/13B: Deployed in IDE plugins for real-time code completion, infilling is essential
34B/65B: Used for complex code generation and architecture design, real-time completion is not necessary
```

**Limitations of Infilling:** Defensive programming (e.g., zero division checks) generation is unstable. Training data is constructed from correct code, with random masking positions. Sometimes, defensive logic is in the prefix, and the model only needs to fill in the core logic, tending to generate the simplest fill.

Industrial solutions:
1. Data engineering: Increase the weight of masking samples containing defensive code
2. Instruction fine-tuning: Explicitly teach "pay attention to edge cases"
3. Post-processing: Integrate static analysis tools for fallback (most practical)

---

### 3.4 Positioning of the Three Final Products

| Product | Features | Applicable Scenarios |
|---------|----------|---------------------|
| CodeLlama (Base) | Pure code completion, no dialogue capability | Embedded in IDEs |
| CodeLlama-Python | Python specialization | Data science/AI development |
| CodeLlama-Instruct | Natural language description of requirements | Conversational programming assistant |

**Engineering Value of Long Context (4K→100K):**
Understanding the entire project structure across files (main.py + utils.py + models/ + tests/) requires viewing the complete content of multiple files simultaneously, which 4K is insufficient for.

---

## 4. LLaMA3

> Paper: The Llama 3 Herd of Models
> Includes two series, LLaMA3 and LLaMA3.1 (minor differences, multilingual/long text/tool use)
### 4.1 Model Architecture Changes

| Change Point | LLaMA2 | LLaMA3 |
|-------------|--------|--------|
| Tokenizer | sentencepiece | tiktoken |
| Vocabulary Size | 32K | 128K |
| Context Length | 4K | 8K (later expanded to 128K) |
| GQA | Some models | Full series |
| Code Data | Small amount | Expanded 4 times |

**Main Specifications of LLaMA3:**

|  | 8B | 70B | 405B |
|---|----|----|------|
| Layers | 32 | 80 | 126 |
| Model Dimension | 4096 | 8192 | 16384 |
| FFN Dimension | 14336 | 28672 | 53248 |
| Attention Heads | 32 | 64 | 128 |
| KV Heads | 8 | 8 | 8 |
| Vocabulary Size | 128000 | 128000 | 128000 |
| Positional Encoding | RoPE (θ=500,000) | RoPE (θ=500,000) | RoPE (θ=500,000) |

---

### 4.2 Tokenizer Upgrade: sentencepiece → tiktoken

**Fourfold Impact of Vocabulary Size 32K → 128K:**

1. **Multilingual Coverage:** 32K primarily covers English, with other languages relying on byte fallback; 128K can allocate dedicated tokens for Chinese, Japanese, Arabic, etc.

2. **Sequence Compression Effect (Most Important):**
   ```
   Same text:
   32K vocabulary → 9 tokens
   128K vocabulary → 5 tokens (44% compression)
   
   → No change in context window size
   → But the actual amount of text processed increases by 80%
   → Equivalent to getting a longer context for free
   ```

3. **Inference Cost Changes:**
   ```
   Cost of expanding vocabulary: Compute softmax for 128K tokens (4 times more than 32K)
   Benefit of sequence compression: Shorter sequences, approximately 40% less computation
   Conclusion: Sequence compression benefit > Cost of expanding vocabulary → Overall faster speed
   ```

4. **Better Code Handling:** tiktoken preserves complete programming keywords ("for"/"in"/"range" are independent tokens), while sentencepiece splits code into many fragments

---

### 4.3 Three-Stage Pretraining

```
Stage One: Initial Pretraining
├── Data: 15T token mixed data
├── Context: 8K
└── Goal: Establish solid general capabilities

Stage Two: Long Context Pretraining
├── Data: Specialized long text data
├── Context: 8K → 128K (gradually expanded)
└── Goal: Adapt the model to ultra-long sequences

Stage Three: Annealing
├── Data: Switch to high-quality curated data
├── Learning Rate: Decrease from current value to near 0
└── Goal: Final fine convergence
```

**Why Gradually Expand Context (Not Directly from 8K to 128K):**
```
Attention computation cost: O(sequence length²)
8K:   8000²  = 64 million
128K: 128000² = 16.3 billion (2500 times more expensive)

Risks of direct jump:
RoPE positional encoding enters untrained angle intervals
→ Attention score distribution collapses
→ Model outputs gibberish for positions between 8K and 128K
```

**Metallurgical Analogy for Annealing:**
```
Rapid cooling of cast iron → Atoms don't have time to adjust → Internal stress in structure → Blade is prone to chipping
Directly stopping training → Parameters settle in a compromised position → Final optimization potential not fully utilized

Annealing = Slow cooling:
→ Parameters have sufficient time for fine adjustments
→ Use high-quality data for final polishing (like using fine-grit stones for the final edge)
```

---

### 4.4 Scaling Laws

**Key Findings (OpenAI 2020):**
```
loss = A / N^α + B / D^β + irreducible error
(N=number of parameters, D=amount of data)
→ Doubling the number of parameters/data, loss decreases by a fixed ratio
```

**Engineering Usage of LLaMA3:**
```
Step One: Train on small models (1B/7B), record benchmark performance for different configurations
Step Two: Fit the scaling curve for each capability
Step Three: Substitute 405B parameters into the formula to predict the optimal data ratio
→ No need to actually train 405B to know the result
```

**Limitations of Scaling Laws: Cannot Predict Emergent Capabilities**

The essence of emergence is **multiple sub-capabilities reaching the threshold simultaneously**, similar to a bucket filling with water:
```
CoT inference requires:
Sub-capability A: Understanding semantic meaning of the question    → 80% ✅
Sub-capability B: Breaking down into steps      → 60% ✅
Sub-capability C: Correct reasoning at each step  → 30% ❌ ← Shortest plank
Sub-capability D: Integrating results from multiple steps    → 70% ✅

Bucket capacity = Shortest plank = 30% → CoT completely fails

When the model grows to the point where sub-capability C exceeds 60%:
→ All four sub-capabilities reach the threshold simultaneously
→ CoT suddenly emerges
→ Scaling Laws show linear average loss reduction
→ Cannot predict this non-linear jump
```

---

### 4.5 Data Filtering Pipeline

**Four Stages:**

**Stage One: Heuristic Filtering (Fast)**
```python
# Length filtering, ratio of special characters, ratio of digits, ratio of duplicate lines
if len(doc) < 100 or len(doc) > 100000: return False
if special_char_ratio > 0.2: return False
if digit_ratio > 0.5: return False
if unique_line_ratio < 0.5: return False
```

**Stage Two: NSFW Filtering**
Use a multi-dimensional classification model (pornography/violence/hate/illegal/self-harm) to score, set different thresholds for different domains (medicine/law/history).

**Stage Three: Semantic Deduplication**
```python
# Use vector similarity instead of exact matching
vectors = [encoder(doc) for doc in documents]
similar_pairs = find_similar_pairs(vectors, threshold=0.85)
# Retain the higher quality one, not randomly delete one
# Use MinHash+LSH to reduce complexity from O(n²) to O(n log n)
```

Threefold Harm of Semantic Redundant Data:
1. Imbalanced knowledge distribution, model overconfident in redundant content
2. Rote memorization rather than generalized learning, fails with different phrasing
3. Contaminates validation set evaluation (similar content in both training and validation sets, leading to artificially low validation loss)

**Stage Four: Quality Classifier (Using the Previous Generation LLaMA as Judge)**
```python
quality_model = load_model("llama2")  # Previous generation model evaluates data quality
```

**Flywheel Effect:** LLaMA2 filters data → Trains better LLaMA3 → LLaMA3 filters data → ...

**Risk of Circular Bias and Defense:**

| Risk | Manifestation | Defense Strategy |
|------|---------------|-----------------|
| Bias Amplification | Bias exponentially increases across generations (b → b² → b³) | Ensemble scoring with diverse models |
| Error Inheritance | Categories deemed low quality by the previous generation are systematically filtered out | Bucketed diversity sampling (fixed quotas per domain) |
| Capability Ceiling | Unable to surpass the judgment capabilities of the previous generation model | Manual spot checks and rework + External benchmark anchoring |
**Optimal Data Filtering Practices:**
```python
# Not a fixed ratio, but quality-weighted sampling
def quality_score(sample):
    return check_logic(sample) + check_consistency(sample) + check_format(sample)

sampler = WeightedSampler(samples, weights=[quality_score(s) for s in samples])

# Bucketing to ensure diversity (independent filtering within each domain, no cross-domain competition)
for domain, docs in domain_buckets.items():
    result.extend(sort_by_quality(docs)[:quota[domain]])
```

---

### 4.6 Post-Training Workflow

**Complete Iteration Loop:**
```python
for round in range(num_rounds):
    outputs = current_model.generate(prompts, n=K)
    best_outputs = reward_model.select_best(outputs)         # Rejection sampling
    preference_pairs = construct_pairs(best, worst)
    sft_model = finetune(base_model, data=best_outputs)       # SFT
    dpo_model = dpo_train(sft_model, preference_pairs,
                          mask_shared_prefix=True,            # LLaMA3 improvement
                          nll_regularization=0.2)             # LLaMA3 improvement
    current_model = average_models([dpo_v1, dpo_v2, dpo_v3]) # Model averaging
```

#### DPO Improvements (Addressing Gradient Conflict)

**Root Cause:**
```
chosen:   "Sure, I'll help you...[answer]...<EOS>"
rejected: "Sure, I'll help you...[nonsense]...<EOS>"
common prefix: "Sure, I'll help you..."

DPO loss simultaneously requires:
→ Increase the probability of the chosen segment
→ Decrease the probability of the rejected segment
→ The same segment, both increased and decreased → Gradient conflict 💥
```

**Two Fixing Approaches:**
```python
# Fix 1: Mask the loss of shared prefix tokens
loss = dpo_loss(chosen, rejected, mask_shared_tokens=True)

# Fix 2: Add an NLL regularization term (coefficient 0.2)
# Ensure the probability of the chosen segment does not decrease overall due to adversarial training
total_loss = dpo_loss + 0.2 × nll_loss(chosen)
```

#### Model Averaging

**Direct Averaging vs Task Arithmetic:**
```python
# Direct averaging (used in LLaMA3)
averaged_params = mean([model_A, model_B, model_C])
# Applicable conditions: same base model, slightly different hyperparameters, close parameter space

# Task Arithmetic (more advanced)
task_vector_A = model_A.params - base_model.params  # Calculate relative change direction
task_vector_B = model_B.params - base_model.params
merged = base_model.params + mean([task_vector_A, task_vector_B])
# Merge in "direction space" rather than "absolute position space"
```

**Averaging at Each Stage vs Only at the End:**
```
Only at the end: Errors accumulate and amplify (RM error → SFT error → DPO error)
At each stage: Errors are truncated at each layer (high-quality data → high-quality downstream)
```

**Evolution of Advanced Merging Methods in Academia:**
- 2022: Direct averaging
- 2023: Task Arithmetic (direction space merging)
- 2023: TIES-Merging (resolves symbol conflicts, retains majority-agreed directions)
- 2024: DARE (randomly drops noisy components)
- 2024: SLERP (spherical linear interpolation, retains feature directions)

#### Why LLaMA3 Heavily Uses DPO Instead of PPO

| Comparison Item | PPO | DPO |
|-----------------|-----|-----|
| Number of Models Required | 4 (Actor/Critic/Reference/Reward) | 2 |
| GPU Memory Usage | Single model × 4 | Single model × 2 |
| Training Stability | Extremely difficult to tune parameters | Close to SFT |
| Engineering Complexity | Extremely high | Low |

---

## 5. LLaMA4

> Official website: https://ai.meta.com/blog/llama-4-multimodal-intelligence/
> Core Changes: MoE Architecture, Multimodal, Ultra-Long Context

### 5.1 Three Model Versions

| Model | Activated Parameters | Total Parameters | Number of Experts | Context Length | Training Tokens |
|-------|---------------------|-----------------|------------------|---------------|----------------|
| Llama 4 Scout | 17B | 109B | 16 | 10M | ~40T |
| Llama 4 Maverick | 17B | 400B | 128 | 1M | ~22T |
| Llama 4 Behemoth | 288B | 2T | 16 | - | Still in training |

**Scout vs Maverick (Same Inference Cost, Different Capabilities):**
```
Both have 17B activated parameters → Same inference FLOPs → Completely identical inference speed/cost

Capability Differences:
Scout (16 experts): Small candidate pool, may lack precise experts for rare problems
Maverick (128 experts): Large candidate pool, spontaneously forms more fine-grained expertise
              Number theory expert / Complex analysis expert / Code expert / Multilingual expert...

Core value of MoE: Decouples "storage cost" from "inference cost"
```

---

### 5.2 Text Model Architecture

Inherits LLaMA2 characteristics:
- Pre-norm RMSNorm
- SwiGLU activation function
- GQA (Grouped Query Attention)

New characteristics:
- **QK Norm** (L2 normalization within Attention)
- **iRoPE** (interleaved RoPE encoding)
- **MoE Architecture** (multiple SwiGLU experts)

---

### 5.3 QK Norm

**Why MoE Particularly Needs QK Norm:**
```
MoE training instability:
Different experts have different update frequencies (popular experts update frequently, unpopular experts update rarely)
→ Huge numerical range differences in Q/K vectors
→ Q@K.T produces extremely large values (e.g., 2000) and extremely small values (e.g., 0.03)
→ Softmax degrades to "looking at only one position"
→ Loss of multi-head attention capability 💀
```
**L2 Norm Fix:**
```python
class Llama4TextL2Norm(torch.nn.Module):
    def _norm(self, x):
        return x * torch.rsqrt(x.pow(2).mean(-1, keepdim=True) + self.eps)

# After normalization: Q and K vectors have a norm of 1, attention scores range [-1,1] (cosine similarity)
```

Formula: $y = \frac{x}{\sqrt{\frac{1}{d}\sum_{i=1}^{d}x_i^2 + \epsilon}}$

**Reasons Scout Uses QK Norm, Maverick Does Not:**
```
Scout (16 Experts): Coarse expert granularity, Q/K distribution is uneven, normalization is needed as a fallback
Maverick (128 Experts): Experts are highly specialized, input distribution is naturally uniform, no need for normalization
                        and retains vector norm information (large norm = the token is very certain about what it is looking for)
                        → additional implicit representation dimension
```

---

### 5.4 iRoPE (Interleaved Rotary Position Embedding)

**Crisis of Long Contexts with Standard RoPE:**
```
Training: Longest 256K tokens
Inference: Encounters 10 million tokens
→ Rotation angles enter unseen regions
→ Attention score distribution collapses, output becomes gibberish 💀
```

**Solution with iRoPE:**
```python
# Use RoPE every 4 layers
self.use_rope = int((layer_idx + 1) % 4 != 0)

# Layers without RoPE: Use temperature scaling during inference instead
if not self.use_rope:
    attn_scales = torch.log(
        torch.floor((cache_position.float() + 1.0) / self.floor_scale) + 1.0
    ) * self.attn_scale + 1.0
    query_states = query_states * attn_scales
```

**How Layers Without RoPE Perceive Order:**
```
Layer 1 [with RoPE] → hidden_state carries position information
Layer 2 [without RoPE] → inherits the hidden_state from the previous layer (position "inertia")
Layer 3 [without RoPE] → continues to inherit, performs semantic processing
Layer 4 [with RoPE] → re-injects/aligns position information
```
Analogy: Navigation doesn't need repositioning every second, it recalibrates periodically and relies on inertia in between.

**Additional Benefits of iRoPE:**
```
Problem with frequent RoPE: Rotation angles accumulate excessively in long sequences, high-frequency dimensions rotate hundreds of times, leading to numerical precision loss
iRoPE: Only 1/4 of the layers use RoPE → angle accumulation pressure is distributed → significantly improved long context stability
```

---

### 5.5 MoE (Mixture of Experts) Architecture

**Each Expert Still Uses the SwiGLU Structure (Consistent with LLaMA3):**
```python
class Llama4TextMLP(nn.Module):
    def forward(self, x):
        down_proj = self.activation_fn(self.gate_proj(x)) * self.up_proj(x)
        return self.down_proj(down_proj)
```

**Shared Expert Design:**
```
Standard MoE: All experts compete for routing
LLaMA4: 1 Shared Expert is always active (handles general knowledge)
        + Experts selected by the Router (handle specialized knowledge)
```

**Expert Collapse Problem and Defense:**
```
Problem: In the early stages of training, a few experts are coincidentally selected more often
→ These experts receive more updates and become stronger
→ The Router is more inclined to select them
→ Other experts never learn anything → degenerate into 2-3 experts doing the work

Defense Plan 1: Auxiliary Load Balancing Loss
balance_loss = ((expert_usage - 1/num_experts)²).sum()
total_loss = main_loss + 0.01 * balance_loss

Defense Plan 2: Dynamic Bias Adjustment (DeepSeek-V3 solution, more elegant)
if expert_i usage is too high: expert_bias[i] -= δ
if expert_i usage is too low: expert_bias[i] += δ
# Completely decoupled, does not interfere with the gradient direction of the main loss
```

---

### 5.6 Multimodal Architecture

**Three-Module Standard Architecture:**
```
Vision Encoder (MetaCLIP)
    ↓
Projector (Single-layer MLP) ← Simple but effective, essentially the LLaVA architecture
    ↓
LLM (LLaMA4 Text Model)
```

```python
class Llama4ForConditionalGeneration(Llama4PreTrainedModel):
    def __init__(self, config):
        self.vision_model = Llama4VisionModel(config.vision_config)       # MetaCLIP
        self.multi_modal_projector = Llama4MultiModalProjector(config)    # Single-layer MLP
        self.language_model = Llama4ForCausalLM(config.text_config)       # LLaMA4 Text Model

class Llama4MultiModalProjector(nn.Module):
    def __init__(self, config):
        self.linear_1 = nn.Linear(vision_output_dim, text_hidden_size, bias=False)
```

**MetaCLIP vs CLIP:** No adjustments to the model architecture, only improvements in the quality and distribution of training data to enhance performance.

---

### 5.7 FP8 Training

**Why Low Precision is Needed:**
```
Behemoth (2T parameters) using FP32:
Parameters: 8TB + Gradients: 8TB + Optimizer State: 16TB = 32TB
Requires about 400 H100 GPUs → Not feasible in practice
```

**Floating Point Precision Comparison:**

| Precision | Bits | Value Range | Memory Usage |
|-----|------|---------|---------|
| FP32 | 32 | ±3.4×10³⁸ | Baseline×1 |
| BF16 | 16 | ±3.4×10³⁸ | Baseline×0.5 |
| FP8(E4M3) | 8 | ±448 | Baseline×0.25 |
| FP8(E5M2) | 8 | ±57344 | Baseline×0.25 |
**FP8 Usage Strategy:**
```
✅ Can use FP8: matrix multiplication inputs and outputs, forward activation values, most gradients
❌ Must use high precision: optimizer state (Adam momentum), weight updates, loss calculation
```

**Core Challenge: Dynamic Scaling (Preventing Numerical Overflow)**
```python
# Problem: The maximum value of FP8 is 448, and the activation values of a certain layer may reach 500 → overflow → NaN
# Solution: Each tensor has its own scaling factor
scale = MAX_FP8_VALUE / tensor.abs().max()
fp8_tensor = convert_to_fp8(tensor * scale)
# Restore when using
original = fp8_tensor / scale
```

**Gradient Aggregation Issues in Distributed Training:**
```python
# Problem: Gradients from different GPUs are compressed under different scales, directly adding them is like adding RMB and USD
# Solution: Restore first, then aggregate
def aggregate_gradients(local_grad, local_scale):
    true_grad = local_grad * local_scale        # Restore to actual values (BF16)
    aggregated = all_reduce(true_grad)          # Aggregate across GPUs
    new_scale = compute_scale(aggregated)       # Re-compress to FP8
    return aggregated / new_scale, new_scale
```

**Actual Benefits of FP8 (Compared to BF16):**
- Memory savings: approximately 60%
- Computational power improvement: H100's FP8 computational power is twice that of BF16
- Actual speedup: approximately 1.5-1.8 times

---

### 5.8 MetaP (Hyperparameter Scaling Rules)

**Problems with Traditional Hyperparameter Transfer:**
```
Optimal lr for 7B model: 3×10⁻⁴
Directly apply to 70B → may be completely wrong
Reason: Increased parameter count changes gradient statistical properties
```

**MetaP's Approach: Find Patterns Rather Than Optimal Values**
```
Observation: lr ∝ 1/sqrt(parameter count)
7B:  lr = C/sqrt(7B)   = 3×10⁻⁴  → solve for C
70B: lr = C/sqrt(70B)  = 1×10⁻⁴  (automatically derived)
405B: lr = C/sqrt(405B) = ?         (calculated using the formula)
→ No need to re-tune hyperparameters for large models
```

**MoE-Specific Hyperparameters Cannot Be Transferred from Dense:**
```
Dense assumption: all parameters are updated uniformly (uniform gradient flow)
MoE reality: popular Experts are frequently updated, while unpopular Experts are sparsely updated
          → Violates the uniform assumption of Dense
          → Dense patterns completely fail

MoE must re-establish hyperparameter patterns:
├── top-k: number of activated Experts (k=1 and k=2 are qualitative changes, not quantitative)
├── Load balancing loss coefficient (too large disrupts Expert specialization, too small causes Expert Collapse)
├── Independent learning rate for Shared Experts (update frequency is much higher than Routed Experts)
└── Routing temperature
```

---

### 5.9 Post-Training Workflow

Overall process:
```
Lightweight SFT → Online RL → Lightweight DPO
```

**SFT Stage:**
```
Use the Llama model to filter training data
→ Remove 50% of questions marked as "easy"
→ Only retain more difficult questions for SFT
```

**Online RL Stage:**
```
Carefully select medium-to-hard difficulty questions
Continuous online RL strategy:
→ Alternate between model training and prompt filtering
→ Dynamically retain medium-to-hard difficulty prompts
```

**DPO Stage:**
Perform lightweight DPO for corner cases related to model response quality.

---

### 5.10 Experimental Results

**Comparison of Pre-trained Models:**

| Task | LLaMA 3.1 70B | LLaMA 3.1 405B | LLaMA 4 Scout | LLaMA 4 Maverick |
|-----|--------------|---------------|--------------|----------------|
| MMLU | 79.3 | 85.2 | 79.6 | 85.5 |
| MMLU-Pro | 53.8 | 61.6 | 58.2 | 62.9 |
| MATH | 41.6 | 53.5 | 50.3 | 61.2 |
| MBPP | 66.4 | 74.4 | 67.8 | 77.6 |
| ChartQA | - | - | 83.4 | 85.3 |
| DocVQA | - | - | 89.4 | 91.6 |

**Comparison of Instruction Fine-tuned Models:**

| Task | LLaMA 3.3 70B | LLaMA 3.1 405B | LLaMA 4 Scout | LLaMA 4 Maverick |
|-----|--------------|---------------|--------------|----------------|
| MMMU | - | - | 69.4 | 73.4 |
| GPQA Diamond | 50.5 | 49.0 | 57.2 | 69.8 |
| MMLU Pro | 68.9 | 73.4 | 74.3 | 80.5 |
| LiveCodeBench | 33.3 | 27.7 | 32.8 | 43.4 |
| MGSM | 91.1 | 91.6 | 90.6 | 92.3 |

---

## 6. Evolution Overview

### Architectural Evolution

| Feature | LLaMA1 | LLaMA2 | LLaMA3 | LLaMA4 |
|-----|--------|--------|--------|--------|
| Normalization | Pre-RMSNorm | Pre-RMSNorm | Pre-RMSNorm | Pre-RMSNorm + QK Norm |
| Activation Function | SwiGLU | SwiGLU | SwiGLU | SwiGLU (MoE) |
| Positional Encoding | RoPE | RoPE | RoPE(θ=500K) | iRoPE |
| Attention | MHA | GQA (large models) | GQA (all models) | GQA + QK Norm |
| FFN | Dense | Dense | Dense | MoE |
| Context | 2K | 4K | 8K→128K | 1M/10M |
| Tokenizer | sentencepiece(32K) | sentencepiece(32K) | tiktoken(128K) | tiktoken(128K) |
| Training Data | 1.4T | 2T | 15T | 22T~40T |
| Multimodal | ❌ | ❌ | ❌ | ✅ |

### Core Technology Evolution Timeline

```
Stability:
Pre-RMSNorm (LLaMA1) → QK Norm (LLaMA4) → FP8 dynamic scaling (LLaMA4)

Efficiency:
MHA → GQA (LLaMA2) → MoE (LLaMA4)
[Memory: number of heads × sequence length] → [number of groups × sequence length] → [decoupling of activated parameters/total parameters]

Long Context:
2K → 4K → 8K/128K → 1M/10M
RoPE → iRoPE (every 4 layers)

Alignment:
None (LLaMA1) → BoN+PPO (LLaMA2) → Improved DPO (LLaMA3) → Lightweight SFT + Online RL + Lightweight DPO (LLaMA4)

Data Engineering:
Public data (LLaMA1) → Quality-first (LLaMA2) → Four-stage filtering pipeline (LLaMA3) → AI-assisted filtering 50% (LLaMA4)
```
### The Most Important Innovation in Each Version

| Version | Most Important Innovation | Reason |
|---------|---------------------------|--------|
| LLaMA1 | RoPE | Laid the mathematical foundation for long context in all subsequent versions |
| LLaMA2 | Iterative RLHF | Demonstrated the alignment philosophy of "macro gradient descent" |
| CodeLlama | SPM Infilling | Transformed code completion into autoregressive generation, extremely practical in engineering |
| LLaMA3 | Data Filtering Pipeline | Ensured 15T token quality, data engineering determines the model's upper limit |
| LLaMA4 | iRoPE + MoE | Achieved decoupling of storage and inference, supporting 10 million token context |

---

*Notes have been organized. They cover all the content in the document and supplement the engineering principles, mathematical derivations, and industry practices discussed in depth during the course.*