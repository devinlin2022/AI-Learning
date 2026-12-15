---
type: Question Bank
status: Published
level: Intermediate
topic:
  - Interview & Job Search
  - Model Training
---
# Stage One: Basic Neural Network Operators

## Objectives

Master the implementation of the most fundamental operators in deep learning, and establish the learning habit of "handwriting = true understanding." All the problems in this stage are 🟢 easy, but they form the foundation of all advanced components in large models.

## Problem List

### Activation Functions (Mandatory)

- Implement ReLU· Easy 🟢 Easy — The most basic, understand gradient clipping
- Sigmoid Activation Function· Easy 🟢 Easy — Fundamental for binary classification, pay attention to numerical stability
- GELU Activation· Easy 🟢 Easy — Standard in BERT/GPT, understand the erf approximation
- Tanh Activation Function· Easy 🟢 Easy — Classic in the RNN era
- LeakyReLU Activation Function· Easy 🟢 Easy — Solves the dying ReLU problem

### Normalization (Mandatory)

- Implement LayerNorm· Medium 🟡 Medium — Core component of Transformers, must be handwritten
- Implement RMSNorm· Medium 🟡 Medium — Standard in LLaMA series, lighter than LayerNorm
- Implement BatchNorm· Medium 🟡 Medium — Understand the difference in training/inference for running statistics

### Basic Layers

- Implement Softmax· Easy 🟢 Easy — The numerical stability trick (subtract max) is a key point
- Embedding Layer· Easy 🟢 Easy — Vocabulary mapping, understand weight tying
- Kaiming Initialization· Easy 🟢 Easy — Correct initialization is the first step to stable training
- Implement Dropout· Easy 🟢 Easy — Different behaviors in training/inference, implement token-wise
- Simple Linear Layer· Medium 🟡 Medium — Hand-implement `nn.Linear`, understand matrix multiplication

## Key Points for Problem Solving

- For each problem, **derive the formula without looking at the code** first, then implement it
- Focus on **numerical stability** (subtract max in Softmax, add eps in LayerNorm)
- Understand the differences between **training mode vs inference mode** (BatchNorm, Dropout)

# Stage Two: Core Attention Mechanisms

## Objectives

Attention is the heart of large models. Starting from the most basic scaled dot-product attention, gradually implement various variants and understand the problems each improvement solves.

## Problem List

### Basics (Mandatory, in order)

- Causal Attention Mask· Easy 🟢 Easy — Understand why GPT needs a mask
- Softmax Attention· Easy 🟢 Easy — The foundation of all attention mechanisms, QKV computation
- Causal Self-Attention· Medium 🟡 Medium — Add a mask to Softmax Attention
- Multi-Head Attention· Hard 🔴 Hard — Split and merge heads, full implementation

### Positional Encoding (Mandatory)

- Sinusoidal Position Encoding· Easy 🟢 Easy — Original Transformer positional encoding
- Rotary Position Embedding (RoPE)· Medium 🟡 Medium — Standard in LLaMA/Qwen, implement rotation matrices

### Attention Variants (Advanced)

- Multi-Head Cross-Attention· Medium 🟡 Medium — Foundation of Encoder-Decoder architecture
- Grouped Query Attention· Hard 🔴 Hard — Optimization in LLaMA-2/3, reduce KV parameters
- ALiBi Attention· Medium 🟡 Medium — Another approach to positional bias
- Sliding Window Attention· Medium 🟡 Medium — Local attention in Mistral, reduce complexity
- Flash Attention (Tiled)· Hard 🔴 Hard — IO-aware block computation, must understand

## Key Points for Problem Solving

- The line **causal-mask → attention → causal-attention → mha** must be implemented step by step
- Focus on understanding the **tiling** concept in Flash Attention, don't memorize formulas
- The core of GQA: the number of KV heads < the number of Q heads, understand the `repeat_kv` operation

# Stage Three: Complete Transformer Modules

## Objectives

Master the key modules of Transformers, be able to assemble a complete Block from scratch, and understand the dependencies between components.

## Problem List

### FFN Variants (Mandatory)

- GLU Gated Linear Unit· Easy 🟢 Easy — Foundation of gating mechanisms, sigmoid as gate
- SwiGLU Activation· Medium 🟡 Medium — Standard in LLaMA FFN, SiLU gating
- SwiGLU MLP· Medium 🟡 Medium — Complete FFN implementation, three projection matrices (gate, up, down)

### Complete Block (Mandatory)

- Adaptive LayerNorm Zero (adaLN-Zero)· Medium 🟡 Medium — Conditional normalization in DiT, essential for diffusion models
- GPT-2 Transformer Block· Hard 🔴 Hard — Complete GPT Block, understand the order of residual connections

### Encoder-Decoder

- Encoder-Decoder Cross-Attention· Medium 🟡 Medium — Seq2Seq architecture, Q from decoder, KV from encoder

### Vision Transformer

- ViT Patch Embedding· Medium 🟡 Medium — Image patching to tokens, foundation for multimodal models
- ViT Transformer Block· Hard 🔴 Hard — Complete Block for Vision Transformers

## Key Points for Problem Solving

- The order of residual connections in the GPT-2 Block: **Pre-LN vs Post-LN** is a key exam point
- Understand why SwiGLU uses three projection matrices (gate, up, down) instead of two

# Stage Four: Loss Functions and Evaluation Metrics

## Objectives

The "yardstick" for training and evaluating large models. From basic cross-entropy to contrastive learning loss, understand the design motivation behind each loss function.

## Problem List

### Basic Loss Functions (Mandatory)

- Cross-Entropy Loss· Easy 🟢 Easy — Core loss for language model pretraining
- Perplexity· Easy 🟢 Easy — Standard evaluation metric for LMs, PPL = exp(CE)
- KL Divergence· Medium 🟡 Medium — Used in knowledge distillation, VAE, RLHF
- Label Smoothing Loss· Easy 🟢 Easy — Regularization technique to prevent overfitting

### Contrastive Learning Loss

- Contrastive Loss (InfoNCE)· Medium 🟡 Medium — Foundation of contrastive learning, predecessor of CLIP
- Triplet Loss· Medium 🟡 Medium — Triplet loss for embedding model training

### Evaluation and Generation

- Token Accuracy· Easy 🟢 Easy — Sequence prediction accuracy, pay attention to `ignore_index`
- BLEU Score· Medium 🟡 Medium — Standard evaluation metric for machine translation, n-gram precision
- Knowledge Distillation Loss· Medium 🟡 Medium — Soft label distillation, weighted KL + CE
### MoE Specialization

- MoE Load Balancing Loss· Medium 🟡 Medium — Auxiliary loss to prevent expert collapse
- Focal Loss· Medium 🟡 Medium — Solves class imbalance, commonly used in detection models
- Multi-Token Prediction Loss· Medium 🟡 Medium — MTP pre-training objective for Meta LLaMA-3

## Key Points for Practice

- **Asymmetry of KL Divergence**: $KL(P\|Q) \neq KL(Q\|P)$, during distillation, the student approaches the teacher
- Understanding why the denominator in InfoNCE must iterate over all negative samples (in-batch negative)

# Stage Five: Training Optimization Techniques

## Objectives

Core engineering technologies for industrial-scale large model training: optimizers, learning rate scheduling, gradient processing, and memory optimization.

## Practice List

### Optimizers (Must Practice)

- Adam Optimizer· Medium 🟡 Medium — Standard for modern LLM training, combines first-order and second-order moments
- AdamW Optimizer· Medium 🟡 Medium — Decouples weight decay, more accurate than Adam + L2

### Learning Rate Scheduling

- Linear Learning Rate Warmup· Easy 🟢 Easy — Prevents gradient explosion during the initial training phase
- Cosine LR Scheduler with Warmup· Medium 🟡 Medium — Standard scheduling strategy for LLM training
- EMA (Exponential Moving Average)· Easy 🟢 Easy — Smooths model weights, improves inference stability

### Gradient Processing

- Gradient Norm Clipping· Easy 🟢 Easy — Prevents gradient explosion, essential for stable training
- Gradient Accumulation· Easy 🟢 Easy — Simulates large batch sizes, necessary when GPU memory is limited

### Memory Optimization (Advanced)

- Activation Checkpointing· Medium 🟡 Medium — Trades computation for memory, essential for training large models
- Mixed Precision Training Step· Medium 🟡 Medium — FP16 forward pass + FP32 weights, loss scaling

## Key Points for Practice

- **Adam vs AdamW**: Should weight decay be added to the gradients (L2) or directly to the parameters (AdamW)?
- Gradient Clipping: Differences between clip by norm and clip by value
- Mixed Precision: Understanding why loss scaling prevents FP16 gradient underflow

# Stage Six: Parameter-Efficient Fine-Tuning

## Objectives

Achieve the effects of full fine-tuning with less than 1% of the parameter volume. LoRA series is the most important engineering technology in the field of large model fine-tuning, a must for interviews.

## Practice List

- LoRA (Low-Rank Adaptation)· Medium 🟡 Medium — Low-rank decomposition fine-tuning, the most important PEFT method
- QLoRA· Hard 🔴 Hard — Quantization + LoRA, running large models with 4-bit GPU memory
- Prefix Tuning· Medium 🟡 Medium — Soft prompts, freezing the backbone and only training the prefix
- INT8 Quantized Linear· Hard 🔴 Hard — Quantization fundamentals, understanding scale/zero-point

## Core Concepts

### LoRA Principle

$$W' = W_0 + \Delta W = W_0 + BA$$

- $W_0$: Frozen pre-trained weights ($d \times k$)
- $B \in \mathbb{R}^{d \times r}$, $A \in \mathbb{R}^{r \times k}$, rank $r \ll \min(d, k)$
- Only train $A$ and $B$, reducing the parameter count from $O(dk)$ to $O(r(d+k))$
- Can be merged during inference: $W' = W_0 + BA$, **no additional latency**

### Additional Knowledge for QLoRA

- NF4 (Normal Float 4-bit) quantization: Better preserves information compared to uniform quantization
- Double Quantization: Quantizes the quantization constants again
- Paged Optimizer: Pages to CPU when GPU OOM (Out of Memory)

## Key Points for Practice

- In LoRA implementation, $B$ is initialized to **all zeros**, $A$ is normally initialized, ensuring $\Delta W = 0$ at the start of training
- Quantization: Be able to write the formulas for calculating scale and zero_point by hand

# Stage Seven: RLHF and Alignment

## Objectives

Core algorithms to align LLMs with human preferences. From PPO to DPO to the latest GRPO, understand the trade-offs of each method.

## Practice List

### Reward Modeling

- Bradley-Terry Reward Model Loss· Medium 🟡 Medium — Preference comparison loss, used for training RLHF reward models
- KL Penalty (RLHF)· Easy 🟢 Easy — Prevents policy deviation from the reference model

### Policy Optimization

- PPO Clipped Loss· Medium 🟡 Medium — Ratio clip objective, classic algorithm in the RLHF stage
- DPO Loss· Medium 🟡 Medium — Preference alignment without a reward model, simple and elegant
- GRPO Loss· Hard 🔴 Hard — Used in DeepSeek-R1, group relative policy optimization

## Technical Path Comparison

| Method | Reward Model | Reference Model | Applicable Scenarios                    |
| ---- | -------- | -------- | --------------------------- |
| PPO  | ✅ Required | ✅ Required | Complex tasks, best performance          |
| DPO  | ❌        | ✅ Required | Simple dialogue alignment, easy engineering      |
| GRPO | ❌        | ✅ Required | Inference tasks, validated effective by DeepSeek |

## Core Formulas

### DPO Loss

$$\mathcal{L}_{\text{DPO}} = -\mathbb{E}\left[\log\sigma\!\left(\beta\log\frac{\pi_\theta(y_w\mid x)}{\pi_{\text{ref}}(y_w\mid x)} - \beta\log\frac{\pi_\theta(y_l\mid x)}{\pi_{\text{ref}}(y_l\mid x)}\right)\right]$$

### PPO Clip Objective

$$\mathcal{L}_{\text{PPO}} = -\mathbb{E}\left[\min\!\left(r_t A_t,\ \operatorname{clip}(r_t,\, 1-\varepsilon,\, 1+\varepsilon)\, A_t\right)\right]$$

## Key Points for Practice

- PPO Clip: Understand the significance of clipping — limiting update steps to prevent policy collapse
- GRPO: Does not require a value function, uses group relative rewards instead of advantage

# Stage Eight: Modern LLM Architectural Innovations

## Objectives

Carefully read the architectural innovations introduced by the LLaMA/Qwen/DeepSeek series, which are the most important technical breakthroughs in the past 3 years.
## Practice List

### Advanced Position Encoding

- NTK-aware RoPE Scaling· Easy 🟢 Easy — Long context extrapolation, YaRN/LongRoPE foundation
- 2D Rotational Position Encoding· Hard 🔴 Hard — 2D RoPE for ViT/multimodal scenarios

### Attention Architecture Optimization

- Differential Attention· Hard 🔴 Hard — Proposed by Microsoft, dual-head subtraction to cancel noise
- Multi-Head Latent Attention (MLA)· Hard 🔴 Hard — Core of DeepSeek-V2, KV Cache compression
- Paged Attention· Hard 🔴 Hard — Core of vLLM, page management for KV Cache

### MoE Architecture

- Mixture of Experts (MoE)· Hard 🔴 Hard — Foundation architecture for Qwen-3/DeepSeek-V3

### Sequence Models

- Mamba SSM Step· Hard 🔴 Hard — Linear complexity sequence model, a challenger to Attention

## Architecture Evolution Timeline

```
GPT-2 Block (Standard Transformer)
    ↓
RoPE (LLaMA-1) + GQA (LLaMA-2)
    ↓
MLA (DeepSeek-V2, significant KV Cache compression)
    ↓
MoE + FP8 Training (DeepSeek-V3)
    ↓
Chain of Thought + GRPO (DeepSeek-R1)
```

## Practice Highlights

- **MLA Core**: Compress KV to a low-dimensional latent space $c_{KV}$, dynamically decompress during inference, reduce memory usage by 5-13×
- **Paged Attention**: Analogous to virtual memory in operating systems, solves KV Cache fragmentation
- **MoE Routing**: Top-K routing + load balancing loss to prevent expert collapse

# Stage Nine: Sampling and Inference Acceleration

## Objectives

Master the core technologies of LLM inference: from decoding strategies to quantization acceleration, which are frequent topics in engineering interviews.

## Practice List

### Decoding Strategies (Mandatory)

- Temperature Scaling· Easy 🟢 Easy — Control generation diversity, temperature=0 degrades to greedy
- Top-k / Top-p Sampling· Medium 🟡 Medium — Sampling strategy with truncated vocabulary
- Beam Search Decoding· Medium 🟡 Medium — Retain k best sequences, commonly used in translation tasks

### Inference Acceleration (Advanced)

- KV Cache Attention· Hard 🔴 Hard — Essential for autoregressive inference, understand the append logic of the cache
- Speculative Decoding· Hard 🔴 Hard — Small model draft + large model verification, accelerates inference
- INT8 Quantized Linear· Hard 🔴 Hard — Quantized inference, reduces memory usage by half

### RAG-Related

- Vector Retrieval Scoring (RAG)· Easy 🟢 Easy — Cosine similarity Top-K retrieval, RAG foundation

### Tokenization

- Byte-Pair Encoding (BPE)· Hard 🔴 Hard — GPT/LLaMA tokenizer algorithm, bottom-up merging

## Practice Highlights

- **KV Cache**: Understand why it can be reused during inference but not during training (causal mask keeps K,V unchanged at each step)
- **Speculative Decoding**: Accept condition $u < p(x)/q(x)$, use rejection sampling to ensure correct distribution
- **Temperature**: temperature $\to 0$ becomes greedy, temperature $\to \infty$ becomes uniform distribution

# Stage Ten: Key Multimodal Algorithms

## Objectives

Master the core alignment techniques of vision-language models, from CLIP contrastive learning to diffusion models, understand the technical foundation of multimodal LLMs.

## Practice List

### Image-Text Alignment (Mandatory)

- CLIP Contrastive Learning Loss· Medium 🟡 Medium — Foundational work for multimodal alignment, symmetric CE loss
- Image-Text Matching Scoring· Easy 🟢 Easy — Cosine similarity + sigmoid, the simplest alignment
- Cross-Modal Attention· Medium 🟡 Medium — Visual tokens as K/V, text tokens as Q

### Visual Encoding

- ViT Patch Embedding· Medium 🟡 Medium — Image patches to tokens, foundation for multimodal input
- Swin Patch Merging· Easy 🟢 Easy — Hierarchical visual features, key operation in Swin Transformer

### Diffusion Models

- Diffusion Noise Schedules· Easy 🟢 Easy — DDPM noise scheduling, linear/cosine schedule
- DDIM Sampling Step· Medium 🟡 Medium — Deterministic sampling, accelerates diffusion model inference
- Flow Matching Loss· Easy 🟢 Easy — A simpler generative framework than DDPM, used in Flux

## Core Algorithm: CLIP

$$\mathcal{L} = -\frac{1}{N}\sum_{i=1}^{N}\left[\log\frac{e^{s_{ii}/\tau}}{\sum_j e^{s_{ij}/\tau}} + \log\frac{e^{s_{ii}/\tau}}{\sum_j e^{s_{ji}/\tau}}\right]$$

The diagonal elements $s_{ii}$ are positive samples of image-text pairs, and the rest are negative samples. $\tau$ is a learnable temperature parameter.

## Practice Highlights

- CLIP Loss is **bidirectional and symmetric**: Image-to-text + text-to-image, both directions must be calculated
- ViT Patch Embedding: When `patch_size=16`, a 224×224 image becomes 196 tokens
- Flow Matching: Conditional vector field $v_t = x_1 - x_0$, simpler and more direct than score matching

# Advanced Stage: Distributed and System Optimization

## Objectives

Advanced questions for the LLM Infra direction, testing system-level understanding and engineering skills. Essential for interviews for LLM infrastructure positions at large companies.

## Practice List

- Ring Attention· Hard 🔴 Hard — Sequence parallelism, distributed attention computation across multiple devices
- Tensor Parallel MLP· Hard 🔴 Hard — Column parallelism + row parallelism, core of Megatron-LM
- FSDP Training Step· Hard 🔴 Hard — Full parameter sharding training, principles of PyTorch FSDP
- Linear Self-Attention· Hard 🔴 Hard — O(N) complexity attention, kernel function approximation
- MCTS for Reasoning 🔴 Hard — Monte Carlo Tree Search, foundation for o1/R1 inference expansion

## Distributed Training System

```
Data Parallelism (DDP/FSDP)
    + Tensor Parallelism (Tensor Parallel)
    + Pipeline Parallelism (Pipeline Parallel)
    = 3D Parallelism (Megatron-LM/DeepSpeed)
```
| Method            | Sharding Dimension | Applicable Scenario               |
| ----------------- | ------------------ | --------------------------------- |
| DDP               | None (Full Replica) | Small models, multi-machine multi-GPU |
| FSDP              | Parameters + Gradients + Optimizer | Single machine OOM, large models       |
| Tensor Parallel   | Weight Matrix      | Super large models, intra-layer parallelism |
| Ring Attention    | Sequence Length    | Ultra-long context                |

## Key Points for Practice

- Ring Attention: Each device holds a portion of Q, K/V are all-gathered in turns, overlapping communication and computation
- Tensor Parallel MLP: W1/Wgate are sliced column-wise, W2 is sliced row-wise, two all-reduce operations
- FSDP: All-gather during forward pass, reduce-scatter during backward pass, parameters do not fully exist on a single GPU