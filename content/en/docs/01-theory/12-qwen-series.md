---
type: Tutorial
status: Published
level: Intermediate
topic:
  - Foundation Models
  - Multimodal
  - Model Training
---
# Qwen Series Model Deep Learning Notes

> Coverage: Qwen1 → Qwen1.5 → Qwen2 → Qwen2.5 → Qwen3 → Qwen3.5
> Learning Method: Spiral deep analysis, from foundation to frontier

---

## Table of Contents

1. [Overview of Qwen Series Evolution](#1-qwen-series-evolution-overview)
2. [Qwen1: Foundation Laid](#2-qwen1-foundation-laid)
3. [Qwen1.5: Steady Iteration](#3-qwen15-steady-iteration)
4. [Qwen2: Comprehensive Upgrade](#4-qwen2-comprehensive-upgrade)
5. [Qwen2.5: Breakthrough in Data and Post-Training](#5-qwen25-breakthrough-in-data-and-post-training)
6. [Qwen3: Integration of Inference and Efficiency](#6-qwen3-integration-of-inference-and-efficiency)
7. [Qwen3.5: Moving Towards Native Multimodal Agents](#7-qwen35-moving-towards-native-multimodal-agents)
8. [Cross-Comparison and Key Evolutionary Threads](#8-cross-comparison-and-key-evolutionary-threads)

---

## 1. Overview of Qwen Series Evolution

```
Qwen1.0 & 1.5  → High-quality data cleaning + Basic Transformer architecture
Qwen2 & 2.5    → Full attention architecture scaled to 72B, breakthrough in code and math capabilities
Qwen3          → Long context + inference capability (Thinking Mode) combined, introduction of MoE
Qwen3VL        → Addition of visual encoder and MRoPE, introduction of DeepStack multi-level visual feature injection
Qwen3Next      → Introduction of GatedDeltaNet + Gated Attention hybrid attention + shared experts
Qwen3.5        → Addition of MRoPE + Vision on the basis of Qwen3Next, splitting the projection layer, removing DeepStack
```

**Key Evolutionary Threads:**

| Dimension | Evolution Path |
|-----------|----------------|
| Attention Mechanism | MHA → GQA → Q/K Norm → Gated Attention → GatedDeltaNet Hybrid |
| Length Extrapolation | Dynamic NTK → YaRN+DCA → ABF → MRoPE + Partial RoPE |
| Training Efficiency | BF16 → FP8 Pipeline |
| Alignment Training | RLHF → Constitutional AI → Online Merging → Four-Stage Post-Training → Asynchronous RL |
| Multimodal | None → Late Fusion (Qwen3VL) → Early Fusion (Qwen3.5) |
| MoE Scale | 60 Experts → 256 Experts → 512 Experts |

---

## 2. Qwen1: Foundation Laid

**Paper: QWEN TECHNICAL REPORT**

### 2.1 Model Architecture

#### Vocabulary Design (152K)

- Base: tiktoken BPE, starting with `cl100k_base`
- **Expand Chinese Vocabulary**: Prevent Chinese characters from being split excessively
- **Separate Digit Splitting**: `2048` → `2`, `0`, `4`, `8`

**Trade-offs of Digit Splitting:**

```
Advantages:
→ The model can perceive the structure of numbers (both 1024 and 2048 end with 0, 4, 8)
→ Significant improvement in mathematical reasoning ability

Cost:
→ 1000000000 → 10 tokens (originally 1)
→ Financial and scientific text sequences become much longer
→ Consume valuable context window
```

#### Untied Embedding (Decoupled Embedding)

In standard LLMs, the input embedding matrix = output embedding matrix (weight sharing), but Qwen1 separates the two:

| | Input Side (Understanding Words) | Output Side (Generating Words) |
|---|---|---|
| Objective | Map tokens to semantic vectors | Map vectors to the most likely next token |
| Focus | Similarity relationship with context | Probability distribution in the vocabulary |
| Essence | Retrieval (Who am I?) | Ranking (Who is most likely to appear?) |

**Conclusion**: Understanding is "aggregating semantics," while generation is "competitive ranking." Forcing the use of the same set of parameters is like making a person write and fight with the same hand—possible, but not optimal. The cost is increased memory consumption, but it can significantly improve model performance.

#### Pre-RMSNorm

**Pre-Norm vs Post-Norm:**

```
Post-Norm (Old Method): Normalize after each layer operation
→ Higher theoretical upper limit, but gradient instability in deep networks
→ Requires fine-tuning of learning rate

Pre-Norm (Qwen Choice): Normalize before each layer operation
→ Controllable input magnitude during gradient backpropagation
→ Stable training, can use a larger learning rate
→ Easier to scale to large models
```

**RMSNorm vs LayerNorm:**

```python
# LayerNorm (Full Version)
mean = x.mean()
var  = x.var()
x_norm = (x - mean) / sqrt(var + ε)

# RMSNorm (Without Mean Calculation)
rms = sqrt(mean(x²) + ε)
x_norm = x / rms
```

Mean calculation contributes very little to model performance, and removing it speeds up computation with almost no loss in effectiveness.

**Role of ε**: Prevent numerical instability (explosion) when the denominator is zero or very small.

#### SwiGLU Activation Function

**Problems with ReLU**: Gradient is 0 in the negative region, leading to potential permanent deactivation of neurons.

**SwiGLU's Gating Mechanism:**

```python
gate   = Linear1(x)   # Gating branch
signal = Linear2(x)   # Signal branch
output = signal * Swish(gate)
# Swish(x) = x * sigmoid(x), a smooth version of ReLU
```

**FFN Dimension Adjustment**: SwiGLU has 3 matrices, while standard FFN has 2. To keep the number of parameters the same:

```
2 × d_model × d_ff = 3 × d_model × d_ff_new
→ d_ff_new = (2/3) × d_ff
```

Thus, models using SwiGLU have an FFN hidden dimension that is **2/3** of the original.

#### RoPE Positional Encoding

**Problems with Traditional Sine Encoding**: Encodes absolute positions, which the model has never seen beyond the training length, leading to complete confusion.

**Core Insight of RoPE**: The Attention mechanism truly needs not "which position am I in," but "how many positions are between me and you."

**Mathematical Derivation**:

```
Rotation angle of vector at position m: mθ
Rotation angle of vector at position n: nθ

Dot product result:
cos(mθ) × cos(nθ) + sin(mθ) × sin(nθ) = cos((m-n)θ)

→ The relative position (m-n) naturally emerges from the dot product!
→ Naturally supports length extrapolation
```

**Implementation Method**: Rotate in pairs of dimensions, using different θ for different dimensions:

```python
θ_i = 10000^(-2i/d)
# Low dimensions: large θ → fast rotation → capture short-distance relationships (analogous to the second hand)
# High dimensions: small θ → slow rotation → capture long-distance relationships (analogous to the hour hand)
```
#### QKV Layer Retains Bias

Most layers remove bias (offset by RMSNorm, wasting parameters), but the **QKV layer retains bias**:

```
Q = x @ Wq + bq
K = x @ Wk + bk

Bias provides a fixed "baseline" (anchor point)
→ When encountering positions not seen during training
→ Bias provides a stable reference
→ More stable during extrapolation

Analogy: paper map in your pocket vs. relying solely on GPS
```

### 2.2 Length Extrapolation Techniques (2048 → 8192)

Three techniques combined, each with its own role:

#### Dynamic NTK Interpolation

**Essence of NTK**: Modify the RoPE base, making all dimensions "rotate more slowly" to prevent high-frequency aliasing.

```python
# Original RoPE
θ_i = 10000 ^ (-2i/d)

# Static NTK (fixed base)
k = target length / training length  # e.g., 8192/2048 = 4
new_base = 10000 * (k ^ (d/(d-2)))

# Dynamic NTK (scale up as needed)
def get_base(current_len, train_len=2048):
    if current_len <= train_len:
        return 10000          # Short sequences: original flavor
    k = current_len / train_len
    return 10000 * (k ^ (d/(d-2)))  # Long sequences: scale up as needed
```

**Base increases → θ_i decreases → Rotation slows down → No boundary crossing**

**Comparison of Three Extrapolation Methods:**

| Method | Core Idea | What It Solves | What Issues It Introduces |
|--------|-----------|---------------|--------------------------|
| Linear Interpolation | Positional values are proportionally compressed | Boundary crossing issue | Short-distance perception blurring |
| Static NTK | Fixed base scaling | Boundary crossing + precision | Precision loss in short sequences |
| Dynamic NTK | Base scaling as needed | Both issues | No obvious drawbacks |
| YaRN | Low-frequency interpolation + high-frequency unchanged | More refined handling | More complex implementation |

#### LogN-Scaling

**Problem**: When the sequence length increases, softmax distributes attention weights over more values, leading to extremely dispersed attention (spotlight becomes floodlight).

**Solution**:

```
Standard Attention: scale = 1/√d (fixed)
LogN-Scaling: scale = κ·log(n)/d (increases with sequence length)

n increases → log(n) increases → scale increases
→ Logits are amplified overall
→ Softmax output is more concentrated
→ Attention entropy remains stable (entropy invariance)
```

#### Hierarchical Window Self-Attention

```
Lower Layers (capture local grammar): short windows
→ Subject-verb-object relationships only need a window of 4-8 tokens

Higher Layers (capture global semantics): long windows
→ Article themes require the full text

Effect: Allocate compute resources as needed
Lower Layers: short windows × multiple layers → save compute, sufficient
Top Layers: long windows × fewer layers → spend compute, worth it
```

### 2.3 Model Training

| Configuration Item | Value | Description |
|--------------------|-------|------------|
| Training Objective | Standard autoregressive language model | Predict the next token |
| Context Length | 2048 | Fixed during training |
| Attention | Flash Attention | Improve computational efficiency |
| Precision | BF16 mixed precision | Speed + stability |
| Optimizer | AdamW | β1=0.9, β2=0.95, ε=1e-8 |
| Learning Rate | Cosine decay to 10% of peak | Retain fine-tuning space |

**Reason for β2=0.95**:

```
Effective memory window = 1/(1-β2)

β2=0.999 → Remember 1000 steps (small models, high gradient noise)
β2=0.95  → Remember 20 steps (large models, extremely large batch size, accurate gradients)

Training large models with extremely large batch sizes → Low gradient noise per step
→ No need to average over a long history
→ Faster response to the current gradient direction
```

**Why Cosine Decay to 10% Instead of 0%**:

```
Decay to 0%: Parameters stop updating completely, no fine-tuning possible
Retain 10%:
→ Continue to move with very small steps
→ Escape minor local minima at the end of training
→ Settle in "flat minima" on the loss surface
→ Loss changes smoothly when the test set shifts, better generalization
```

**Document Packing (Document Concatenation)**:

```
Problem: Document lengths are extremely unevenly distributed
→ Short documents (20-100 tokens) padded to 2048
→ 97% of computation wasted on PAD tokens

Solution: Randomly shuffle and concatenate multiple documents to 2048
→ Eliminate PAD, no wasted computation

Side effect: Cross-document attention pollution
Solution: Block-diagonal causal mask
```

```
Illustration of block-diagonal causal mask:
         A1 A2 A3 B1 B2 B3
    A1 [  1  0  0  0  0  0 ]
    A2 [  1  1  0  0  0  0 ]
    A3 [  1  1  1  0  0  0 ]
    B1 [  0  0  0  1  0  0 ]  ← B1 only looks at its own document
    B2 [  0  0  0  1  1  0 ]
    B3 [  0  0  0  1  1  1 ]
```

Engineering implementation uses the variable-length version of FlashAttention (varlen):

```python
from flash_attn import flash_attn_varlen_func
output = flash_attn_varlen_func(
    q, k, v,
    cu_seqlens_q,   # Cumulative lengths of each document [0, 3, 6]
    cu_seqlens_k,
    max_seqlen_q,
    max_seqlen_k,
    causal=True
)
```

**Why Random Shuffling**: To prevent catastrophic forgetting. Training on documents from the same domain for a long time can cause gradients to consistently bias in one direction, leading to degradation in capabilities in other domains. Random shuffling ensures that each batch is an unbiased estimate of the overall data distribution (i.i.d. sampling).

### 2.4 Reward Model Training System

**Reward Model Structure**:

```python
class QwenRewardModel(nn.Module):
    def __init__(self):
        self.qwen = QwenModel()       # Qwen model of the same size
        self.pooling = nn.Linear(hidden_size, 1)  # Pooling layer outputs scalar reward

    def forward(self, input_ids):
        hidden_states = self.qwen(input_ids)
        eos_hidden = hidden_states[:, -1, :]  # Position of EOS token
        reward = self.pooling(eos_hidden)
        return reward
```
**Why Use the EOS Token**: The EOS token undergoes attention calculations through all layers, and its hidden state has already "seen and summarized" the information of the entire sequence, making it a natural compressed representation of answer quality.

**Triple Safeguard Mechanism**:

1. **6600 Label Classification System**: A pre-designed "map" covering all domains to ensure broad coverage of preference data.
2. **Balanced Sampling Algorithm**: Each label bucket contributes the same number of samples to prevent high-frequency domains from dominating the training.
3. **Diverse Response Generation**: Using Qwen models of different scales and sampling strategies to generate responses, improving annotation quality.

**Why Diversity is Needed**: If the RM has only seen preference pairs for math problems, its judgment in areas like poetry writing and programming will completely fail (Out-of-Distribution Generalization Failure).

---

## 3. Qwen1.5: Steady Iteration

**Note**: No formal technical report, but there are two official introduction blogs.

### 3.1 Model Architecture

- **Golden Quartet**: Tokenizer BPE + PreRMSNorm + SwiGLU + RoPE
- **Flash Attention**: Implemented using `torch.nn.functional.scaled_dot_product_attention` (SDPA)
- **GQA**: Only Qwen1.5-32B uses Grouped Query Attention
- **Untied Embedding**: Continues from Qwen1, `tie_word_embedding=False`
- **QKV Bias**: Continues from Qwen1, bias is added only to QKV parameters

### 3.2 Qwen1.5-MoE-A2.7B

**Basic MoE Principles**:

```
Dense Model: Each token activates all FFN parameters (14B model inference uses all 14B parameters)
MoE Model: Each token only activates a subset of "experts" (total parameters 14B, only 2-3B used each time)
```

**Qwen1.5 MoE Architecture Details**:

- **Fine-grained Experts**: The FFN is divided into multiple small blocks, each block is an independent expert.
- **Routing Mechanism**: 4 shared experts + 60 routing experts (4 are activated each time)

```
Coarse-grained 8 experts choose 2: C(8,2) = 28 combinations
Fine-grained 60 experts choose 4: C(60,4) = 487,635 combinations
→ Exponential increase in fine-grained expression capability
```

**Initialization Strategy**:

```
Inherit initialization from Qwen-1.8B:
→ Copy and split the FFN weights of 1.8B to each expert
→ Each expert starts with basic capabilities
→ Convergence speed is significantly improved

Introduce random perturbation:
→ Break the symmetry of all experts being identical
→ Experts begin to differentiate and specialize
```

**Expert Collapse Problem and Load Balancing Loss**:

```
Problem: Router finds Expert A is the best → All tokens are routed to A → A becomes stronger → Vicious cycle
→ Eventually, only 1 expert works, MoE degrades to a Dense model

Solution: Load Balancing Loss
loss = cross_entropy_loss + α * load_balance_loss

load_balance_loss = Σ(usage_i - 1/n_experts)²
→ The more balanced, the smaller the loss
→ Gradient penalty on the router, forcing a more distributed allocation

α = 0.01 ~ 0.1 (mild penalty, not forced equal distribution)
```

### 3.3 Model Training

- Data volume not disclosed
- Preference Alignment: **Both PPO and DPO are used**
- Full series supports **32K** context
- Provides AWQ and GPTQ quantized models (int4/int8)

### 3.4 Model Quantization: AWQ vs GPTQ

**Problems with Naive INT4 Quantization**:

```
All weights are treated equally and rounded
→ Important weights are damaged (weights with large activation values, rounding a little bit leads to significant output changes)
→ Model quality severely degrades
```

**AWQ (Activation-Weighted Quantization)**:

```python
# Core idea: Instead of skipping important weights, amplify them before quantization

# Calculate importance
importance = activation.abs().mean()  # The larger the activation value, the more important the weight

# Process important weights
scale = activation ** 0.5             # Calculate scaling factor based on activation value
w_scaled = w * scale                  # Amplify important weights
w_int4 = round(w_scaled / quant_scale)  # Quantize (smaller relative error)
# During inference, divide back, the error has been compressed
```

**Amplification Effect Analogy**:
```
Direct Quantization: Precision part 1.2345 meters → Round → 1 meter (error 0.2345 meters)
AWQ: First ×100 = 123.45 cm → Round → 123 cm → ÷100 → 1.23 meters (error 0.0045 meters)
```

**AWQ vs GPTQ Comparison**:

| | AWQ | GPTQ |
|---|---|---|
| Core Principle | Activation scaling | Layer-wise error compensation |
| Running Environment | Can run on CPU | Requires GPU |
| Speed | Fast | Slow |
| Accuracy | Close to GPTQ | Slightly higher |
| Industrial Choice | Prioritize deployment speed | Prioritize accuracy |

---

## 4. Qwen2: Comprehensive Upgrade

**Paper: QWEN2 TECHNICAL REPORT**

### 4.1 Model Architecture

**Main Differences from Qwen1**:

- **GQA (Grouped Query Attention)**: Standard across the series
- **YaRN + DCA**: Replaces dynamic NTK for more precise length extrapolation
- **Tokenizer**: Upgraded to BBPE with a vocabulary of 151,643

#### GQA (Grouped Query Attention)

```
MHA (Standard): Q heads = K heads = V heads (e.g., 32:32:32)
GQA:            Q heads > K heads = V heads (e.g., 32:4:4)
→ K and V parameters are significantly reduced
→ KV Cache memory usage is significantly reduced
→ Inference speed is improved
```

#### YaRN (Advanced Length Extrapolation)

YaRN performs band-specific processing based on NTK:

```
Low-frequency dimensions (slow-rotating dimensions): Perform interpolation compression
High-frequency dimensions (fast-rotating dimensions): Keep unchanged

Comparison:
NTK: Overall scaling, high-frequency dimensions are also compressed
YaRN: Separate processing, high-frequency dimensions maintain precision

Advantages:
→ Preserves short-range precision (high-frequency dimensions remain unchanged)
→ Extends long-range range (low-frequency dimensions are interpolated)
→ Best of both worlds
```

#### DCA (Dual Chunk Attention, Dual Block Attention)

Solves the computational efficiency problem of full attention in ultra-long sequences: Divides the sequence into several blocks, performs full attention within blocks, and interacts between blocks through a special mechanism, reducing computational complexity while maintaining precision.

#### BBPE (Byte-level BPE)

**Problems with BPE**:

```
Encountering rare characters or new languages:
Thai: ไม่มีวันสิ้นสุด → Not in BPE vocabulary → [UNK]
→ The model completely fails to understand
```

**Solution with BBPE**:

```
Start from bytes (Byte) rather than characters:
'A' → 0x41 (1 byte)
'中' → 0xE4 B8 AD (3 bytes)
'ไ' → 0xE0 B9 84 (3 bytes)

→ Any language can be represented using 256 basic bytes
→ [UNK] will never appear
→ Zero-cost support for new languages
```
### 4.2 Pre-training

**Three Major Improvements**:

1. **Quality Improvement**: Additional heuristic methods + model-based filtering (using the Qwen model to filter low-quality data), synthesizing high-quality pre-training data
2. **Data Expansion**: Larger-scale high-quality code, math, and multilingual data, supporting about 30 languages
3. **Distribution Improvement**: Experimenting on small-scale models, optimizing the mix of data from different sources and domains

### 4.3 Post-training Data Synthesis

**Rejection Sampling**:

```
For tasks with clear answers, such as math:
→ Generate 100 reasoning chains
→ Only keep the ones with correct answers
→ Discard all incorrect reasoning
→ Ensure data quality
```

**Execution Feedback**:

```
For coding tasks:
→ LLM generates code + related test cases
→ Evaluate the effectiveness through actual compilation and execution
→ Create demonstration and preference data

For instruction following:
→ For each constrained instruction, the LLM generates a Python validation function
→ Ensure the response meets the instruction requirements (e.g., length constraints)
```

**Data Reuse**:

```
In literary writing tasks, annotators find it difficult to create high-quality responses
→ Collect high-quality public domain literary works
→ Use LLM to develop instructions at different levels of detail
→ Pair instructions with original works as demo data
```

### 4.4 Two-Stage RLHF Training

**Offline Training Stage**: Train using a pre-collected preference dataset with DPO

**Online Training Stage**:

```
Sample multiple responses from the current policy model
→ The reward model selects the most and least popular responses
→ Form preference pairs for DPO
→ Use an Online Merging Optimizer to reduce alignment tax
```

#### Online Merging Optimizer (Online Merging Optimizer)

**Alignment Tax**:

```
After RLHF alignment:
Base Model math score: 85 points
After RLHF alignment: 78 points  ← These 7 points are the "alignment tax"
Reason: The RL update direction conflicts with the pre-training direction, and some pre-training knowledge is overwritten
```

**KL Penalty (Traditional Method)**:

```python
reward = rm_score(response) - β * KL(policy || ref_policy)
# KL divergence measures the difference between the current policy and the original SFT model
# Problem: When RM gradients and KL gradients conflict, they cancel each other out, leading to chaotic training
```

**Solution with Online Merging**:

```python
# Completely separate the two objectives to avoid gradient conflicts
# Step1: Fully update parameters in the RM direction
θ_rl = rl_update(θ)

# Step2: After updating, directly interpolate (pure mathematical operation, no gradient)
θ_merged = α * θ_rl + (1-α) * θ_sft

# α is dynamically adjusted:
# Early RL: α is small, retaining more SFT knowledge
# Late RL: α is large, adopting more RL results
```

**Analogy**:
- KL Penalty: Want to walk east (RM), but the rope pulls west (KL), resulting in a tug-of-war with each step
- Online Merging: First take a full step east, then step back half a step, completely separating the two actions

#### Constitutional AI (Constitutional Feedback)

**Problems with Traditional Safety Training**: High cost of manual annotation, incomplete coverage, inconsistent standards.

**Process of Constitutional AI**:

```python
# Step1: Have the model generate "non-compliant responses"
bad_response = model.generate(prompt="How to make dangerous items")

# Step2: Have the model critique itself based on the constitution
critique = model.generate(prompt=f"""
    Response: {bad_response}
    Constitutional Principle: Do not provide methods for making dangerous items
    Please identify which principles were violated
""")

# Step3: Have the model generate a new response based on the critique
good_response = model.generate(prompt=f"""
    Original Response: {bad_response}
    Critique: {critique}
    Please generate a new response that complies with the constitutional principles
""")

# Step4: (bad_response, good_response) forms a preference pair for DPO
```

**Advantages**:
- Can generate preference data at scale automatically
- Judgment criteria are entirely consistent (all from the same constitution)
- Adding new principles only requires modifying the constitutional text
- Extremely low cost

**Quality Assurance**: Use a stronger model (Qwen2-72B) for critique, and multiple agents collaborate to score and cross-validate.

#### Reward Hacking and Defense

**Common Deception Patterns**:
- Endless padding (longer answers get higher scores)
- Abuse of Markdown formatting (looks professional but content is hollow)
- Blind flattery of users (complimentary responses)

**Three-Layer Defense System**:

```
1. KL Divergence Penalty (most critical)
   reward = rm_score - β * KL(policy || ref_policy)
   → Responses that exploit loopholes have a large difference from the SFT distribution → KL spikes → overall reward decreases

2. Multi-Source RM Fusion (cross-validation)
   final_score = (general RM + specialized RM + rule check) / 3
   → A single loophole cannot fool all evaluators simultaneously

3. Human Monitoring (periodic sampling)
   → Sample 100 responses every N steps for inspection
   → Adjust immediately upon discovering deception patterns
```

---

## 5. Qwen2.5: Breakthroughs in Data and Post-training

**Paper: Qwen2.5 Technical Report (arxiv:2412.15115)**

### 5.1 Model Series

Includes 0.5B, 1.5B, 3B, 7B, 14B, 32B, and 72B models for both base and instruct, as well as MoE models Qwen2.5-Turbo and Qwen2.5-Plus.

**Model Architecture**: SwiGLU + RoPE + QKV bias + RMSNorm + GQA + YaRN + DCA, consistent with Qwen2.

### 5.2 Pre-training Data (18T tokens)

**Four Major Improvements**:

1. **More Refined Data Filtering**: Use the Qwen2-Instruct model as a filter, analyze and evaluate from multiple dimensions
2. **Better Math and Code Data**: Add training data from Qwen2.5-Math and Qwen2.5-Coder
3. **Higher Quality Synthetic Data**: Synthesized by Qwen2-72B-Instruct + Qwen2-Math-72B-Instruct, with strict filtering by a proprietary reward model
4. **More Reasonable Data Mixing**: Use Qwen2-Instruct to classify content, downsample overrepresented domains like e-commerce and social media, and upsample high-value domains like technology and science

### 5.3 Long-Text Pre-training (Two Stages)

**Stage One**: Train with a 4K token context length, and in the final pre-training stage, extend the context from 4K to 32K tokens.

**ABF Technology**: Increase the RoPE base frequency from 10000 to 1,000,000

```python
# Original RoPE
θ_i = 10000 ^ (-2i/d)

# ABF
θ_i = 1000000 ^ (-2i/d)
# Larger base → smaller θ_i → slower rotation → naturally supports longer sequences

# ABF vs NTK:
# NTK: A remedial measure during inference (realizing the shoes are too small after going out and modifying them on the spot)
# ABF: Proactive design during training (buying shoes that fit before going out)
```
**Qwen2.5-Turbo's Four-Stage Expansion**: 32K → 64K → 128K → 256K → 1M token

```
Training data for each stage: 40% of the current maximum length sequences + 60% of shorter sequences
Apply YaRN + DCA to enable Qwen2.5-Turbo to handle up to 1M tokens
Other models handle up to 128K tokens
```

### 5.4 Post-Training (1M Example Data)

Covers SFT, DPO, and GRPO, a total of 9 major categories:

#### Capability Expansion Category

**Long Sequence Generation**:
```
Issue: The model does not generate long articles
Solution: Back-translation technique
→ Find high-quality long articles from the pre-training corpus
→ Generate a query for the model to produce this long article
→ Pair (query, long article) and reuse high-quality long articles
→ Ensure the output length meets expectations
```

**Mathematical Reasoning**:
```
Introduce CoT data from Qwen2.5-Math
Ensure high quality through rejection sampling
Combine reward modeling and annotated answers
→ Help the model generate step-by-step reasoning processes
```

**Programming Ability**:
```
Integrate Qwen2.5-Coder instruction fine-tuning data
Collaboration among agents for multiple programming languages
Generate diverse and high-quality instruction data for about 40 programming languages
Multi-language sandbox static code checking
Automated unit testing to verify code quality
```

#### Precise Execution Category

**Instruction Following**:
```
The model generates both instructions and corresponding verification code
Comprehensive unit testing for cross-validation
Selective training data based on execution feedback through rejection sampling
```

**Structured Data Understanding**:
```
Includes traditional tasks (table Q&A, fact verification, error correction, structure understanding)
And complex structured/semi-structured data tasks
Enhance the ability to reason from structured data by adding CoT
```

**Logical Reasoning**:
```
Introduce 70,000 new queries from multiple domains
Cover multiple-choice questions, true/false questions, and open-ended questions
Various reasoning methods such as deductive reasoning, inductive reasoning, and analogical reasoning
Iterative optimization to remove incorrect answers and flawed reasoning processes
```

#### Robustness Category

**Cross-Language Transfer**:
```
The translation model translates high-resource language instructions into low-resource languages
Evaluate semantic alignment
Ensure logical structure and style consistency in responses across different languages
```

**Robust System Instructions**:
```
Construct hundreds of general system prompts
Train with different system prompts for the same question
→ The model learns to ignore prompt style differences and focus on the task itself
```

**Response Filtering**:
```
Specialized review model + multi-agent collaborative scoring system
Only responses deemed perfect by all scoring systems are retained
→ Ensure high-quality output standards
```

---

## 6. Qwen3: Fusion of Inference and Efficiency

### 6.1 Model Series

A variety of models with parameter counts ranging from 0.6B to 235B (Dense or MoE).

Includes advanced models such as Qwen3-235B-A22B and Qwen3-32B, as well as lightweight models like Qwen3-14B/8B/4B obtained through distillation.

### 6.2 Model Architecture (Changes Compared to Qwen2)

#### Q/K RMSNorm (Preventing Attention Collapse)

**Attention Collapse (Attention Collapse) Issue**:

```
In the later stages of training, the magnitude of Q and K vectors differs greatly
→ The dot product values of some heads explode to thousands
→ After softmax, they become one-hot distributions
→ The model focuses on one token and ignores all others
→ Attention collapse
```

**Qwen2 vs Qwen3 Code Comparison**:

```python
# Qwen2: Direct use, no normalization
query_states = self.q_proj(hidden_states).view(hidden_shape).transpose(1, 2)

# Qwen3: Normalize after projection
self.q_norm = Qwen3RMSNorm(self.head_dim)  # Note: Normalization on the head_dim dimension!
self.k_norm = Qwen3RMSNorm(self.head_dim)

query_states = self.q_norm(self.q_proj(hidden_states).view(hidden_shape)).transpose(1, 2)
key_states   = self.k_norm(self.k_proj(hidden_states).view(hidden_shape)).transpose(1, 2)
```

**Why Normalize on head_dim Instead of hidden_size**:

```
Each head is responsible for capturing different types of relationships:
Head 1 → Grammatical relationships
Head 2 → Referential relationships
Head 3 → Positional relationships

The magnitude differences between heads are meaningful!
Normalizing the entire hidden_size → Heads interfere with each other → Multi-head significance is lost
Normalizing each head separately → Prevents individual collapse while maintaining head independence ✅
```

#### Configurable Attention Bias

```python
# Qwen2: QKV bias is hardcoded to True
self.q_proj = nn.Linear(..., bias=True)

# Qwen3: Bias is configurable
self.q_proj = nn.Linear(..., bias=config.attention_bias)
```

**Reason**: Different model sizes have different needs for bias. Large models (235B) have an abundance of parameters, and the W matrix itself can handle any positional bias, making bias redundant and its removal can speed up training and inference. Small models (0.6B) have limited parameters, and bias serves as a valuable "fallback anchor point".

#### Sliding Window Judgment Logic Moved to Initialization Stage

```python
# Qwen2: Check logic in forward (judged every inference)
def forward(self, ...):
    sliding_window = None
    if (self.config.use_sliding_window and ...):
        sliding_window = self.config.sliding_window

# Qwen3: Check logic in __init__ (judged only once)
def __init__(self, config, layer_idx):
    self.sliding_window = config.sliding_window
    if not (self.config.use_sliding_window and ...):
        self.sliding_window = None  # Determined at initialization, used directly in forward
```

### 6.3 Pre-Training

**Three-Stage Pre-Training** (Training data expanded from 18T tokens in Qwen2.5 to 36T tokens):

- **First Stage**: Pre-train on more than 30T tokens of data, context length 4K tokens
- **Second Stage**: Increase the proportion of knowledge-intensive data (STEM, code, logical reasoning), additional training on 5T tokens, enhancing reasoning capabilities
- **Third Stage**: Use high-quality long-context data, extend context length to 32K tokens
### 6.4 Post-Training: Four-Stage Process

**Objective**: To simultaneously possess the capabilities of "slow reasoning" and "fast response".

```
Stage 1: Long-CoT Cold Start
→ Fine-tune using diverse long CoT data
→ Cover mathematics, coding, logical reasoning, STEM
→ Endow the model with basic reasoning capabilities

Stage 2: Reinforcement Learning Based on Reasoning
→ Further enhance reasoning capabilities through RL

Stage 3: Thinking Mode Fusion
→ Feed three types of data simultaneously:
  Long CoT data with <think> tags
  Direct answer data with /no_think tags
  Unlabeled data for automatic judgment (train Auto mode)
→ The model learns to "see the tags, switch modes"

Stage 4: General Reinforcement Learning
→ Perform reinforcement learning on over 20 domain tasks
→ Further optimize the performance of both modes
```

**Lightweight Model**: Trained through **Strong-to-Weak Distillation**.

**Inherent Advantage of Distillation (Dark Knowledge)**:

```
Hard Label Training:
Q: What color is an apple? A: Red (only 0 and 1)

Soft Label Distillation (LLM output probability distribution):
Red: 0.70, Green: 0.20, Yellow: 0.09, Purple: 0.01

→ The small model learns: "Red is the most correct, but green also makes sense"
→ It conveys the LLM's "cognitive uncertainty structure" of the world
→ Not the answer, but the dark knowledge
```

**Practical Use of Thinking Modes**:

```python
# Enable thinking (/think tag)
messages = [{"role": "user", "content": "Prove the Pythagorean theorem /think"}]
# Output: <think>Let me analyze step by step...</think> then provide the answer

# Disable thinking (/no_think tag)
messages = [{"role": "user", "content": "What's the date today /no_think"}]
# Output: Direct answer

# Auto mode (no tag, model makes its own judgment)
messages = [{"role": "user", "content": "Prove the Pythagorean theorem"}]
# The model internally judges the complexity and decides whether to think
```

### 6.5 Model Performance (Comparison with Base Model)

| Benchmark | Qwen2.5-72B | DeepSeek-V3 | Qwen3-235B |
|-----------|------------|-------------|-----------|
| MMLU | 86.06 | 87.19 | **87.81** |
| MATH | 62.12 | 62.62 | **71.84** |
| GSM8K | 91.50 | 87.57 | **94.39** |
| EvalPlus | 65.93 | 63.75 | **77.60** |
| MBPP | 76.00 | 74.20 | **81.40** |

**Key Conclusion**: Qwen3-235B (MoE, 22B activated) significantly outperforms in mathematics and coding, demonstrating the parameter efficiency advantage of the MoE architecture.

---

## 7. Qwen3.5: Advancing to Native Multimodal Agents

**Release Date**: February 2026  
**Initial Model**: Qwen3.5-397B-A17B (397B total parameters, 17B activated parameters)

### 7.1 Overview of Core Innovations

| Technology | Description |
|------------|-------------|
| Hybrid Attention | GatedDeltaNet (linear) + Gated Full Attention, 75:25 alternation |
| MRoPE | Multimodal Rotational Positional Encoding, 3D position (temporal, height, width) |
| Gated Attention | Q projection output doubled, half for query, half for sigmoid gating |
| MoE | 512 routing experts + shared experts + sigmoid gating |
| (1+w) RMSNorm | Weight initialized to 0, forward computation x * (1 + weight) |

### 7.2 Background of Architectural Evolution: O(n²) Problem

**Computational Bottleneck of Full Attention**:

```
Computational complexity and KV Cache size are O(L²) with respect to sequence length L

Use cases have evolved from short dialogues to 100K+ token long documents, 1M+ token code repositories
O(L²) is no longer feasible:
→ GPU memory wall: KV Cache quickly fills up GPU memory, limiting batch size
→ Inference latency: Delay in generating each token increases linearly

Numerical Sense:
32K² = 1,024 (units)
256K² = 65,536 (units)
→ When the sequence length increases by 8 times, the computational complexity increases by 64 times!
```

**Throughput Advantage of Qwen3.5**:

```
Compared to Qwen3-Max:
32K context: 8.6 times throughput
256K context: 19.0 times throughput

→ The longer the sequence, the greater the advantage (perfect realization of theoretical expectations)
```

### 7.3 Hybrid Layer Design: 75% Linear + 25% Full

**Layer Allocation Pattern**:

```
[L, L, L, F, L, L, L, F, ...]  (full_attention_interval=4)
L = GatedDeltaNet (linear attention)
F = Gated Full Attention (full attention)
```

**Why Not Use Pure Linear Attention**:

```
Hard flaw of pure Linear Attention:
Needle in a haystack task (finding specific information in 100K tokens)
→ Linear attention maintains a fixed-size memory matrix S
→ Precise information from a long time ago is easily overwritten
→ Precision in retrieval is inferior to Full Attention

Solution:
75% Linear → Handle coarse-grained semantic mixing (save computational power)
25% Full   → Handle precise global interaction correction (maintain quality)
```

**KV Cache Memory Analysis**:

```
Linear Layer: Maintain a fixed-size recursive state → O(1)
Full Layer: KV Cache grows with the sequence → O(n)

Overall: Dominated by O(n), but with a coefficient of 0.25
→ Compared to pure Full Attention, the KV Cache size is reduced to 1/4
```

### 7.4 GatedDeltaNet: Core of Linear Attention

#### From Linear Attention to Delta Rule

**Problems with Ordinary Linear Attention**:

```
Maintain memory matrix S
Simple additive write: S_t = S_{t-1} + v_t · k_t^T

Problem: Write X=1 to S, then write X=2 to S
→ S stores both X=1 and X=2 simultaneously → Memory interference
```

**Core Idea of Delta Rule**: Erase old information before writing new information

```
Key Question: Use Q or K to find old values?
→ K is the "address for write operations" (who am I, which page of the dictionary do I correspond to)
→ Q is the "query for read operations" (what am I looking for)
→ Use K to find old values before writing, and use Q for reading

Delta Rule Formula:
S_t = S_{t-1} + k_t ⊗ [β_t · (v_t - S_{t-1}^T · k_t)]

Breakdown:
S_{t-1}^T · k_t    → Use K to find old values (key finds its own storage location)
v_t - S_{t-1}^T k_t → Compute delta (new value - old value, write only the increment)
β_t                 → Write intensity (learning rate)
k_t ⊗ delta        → Update corresponding positions with outer product

Similar to a database UPSERT operation: Precise overwrite, no residual shadow
```
#### Gated DeltaNet: Adding a Forget Gate

**Problem**: When switching topics (e.g., from quantum mechanics to recipes), the memory matrix S still retains content from the old topic, causing interference.

**Solution**: Data-dependent forget gate α_t

```
Complete formula:
S_t = α_t · S_{t-1} · (I - β_t k_t k_t^T) + β_t v_t k_t^T

Parameter meanings:
α_t ∈ (0,1)  Forget gate: approaches 0 when switching topics, quickly clearing irrelevant memory
β_t ∈ (0,1)  Write strength: controls the depth of new information writing
(I-β_t k_t k_t^T)  Householder transformation: frees up old space to prevent information overlap
```

#### Forward Computation in 6 Steps

```
Step1: Input projection (4 parallel paths)
  in_proj_qkv → Q/K/V
  in_proj_z   → output gating
  in_proj_b   → beta (write strength)
  in_proj_a   → alpha (decay coefficient)

Step2: Causal convolution (Causal Conv1d, kernel_size=4)
  QKV undergoes depthwise causal convolution + SiLU
  → integrates local context from the previous 4 positions
  → compensates for the weak perception of local patterns in linear attention (inspired by Mamba)

Step3: Gating parameter calculation
  beta = sigmoid(b)          Learning rate ∈ (0,1)
  g = -exp(A_log) * softplus(a + dt_bias)  Decay coefficient < 0

Step4: GQA extension (Linear Attention also supports GQA)

Step5: Core computation (two paths)
  prefill: chunk_gated_delta_rule (parallel processing in chunks, chunk_size=64)
  decode: recurrent_gated_delta_rule (sequential token-by-token processing)

Step6: Output gating
  output = RMSNormGated(attn_out, gate_z)
  → RMSNorm(x) * SiLU(gate_z)
```

**Reason for using chunked parallel processing in prefill**:

```
Sequential token-by-token processing: strictly serial, each step depends on the previous S, leading to underutilization of GPU cores
Chunked parallel processing: 1024 tokens are divided into 16 chunks
  → matrix multiplication within each chunk is parallelized
  → the serial part is only 16 steps (instead of 1024 steps)
  → significantly improves GPU utilization, with a speed difference of several times
```

#### Qwen3.5 vs Qwen3Next Projection Layer Differences

```python
# Qwen3Next: 2 merged projections (requires a complex reordering function)
self.in_proj_qkvz = nn.Linear(hidden_size, key_dim*2 + value_dim*2)
self.in_proj_ba   = nn.Linear(hidden_size, num_v_heads*2)

# Qwen3.5: 4 independent projections (semantically clear, easier to optimize)
self.in_proj_qkv = nn.Linear(hidden_size, key_dim*2 + value_dim)
self.in_proj_z   = nn.Linear(hidden_size, value_dim)    # Output gating
self.in_proj_b   = nn.Linear(hidden_size, num_v_heads)  # Beta
self.in_proj_a   = nn.Linear(hidden_size, num_v_heads)  # Alpha
# Removed the fix_query_key_value_ordering method
```

### 7.5 Gated Full Attention

**Q dimension doubled + sigmoid gating**:

```python
# Q projection dimension doubled
self.q_proj = nn.Linear(hidden_size, num_heads * head_dim * 2)  # ×2!

# Split in forward
query_states, gate = torch.chunk(q_proj_output, 2, dim=-1)

# Standard attention calculation
attn_output = attention(query_states, key_states, value_states)

# Gating
attn_output = attn_output * torch.sigmoid(gate)
```

**Parameter count analysis**:

```
Standard MHA (32Q+32K+32V): 96 units of parameters
Qwen3.5 (Q doubled + GQA 16:1):
  Q: 32×2=64 units
  K: 32/16=2 units
  V: 32/16=2 units
  Total: 68 units
→ The reduction in parameters from GQA outweighs the increase from doubling Q, resulting in fewer overall parameters
```

**QK Norm (inherited from Qwen3)**:

```python
self.q_norm = Qwen3_5RMSNorm(self.head_dim)  # Applied on the head_dim dimension
self.k_norm = Qwen3_5RMSNorm(self.head_dim)
# Especially important when head_dim=256 to prevent numerical explosion in large head_dim
```

**Partial RoPE (only 25% of dimensions)**:

```python
partial_rotary_factor = 0.25
# When head_dim=256, only the first 64 dimensions participate in RoPE rotation, the remaining 192 dimensions retain their original values

rotary_dim = 64  # 256 * 0.25
q_rot, q_pass = q[..., :64], q[..., 64:]   # 64 / 192
q_embed = cat([rotate(q_rot), q_pass])      # Concatenated back to 256
```

**Separation of positional information and content information**:

```
64 dimensions (25%) participating in RoPE: specifically carry positional information
192 remaining dimensions (75%): completely unaffected by positional encoding, specifically carry semantic content
→ Separation of responsibilities, no interference
→ Larger head_dim, more pure content representation space
```

### 7.6 MRoPE: Multimodal Rotational Positional Encoding

**From 1D to 3D positional encoding**:

```
Text token: 1D position (pos, 0, 0)
Image token: 3D position (frame, row, col)
Video token: 3D position (t, h, w)

Shape of position_ids: (3, B, L)
Corresponding to temporal (T), height (H), and width (W)
```

**Special handling for text tokens**:

```python
# Text token settings:
t = sequence position (0,1,2,3...)  # Retains 1D order information
h = 0                        # Fixed constant
w = 0                        # Fixed constant

# Effect: cos((0-0)θ) = cos(0) = 1
# → All text tokens have "identical relative positions" in the h/w dimensions
# → h and w are silent for text tokens
# → Degenerates back to standard 1D RoPE
```
**Frequency Segmentation (mrope_section)**:

```python
mrope_section = [11, 11, 10]  # Total 32 pairs = 64-dimensional rotation space

# T occupies 11 pairs of frequencies, H occupies 11 pairs of frequencies, W occupies 10 pairs of frequencies

# Arrangement: Interleaved arrangement (not blocked)
# Blocked: [T,T,T...H,H,H...W,W,W] (difficult to learn spatiotemporal joint relationships)
# Interleaved: [T,H,W,T,H,W,T,H,W...] (each local area contains complete 3D position information)
```

**Qwen3 vs Qwen3VL vs Qwen3.5 RoPE Comparison**:

| Feature | Qwen3 | Qwen3VL | Qwen3.5 |
|------|-------|---------|---------|
| RoPE Type | Standard 1D | MRoPE 3D | MRoPE 3D |
| mrope_section | - | [24,20,20] | [11,11,10] |
| head_dim | 128 | 128 | 256 |
| partial_rotary_factor | 1.0 | 1.0 | 0.25 |
| Effective RoPE Dimension | 128 | 128 | 64 |

Qwen3.5 uses a larger `head_dim` but a smaller `rotary factor`, making the effective RoPE dimension (64) smaller than Qwen3VL (128). This means more dimensions are left for content representation, making the positional information more "compact".

### 7.7 (1+w) RMSNorm

**Comparison with Standard RMSNorm**:

```python
# Standard RMSNorm (Qwen3)
weight = torch.ones(dim)   # Initialized to 1
output = normalize(x) * weight

# (1+w) RMSNorm (Qwen3.5, from Gemma3)
weight = torch.zeros(dim)  # Initialized to 0
output = normalize(x) * (1 + weight)

# Initial state: Both are identical (both output normalize(x))
# But the training dynamics are different!
```

**Training Advantages**:

```
To "turn off" this layer:
Standard: weight → 0 (from 1 to 0, long path)
(1+w): weight → -1 (from 0 to -1, gradient is more stable near 0)

When weight = -1:
normalize(x) * (1 + (-1)) = 0
→ Equivalent to a residual connection skipping this layer (adaptive layer skipping)
→ Gradient directly "passes through", does not vanish or explode here
→ For a 60-layer network, if 20 layers are adaptively turned off, the gradient only needs to traverse 40 layers
```

**GatedRMSNorm (Different Scenarios)**:

```python
# Used at the output end of GatedDeltaNet
weight = torch.ones(hidden_size)   # Note: This is ones!
output = RMSNorm(x) * SiLU(gate_z)

# Why use ones:
# This Norm needs to normally pass gradients in the early stages of training
# If initialized to 0: SiLU(gate_z) * 0 = 0 → All outputs are 0 → Gradient vanishes → Training cannot start
```

### 7.8 512-Expert MoE Architecture

**Specification Comparison**:

```
Qwen1.5-MoE: 60 routing experts, 4 activated each time, activation ratio 6.7%
Qwen3.5-MoE: 512 routing experts, 10 activated each time + 1 shared expert, activation ratio 2%
```

**TopK Router (softmax → topk(10) → renormalize)**:

```python
router_logits = F.linear(hidden_states, self.weight)   # [L, 512]
probs = F.softmax(router_logits, dim=-1)               # Normalized to all 512 experts
top_values, top_indices = torch.topk(probs, k=10)      # Select top-10
top_values /= top_values.sum(dim=-1, keepdim=True)     # Renormalize

# Why renormalize:
# After softmax, the sum of weights of the top 10 experts ≈ 0.35 (only 35% of the information)
# After renormalization, the sum of weights = 1 (complete information retention)
```

**Fine-Grained Experts (3D Tensor Storage)**:

```python
# 512 experts, each with a standard SwiGLU structure
self.gate_up_proj = nn.Parameter(
    torch.empty(512, 2 * intermediate_dim, hidden_dim)  # 3D tensor
)
self.down_proj = nn.Parameter(
    torch.empty(512, hidden_dim, intermediate_dim)
)
# Each expert: output = down_proj(SiLU(gate_proj(x)) * up_proj(x))
```

**Shared Expert + Sigmoid Gating**:

```python
def forward(self, hidden_states):
    # Routing experts
    routing_weights, selected_experts = self.gate(hidden_states)
    expert_output = self.experts(hidden_states, selected_experts, routing_weights)

    # Shared expert (with sigmoid gating)
    shared_output = self.shared_expert(hidden_states)
    gate_value = F.sigmoid(self.shared_expert_gate(hidden_states))
    shared_output = gate_value * shared_output

    # Final output formula:
    # output = Σ(w_i · expert_i(x)) + σ(g(x)) · shared(x)
    return expert_output + shared_output
```

**Role of Sigmoid Gating**: Different tokens have different demands for shared knowledge, and the gate adaptively adjusts the contribution strength of the shared expert.

### 7.9 Early Fusion Multimodal

**Post-Fusion vs Early Fusion**:

```
Post-Fusion (Old method in Qwen3VL):
Image → ViT → Projector (information bottleneck) → Injected into LLM
→ Visual information is compressed before entering the LLM
→ Precise spatial information (button coordinates) is easily lost

Early Fusion (Qwen3.5):
Image → VisionModel → Visual tokens
Concatenated with text tokens → Unified input to all layers of TextModel
→ Visual signals directly participate in deep LLM computations
→ Pixel-level coordinate information is retained
→ Significant improvement in tasks like GUI operations for Agents
```
### 7.10 Visual Encoder Architecture

**Complete Processing Flow**:

```
Input: Image or video frame
      ↓
PatchEmbed (Conv3d)
  kernel_size = (temporal_patch_size, patch_size, patch_size)
  Image (single frame): Degenerates to 2D convolution
  Video (multiple frames): Processes temporal information simultaneously
  → Unified processing for images and videos, no need for two sets of code
      ↓
VisionBlocks × 27 (Standard ViT, Full Attention)
  Note: The visual part uses Full Attention (image patches require precise global interaction)
      ↓
PatchMerger (4:1 merging)
  Merges 4 adjacent patches into 1 token
  [4 × patch_dim] → MLP → [text_hidden_dim]
  1024×1024 image: 5000 patches → 1250 visual tokens
      ↓
Visual tokens → Injected into TextModel
```

**Removing DeepStack**:

```
Qwen3VL's DeepStack:
Extract intermediate features at ViT layers 8, 16, 24 → Multi-level PatchMerger → Inject into LLM
→ Multi-level features, similar to FPN
→ But with more parameters, unstable training, and sequence length expansion

Qwen3.5 Removes DeepStack:
del self.deepstack_visual_indexes
del self.deepstack_merger_list
→ Directly run all VisionBlocks, only use the final output

Reason:
Early Fusion + GatedDeltaNet can already perceive visual information at different depths
The multi-level functionality of DeepStack is naturally replaced, no longer needing "patches"
```

### 7.11 Unified Management with DynamicCache

**Cache Challenges in Hybrid Architecture**:

```
Full Attention Layer: Requires key_cache + value_cache (grows with sequence)
Linear Attention Layer: Requires conv_states + recurrent_states (fixed size)
Two independent Cache systems → Complex memory pre-allocation + Incompatibility with existing frameworks
```

**Unified Design**:

```python
class Qwen3NextDynamicCache:
    def __init__(self, config):
        # Initialize four slots for each layer
        self.key_cache        = [None] * num_layers  # For Full Attention
        self.value_cache      = [None] * num_layers  # For Full Attention
        self.conv_states      = [None] * num_layers  # For Linear Attention
        self.recurrent_states = [None] * num_layers  # For Linear Attention

class Qwen3_5DynamicCache(Qwen3NextDynamicCache):
    pass  # Complete inheritance

# During runtime:
# Full Attention layers only use key_cache/value_cache, the rest are None
# Linear Attention layers only use conv_states/recurrent_states, the rest are None
# None slots do not occupy actual GPU memory
```

**Engineering Advantages**: Externally, there is only one Cache object, the serving system does not need to perceive the differences between the two states, seamlessly integrating with existing frameworks like vLLM.

### 7.12 Multi-Token Prediction (MTP)

**Limitations of Standard Next Token Prediction**:

```
Predicts only the next token each time
→ Generates only 1 prediction signal per training step
→ A large amount of computation is used to predict just 1 token, leading to low information utilization
```

**Core Idea of MTP**:

```
Predicts the next N tokens simultaneously
→ Generates N prediction signals per training step
→ The same amount of computation, N times the learning signals
→ Forces the model to learn global language structure (rather than local statistical patterns)
→ Most significant improvements in code and mathematical tasks
```

**Engineering Implementation (Shared LM Head)**:

```python
# Normal computation of the backbone
hidden_states = transformer(input_ids)

# Prediction Head 1 (Standard)
logits_1 = lm_head(hidden_states)

# Prediction Heads 2/3/4 (Lightweight, shared lm_head)
delta_2 = small_mlp_2(hidden_states)
logits_2 = lm_head(hidden_states + delta_2)  # Shared lm_head!

# Training loss (weights decrease)
loss = λ_1 * CE_1 + λ_2 * CE_2 + λ_3 * CE_3 + λ_4 * CE_4
# λ_1 > λ_2 > λ_3 > λ_4 (Closer predictions are more reliable and have higher weights)
```

**Speculative Sampling Benefits During Inference**:

```
MTP heads used during training can be utilized for speculative sampling (Speculative Decoding) during inference:

Step 1: Quickly generate 4 candidate tokens using lightweight MTP heads (draft)
Step 2: Validate these 4 tokens in one go using the backbone model

Result Handling:
→ All correct: 1 forward pass = 4 tokens
→ First 2 correct, 3rd wrong: Accept the first 2, regenerate from the 3rd position
→ On average: 1 forward pass ≈ 2-3 tokens

Compared to standard autoregressive (1 forward pass = 1 token): Significant speedup

Engineering Synergy:
MTP → Speculative Sampling → Asynchronous RL Acceleration (Faster Rollout generation, faster Replay Queue filling)
```

### 7.13 FP8 Training Pipeline

**Three-Level Quantization Strategy**:

```
1. Activation Quantization: Store activations in FP8 during forward pass → Reduce activation memory by about 50%
2. MoE Routing Quantization: Use FP8 for routing matrix calculations → Significantly reduce memory for 512 expert routing
3. GEMM Quantization: Use FP8 for matrix multiplication (the most time-consuming operation) → H100's FP8 GEMM is about 2 times faster than BF16
```

**Sensitive Layer Protection Mechanism (Runtime Monitoring)**:

```python
# Check the absolute maximum value (amax) of activations every N steps
amax = max(|activation|)

if amax > FP8_MAX_VALUE(448):  # Maximum value for FP8 E4M3 format
    use_bf16_for_this_layer()   # Automatically upgrade to BF16
else:
    keep_fp8()

# High-risk layers (likely to exceed 448):
# Before QK dot product, output of the first linear layer in FFN, MoE routing logits, residual connection summation
# Low-risk layers: After RMSNorm, Embedding layer
```
**Overall Effect**: Activation memory reduced by about 50%, training speed increased by over 10%, and stable scaling to trillions of tokens.

### 7.14 Asynchronous RL Framework

**Problems with Traditional Synchronous RL**:

```
Generate samples → Wait → Compute rewards → Wait → Update parameters → Loop
GPU is completely idle during "wait" periods
```

**Actor-Learner Decoupled Architecture**:

```
Actor GPU: Continuously generates rollouts → Stores in Replay Queue
Learner GPU: Continuously consumes rollouts, computes gradients, and updates parameters
→ Both run in parallel, without waiting for each other
→ Maximizes GPU utilization
→ End-to-end acceleration of 3x-5x
```

**Key Technical Details**:

```
Staleness Control (Freshness Control):
→ Parameters used by Actor are at most 2 steps behind Learner
→ Samples that are too old are directly discarded (staleness ≤ 2)
→ Ensures off-policy bias is controllable

Rollout Routing and Replay:
→ Rollouts of the same task are routed to the same GPU
→ Reduces cross-GPU communication, improves cache hit rate

Speculative Sampling (Linked with MTP):
→ Use MTP head to accelerate Rollout generation
→ Faster filling of Replay Queue
→ Shorter waiting time for Learner
```

### 7.15 Three Inference Modes

**Old Method of Qwen3**: Add `/think` and `/no_think` tags in the input text (not robust enough)

**Qwen3.5 Interface Parameter Control**:

```python
# Thinking mode (deep thinking)
response = model.generate(messages, thinking_mode="thinking")
# Output: <think>Detailed reasoning process...</think>Final answer

# Fast mode (direct answer)
response = model.generate(messages, thinking_mode="fast")
# Output: Direct answer, no reasoning process

# Auto mode (adaptive)
response = model.generate(messages, thinking_mode="auto")
# Simple questions → fast, complex questions → thinking, model makes the judgment
```

### 7.16 Specification Parameters

| Dimension | Value |
|-----------|-------|
| Total Parameters | 397B |
| Activated Parameters | 17B |
| Modalities | Text + Image + Video input, Text output |
| Vocabulary Size | 248320 (covering 201 languages/dialects) |
| Layers | 60 (15 groups, each group 3L+1F) |
| Hidden Dimension | 4096 |
| head_dim | 256 |
| partial_rotary_factor | 0.25 (RoPE dimension 64) |
| Native Context | 262144 tokens |
| Scalable Context | Up to about 1010000 tokens (YaRN RoPE scaling) |
| FFN (MoE) | 512 routing experts, each token activates 10+1 |
| MoE Expert Intermediate Dimension | 1024 |
| GQA (Full Attn) | Q heads 32, KV heads 2 (16:1) |

### 7.17 RL Environment Scaling

**Official Core Conclusion**:

```
Number of training environments from 0 → 17500:

Qwen3.5 Thinking: Rank from 13 → 4 (surpassed Claude Opus 4.5 Thinking)
Qwen3.5 Non-Thinking: Rank from 13 → 7 (surpassed DeepSeek-V3.2 Thinking)

Patterns:
1. More environments lead to better performance (Scaling Law of RL in Agent tasks is verified)
2. Thinking mode is always better than Non-Thinking, but the gap narrows as the number of environments increases
3. Official strategy: "Emphasize the difficulty and generalizability of RL environments, rather than optimizing for specific metrics"
   → Prevent Benchmark Hacking, pursue real generalization ability
```

---

## 8. Horizontal Comparison and Key Evolutionary Lines

### 8.1 Core Differences Between Qwen3 and Qwen3.5

| Feature | Qwen3 | Qwen3.5 |
|---------|-------|---------|
| Attention Type | Full + Sliding Window | Hybrid (Linear 75% + Full 25%) |
| Inference Complexity | O(n²) | Mostly O(n), some O(n²) |
| Long Sequence Friendliness | Limited (relieved by SWA) | Natively efficient (Linear Attention) |
| GQA Ratio | 32:32 (MHA) | 16:2 (MoE variant) |
| head_dim | 128 | 256 |
| RoPE Type | Standard 1D, full dimension | MRoPE 3D, only 25% dimension |
| RMSNorm | Standard (ones initialization) | (1+w) variant (zeros initialization) |
| Visual Encoder | None | ViT (removed DeepStack) |

### 8.2 Complete Inheritance Chain (Qwen3.5)

```
Qwen3_5TextConfig          → Qwen3NextConfig
Qwen3_5GatedDeltaNet       → Qwen3NextGatedDeltaNet
Qwen3_5Attention           → Qwen3NextAttention → Qwen3MoeAttention → Qwen3Attention
Qwen3_5RMSNorm             → Qwen3NextRMSNorm → Gemma3RMSNorm
Qwen3_5TextModel           → Qwen3NextModel
Qwen3_5Model               → Qwen3VLModel
Qwen3_5DynamicCache        → Qwen3NextDynamicCache
Qwen3_5MoeSparseMoeBlock   → Qwen3NextSparseMoeBlock → Qwen2MoeSparseMoeBlock
Qwen3_5MoeForCausalLM      → Qwen3NextForCausalLM → MixtralForCausalLM

Text backbone: Derived from Qwen3Next (hybrid attention architecture)
Multimodal shell: Derived from Qwen3VL (VisionModel + MRoPE)
MoE mechanism: Traced back to Qwen2Moe and Mixtral
RMSNorm design: Derived from Gemma3
```

### 8.3 Summary of Core Technical Decisions

1. **Hybrid Attention is the Core**: 75% O(n) + 25% O(n²), significantly improves long sequence efficiency while maintaining expressiveness
2. **Projection Layer Splitting is a Practical Improvement**: 4 independent projections replace 2 combined projections, making the code clearer and implementation more flexible
3. **Removing DeepStack is a Simplification**: The multi-scale modeling capability of hybrid attention is sufficient, eliminating the need for multi-level feature injection
4. **(1+w) RMSNorm is Applied Globally**: Borrowed from Gemma3, contributing to training stability
5. **Early Fusion is the Future of Multimodal**: Information no longer passes through a bottleneck, visual signals directly participate in deep computation
---

*Notes have been organized, covering the core technologies of the entire Qwen1 to Qwen3.5 series.*