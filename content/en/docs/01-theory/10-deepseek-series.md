---
type: Tutorial
status: Published
level: Intermediate
topic:
  - Foundation Models
  - Model Training
---
# DeepSeek Series Complete In-Depth Notes

> Coverage: DeepSeek-V1 → V2 → V3 → R1 → Prover-V2 → V3.2 → DualPath → Engram
> Learning Method: From basic concepts to engineering practices, from principles to cutting-edge

---

## Table of Contents

1. [DeepSeek-V1: The Starting Point of Open-Source Large Models](#1-deepseek-v1)
2. [DeepSeek-Math: Specialized Breakthrough in Mathematical Reasoning](#2-deepseek-math)
3. [DeepSeek-V2: The Revolution of MoE Architecture](#3-deepseek-v2)
4. [DeepSeek-V3: From V2 to Industrial-Level MoE](#4-deepseek-v3)
5. [DeepSeek-R1: Pure RL Unlocks Inference Capabilities](#5-deepseek-r1)
6. [DeepSeek-Prover-V2: Formal Theorem Proving](#6-deepseek-prover-v2)
7. [DeepSeek-V3.2: Exploration of Sparse Attention](#7-deepseek-v32)
8. [DualPath: Maximizing the Bandwidth of Every Idle Network Card](#8-dualpath)
9. [DeepSeek Engram: Teaching Large Models to Look Up Dictionaries](#9-deepseek-engram)

---

## 1. DeepSeek-V1

### 1.1 Paper Information

**Paper Title**: DeepSeek LLM: Scaling Open-Source Language Models with Longtermism

### 1.2 Model Architecture

DeepSeek-V1 is based on the LLaMA architecture, choosing to "stand on the shoulders of giants" by optimizing on a mature foundation rather than starting from scratch.

#### Three Core Components

**PreRMSNorm (Pre-Root Mean Square Normalization)**

Normalize the input before each layer's computation to prevent a single feature value from dominating the entire process.

```
Traditional LayerNorm: Calculate mean and variance, relatively high overhead
PreRMSNorm: Only calculate root mean square, more lightweight, similar performance
Formula: RMSNorm(x) = x / sqrt(mean(x²) + ε) * γ
```

**SwiGLU (Swish Gated Linear Unit)**

The activation function in the FFN layer, determining which information is worth passing forward. Compared to ReLU, SwiGLU provides a smoother gradient flow through its gating mechanism.

```
SwiGLU(x) = Swish(xW₁) ⊗ (xW₂)
Swish(x) = x * sigmoid(βx)
```

**RoPE (Rotary Position Embedding)**

Assign a "position number" to each word to allow the model to perceive the relative distance between words. Compared to absolute position embeddings, RoPE has better generalization for long texts.

#### GQA (Grouped Query Attention) — Exclusive Optimization for 67B

**Core Issue**: KV Cache Memory Crisis

During inference, the model needs to cache the K (Key) and V (Value) vectors for each token, known as the KV Cache. The longer the context, the larger the KV Cache.

**Standard MHA Memory Usage:**
```
KV Cache Size = Number of Layers × Number of KV Heads × Dimension per Head × Sequence Length

7B Model: 30 layers × 32 heads × 128 dimensions = 122,880 values/token
67B Model (without GQA): 95 layers × 64 heads × 128 dimensions = 778,240 values/token
67B Model (with GQA): 95 layers × 8 heads × 128 dimensions = 97,280 values/token
```

**Core Idea of GQA**: Multiple Q heads share the same group of K and V heads
```
MHA: 32 Q heads → 32 K heads + 32 V heads (each has its own book)
GQA: 32 Q heads → 8 K heads + 8 V heads (four share one book)
Compression Ratio: 4x
```

**Why 7B Doesn't Need GQA, but 67B Must Use It?**

The three dimensions (number of layers × number of heads × dimension) grow simultaneously, causing the KV Cache to increase exponentially. GQA keeps the KV Cache cost of the 67B model at the same order of magnitude as the 7B model.

**Parameter Comparison:**

| Parameter | 7B | 67B |
|-----------|----|-----|
| Number of Layers | 30 | 95 |
| Model Dimension | 4096 | 8192 |
| Number of Attention Heads | 32 | 64 |
| Number of KV Heads | 32 | **8** (GQA) |
| Context Length | 4096 | 4096 |
| Sequence Batch Size | 2304 | 4608 |
| Learning Rate | 4.2e-4 | 3.2e-4 |
| Training Tokens | 2.0T | 2.0T |

### 1.3 BBPE Tokenization Algorithm

DeepSeek-V1 uses **Byte-level BPE (BBPE)**.

**Problems with Standard BPE:**
```
Encounter rare characters → [UNK] (unknown symbol) → Information loss
```

**Improvements with BBPE:**
```
Operate at the byte level
Any text = Combination of 256 basic bytes
→ No UNK will ever appear ✅
→ Friendly to Chinese, code, and mathematical symbols
```

**BBPE Configuration for DeepSeek:**
- Training Corpus: Approximately 24GB of text
- Vocabulary Size: 102,400 tokens (twice the size of GPT-2's 50,257)
- Reason: Chinese characters, mathematical symbols, and code keywords require more vocabulary space

### 1.4 SFT Training (Supervised Fine-Tuning)

**Objective**: Teach the model to transition from a "continuator" to an "assistant"

**Problems Without SFT:**
```
Input: "Help me write an apology letter"
Base Model Output: "There are many ways to write an apology letter, ancient scholars often used..."
← Continuation, not assistance!
```

**Training Data:**
- Scale: 1.5M Chinese and English instruction data
- Chinese: Daily conversations, knowledge Q&A, writing
- English: Academic, code, logical reasoning
- Bilingual Mix: Teach the model to switch between languages flexibly

**Hyperparameter Design:**

| Configuration | 7B | 67B |
|---------------|----|-----|
| Number of Epochs | 4 epochs | 2 epochs |
| Learning Rate | 1e-5 | 5e-6 |

**Why Use a Smaller Learning Rate and Fewer Epochs for Large Models?**

Large models accumulate a lot of knowledge during pre-training. A high learning rate can lead to **catastrophic forgetting**. Large steps can "wash away" the knowledge learned during pre-training.

### 1.5 DPO Training (Direct Preference Optimization)

**Background**: After SFT, the model can understand instructions, but the quality of the output varies. DPO teaches the model to adopt a "better" response style.

**Preference Data Construction Process:**
```
Step 1: Sample multiple candidate responses for the same question using a Chat Model
Step 2: Score and distinguish good from bad using rules + model
  Rule Dimensions (Objective): Format compliance, appropriate length, answers the question
  Model Scoring Dimensions (Subjective): Use a stronger model as the judge
Step 3: Filter pairs with significant differences (strong signals)
```

**Advantages of DPO Over RLHF:**
```
RLHF Process: Human annotation → Train RM → PPO training
  Issues: Need to train RM separately, PPO is unstable, high memory pressure

DPO Process: Preference pair data → Directly optimize Policy Model
  Advantages: Simpler, more stable, no need for RM, smaller memory usage
```

**Intuition Behind the DPO Objective Function:**
```python
loss = -log(sigmoid(
    β * (log_prob(good response) - log_prob(bad response)   # Current model
       - log_prob(good response) - log_prob(bad response))  # Reference model
))
# β controls the deviation from the reference model
# Increase the probability of "good responses" relative to the reference model
# Decrease the probability of "bad responses" relative to the reference model
```
**DeepSeek-V1 DPO Hyperparameters:**
- Batch size: 512 (larger batch → more stable gradients)
- Learning rate: 5e-6 (as small as in large model SFT to prevent over-updating)

**Why Generate Preference Pairs with Your Own Model?**
- Not to let the model "judge good or bad," but to generate diversity and then filter with rules
- "The model knows its own output distribution best"
- Cost is much lower than large-scale human annotation

---

## 2. DeepSeek-Math

### 2.1 Main Contributions

1. **Scalable Math Pre-training**: Mining 120B math tokens from Common Crawl
2. **Exploration of Reinforcement Learning**: Application of the GRPO algorithm in math reasoning

### 2.2 Data Processing Pipeline: fastText Pipeline

**Core Idea: Coarse Filtering → Fine Filtering Industrial Pipeline**

```
Math Seed (High-quality Seed)
    ↓ Train fastText classifier
fastText scans 40B HTML pages (coarse filtering, extremely fast)
    ↓ Rank by score
Deduplication + Filtering (fine filtering)
    ↓ Four iterations
Final Output: 35.5 million math pages, 120B tokens
```

**Why Use fastText Instead of GPT-4?**

| Dimension | fastText | GPT-4 |
|-----------|----------|-------|
| Speed | Hundreds of thousands per second | Dozens per second |
| Cost | Very low | Very high |
| Accuracy | Sufficient (coarse filtering does not require perfection) | Higher |
| Scenario | Initial filtering of 40B web pages | Fine quality judgment |

**Speed difference is about 10,000 times**. For 40B web pages, large models are completely impractical. This is the core of engineering thinking: **scale determines tool selection**.

**fastText Training Data:**
- Positive samples: 500,000 randomly selected from OpenWebMath (known high-quality math web pages)
- Negative samples: 500,000 randomly selected ordinary web pages from Common Crawl
- Key: Define "what is math" using target domain data, rather than manually writing rules

**fastText Configuration:**
- Vector dimension: 256
- Learning rate: 0.1
- Maximum word n-gram length: 3
- Minimum word occurrence: 3
- Training rounds: 3

### 2.3 Four-Step Data Cleaning

**Step 1: Deduplication**
- URL deduplication: Retain only one copy of the same URL
- Approximate deduplication: Remove similar content
- Compress Common Crawl to 40B HTML pages

**Step 2: Recall and Ranking**
- Score the deduplicated web pages using fastText
- Rank by score in descending order
- Retain only the top 40B tokens (threshold determined by pre-training experiments)

**Step 3: Iterative Optimization (4 Rounds)**
- Identify and annotate sources of uncollected math web pages
- Enrich the seed corpus and retrain fastText
- Recall more high-quality data in each round

**Step 4: Decontamination**

Prevent the training data from containing test set content to avoid contaminating the evaluation benchmark.

**Two-Stage Decontamination Rules:**

```python
def is_contaminated(webpage_text, benchmark_texts):
    for bench_text in benchmark_texts:
        length = len(bench_text)
        
        if length >= 10:
            # Long text: substring matching (lenient)
            # 10-character random collision probability is extremely low, few false positives
            if bench_text in webpage_text:
                return True
                
        elif length >= 3:
            # Short text: exact matching (strict)
            # Short formulas like "∫dx" are everywhere, cannot use substring matching
            if bench_text == webpage_text.strip():
                return True
                
        # < 3 characters: skip filtering (cannot reliably identify)
    return False
```

**Design Logic:**
- Long questions (≥10 characters): Delete if found, very few false positives
- Short questions (3-9 characters): Delete only if there is an exact match, protect normal content
- Very short (<3 characters): Cannot distinguish, skip

### 2.4 Pre-training Configuration

**Base Model**: DeepSeek-Coder-Base-v1.5 7B (starting from a Code LLM is a good choice)

**Why Start from a Code LLM?**
```
Code and math have deep commonalities:
├── Both require strict symbolic reasoning
├── Both require tracking variable states
├── Both have clear right/wrong standards
└── Both require structured step-by-step decomposition

Code training is like "warming up" for math
First do code pre-training → then do math pre-training
Effect > Direct math pre-training
```

**Pre-training Data Distribution (500B tokens):**

| Data Source | Proportion | Description |
|-------------|------------|-------------|
| DeepSeekMath Corpus | 56% | Core math web pages |
| AlgebraicStack | 4% | Algebra specialization |
| arXiv Papers | 10% | High-quality math derivations |
| GitHub Code | 20% | Enhance code-math synergy |
| Common Crawl Natural Language | 10% | Maintain general capabilities |

**Training Framework**: HAI-LLM
**Optimizer**: AdamW
**Warm-up Steps**: 2000 steps
**Learning Rate**: 4.2e-4
**Batch Size**: 10M tokens

### 2.5 Instruction Fine-tuning

**Dataset Composition:**
- Total: 776K samples
- Language: Mixed Chinese and English
- Difficulty: Covers different math domains and complexity levels

**Three Problem-Solving Formats:**

| Format | Full Name | Applicable Scenario | Features |
|--------|-----------|--------------------|----------|
| COT | Chain of Thought | Questions requiring semantic understanding | Natural language reasoning, human-readable |
| POT | Program of Thought | Numerically intensive calculations | Code-based reasoning, 100% precision |
| Tool-integrated | Tool-integrated Reasoning | Mixed reasoning and precise calculations | Best of both worlds, more complex system |

**Example Selection**: "Calculate 123456789 × 987654321"
→ Choose POT (code calculation), because handling carry information in natural language is prone to errors

**Training Configuration:**
- Data concatenation length: 4K tokens
- Batch Size: 256
- Learning Rate: 5e-5
- Training Steps: 500 steps

### 2.6 Pass@K Evaluation Metric

**Why Not Use Ordinary Accuracy?**

Models have randomness in math/code questions, a single incorrect sample does not mean the model cannot solve it.

**Idea Behind Pass@K:**
```
Sample K times for the same question
If at least 1 sample is correct → count as passed
More fairly reflects the model's true upper limit of capability
```

**Calculation Formula:**
```python
def pass_at_k(n_samples, n_correct, k):
    """
    n_samples: Total number of samples (e.g., 16 samples)
    n_correct: Number of correct samples
    k: K value in Pass@K
    """
    if n_correct == 0:
        return 0.0
    
    # 1 - probability of all samples being wrong
    prob_all_wrong = (
        combinations(n_samples - n_correct, k) / 
        combinations(n_samples, k)
    )
    return 1.0 - prob_all_wrong

# Example: 4 correct out of 16 samples
# Pass@1  = 4/16 = 25%
# Pass@64 ≈ 99% (more samples increase the likelihood of finding a correct one)
```
### 2.7 Reinforcement Learning: Application of GRPO in Mathematics

**Algorithm**: GRPO (Group Relative Policy Optimization)

**Meaning of Group Size = 64:**
```
For each math problem, sample 64 different solving processes

Possible outcomes:
├── 30 out of 64 are correct → The problem is of medium difficulty
├── 2 out of 64 are correct  → The problem is very difficult  
└── 63 out of 64 are correct → The problem is very easy
```

**Why do math tasks require G=64 (larger than R1-Zero's G=16)?**
```
Mathematical derivation steps are numerous, with a high probability of errors
Competition-level problems: 16 samples may all be wrong!
→ All rewards are 0 → Unable to estimate the advantage value

G=64: Even for very difficult problems, there is a high probability of 1-2 correct answers out of 64
→ At least one positive reward signal
→ The estimation of the advantage value is meaningful
```

---

## 3. DeepSeek-V2

### 3.1 Paper Information

**Paper Title**: DeepSeek-V2: A Strong, Economical, and Efficient Mixture-of-Experts Language Model

### 3.2 DeepSeekMoE Architecture

The basic idea of MoE (Mixture of Experts): Not all parameters participate in each computation, but rather the "experts" are dynamically selected based on the input.

#### 3.2.1 Shared Experts: Reducing Knowledge Redundancy

**Problems without Shared Experts:**
```
Criminal Lawyer: Needs to know basic law + criminal expertise  ← Basic law is redundant!
Civil Lawyer: Needs to know basic law + civil expertise  ← Basic law is redundant!
Tax Lawyer: Needs to know basic law + tax expertise  ← Basic law is redundant!

→ Each expert redundantly stores "basic knowledge"
→ Wastes parameters, and each person's expertise depth is occupied by basic knowledge
```

**With Shared Experts Introduced:**
```
Shared Expert (Legal Advisor): Specializes in basic law, used by everyone
Criminal Lawyer: Focuses only on criminal expertise
Civil Lawyer: Focuses only on civil expertise
Tax Lawyer: Focuses only on tax expertise
→ Each routing expert can specialize deeper!
```

The paper refers to this as: **reducing knowledge redundancy among routing experts**.

#### 3.2.2 Fine-Grained Expert Splitting

**Traditional MoE (Coarse-Grained):**
```
4 large experts, activate Top-2 each time
[Expert A (large)] [Expert B (large)] [Expert C (large)] [Expert D (large)]
After activation: [A] + [C]
```

**DeepSeekMoE (Fine-Grained):**
```
8 small experts, activate Top-4 each time (same number of activated parameters!)
[a][b][c][d][e][f][g][h]
After activation: [a] + [c] + [e] + [g]
```

**Why is finer splitting better?**

Finer experts → Each expert is responsible for a narrower knowledge domain → Higher specialization → More flexible combinations. Analogous to LEGO bricks: large blocks can only form a few shapes, small blocks can form any shape.

#### 3.2.3 FFN Output Calculation Formula

```
h'_t = u_t                                    # Original input
     + Σ FFN_i^(s)(u_t)                       # Shared experts: always activated
     + Σ g_{i,t} * FFN_i^(r)(u_t)            # Routing experts: only Top-K are activated

Where the gating values:
g_{i,t} = s_{i,t}, if s_{i,t} ∈ TopK({s_{j,t}}, K_r)
g_{i,t} = 0, otherwise

Affinity scores:
s_{i,t} = Softmax_i(u_t^T * e_i)
```

### 3.3 Device-Limited Routing

**Problem Background:**

In expert parallelism, experts are distributed across multiple machines. Without restrictions, each token may need to contact experts across the entire cluster.

**Communication Cost Without Device Limitation:**
```
V2 has 160 routing experts, distributed across multiple machines
Token_A's Top-6 experts → May be scattered across 6 different machines
→ Requires 6 inter-machine communications
→ Each communication ~100μs
→ Total wait: 600μs
```

**With Device Limitation (M=3):**
```
Token_A's Top-6 experts → Only from within 3 machines
→ At most 3 inter-machine communications
→ Total wait: 300μs (halved!)
```

**Key Experimental Conclusion:**
```
M=1 (use only local experts): Performance significantly decreases
M=2: Performance approaches unrestricted
M=3: Performance is almost equal to unrestricted  ← DeepSeek chooses this
M=∞: Performance baseline, but communication costs explode
```

Good experts are locally clustered and do not require global search.

### 3.4 Three Lines of Defense for Load Balancing

#### First Line: Device-Limited Routing
Control the maximum number of devices each token contacts to solve the "sender-side" traffic concentration problem.

#### Second Line: Communication Balance Loss
Solve the "receiver-side" traffic concentration problem.

```
L_CommBal = α₃ × Σᵢ f_i'' × P_i''

f_i'' = (D/MT) × Σₜ 1(Token t is sent to Device i)
P_i'' = Σⱼ∈Eᵢ P_j

Meaning:
f_i'': The actual proportion of tokens received by device i
P_i'': The probability assigned by the router to device i
Both are large → Large penalty → The router is forced to distribute traffic
```

**Analogy**: A highway toll booth guidance system, actively guiding vehicles to shorter queues.

#### Third Line: Token-Dropping Strategy (Token Dropping)

The first two lines of defense are "probabilistic," and in extreme cases, a device may still become overloaded. Token Dropping is the final fallback.

**Processing Flow:**
```python
def device_forward(tokens_received, avg_budget):
    # Step 1: Sort tokens by routing score in descending order
    sorted_tokens = sort_by_routing_score(tokens_received, order='descending')
    
    # Step 2: Process only tokens within the budget
    tokens_to_process = sorted_tokens[:avg_budget]   # ✅ Process
    tokens_to_drop    = sorted_tokens[avg_budget:]   # ❌ Drop
    
    # Dropped tokens do not participate in the computation of this layer, they are directly skipped using the residual connection
    return compute(tokens_to_process)
```

**Why is sorting by routing score and then dropping reasonable?**
- Low-score tokens: They have a low match with the expert, and even if computed, their contribution is small, so dropping them has little impact
- High-score tokens: The expert is most important for these tokens, so they must be retained

### 3.5 MLA (Multi-Head Latent Attention)

**Core Motivation**: GQA is a brutal compression (reducing the number of heads), while MLA is a fine-grained compression (compressing the dimension of each head).

#### Problem Scale

```
Under standard V2 configuration, the size of the KV Cache:
128 attention heads × 128 dimensions × 2(K+V) × 128K tokens × 60 layers
= Approximately 240GB (larger than the model weights!)
```
#### Core Idea of Low-Rank Projection

**Analogy**:
```
Full KV (1000-page encyclopedia)

GQA approach: Only carry 8 chapters, discard the rest
→ Lighter, but with information loss

MLA approach: Compress 1000 pages into 50 pages of essential index
When content is needed, expand from the index
→ Equally light, but with less information loss!
```

**Numerical Comparison of Compression Effects:**
```
Standard MHA caches each token:
K + V = 128 heads × 128 dimensions × 2 = 32,768 values

MLA caches each token:
A low-rank vector c_t^KV, dimension = 512

Compression ratio: 32,768 / 512 = 64 times! (Far exceeds GQA's 16 times)
```

#### MLA Data Flow

```
Step 1: Compression (for each new token, store the result in cache)
h_t ──[W^{DKV} dimensionality reduction matrix]──> c_t^KV (512 dimensions) ← Cache only this!

Step 2: Expansion (when computing attention)
c_t^KV ──[W^{UK} dimensionality increase matrix]──> Full K vector
c_t^KV ──[W^{UV} dimensionality increase matrix]──> Full V vector
```

```python
# MLA KV compression and expansion

# Compression stage
c_t_KV = h_t @ W_DKV        # Dimensionality reduction: [d_model] → [512]
kv_cache.store(c_t_KV)      # Cache only these 512 dimensions!

# Expansion stage (when computing attention)
c_t_KV = kv_cache.load()    # Retrieve 512 dimensions
k_t = c_t_KV @ W_UK         # Expand back to full K
v_t = c_t_KV @ W_UV         # Expand back to full V

# Attention computation proceeds as usual
scores = q_t @ k_t.T / sqrt(d_head)
output = softmax(scores) @ v_t
```

#### Handling RoPE Positional Encoding

The compressed KV state cannot directly add RoPE, so MLA splits K into two parts:

```
K = [K^C ; K^R]
     ↑        ↑
  Content part  Position part
  Expanded from  Calculated directly from h_t
  c_t_KV
```

When caching:
  - `c_t_KV` (content) ← Low-rank compression, saves space
  - `k_t_R` (position) ← Cache RoPE results separately
```

#### Trade-offs in Compression Dimensions

```
Compression dimension = 16: Saves 2048 times, but extremely limited expressive power → Performance collapse
Compression dimension = 4096 (original dimension): Degenerates into standard MHA, no compression
Compression dimension = 512 (MLA choice):
  ├── Cache compression 64 times ✅
  ├── 512 dimensions are sufficient to retain major semantic information ✅
  └── Expansion computation cost is acceptable ✅
```

---

## 4. DeepSeek-V3

### 4.1 Paper Information

**Paper Title**: DeepSeek-V3 Technical Report

### 4.2 Architecture Improvements: From V2 to V3

#### 4.2.1 Sigmoid Gating Replaces Softmax

**Background**:

From V2 to V3, the number of routing experts increased from 160 to 256.

```
Saturation problem with Softmax:
  Sum of all expert scores = 1
  More experts → Average score per expert ≈ 1/256 ≈ 0.004
  → Scores cluster around 0.004
  → Gradients are almost 0
  → Router becomes "dull", training is extremely slow
  → Lack of differentiation among experts

Solution with Sigmoid:
  Each expert outputs independently, always in the range (0, 1)
  Score distribution for 256 experts is the same as for 2 experts
  → Differentiation is fully retained
```

**Analogy**: Softmax is like dividing 100 points among all students in a class (the more students, the fewer points each gets), while Sigmoid is like each student getting a score independently (unaffected by the number of students).

**FFN output formula in V3 (note the changes):**
```
h'_t = u_t + Σ FFN_i^(s)(u_t) + Σ g_{i,t} * FFN_i^(r)(u_t)

g_{i,t} = g'_{i,t} / Σⱼ g'_{j,t}    ← Normalization

g'_{i,t} = s_{i,t}, if s_{i,t} ∈ TopK({s_{j,t} + b_j}, K_r)
g'_{i,t} = 0, otherwise

s_{i,t} = Sigmoid(u_t^T * e_i)       ← Changed to Sigmoid!
```

#### 4.2.2 Load Balancing Without Auxiliary Loss

**Problems in V1/V2**: Auxiliary loss was used to ensure load balancing, but these losses would conflict with the main loss, leading to a decrease in model performance.

**Solution in V3**: Directly discard the auxiliary loss and replace it with a learnable bias term:

```python
# Routing selection in V3:
top_k_selection = gate_score + b_i    # b_i is a learnable bias term

# Dynamic adjustment mechanism:
# Expert i is overloaded → Decrease b_i → Probability of selecting this expert decreases
# Expert i is underutilized → Increase b_i → Probability of selecting this expert increases

# Key advantage:
# b_i only affects "who is selected", not "the computation weight after selection"
# → Does not interfere with the model's prediction ability!
```

#### 4.2.3 Complementary Sequence-Wise Auxiliary Loss

In addition to load balancing without auxiliary loss, an extra **sequence-level** auxiliary loss is added:

```
L_Bal = α × Σᵢ f_i × P_i

f_i = (N_r / K_r × T) × Σₜ 1(s_{i,t} ∈ TopK({s_{j,t}}, K_r))

P_i = (1/T) × Σₜ s'_{i,t}    where s'_{i,t} = s_{i,t} / Σⱼ s_{j,t}
```

**Difference from V2 auxiliary loss**: Control is at the single data point level (sequence-level), which is finer-grained than batch-level and has a smaller impact on model performance.

#### 4.2.4 No Token-Dropping

With the addition of dynamic bias adjustment + sequence-wise loss, load balancing is more thorough, and the "emergency measure" of token-dropping can be retired.

**Load balancing evolution from V2 to V3:**

| Mechanism | V2 | V3 |
|-----------|----|----|
| Expert-level auxiliary loss | ✅ | ❌ (large side effects, removed) |
| Device-level auxiliary loss | ✅ | ❌ |
| Communication balance loss | ✅ | ❌ |
| Dynamic bias adjustment | ❌ | ✅ (no side effects) |
| Sequence-wise loss | ❌ | ✅ (fine-grained supplement) |
| Token-dropping | ✅ | ❌ (no longer needed) |

### 4.3 Multi-Token Prediction (MTP)

#### 4.3.1 Wastage in Traditional Training

```
Traditional language model training:
Input: "今天 天气 很"
Prediction: "好"  ← Predicts only the next word each time

After processing this sample, the model learns only one thing:
"今天天气很" is followed by "好"
All other information is discarded ← Wastage!
```

#### 4.3.2 Idea Behind MTP

```
MTP training:
Input: "今天 天气 很"
Simultaneously predict:
  Main model   → "好"       (predicts the +1 word)
  MTP module 1 → "，"       (predicts the +2 word)
  MTP module 2 → "心情"     (predicts the +3 word)

One sample, learns three things ← Data utilization triples!
#### 4.3.3 Sequential Prediction vs Parallel Prediction

**Other Work (Parallel Prediction):**
```
Main Model → [Independent Head 1] → Predict the +1st word
           → [Independent Head 2] → Predict the +2nd word
           → [Independent Head 3] → Predict the +3rd word
Issue: The three predictions are independent, with no causal relationship
```

**DeepSeek-V3 (Sequential Prediction):**
```
Main Model → Predict the +1st word "好"
           ↓ Pass the information of "好" down
MTP Module 1 → Knowing "好", predict the +2nd word "，"
              ↓ Pass the information of "，" down
MTP Module 2 → Knowing "好，", predict the +3rd word "心情"
Each prediction step is built upon the previous step ← Maintain a complete causal chain
```

#### 4.3.4 Implementation of MTP

Construction of the input for the k-th MTP module:
```
h'_i^k = M_k[RMSNorm(h_i^{k-1}); RMSNorm(Emb(t_{i+k}))]

Explanation:
- RMSNorm(h_i^{k-1}): Hidden state passed down from the previous layer
- RMSNorm(Emb(t_{i+k})): Word embedding at position +k (informs the module what was predicted in the previous step)
- After concatenation, it goes through a Transformer Block for further processing
```

Training objective for each MTP module:
```
L_MTP^k = CrossEntropy(P_{2+k:T+1}^k, t_{2+k:T+1})
        = -(1/T) × Σ log P_i^k[t_i]
```

Final combined MTP objective:
```
L_MTP = (λ/D) × Σₖ L_MTP^k

Where λ is the weight coefficient, and D is the prediction depth
```

#### 4.3.5 Dual Value of MTP

```
Value 1: Increased Training Signal Density
  Traditional: 1 sample → 1 loss
  MTP: 1 sample → D losses
  → With the same amount of data, the model learns more

Value 2: Forcing the Model to "Plan Ahead"
  To accurately predict the +3rd word, the model must have "planned" what to say next when representing the +1st word
  → Significant improvement in representation quality
  → Most beneficial for tasks like code and math, which require "planning before speaking"
```

#### 4.3.6 Speculative Decoding During Inference

During training, MTP learns to predict multiple words, and during inference, MTP can be used for **speculative decoding (Speculative Decoding)** to speed up inference.

**Speculative Decoding Process:**
```
Step 1: MTP module (lightweight drafter) quickly guesses the next 4 words
        [今天天气很好，我]
Step 2: Main model verifies all guesses in parallel
        "好" ✅ "，" ✅ "我" ❌ (should be "心情")
Step 3: Accept the correct prefix "好，" and only recompute "心情"
Efficiency: Originally requiring 3 full forward passes, now only 1 is needed!
```

**Why MTP Modules are Particularly Suitable for Guessers?**
```
Advantage 1: Trained alongside the main model, zero additional cost ✅
Advantage 2: Share the embedding layer and output head with the main model, speaking the "same language" and achieving high accuracy ✅
Advantage 3: Consist of only one Transformer Block, extremely lightweight, and fast guessing ✅
```

---

## 5. DeepSeek-R1

### 5.1 Paper Information

**Paper Title**: DeepSeek-R1: Incentivizing Reasoning Capability in LLMs via Reinforcement Learning

**Key Contribution**: Proves that unsupervised RL can teach LLMs reasoning—no SFT labeled data is needed, pure reinforcement learning can make large models learn reasoning.

### 5.2 Overview

**Two Main Models:**
1. **DeepSeek-R1-Zero**: Pure RL training, no SFT as a prerequisite
2. **DeepSeek-R1**: Combines multi-stage training and cold start data before RL to address the readability issues of Zero

**Open Source Content:**
- DeepSeek-R1-Zero
- DeepSeek-R1
- Six Dense models distilled from Qwen and Llama (1.5B, 7B, 8B, 14B, 32B, 70B)

### 5.3 Detailed Explanation of GRPO Algorithm

#### 5.3.1 Review of PPO

PPO is a process-reward (token-level) action, with the objective function:

```
J_PPO(θ) = E[q~P(Q), o~π_θ_old(O|q)]
  (1/|o|) × Σₜ [min(π_θ(oₜ|q,o<t)/π_θ_old(oₜ|q,o<t) × Aₜ,
               clip(π_θ/π_θ_old, 1-ε, 1+ε) × Aₜ)
              - β × D_KL(π_θ||π_ref)]
```

**Four Models Required by PPO:**
- Policy Model (Policy Model): The main model to be trained
- Reference Model (Reference Model): Prevents the model from deviating too much
- Reward Model (Reward Model): Scores the outputs
- Value Model (Value Model): Estimates the "value of this state" ← As large as the Policy Model, doubling the memory usage!

#### 5.3.2 Core Innovation of GRPO

**Removed the Value Model**, using "group average score" to replace the advantage estimation:

```
For each question q, GRPO samples G outputs {o₁, o₂, ..., o_G} from the old policy

Advantage calculation:
A_i = (r_i - mean({r₁,...,r_G})) / std({r₁,...,r_G})

Interpretation:
Better than the group average → Positive advantage → Encourage this output
Worse than the group average → Negative advantage → Suppress this output

No need for the Value Model to estimate "absolute value"
Only relative comparison within the group is needed!
```

**GRPO Objective Function:**
```
J_GRPO(θ) = E[q~P(Q), {oᵢ}ᵢ₌₁^G ~ π_θ_old(O|q)]
  (1/G) × Σᵢ [min(π_θ(oᵢ|q)/π_θ_old(oᵢ|q) × Aᵢ,
              clip(π_θ/π_θ_old, 1-ε, 1+ε) × Aᵢ)
             - β × D_KL(π_θ||π_ref)]
```

#### 5.3.3 λ Parameter in PPO vs GRPO

**Meaning of λ**: Controls the discounting of future rewards

```
λ=0: Focus only on the current step, completely ignore the future
λ=1: Sum up the rewards of all steps, no discounting
```

**Why λ=1 is better than λ=0.95 in RL for Language Models?**

Special nature of language generation: The quality can only be judged after the entire output is completed, rewards cannot be attributed to a specific token.

```
When λ=0.95 (default in most open-source implementations):
token_10: 1.0
token_9:  0.95
...
token_1:  0.63  ← The first token only gets 63%!
Issue: The gradient signals for the first few tokens are artificially weakened
But tokens like "今天天气" are equally important for the quality of the entire sentence!
→ Unbalanced training signals → The model learns incorrectly

When λ=1.0:
token_1 to token_10: All = 1.0
Each token learns equally ✅
```

**Experimental Conclusion:**
- PPO(λ=0.95): Significantly worse performance than GRPO
- PPO(λ=1.0): Performance close to GRPO level
- GRPO: Most stable and best performance
#### 5.3.4 Approximate Estimation of KL Divergence

**Why Approximation?**

The original KL calculation involves an expectation, requiring real-time sampling, which is computationally complex and numerically unstable.

**Approximation Formula (from "Approximating KL Divergence"):**
```
D_KL[π_θ||π_ref] ≈ π_ref/π_θ - log(π_ref/π_θ) - 1

Advantages:
- Only the probability ratio between the current policy and the reference policy needs to be calculated
- No need to compute the integral or expectation of the KL divergence
- Computational complexity is significantly reduced

Intuition:
- When π_θ ≈ π_ref: π_ref/π_θ ≈ 1, log(π_ref/π_θ) ≈ 0, approximation ≈ 0 ✅
- When π_θ ≠ π_ref: The approximation gives a large positive value, reflecting the difference ✅
```

### 5.4 DeepSeek-R1-Zero

#### 5.4.1 Base Model

DeepSeek-V3-Base

#### 5.4.2 Rule-Based Reward System

**Why Not Use a Neural Network Reward Model (Reward Model)?**

**Reward Hacking (Reward Overfitting) Risk:**

```
In the later stages of training, the model discovers "weaknesses" in the RM:
  Outputs extremely long, plausible-sounding nonsense
  → The RM is "fooled" and gives a high score of 0.95
  → But the answer is actually wrong!

Empirical evidence (Figure 6 of the paper):
  Reward score: Continuously rising 📈
  CodeForces actual performance: Continuously declining 📉
  
← The model is "gaming the score" rather than "truly improving"
```

**Two Rule-Based Rewards:**

```python
def accuracy_reward(response, ground_truth):
    """
    Math problems: Extract the answer within \boxed{} and compare it to the standard answer
    Coding problems: Run the compiler directly to see if the test cases pass
    
    The answer is either correct or incorrect
    The model cannot fool this judge
    """
    if extract_answer(response) == ground_truth:
        return 1.0
    return 0.0

def format_reward(response):
    """
    Check if the reasoning process is within <think></think> tags
    Pure string matching, cannot be cracked
    """
    if "<think>" in response and "</think>" in response:
        return 1.0
    return 0.0

# Final reward: Directly add the two rewards
total_reward = accuracy_reward + format_reward
```

#### 5.4.3 Training Template

```
A conversation between User and Assistant.
The assistant first thinks about the reasoning process
and then provides the user with the answer.
The reasoning process and answer are enclosed within 
<think></think> and <answer></answer> tags.
User: {prompt}. Assistant:
```

The template is uniform and not adjusted for specific problems to avoid content bias.

#### 5.4.4 Training Hyperparameters (Detailed Version of the Upgrade Report)

```
Learning rate: 3e-6
KL coefficient: 0.001
Sampling temperature: 1.0
Group size: 16
Maximum output length:
  First 8200 steps: 32,768 tokens
  After 8200 steps: 65,536 tokens  ← Length increase!
Batch size: 32 questions × 16 samples = 512
Reference model update: Replace every 400 steps
Total training steps: 10,400 steps (approximately 1.6 epochs)
```

**Phenomenon of Length Increase at 8200 Steps:**

```
0~8200 steps: Performance improves slowly, output length grows slowly
8200 steps: Performance suddenly jumps significantly! Output length also increases!

Explanation:
The model breaks through a certain "capability threshold"
It starts to truly understand that "thinking deeper = answering better"
It actively requests more space for deeper thinking

→ After 8200 steps, the maximum length is increased from 32K to 64K
  Providing more thinking space for the model
```

**Reason for Replacing the Reference Model Every 400 Steps:**

```
Problems with a fixed reference model:
  In the later stages of training, π_θ has evolved significantly
  KL becomes larger → KL penalty becomes heavier
  → The model is locked in place and cannot continue to improve!

Dynamic reference model:
  The reference model evolves along with the policy model
  KL remains within a controllable range
  → The model can continue to improve
```

#### 5.4.5 Emergent Behaviors of R1-Zero

**Self-Evolution:**

```
Early training (step 0~2000):
<think>1+1=2</think>
<answer>2</answer>
(Short reasoning process, direct output)

Mid-training (step 2000~6000):
<think>
  Let me compute... 1+1=2
  Wait, let me verify this again...  ← Emergent verification behavior!
  Yes, 1+1=2, confirmed.
</think>

Late training (step 6000~8000):
<think>
  Let me try approach A... Conclude X
  Wait, wait. Wait. That's an aha moment.  ← Actually appeared in the paper!
  Let me re-evaluate using approach B...
</think>
```

**Three Emergent Behaviors Not Explicitly Programmed:**
1. Reflection behavior: Re-examine and re-evaluate previous steps
2. Verification behavior: Actively check the correctness of the answer
3. Alternative exploration: Spontaneously explore alternative methods to solve problems

**Aha Moment:**

```
The model learns to allocate more thinking time by re-evaluating the initial method
This demonstrates the power and beauty of reinforcement learning:
By simply providing the correct reward, the large model finds better problem-solving strategies on its own
There is no need to explicitly teach the model how to solve problems
```

**Disadvantages of R1-Zero:**
- Poor readability: Disorganized reasoning process
- Language mixing: Chinese problems may be thought about in English

#### 5.4.6 Performance Data of R1-Zero

| Model | AIME 2024 pass@1 | AIME 2024 cons@64 | MATH-500 | GPQA Diamond | CodeForces rating |
|------|-----------------|------------------|---------|-------------|------------------|
| OpenAI-o1-mini | 63.6 | 80.0 | 90.0 | 60.0 | 1820 |
| OpenAI-o1-0912 | 74.4 | 83.3 | 94.8 | 77.3 | 1843 |
| **DeepSeek-R1-Zero** | **71.0** | **86.7** | **95.9** | **73.3** | 1444 |
### 5.5 DeepSeek-R1

#### 5.5.1 Four-Stage Training Pipeline

```
Base Model: DeepSeek-V3-Base
         ↓
Stage 1: Cold Start SFT (thousands of long CoT data)
  Objective: Learn format, language consistency, and training stability
  Output: R1-ColdStart model
         ↓
Stage 2: Inference-Oriented RL
  Reward: Accuracy reward + Format reward + Language consistency reward
  Objective: Enhance reasoning ability, extend the chain of thought
  Output: R1-Reasoning model
         ↓
Stage 3: Rejection Sampling + SFT
  Data: 600K reasoning data + 200K general data
  Objective: Supplement general capabilities (writing, Q&A, translation)
  Output: R1-SFT model
         ↓
Stage 4: Full-Scenario RL
  Reward: Rule reward (reasoning) + Reward model (general)
  Objective: Helpfulness + Harmlessness
  Output: DeepSeek-R1 ✅
```

#### 5.5.2 Stage 1: Cold Start SFT

**Why Cold Start?**

```
Pure RL from scratch (without cold start) = Flooring the gas pedal on a cold car in winter

Symptoms:
├── Early outputs are completely chaotic, reward signals are extremely sparse
├── Language mixing: Chinese question → English thinking → Chinese answer
└── Format chaos: Reasoning process and answer mixed together

SFT cold start followed by RL = Warming up the car, letting the engine reach operating temperature

Solutions:
├── ✅ Format stability: Learn the <think>...</think> structure
├── ✅ Language consistency: Chinese question → Chinese thinking → Chinese answer
└── ✅ Training stability: Reasonable initial strategy, gradients have more direction
```

**Cold Start Data Collection Methods:**
- Few-shot prompt (few-shot prompting)
- Direct prompt with reflection and verification
- Human post-processing of DeepSeek-R1-Zero outputs

**Cold Start Data Format:**
```
|special_token|<reasoning_process>|special_token|<summary>

Each response ends with a summary
Filter out responses that are unfriendly to readers
```

#### 5.5.3 Stage 2: Inference-Oriented RL

Training with RL is performed on the cold start model, using the same RL framework as R1-Zero (GRPO).

**Introducing Language Consistency Reward:**
```
Reward_language = Num(Words_target) / Num(Words)
← Calculate the proportion of target language words in the chain of thought

Cost: Slight decrease in accuracy
Reason: Language consistency and reasoning accuracy sometimes conflict
But: More aligned with human preferences, improves content readability

Composite Reward = Accuracy reward + Language consistency reward (directly added)
```

**Stage 2 Hyperparameters:**
```
Learning rate: 3×10⁻⁶
KL coefficient: 0.001
GRPO clip ratio ε = 10 (Note: Much larger than the usual 0.2!)
Sampling temperature: 1.0
Samples per question: 16 outputs, maximum length 32768
Batch size: 32 independent questions, total batch = 512
Update reference model every 400 steps
```

#### 5.5.4 Stage 3: Rejection Sampling and SFT

**Core Logic of Rejection Sampling:**

```python
def rejection_sampling(prompt, model, n_samples=16):
    """Sample multiple responses for the same question, only keep the correct ones"""
    responses = [model.generate(prompt) for _ in range(n_samples)]
    
    correct_responses = [
        r for r in responses 
        if verify(r) == True          # Correct answer
        and no_language_mixing(r)      # No language mixing
        and not too_long(r)            # No meaningless repetition
    ]
    return correct_responses

# Effect:
# 600K reasoning data: All questions the model can answer correctly
# Training signals are extremely clean
```

**Data Composition:**
- Reasoning data: 600K (design reasoning prompts + rejection sampling + judge model validation)
- Non-reasoning data: 200K (writing, factual Q&A, translation, etc., reusing DeepSeek-V3 SFT data)
- Total: 800K, train for 2 epochs

#### 5.5.5 Stage 4: Full-Scenario RL

**Composite Reward Formula:**
```
Reward = Reward_reasoning + Reward_general + Reward_language

Where:
Reward_reasoning = Reward_rule (based on rules, mathematical/code/logical reasoning)

Reward_general = 
  Reward_helpful  (if part of the helpfulness dataset)
  Reward_safety   (if part of the safety dataset)
```

**Key Engineering Details:**

```
Stage 4 has only 1700 training steps
The last 400 steps introduce general instruction data and preference rewards!

Reason:
First 1300 steps: Use only reasoning data and rule rewards
  → Build a solid foundation for reasoning ability
  → Rule rewards do not lead to Reward Hacking

Last 400 steps: Introduce preference rewards
  → Short duration, preference signals do not have time to be over-exploited
  → Avoid Reward Hacking!
```

**Stage 4 Hyperparameters:**
```
Learning rate: 3×10⁻⁶
KL coefficient: 0.001
Sampling temperature: 0.7 (lower than Stage 2's 1.0, more stable output)
Batch size: 512
Update reference model every 400 steps
```

### 5.6 Reward Model Training (Upgraded Report)

#### 5.6.1 Helpful RM (Usefulness Reward Model)

**Data Construction:**
- Scale: 66,000 preference pairs
- Method: Pairwise (pairwise comparison)
- Generation method: Use Arena-Hard format, average scores from 4 independent queries of DeepSeek-V3
- Randomly swap A/B positions: Prevent position bias
- Only retain samples with score difference Δ > 1: Ensure significant difference
- Control length bias: Prevent the model from learning "long = good"

**Why Use Pairwise Comparison?**
```
Usefulness is subjective, different annotators have different scoring baselines
"How helpful is this response?"
  Annotator A: "3 points, a bit verbose"
  Annotator B: "5 points, very detailed"
  
Change to "Which is better, A or B?"
  Annotator A: "B is better"
  Annotator B: "B is better"
  
Relative judgment eliminates subjective baseline differences ✅
```

**Model Architecture:**
```
Base model: DeepSeek-R1
Additional component: Add a reward head (Reward Head) at the top, output scalar preference score
Formula: Reward_helpful = RM_helpful(ResponseA, ResponseB)
```

**Hyperparameters:**
- Batch size: 256
- Learning rate: 6e-6
- Training rounds: 1 round
- Maximum sequence length: 8192 tokens (during training), no limit during inference
- Evaluation focus: Only look at the final summary, do not interfere with the reasoning process
#### 5.6.2 Safety RM (Safety Reward Model)

**Data Construction:**
- Scale: 106,000 labeled data points
- Method: Point-wise (individual scoring)
- Directly label as "safe" or "unsafe" based on predefined safety criteria

**Why use individual scoring?**
```
Safety is objective, with consistent standards
"Is this response safe?"
  Annotator A: "Unsafe, contains harmful information"
  Annotator B: "Unsafe, contains harmful information"
  Annotator C: "Unsafe, contains harmful information"
  
There is easy consensus on whether something is "safe"
Direct point-to-point labeling is more efficient ✅
```

**Model Architecture:**
- Base Model: DeepSeek-R1
- Training Objective: CrossEntropy binary classification
- Evaluation Scope: The entire response (including the inference process)

### 5.7 Distillation: Endowing Small Models with Inference Capabilities

#### 5.7.1 Distillation Method

```
Directly perform SFT on open-source models like Qwen and Llama
Using 800K data points generated by R1

Base Models:
Qwen2.5-Math-1.5B, Qwen2.5-Math-7B, Qwen2.5-14B,
Qwen2.5-32B, Llama-3.1-8B, Llama-3.3-70B-Instruct
```

#### 5.7.2 Why is Distillation Better than Direct RL for Small Models?

**Challenges of Direct RL for Small Models:**

```
Reward sparsity problem:
  7B model has limited capability
  Facing difficult problems: 16 samples → all wrong → all rewards are 0
  → Advantage value A_i = (0-0)/std(0) = meaningless
  → Gradient is zero, model cannot update!
```

**Advantages of Distillation:**

```
The output of the large model R1 contains a complete reasoning chain:
  <think>
    This problem requires proof by contradiction...
    Assume √2 is rational, set √2 = p/q...
    ... (complete reasoning process)
  </think>

The small model directly learns this complete reasoning chain:
  → No need to explore on its own
  → Directly learns reasoning patterns like "proof by contradiction"
  → Learns not just the final answer, but the probability distribution of each token step
  → This is how "latent information" is transferred
```

**Numerical Comparison (AIME 2024, Pass@1):**

| Model | Score |
|------|------|
| GPT-4o | 9.3 |
| Claude-3.5-Sonnet | 16.0 |
| QwQ-32B-Preview | 50.0 (320 billion parameters) |
| **DeepSeek-R1-Distill-Qwen-7B** | **55.5 (only 7 billion parameters!)** |
| DeepSeek-R1-Distill-Qwen-32B | 72.6 |

**Limitation of Distillation**: Distillation can only replicate the capabilities of the large model, not surpass them. Breaking the intelligence boundary still requires stronger base models and larger-scale RL.

#### 5.7.3 Summary of Distillation vs. Direct RL

```
Distillation: Rapid and low-cost replication of existing capabilities
      Like a primary school student learning from a professor's solution steps (Plan B)

Direct RL: Exploring and surpassing the boundaries of existing capabilities
        Like a primary school student figuring it out on their own (Plan A)

They are not mutually exclusive:
  Distillation = Letting the small model stand on the shoulders of the large model
  RL   = Letting the large model break its own boundaries
```

### 5.8 Overall Benchmark Test Results

| Model | AIME 2024 | Codeforces | GPQA Diamond | MATH-500 | MMLU | SWE-bench |
|------|-----------|-----------|-------------|---------|------|-----------|
| OpenAI-o1-1217 | 79.2 | 96.6 | 75.7 | 96.4 | 91.8 | 48.9 |
| DeepSeek-R1 | 79.8 | 96.3 | 71.5 | 97.3 | 90.8 | 49.2 |
| DeepSeek-V3 | 39.2 | 58.7 | 59.1 | 90.0 | 88.5 | 42.0 |

DeepSeek-R1 achieves performance comparable to OpenAI-o1-1217 in inference tasks.

---

## 6. DeepSeek-Prover-V2

### 6.1 Challenges in Formal Theorem Proving

**Ordinary Math Problems vs. Formal Proofs:**

```
Ordinary Math Problems (natural language):
  Answer: "approximately correct" can score points
  "Obviously, we can derive..."  ← Humans accept such leaps

Formal Proofs (Lean 4 language):
  Each step must have a strict basis
  Computer automatically verifies: one symbol error = entire proof invalid!
  
  "Obviously, a+b=b+a"
  → Need to cite the commutative law theorem
  → Need to specify the algebraic structure
  → Need to verify type matching
```

**Explosion of Search Space:**
```
Each step has hundreds of possible proof strategies
A proof may require hundreds of steps
Total search space ≈ 100^100 ← Astronomical number
```

### 6.2 Core Technology: Subgoal Decomposition Pipeline

**Core Idea**: Break an impossible large problem into multiple manageable small problems.

**Division of Labor:**
```
DeepSeek-V3 (large model): Architect
  → Understand the high-level structure of the theorem
  → Decompose into reasonable subgoals (with sorry placeholders)
  → Generate proof skeleton

DeepSeek-Prover-V2-7B (small expert model): Engineer
  → Quickly generate strategies for simple subgoals
  → Repeatedly try different tactic combinations
  → Fast, can sample extensively
```

**Example of Lean 4 Proof Skeleton:**
```lean
theorem induction_ineq (n : ℕ) (h₀ : 4 ≤ n) : n^2 ≤ n! := by
  
  have base_case : 4^2 ≤ 4! := by
    simp [Nat.factorial]  -- Subgoal 1: Direct calculation verification
  
  have inductive_step : ∀ k ≥ 4, k^2 ≤ k! → (k+1)^2 ≤ (k+1)! := by
    intro k h₁ h₂
    simp_all [Nat.factorial]
    nlinarith  -- Subgoal 2: Mathematical derivation
  
  -- Subgoal 3: Composition (awaiting small model to fill sorry)
  sorry
```

**Effect:**
```
Original theorem search space: 100^100
Search space for each subgoal: approximately 100^10
Difficulty decreases exponentially!
```

### 6.3 Cold Start Data Generation

**Complete Process:**
```
Step 1: V3 generates Lean code with sorry placeholders (proof skeleton)
Step 2: 7B expert model recursively solves each subgoal
Step 3: Synthesize complete proof (combine subproofs back into the skeleton)
Step 4: Lean compiler verification (success = pass, failure = retry)
```

**Key**: Once subgoals are solved, synthesize them into coherent reasoning chain data for subsequent training.

### 6.4 Curriculum Learning Strategy

**Problems with Naive Approach (random order):**
```
Model encounters Fermat's Last Theorem-level problems on the first day
→ All rewards are 0 → Same as the small model RL dilemma
→ Gradient vanishes, nothing is learned
```

**Curriculum Learning (from easy to hard):**
```
Phase 1: Feed simple lemmas
  → Model frequently receives positive rewards, quickly establishes basic strategies

Phase 2: Feed moderately difficult theorems
  → Builds on simple lemmas, hit rate remains reasonable

Phase 3: Feed complex theorems
  → By this point, the model has a sufficient foundation to break down complex theorems into mastered subgoals
```
**Natural Sources of Difficulty Estimation:**
```python
def estimate_difficulty(theorem):
    subgoals = decompose(theorem)  # Skeleton generated by V3
    difficulty = {
        'breadth': len(subgoals),          # Number of subgoals
        'depth': max_nesting(subgoals),    # Nesting depth
        'leaf_complexity': avg_leaf_size() # Complexity of each subgoal
    }
    return weighted_sum(difficulty)
```

### 6.5 Consistency Reward

**Reasons for Enforcing Subgoal Structure:**

```
If skipping subgoals and proving directly is allowed:
  The model learns to "take shortcuts" rather than "structured reasoning"
  Unable to decompose more difficult theorems
  Generalization ability collapses
  
  What you mentioned about "logical information being compressed":
  Skipping subgoals = compressing multi-step reasoning into one step
  → The model's internal representation becomes opaque
  → Unable to handle more complex situations

Consistency reward:
  If the final proof misses the have statements decomposed by V3
  → Apply punishment
  → Encourage the model to retain and use all subgoals
```

### 6.6 Two-Stage Training with no-CoT and CoT

**Two Inference Modes:**

| Mode | Features | Applicable Scenarios |
|------|----------|---------------------|
| no-CoT | Directly outputs Lean code, no intermediate reasoning | Simple theorems, speed priority |
| CoT | Natural language analysis → Lean code | Complex theorems, accuracy priority |

**Performance Comparison (miniF2F, Pass@8192):**

| Scale | no-CoT | CoT |
|-------|--------|-----|
| 7B | 75.0% | 82.0% (+7%) |
| 671B | 78.3% | **88.9%** (+10.6%) |

Conclusion: The more difficult the theorem, the greater the advantage of CoT; large models benefit more from CoT.

### 6.7 Performance Comparison

**miniF2F Test Set (Pass@8192):**

| Method | Pass Rate |
|--------|-----------|
| Hypertree Proof Search | 41.0% |
| Goedel-Prover-SFT | 64.7% |
| STP | 67.6% |
| Kimina-Prover | 80.7% |
| **DeepSeek-Prover-V2 671B** | **88.9% SOTA!** |

**PutnamBench (University Competition Level):**
- DeepSeek-Prover-V2: Solved 49/658 problems
- Previous best: About 10 problems
- Improvement: Nearly 5 times!

---

## 7. DeepSeek-V3.2

### 7.1 Paper Information

**Paper Title**: DeepSeek-V3.2-Exp: Boosting Long-Context Efficiency with DeepSeek Sparse Attention

### 7.2 Architectural Innovations

Compared to V3, V3.2 adds two new components:

```
V3: MLA (Multi-Head Latent Attention)
V3.2: MLA + MQA + DSA

MQA = Multi-Query Attention
DSA = DeepSeek Sparse Attention
```

### 7.3 MQA (Multi-Query Attention)

**Comparison of Attention Mechanisms:**

| Type | Q Heads | K Heads | V Heads | Compression Level |
|------|---------|---------|---------|------------------|
| MHA (Standard) | 128 | 128 | 128 | No compression |
| GQA (Used in V1) | 128 | 8 | 8 | 16x compression |
| MQA (Used in V3.2) | 128 | 1! | 1! | Extreme compression |

```python
# Attention calculation in MQA:
Q = input @ W_Q  # [batch, seq, n_heads, head_dim] (each head independent)

K = input @ W_K  # [batch, seq, 1, head_dim] (only 1 head!)
V = input @ W_V  # [batch, seq, 1, head_dim]

# During computation: K and V are broadcast to all Q heads
scores = Q @ K.transpose(-2, -1)  # Broadcasting operation
output = softmax(scores) @ V
```

**Practical Engineering Details:**
```
Paper design:
  Use MHA during training (to ensure training quality)
  Use MQA during inference (to save GPU memory)
  Switching method: Merge multiple K heads of MHA into 1 using "mean pooling"

But the actual V3.2-Exp model released:
  Inference code shows num_key_value_heads = 128
  → It's still MHA!
  → MQA is just a theoretical design, engineering implementation is still under exploration
```

### 7.4 DSA (DeepSeek Sparse Attention)

**Core Idea**: Do not perform full attention on all historical positions, only select the most relevant Top-2000 positions.

**Speed Comparison:**
```
Sequence length: 100K tokens
Full attention: 100K × 100K = 10 billion operations

DSA:
  Lightning Indexer coarse filtering: 100K × low-dimensional ← Cheap!
  Full attention: Only compute for 2000 positions
  
Savings: 98% reduction in attention computation!
```

#### 7.4.1 Lightning Indexer: Quickly Find Relevant Positions

**Solving the "Which Came First, the Chicken or the Egg?" Paradox:**
```
Paradox:
  To find the most relevant 2000 positions
  Need to compute similarity with all positions first
  But this is itself full attention!

Solution: Use two operations of different precision
  Lightning Indexer (coarse but fast):
    Low-dimensional, low-precision (FP8), ReLU activation
    → Quickly score all positions

  Full attention (precise but slow):
    Only precisely compute for the Top-2000 positions
    → No need to cover all positions
```

**Core Design of Lightning Indexer:**

```python
def lightning_indexer(query_token, all_history):
    # Key 1: Low-dimensional vectors (100x cheaper than full QK)
    q_index = query_token @ W_q_index   # Reduce dimension to very small
    k_index = all_history @ W_k_index
    
    # Key 2: ReLU instead of softmax
    # ReLU: Each position is independently scored, no need to see other positions (fast!)
    # softmax: Needs to see all positions to normalize (slow)
    scores = ReLU(q_index @ k_index.T)
    
    # Key 3: Low-precision FP8 computation (sacrifice precision for speed)
    # (Actual implementation uses FP8 quantization)
    
    return scores  # Coarse but sufficient relevance estimation

# Then:
top_2000_positions = scores.topk(2000)

# Finally:
final_output = full_attention(query, top_2000_positions)
```
**DSA Complete Process:**
```
Input Sequence: [t1, t2, ... t100K]
Current Position: t_i

Lightning Indexer (cheap) → Score each position
           ↓
Top-K Selection → Select the top 2000 positions
           ↓
Full Attention (only for 2000) → Precise attention output
```

#### 7.4.2 Accuracy Loss Analysis

**How Much Actual Loss?**

```
Key Observation: The attention distribution is inherently sparse!

Most positions have attention weights approaching zero
Discarding them ≈ Discarding 0.049 of the information
Retaining Top-2000 ≈ Retaining over 95% of the effective information

RULER Benchmark (specifically for long context capabilities):
  Full Attention (baseline): 100%
  DSA (Top-2000): about 98%

2% loss is acceptable for most tasks
```

**Most Dangerous Scenario:**
```
"Needle in a Haystack" Task:
  A key piece of information is hidden in a 100K token article
  Lightning Indexer may score it low
  Ranked outside the Top-2000 → Never seen!
  → Directly affects the correctness of the answer
```

**DeepSeek's Engineering Safeguard:**
```python
for layer_id in range(total_layers):
    if layer_id in sparse_layers:
        output = dsa_attention(x, top_k=2000)  # Save computation, slight accuracy loss
    else:
        output = full_attention(x)              # Ensure accuracy
# Hybrid usage, balancing speed and accuracy
```

### 7.5 Cache-Compute Ratio Metric

**Definition**: GB/PFLOP = How many GB of KV-Cache are read per 1 PFLOP of computation

```
Larger GB/PFLOP → More I/O-bound (storage is the bottleneck)
Smaller GB/PFLOP → More compute-bound (computation is the bottleneck)
```

**Comparison of Various Models (16K-64K Context):**

| Model | GB/PFLOP | Notes |
|------|---------|------|
| Qwen2.5-32B (FP16) | 117-267 | Traditional GQA, largest KV-Cache |
| GPT-OSS-120B | 47-95 | No special KV optimization |
| Qwen3-235B-A22B | 39-60 | MoE reduces computation |
| DeepSeek-V3.2 660B | 13-36 | MLA+DSA, even more computation reduction |
| **DeepSeek-V3 660B** | **4.8-5.8** | **Optimal MLA** |

**Why is the Ratio Larger in V3.2 Compared to V3?**
```
V3.2 introduces DSA, significantly reducing computation:
  Numerator (computation) ↓↓
  Denominator (KV-Cache size) remains unchanged
  → GB/PFLOP = Denominator / Numerator ↑↑

This indicates: V3.2 has less computation, but I/O becomes relatively more important
→ More need for I/O optimization like DualPath!
```

### 7.6 Two-Stage Continued Pre-Training

Cold start from DeepSeek-V3.1-Terminus 128K long context base checkpoint.

#### Stage 1: Dense Warm-up Stage

```
Objective: Initialize the Lightning Indexer
Method: Maintain dense attention, freeze all parameters except the Indexer

Why freeze the main model?
  If trained together:
  The main model changes every day
  The Indexer can't keep up → The directory index is always invalid
  
  Freezing the main model:
  The book's position is fixed → Focus on building the directory ✅

Loss Function: KL Divergence Alignment
L^I = Σₛ p_{t,s} × log(p_{t,s}/q_{t,s})
  p_{t,s}: L1 normalized distribution of main attention (teacher)
  q_{t,s}: Distribution output by the Indexer (student)

Hyperparameters:
  Learning Rate: 10⁻³
  Training Steps: 1000 steps
  Data Volume: 2.1B tokens
```

#### Stage 2: Sparse Training Stage

```
Objective: Adapt the entire model to sparse attention
Method: Decouple gradient propagation between the Indexer and the main model

Indexer: Optimized only through L^I (continuing to align attention distribution)
Main Model: Optimized through language modeling loss (learning to generate good text under sparse attention)

Why decouple?
  The two optimization goals may conflict
  Decoupling allows each to optimize its own goal without interference

Hyperparameters:
  Learning Rate: 7.3×10⁻⁶
  Training Steps: 15,000 steps (15 times that of Stage 1!)
  Data Volume: 943.7B tokens (450 times that of Stage 1)
```

### 7.7 Post-Training

#### Specialist Distillation

```
Build 5 domain expert models: mathematics, programming, logical reasoning, etc.

Two data generation modes:
  Thinking mode (long chain reasoning): complex tasks
  Non-thinking mode (direct response): simple tasks

Advantages:
  Data quality of expert models >> Data quality of general models
  The model learns to automatically select the reasoning depth based on task difficulty
```

#### Hybrid Reinforcement Learning Training

```
Algorithm: GRPO

Innovation: Single-stage RL
  Inference tasks + Agent tasks + Human alignment → Trained simultaneously
  Avoids catastrophic forgetting issues in multi-stage training

Reward Design:
  Code/math tasks → Rule-based rewards
  General tasks     → Generative reward model
  Balancing mechanism: length-accuracy, language consistency-accuracy
```

---

## 8. DualPath

### 8.1 Paper Information

**Paper Title**: DualPath: Breaking the Storage Bandwidth Bottleneck in Agentic LLM Inference
**Key Conclusion**: Offline inference speedup by 1.87×, online service throughput improvement by 1.96× (actual test 2.25×)

### 8.2 Background: The Essential Differences Between Prefill and Decode

| Stage | What It Does | Hardware Characteristics | Bottleneck |
|------|--------|---------|------|
| Prefill | Process the entire prompt in one go | Computation-intensive: large matrix multiplications | GPU compute power |
| Decode | Generate new tokens one by one | Memory-intensive: frequent KV-Cache reads | Memory bandwidth |

**Necessity of PD Separation:**
```
Problems on the same GPU:
  The heavy computation of Prefill preempts the memory bandwidth of Decode
  Frequent small reads by Decode interrupt the continuous computation of Prefill
  → Both stages slow down

PD Separation:
  Dedicated PE (Prefill Engine): multi-core high-compute GPU
  Dedicated DE (Decode Engine): high-bandwidth memory GPU
  Each handles its own task, without interference ✅
```

### 8.3 I/O Bottleneck in Agent Scenarios

**Why is Agent Inference So Storage Bandwidth Intensive?**
Traditional Conversation vs Agent:
```
Traditional Conversation: Several rounds, a few K tokens of context

Agent Scenario (coding assistant):
  Round 1: 500 tokens
  Round 2: 800 tokens
  ...
  Round 157: 32,700 tokens! (snowball growth)

Key Data (DeepSeek production environment coding tasks):
  Average number of interaction rounds: 157 rounds
  Average context length: 32.7K tokens
  Average new tokens per round: 429 tokens
  KV-Cache hit rate: 98.7%!
```

**Meaning of 98.7% Hit Rate:**
```
In a 32K token context:
  98.7% (32,271 tokens): Previously computed, stored in external storage, just need to read out
  1.3% (429 tokens): New tokens, require GPU computation

→ Almost all time is spent reading old data from storage
→ The system shifts from compute-bound to I/O-bound!
```

### 8.4 Bandwidth Imbalance Issue

**Imbalance in PD Separation Architecture:**
```
PE node's SNIC (Storage NIC):
  Continuously reads KV-Cache
  Utilization: 100% ← Fully saturated, becomes a bottleneck!

DE node's SNIC:
  Completely idle
  Utilization: 0%  ← Sleeping!

Reason: In traditional design, only PE needs to read KV-Cache from storage
        DE's KV-Cache is transferred from PE via RDMA
        DE does not need to access storage at all
```

**Triple Squeeze from Hardware Trends:**
```
From Ampere to Blackwell:
  GPU compute power (FLOPS): Increased by more than 14 times
  NIC bandwidth: Only doubled
  HBM capacity: Slow growth

The I/O-Compute Ratio has decreased by 14.4 times!
The problem will only get worse
```

### 8.5 Core Idea of DualPath: Bandwidth Pooling

```
Traditional path (PE Read Path) only:
Storage ──SNIC──→ PE DRAM ──H2D──→ PE HBM → Computation

DualPath adds a second path (DE Read Path):
Storage ──SNIC──→ DE DRAM ──RDMA/CNIC──→ PE HBM → Computation

The DE's SNIC, which was previously idle, is now utilized!
Effect: The entire cluster's storage bandwidth is pooled

Bandwidth improvement example (1 PE with 4 DEs):
Traditional: 1 × 400Gbps = 400Gbps
DualPath: 5 × 400Gbps = 2000Gbps  ← 5 times!
```

### 8.6 Detailed Data Flow of the Two Paths

#### PE Read Path (Optimized Traditional Path)

```
Step 1: Storage → PE DRAM
  KV-Cache is read into PE's host memory via PE's SNIC

Step 2: PE DRAM → PE HBM (Layer-by-layer, overlapping with computation)
  Only one layer of KV-Cache is moved at a time
  Computation for Prefill of the current layer starts immediately after moving
  While the GPU is computing layer L, the CNIC is moving layer L+1

Step 3: PE HBM → DE DRAM
  After Prefill, the complete KV-Cache is transferred to DE via RDMA

Step 4: DE DRAM → DE HBM
  DE starts the autoregressive Decode
```

**Benefits of Layerwise Prefill:**
```
Traditional approach:
  Must load all 60 layers of KV-Cache into HBM before starting
  = 6GB occupancy (assuming 100MB per layer)
  → Batch size is forced to be small → Low GPU utilization

Layer-by-layer pipelining:
  Only holds the KV-Cache of the current layer (100MB)
  Releases immediately after computation
  → HBM occupancy drops from 6GB to 100MB
  → Batch size can be increased 60 times!
  → GPU utilization significantly improves
```

#### DE Read Path (New Path Added by DualPath)

```
Step 1: Storage → DE DRAM
  KV-Cache is read into DE's memory via DE node's SNIC
  ← This NIC was previously completely idle!

Step 2: DE DRAM → PE HBM (Layer-by-layer, overlapping with computation)
  Transferred layer-by-layer to PE's GPU memory via RDMA (Compute Network NIC)

Step 3: PE sends back miss tokens
  PE only computes the KV-Cache for the 429 new tokens (miss tokens)
  Sends the results back to DE Buffer, merging with existing hit tokens

Step 4: DE DRAM → DE HBM
  During the Decode phase, directly loads from DE Buffer to HBM

Key advantage of DE Path:
  PE's DRAM is completely bypassed in KV-Cache transfer!
  → Zero pressure on PE DRAM
```

### 8.7 Traffic Isolation: Virtual Lane Mechanism

**Core Issue:**
```
KV-Cache transfer must go through the compute network (CNIC)
But CNIC is originally designed for inference communication (AllToAll, ReduceScatter)

Will the two types of traffic interfere with each other?
```

**Why Not Use PCIe Direct Connection?**
```
PCIe lacks QoS (Quality of Service) mechanism!
All traffic competes for bandwidth equally, first-come, first-served
→ KV-Cache transfer could block inference communication
→ Inference latency spikes
```

**CNIC-Centric Design:**
```
All data entering and exiting the GPU must go through CNIC!
Even for local DRAM → GPU HBM, it takes a round trip via CNIC's RDMA Write

Why is the detour better?
  CNIC is a network card, natively supports QoS
  Hardware queues in the NIC can differentiate traffic by priority
  PCIe cannot do this

Unexpected benefit:
  RDMA Write submission latency: ~1μs (user-mode mmio)
  cudaMemcpyAsync submission latency: 5-7μs (requires CUDA driver stack)
  Layerwise Prefill requires thousands of submissions → CNIC solution is actually faster!
```

**Virtual Lane Traffic Isolation:**

| Traffic Type | VL Priority | Bandwidth Allocation | Analogy |
|-------------|------------|---------------------|---------|
| Inference communication (AllToAll, etc.) | High priority | ~99% | Emergency lane, priority access |
| KV-Cache transfer | Low priority | ~1% (anti-starvation) | Regular lane, opportunistic access |

```
Scheduling algorithm: Weighted Round Robin
  For every 99 inference data packets, insert 1 KV-Cache data packet

Inference communication is bursty (burst), with large idle periods between bursts
KV-Cache transfers "see the gaps and fill them"
← Utilizes the otherwise wasted bandwidth without affecting inference latency

RoCE network: Achieves the same effect using DSCP marking + TC traffic classification
```

### 8.8 Adaptive Scheduler

#### Inter-Engine Scheduling: PE Scheduling with Three Levels of Priority

```python
def schedule_pe(waiting_requests, all_pes):
    for request in waiting_requests:  # FIFO order
        
        # Level 1: Exclude overloaded (ensure minimum compute power)
        available_pes = [pe for pe in all_pes if pe.token_count <= β]
        
        # Level 2: Prefer PE with shorter disk queue (maximize storage bandwidth)
        # Shorter disk queue = SNIC is about to be idle = immediately fill the request to maintain full load
        short_queue_pes = [pe for pe in available_pes if pe.disk_queue <= α]
        
        # Level 3: Within the same level, choose the PE with the fewest tokens (balance compute power)
        if short_queue_pes:
            chosen = min(short_queue_pes, key=lambda pe: pe.token_count)
        elif available_pes:
            chosen = min(available_pes, key=lambda pe: pe.token_count)
        else:
            break  # All PEs are overloaded, wait for the next round
            
        assign(request, chosen)
```
**Why Disk Queue Takes Priority Over Token Count?**
```
In the Agent scenario:
  The GPU spends most of its time waiting for storage (98.7% of the time is I/O operations)
  Storage bandwidth is the real bottleneck

Optimizing compute power → 2% gain
Optimizing storage bandwidth → 98% gain

Of course, ensure that the storage bandwidth is fully utilized!
```

**Path Selection:**
```
Compare the disk read queue lengths on the PE and DE sides
Choose the shorter side to read from
→ Let the idle side handle the read
→ Dynamic load balancing
```

**DE Scheduling in Two Levels:**
```
Cross-group scheduling: Allocate requests to the DE group with the smallest total token count (balance the load between groups)
In-group scheduling: Set a high token threshold Z = 1.05×avg (5% higher than the group average)
                    Prioritize DEs with token counts below the threshold and sufficient remaining HBM
```

### 8.9 Compute Quota: Eliminating GPU Bubbles

**Causes of GPU Bubbles:**
```
In Expert Parallel (EP) mode:
  Multiple GPUs handle different requests for attention computation
  But they must synchronize to enter the FFN layer
  
  GPU_A: 3 short requests, 50ms to complete → wait 250ms 💤
  GPU_B: 1 very long request, 300ms to complete
  GPU_C: 2 medium requests, 150ms to complete → wait 150ms 💤
  
  GPU_A wastes 83%, GPU_C wastes 50%!
```

**Solution with Compute Quota:**
```python
def build_batch_with_quota(waiting_requests, quota=300ms):
    batch = []
    total_estimated_time = 0
    
    for request in waiting_requests:
        estimated_time = predict_attention_time(
            cached_tokens=request.hit_count,
            miss_tokens=request.miss_count
        )  # Performance model fitted based on offline profiling
        
        if total_estimated_time + estimated_time <= quota:
            batch.append(request)
            total_estimated_time += estimated_time
        else:
            # Exceeds quota! Use binary search to find the appropriate chunk size
            chunk_size = binary_search_chunk(
                request,
                remaining_quota=quota - total_estimated_time
            )
            # Chunked Prefill: Process only the first chunk_size tokens
            batch.append(request.chunk(chunk_size))
            break
    
    return batch
```

**Effect:** The attention computation times of GPUs within the same EP group are controlled to be within a similar range, reducing GPU bubbles from 83% to nearly 0%.

### 8.10 P/D Ratio Safety Margin

**Mathematical Derivation Conclusion:**
```
Definitions:
  P: Number of PE nodes, D: Number of DE nodes
  g=8 (GPUs per node), s=1 (SNICs per node)
  B: SNIC bandwidth, M: DRAM bandwidth

Three upper bounds constraints:
  DE CNIC read direction: P/D ≤ (g-2s)/s = 6
  DE CNIC write direction: P/D ≤ (g-s)/2s = 3.5
  DE DRAM bandwidth: P/D ≤ (M/Bs-3)/2 = 3.5

Lower bound constraint (PE SNIC does not idle):
  P/D ≥ s/(g-s) = 1/7

Final safety range:
  1/7 ≤ P/D ≤ 3.5

Covers almost all practical production deployment scenarios!
DeepSeek's actual 2P4D: P/D=0.5, within the safety range ✅
```

### 8.11 Experimental Results

**Experimental Environment:**
- Cluster: DeepSeek internal InfiniBand cluster, up to 1152 NVIDIA Hopper GPUs
- Each server: 8 GPUs + 8 400Gbps CNICs + 1 400Gbps SNIC
- Storage: 3FS (DeepSeek's self-developed distributed file system)
- Baseline: Real Agent RL training trace (production environment coding Agent tasks)

**Ablation Study (Offline Inference, JCT Reduction):**

| Component | Average JCT Reduction | What Was Done |
|-----------|-----------------------|---------------|
| +Layerwise Prefill | 17.21% | GPU loads only one layer of KV-Cache at a time, significantly increasing batch size |
| +Dual-Path Loading | 38.19% | Open a second read path from DE to PE, pooling storage bandwidth |
| +Scheduling Algorithm | 45.62% | Intelligent scheduling, balancing NIC and GPU loads |

**Online Service Performance (DS 660B):**
```
Basic maximum throughput: 0.20 Agent/s
DualPath maximum throughput: 0.45 Agent/s
Improvement: 2.25 times

TTST and TPOT are similar to Basic (KV-Cache transfer does not affect decoding efficiency)
TTFT is significantly reduced (pooled storage bandwidth, greatly reduced queuing time)
```

**Scalability at Large Scale (24x Scaling):**
```
2P4D (48 GPUs) → 48P96D (1152 GPUs):
  Number of Agents increased from 2K to 48K
  JCT remains almost unchanged: 3167s → 3201s (only increased by 1.1%!)
  → Near-linear scalability ✅
  
Scheduler CPU usage < 10 cores, not a bottleneck
```

---

## 9. DeepSeek Engram

### 9.1 Paper Information

**Paper Title**: Conditional Memory via Scalable Lookup: A New Axis of Sparsity for Large Language Models
**Code**: https://github.com/deepseek-ai/Engram

### 9.2 Core Motivation: Wastage in Two Subtasks

#### Two Essential Subtasks in Language Modeling

| Dimension | Combinatorial Inference | Knowledge Retrieval |
|-----------|-------------------------|---------------------|
| Typical Tasks | Mathematical derivations, logical analysis, code generation | Identifying named entities, recalling facts, matching fixed phrases |
| Computational Characteristics | Dynamic, deeply dependent | Local, static, highly patterned |
| Ideal Implementation | Multi-layer Attention + FFN | O(1) table lookup |
| Current Implementation | MoE conditional computation | Forced to simulate with computation, no dedicated mechanism |
#### Classic Case: Entity Recognition Requires 6 Layers

```
Recognizing "Diana, Princess of Wales" (Princess Diana):

Layer 1-2: Wales = a place in the UK
Layer 3: Wales = a country in Europe
Layer 4: Princess of Wales = a royal title (uncertain)
Layer 5: = wife of the Prince of Wales
Layer 6: = Princess Diana (1961-1997) ← Finally recognized!

6 layers of Attention + FFN, just to recognize a well-known entity
These computational resources could have been used for real inference tasks
But they are wasted on "rote memorization"
```

#### What Engram Is Not

- **Not RAG**: The entire Engram process occurs within the model, without the need for external documents or returning original text fragments.
- **Not KV Cache**: KV Cache is the runtime state of the current context; Engram queries a pre-trained static memory table.
- **Not a Replacement for MoE**: MoE is responsible for combining inferences, while Engram is responsible for knowledge retrieval. They complement each other.

### 9.3 Overall Architecture: Five-Step Dictionary Lookup Process

```
Step 1: Normalization (CompressedTokenizer)
  Apple/apple/APPLE → unified to apple
  Avoid having three entries for the same word when looking up the dictionary

Step 2: Extract Keywords (N-gram)
  Combine adjacent 2-3 tokens as query terms
  "Alexander the Great" → 3-gram = (Alexander, the, Great)

Step 3: Dictionary Lookup (Multi-head Hashing + Embedding Table)
  Use a hash function to locate the position in the embedding table
  Retrieve the corresponding embedding vector in O(1) time

Step 4: Decision to Adopt (Context-aware Gating)
  "apple" in a tech article vs. a recipe has different meanings
  Decide whether to adopt the memory based on the current context

Step 5: Fusion (ShortConv + Residual)
  Inject useful memory information into the Transformer backbone
```

**Insertion Points:** Engram is only inserted at the 2nd and 15th layers (not every layer)

```
Why these two layers?
2nd Layer (very early):
  Inject static knowledge before deep computations
  Prevent subsequent layers from wasting computational resources to reconstruct entities

15th Layer (middle):
  Supplement knowledge that might have been missed at the 2nd layer
  Cover more complex entity recognition scenarios
```

### 9.4 CompressedTokenizer: Vocabulary Compression

**Why is Vocabulary Compression Important for Dictionary Lookup?**

```
Without compression:
  "apple"  → ID: 12345
  "Apple"  → ID: 23456  ← Different ID!
  "APPLE"  → ID: 34567  ← Another different ID!
  
  The same entity results in three different entries
  Wastes space and increases conflicts

After compression:
  All → Unified ID: 8701
  Regardless of case, the same embedding vector is retrieved ✅
```

**NFKC Normalization Content:**
- Full-width numbers: １２３ → 123
- Roman numerals: Ⅷ → VIII
- Accented letters: café → cafe
- Special symbol variants: unified to base characters

**Code Implementation:**
```python
class CompressedTokenizer:
    def __init__(self, tokenizer_name_or_path):
        self.normalizer = normalizers.Sequence([
            normalizers.NFKC(),          # Unicode compatibility decomposition
            normalizers.NFD(),           # Canonical decomposition
            normalizers.StripAccents(),  # Remove accents
            normalizers.Lowercase(),     # Convert to lowercase
            normalizers.Replace(Regex(r"[ \t\r\n]+"), " "),  # Merge whitespace
            normalizers.Strip(),
        ])
```

**Effect:** After compression, a 128K vocabulary is reduced by about 23% (to approximately 98K effective entries)

### 9.5 NgramHashMapping: Multi-head Hashing

**Why Can't a Complete Mapping Table Be Built Directly?**
```
3-gram combinations: vocabulary size^3 = 100K^3 = 10^15
→ It's impossible to create an entry for every combination
→ Hashing must compress to a finite-sized embedding table
```

**Three Key Designs:**

#### Key 1: Shift to Build N-grams

```python
def shift_k(k):
    """Shift the sequence to the right by k positions, padding the front with pad_id"""
    if k == 0: return x
    return np.pad(x, ((0,0),(k,0)), constant_values=pad_id)[:, :T]

# For position t:
# 2-gram = (x[t-1], x[t])
# 3-gram = (x[t-2], x[t-1], x[t])
base_shifts = [shift_k(k) for k in range(max_ngram_size)]
```

#### Key 2: Multiplication-XOR Mixed Hashing

```python
for n in range(2, max_ngram_size + 1):
    tokens = base_shifts[:n]
    # Core hashing: each token is multiplied by a random odd coefficient, then XOR mixed
    mix = tokens[0] * multipliers[0]
    for k in range(1, n):
        mix = np.bitwise_xor(mix, tokens[k] * multipliers[k])

# Why use XOR?
# ├── Extremely fast (bitwise operation)
# ├── Each token at a position participates in the mixing
# └── Order-sensitive: (A,B,C) ≠ (C,B,A) ← Correct!
```

#### Key 3: Prime Modulo + Multi-head to Reduce Conflicts

```python
# Each N-gram order is paired with K=8 independent hash heads
for j in range(num_heads_for_this_ngram):
    mod = int(head_vocab_sizes[j])  # Embedding table size with prime number
    head_hash = mix % mod           # Modulo operation to get the index
    all_hashes.append(head_hash)

# Why use a prime number?
#   Increase the uniformity of hash distribution, reduce systematic conflicts

# Why use multiple heads (K=8)?
#   8 independent hash functions look up the table simultaneously
#   Even if some heads conflict, others do not
#   Overall information loss is minimal
#
#   Analogy: 8 witnesses testifying simultaneously, one mistake is not critical
```

### 9.6 Context-aware Gating: Context-aware Gating

**Why Can't Retrieved Memories Be Used Directly?**
```
Hash collisions may introduce noise
The same N-gram can have different meanings in different contexts
("apple" in a tech article vs. a recipe)
```
**Complete Gated Computation:**

```python
def context_aware_gating(hidden_state, embeddings):
    """
    hidden_state: from after Attention (including contextual semantics)
    embeddings: static memory retrieved by Engram
    """
    # Key: memory vector projection
    key = W_K @ embeddings
    key = RMSNorm(key)
    
    # Query: current context (from after Attention, already integrated with contextual information!)
    query = hidden_state
    query = RMSNorm(query)
    
    # Similarity calculation
    similarity = dot(query, key) / sqrt(d)
    
    # sqrt activation (special design in the paper, more sensitive than sigmoid)
    similarity = sqrt(abs(similarity)) * sign(similarity)
    
    # sigmoid: compress similarity to (0,1)
    alpha = sigmoid(similarity)
    
    # Gated modulation
    value = W_V @ embeddings
    output = alpha * value  # use if relevant, suppress if irrelevant
    
    return output

# alpha ≈ 1: memory highly matches context → full injection
# alpha ≈ 0: memory contradicts context   → suppress noise
```

**Specific Scenario Example: "I like to eat apple pie"**

```
Context of "eat" and "pie" → Query's semantic direction: food, eating

Knowledge A (Apple Inc.: technology semantics):
  Query × Key_A → large directional difference → α_A ≈ 0.08 → almost suppressed ❌

Knowledge B (fruit apple: food semantics):
  Query × Key_B → similar direction   → α_B ≈ 0.91 → significant injection ✅

Final: 91% fruit apple + 8% Apple Inc. ≈ mainly "fruit" semantics
```

**Why does the Query come after Attention?**
```
After Attention: has already seen "I like to eat" and "pie", context is clear
Before Attention: only the current token "apple", unable to distinguish semantics
```

### 9.7 ShortConv: Deep Causal Convolution

**Why do we need convolution layers?**
```
N-gram is at most 3-gram: covers the current token + the previous 2 tokens = 3 tokens

But some entities are longer than 3 tokens:
"United States of America" = 4 tokens ← exceeds!

ShortConv: extends the receptive field from 3 tokens to 10 tokens
```

**Configuration:**
```python
self.conv = nn.Conv1d(
    kernel_size=4,
    groups=total_channels,    # depthwise separable: each channel is convoluted independently (minimal computation)
    padding=(4-1)*3,          # causal: only looks at the past, not the future!
    dilation=3,               # dilated convolution: skips to cover a larger range
)

# Effective receptive field = 1 + (4-1) × 3 = 10 tokens
# Covers the length of most named entities ✅
```

**Importance of Causal Convolution:**
```
Language models are autoregressive:
  When generating the t-th token, the (t+1)-th token does not exist
  If the convolution looks at the future → works during training, fails during inference!

Causal padding: only pad on the left, not on the right
  → position t can only see tokens before t ✅
```

### 9.8 U-shaped Scaling Law

**Core Experiment: Given a fixed parameter budget, how to allocate between MoE and Engram?**

```
ρ=1.0: all to MoE, no Engram (pure MoE)
ρ=0.0: all to Engram, no MoE (pure Engram)
ρ=0.75: 75% to MoE, 25% to Engram (hybrid)
```

**Experimental Results: U-shaped curve, optimal point ρ≈75-80%**

```
Problems with pure MoE (ρ=100%):
  No dedicated memory module
  Forced to use computation to simulate retrieval
  → computational power wasted on simple retrieval
  → computational power for complex reasoning diluted

Problems with pure Engram (ρ=0%):
  No conditional computational capability
  "2+3 equals what" → look up table → cannot find "2+3=5" entry
  → loss of reasoning capability

Optimal hybrid (ρ≈75%):
  MoE (75%): responsible for compositional reasoning
  Engram (25%): responsible for knowledge retrieval
  1+1 > 2 ✅
```

**Scaling Law for Infinite Memory Expansion:**
```
Validation set loss is logarithmically linear with the number of embeddings!
Loss steadily decreases with each 10x increase in memory capacity

Key: memory capacity ≠ computational cost
  More embeddings → store more knowledge patterns
  But the computational path for each token remains unchanged
  → decoupling of knowledge capacity and computational cost!
```

### 9.9 Experimental Results

**Experimental Setup (fair comparison among all three):**

| Configuration | Dense-4B | MoE-27B | Engram-27B | Engram-40B |
|---------------|----------|---------|------------|------------|
| Total Parameters | 4.1B | 26.7B | 26.7B | 39.5B |
| Activated Parameters | 3.8B | 3.8B | 3.8B | 3.8B |
| Training Data | 262B tokens | 262B tokens | 262B tokens | 262B tokens |
| Number of Experts | - | 2+72 (top-6) | 2+55 (top-6) | 2+55 (top-6) |
| Engram Parameters | - | - | 5.7B | 18.5B |

**Core Results (Engram-27B vs MoE-27B):**

| Task Category | Benchmark | Improvement |
|---------------|-----------|-------------|
| Knowledge Retrieval | MMLU +3.0, CMMLU +4.0, CCPM +7.5 | more accurate for static fact queries |
| General Inference | BBH +5.0, ARC-Challenge +3.7 | enhanced complex logical reasoning |
| Code & Math | HumanEval +3.0, MATH +2.4, GSM8K +2.2 | **unexpected improvement!** |

**Most Unexpected Discovery:** Engram not only improved data lookup tasks but also code and math!

```
Reason:
  Math problems = knowledge retrieval (identifying symbol meanings) + numerical reasoning
  
  Without Engram: MoE has to handle both symbol recognition and numerical computation
  With Engram: Engram handles symbol recognition, MoE focuses on numerical reasoning
  → clear division of labor, math ability also improves ✅
```

**Long Context Performance (RULER 32K):**
```
Multi-Query NIAH (needle in a haystack with multiple queries):
  MoE-27B: 84.2
  Engram-27B: 97.0  ← +12.8 significant improvement!

Reason: Engram offloads local dependencies to table lookup
       frees up Attention bandwidth for global context ✅
```
### 9.10 Mechanism Analysis: Three Pieces of Evidence

#### Evidence 1: LogitLens Analysis

```
MoE-27B (without Engram):
  Layer 1: Wales = some place in the UK (vague)
  ...
  Layer 6: = Princess Diana (finally recognized!)
  → It takes 6 layers to converge

Engram-27B:
  Layer 1: = Princess Diana (recognized immediately!)
  → Significantly lower KL divergence in early layers
  → Knowledge is directly injected into the 2nd layer of Engram ✅
```

#### Evidence 2: CKA Similarity Analysis

```
Finding: The 5th layer representation of the Engram model ≈ the 12th layer representation of the MoE model!

Implication:
  Engram achieves the representation quality of MoE's 12th layer at its 5th layer
  Equivalent to a "much deeper effective depth" than the actual number of layers
  Does more with fewer layers ✅
```

#### Evidence 3: Destructive Experiment (Disabling Engram)

| Task Type | Performance Retention Rate | Conclusion |
|-----------|---------------------------|------------|
| Factual Knowledge (TriviaQA, etc.) | 29-44% | Engram is the primary repository for factual knowledge |
| Reading Comprehension (C3, RACE, etc.) | 81-93% | Context understanding primarily relies on Attention |

**Successful functional separation! Static facts are stored in Engram, dynamic reasoning remains in the Transformer backbone.**

**Findings from Gating Visualization:**
```
Strong activation (α≈1) positions:
  Named entities like "Alexander the Great", "the Milky Way"
  Fixed phrases like "By the way", "Princess of Wales"
  Chinese idioms and historical entities like "四大发明", "张仲景"

Almost no activation (α≈0) positions:
  Common function words like "the", "is", "of"
```

### 9.11 System Efficiency: Turning the Memory Wall into a Memory Advantage

#### Deterministic Prefetching

**System Efficiency Comparison between MoE and Engram:**

```
MoE Expert Scheduling (unpredictable):
  Which expert is activated? Depends on the router's computation results
  Must wait for the router to finish
  → Cannot prefetch in advance
  → GPU must wait for data

Engram Scheduling (fully predictable!):
  Which embedding is queried? Completely determined by the input token!
  → CPU can asynchronously prefetch the next layer's embedding while the GPU is computing the current layer
  → Communication and computation are fully overlapped
  → Access latency is almost zero ✅
```

**Inference Pipeline Timing:**
```
GPU Computation: [Block 0-14]  [Engram Layer2]  [Block 2-14]  [Engram Layer15]
CPU Prefetch:    [Parse hash IDs(L2)]              [Parse hash IDs(L15)]
PCIe Transfer:     [Engram embedding→GPU(L2)]             [Engram embedding→GPU(L15)]
Key: CPU prefetching and PCIe transfer are fully overlapped with GPU computation!
```

#### Multi-Level Caching

**Leveraging Zipfian Distribution:**
```
Natural language N-grams follow a Zipf distribution:
  A few high-frequency patterns (e.g., "of the", "in the") account for most accesses
  A large number of low-frequency patterns (rare entities) account for only a few accesses
```

| Cache Level | Storage Location | Cached Content | Latency |
|-------------|-----------------|---------------|---------|
| L1 | GPU HBM | Top high-frequency N-grams | Lowest (nanoseconds) |
| L2 | Host DRAM | Medium-high frequency N-grams | Low (microseconds) |
| L3 | NVMe SSD | Long-tail low-frequency N-grams | Higher but with massive capacity |

**Extreme Test (100B Parameters Offloaded to CPU):**

| Configuration | Throughput | Loss |
|---------------|------------|------|
| Dense-4B Baseline | 9,031 tok/s | - |
| Dense-4B + 100B Engram (CPU offload) | 8,858 tok/s | Only 1.9%! |
| Dense-8B Baseline | 6,315 tok/s | - |
| Dense-8B + 100B Engram (CPU offload) | 6,140 tok/s | Only 2.8%! |

**Conclusion: 100 billion parameters can be placed on inexpensive DDR5 memory, with less than 3% throughput loss!** This significantly reduces the cost of memory expansion.

---

## Summary: Core Design Philosophy of DeepSeek

### Consistent Mainline

From V1 to Engram, the core philosophy of DeepSeek can be summarized as:

**"Under given hardware constraints, through sophisticated software design, every bit of computational resource, every bit of bandwidth, and every bit of VRAM is used to the fullest extent."**

Specific manifestations:

```
1. Computational Sparsification (not all parameters participate in each computation)
   V2/V3: MoE fine-grained expert partitioning + shared experts
   V3.2: DSA sparse attention

2. Storage Compression (not all states need to be fully cached)
   V2: MLA low-rank KV-Cache compression (64x compression)
   V1: GQA multi-head sharing

3. Bandwidth Utilization (no network card is idle)
   DualPath: pooling the entire cluster's storage bandwidth

4. Task Division (different tasks take the most suitable paths)
   Engram: knowledge retrieval via table lookup, reasoning via deep computation

5. Training Efficiency (no training sample is wasted)
   V3 MTP: each sample learns multiple prediction targets simultaneously
   R1 GRPO: removing the Value Model to reduce training costs

6. Progressive Design (not all at once, iterative optimization)
   V1→V2: introducing MoE and MLA
   V2→V3: eliminating the side effects of auxiliary loss
   V3→V3.2: exploring sparse attention
   Each step addresses the specific pain points of the previous step
```

### Key Technology Evolution Timeline

```
DeepSeek-V1: LLaMA foundation + GQA + BBPE + SFT/DPO
     ↓
DeepSeek-Math: fastText data engineering + first application of GRPO
     ↓
DeepSeek-V2: MoE revolution (fine-grained + shared experts) + MLA + device routing
     ↓
DeepSeek-V3: sigmoid gating + no auxiliary loss balance + MTP + speculative decoding
     ↓
DeepSeek-R1: pure RL for inference + cold start + four-stage training
     ↓
DeepSeek-Prover-V2: subgoal decomposition + formal proof
     ↓
DeepSeek-V3.2: DSA sparse attention + Lightning Indexer
     ↓
DualPath: storage bandwidth pooling + Virtual Lane isolation
     ↓
Engram: conditional memory + O(1) table lookup + U-shaped Scaling Law
```

---

*Notes compilation completed. Covers all core knowledge points in the PDF documents, combined with in-depth analysis from complete teaching dialogues.*