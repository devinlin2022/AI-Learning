---
type: Question Bank
status: Published
level: Beginner
topic:
  - Interview & Job Search
  - Foundation Models
---
# LLM Foundation Questions (107 Questions)

## 📚 Target Audience
- ✅ Algorithm Engineers
- ✅ LLM Development Engineers
- ⏱️ Recommended Study Time: 10-15 days
- 🎯 Covers High-Frequency Interview Points

---

## Part One: Transformer Architecture Basics (26 Questions)

**Q1: What activation function does the Transformer's feed-forward neural network use?**
- Difficulty: ⭐⭐
- Tags: #Transformer #ActivationFunction
- Companies: ByteDance, Alibaba (Basic Questions)

**Key Points**:
- The original Transformer uses the ReLU activation function.
- Modern LLMs (such as LLaMA, Qwen) often use SwiGLU.
- The advantages and disadvantages of different activation functions need to be explained.

---

**Q18: Briefly describe the basic structure and principles of the Transformer.**
- Difficulty: ⭐⭐⭐
- Tags: #Transformer #Architecture
- Companies: All Major Companies (Mandatory)

**Key Points**:
- Encoder-Decoder structure
- Multi-Head Attention mechanism
- Position Encoding
- Feed Forward Network
- Residual Connection + Layer Norm

---

**Q19: Why does the Transformer use the multi-head attention mechanism?**
- Difficulty: ⭐⭐⭐
- Tags: #Multi-HeadAttention #Attention
- Companies: ByteDance, Tencent (High-Frequency)

**Key Points**:
- Capturing semantic information in different subspaces
- Enhancing the model's expressive power
- Analogous to multiple convolutional kernels in CNNs

---

**Q20: Why does the Transformer use separate weight matrices for Q (query) and K (key) calculations, and why are three matrices Q, K, V (query, key, value) needed?**
- Difficulty: ⭐⭐⭐
- Tags: #Attention #QKV
- Companies: Alibaba, ByteDance (Common)

**Key Points**:
- Separation of Q and K: Decoupling the query and the queried
- Role of V: Storing the actual information to be passed
- Analogy to retrieval systems: Query-Key matching, returning Value

---

**Q21: Why is scaling (dividing by √d_k) performed in attention?**
- Difficulty: ⭐⭐⭐
- Tags: #Attention #Scaled
- Companies: ByteDance, Meituan (High-Frequency)

**Key Points**:
- Preventing large dot product results from causing softmax gradient vanishing
- The larger the d_k, the greater the variance of the dot product, requiring normalization
- Mathematical derivation: Var(Q·K^T) = d_k

---

**Q22: What is the role of position encoding in the Transformer, and what are its limitations?**
- Difficulty: ⭐⭐⭐
- Tags: #PositionEncoding #PositionEncoding
- Companies: Alibaba, Tencent (Common)

**Key Points**:
- Role: Introducing sequence order information to the model
- Limitations of absolute position encoding: Poor extrapolation ability
- Introduction of relative position encodings such as RoPE

---

**Q23: Why does the Transformer use LayerNorm instead of BatchNorm?**
- Difficulty: ⭐⭐⭐
- Tags: #Normalization #LayerNorm
- Companies: ByteDance, Alibaba (High-Frequency)

**Key Points**:
- Inconsistent sequence lengths in NLP, leading to unstable BatchNorm statistics
- LayerNorm normalizes across the feature dimension, independent of the batch
- Each sample in the Transformer is processed independently

---

**Q24: Explain the principle of KV Cache.**
- Difficulty: ⭐⭐⭐⭐
- Tags: #InferenceOptimization #KVCache
- Companies: ByteDance, Alibaba, Tencent (Mandatory)

**Key Points**:
- Avoiding redundant calculations of historical tokens' KV in autoregressive generation
- Space for time: Caching all historical Keys and Values
- Memory usage calculation: 2 × n_layers × d_model × seq_len

---

**Q25: What are the advantages of the Transformer over RNN and LSTM?**
- Difficulty: ⭐⭐⭐
- Tags: #Transformer #Comparison
- Companies: All Major Companies (Basic Questions)

**Key Points**:
- Parallel training (RNNs must be trained sequentially)
- Stronger ability to model long-range dependencies
- Higher computational efficiency (optimized matrix operations)

---

**Q26: Where does the Transformer perform weight sharing?**
- Difficulty: ⭐⭐
- Tags: #WeightSharing #Transformer
- Companies: Meituan, ByteDance

**Key Points**:
- The Embedding layers of the Encoder and Decoder can be shared.
- The output layer and the Embedding layer weights can be shared (tied weights).
- Reducing the number of parameters and improving training efficiency.

---

**Q32: Introduce RoPE position encoding.**
- Difficulty: ⭐⭐⭐⭐
- Tags: #RoPE #PositionEncoding
- Companies: ByteDance, Alibaba (High-Frequency)

**Key Points**:
- Rotational Position Encoding: Injecting position information through rotation matrices.
- Relative position modeling: Attention scores are only related to relative positions.
- Good extrapolation: Suitable for long text scenarios.

---

**Q33: Why is RoPE position encoding better than absolute position encoding?**
- Difficulty: ⭐⭐⭐⭐
- Tags: #RoPE #Comparison
- Companies: Alibaba, ByteDance

**Key Points**:
- Absolute position encoding: Poor extrapolation ability, limited by training length.
- RoPE advantages: Naturally supports relative positions, good extrapolation.
- Mathematical proof: Q_m · K_n^T is only related to (m-n).

---

**Q34: What are the benefits and advantages of RMSNorm regularization?**
- Difficulty: ⭐⭐⭐
- Tags: #RMSNorm #Normalization
- Companies: ByteDance, Alibaba

**Key Points**:
- Compared to LayerNorm: Removing mean calculation, retaining only RMS.
- Computational efficiency improvement of 10-20%.
- No performance degradation: The LLaMA series all use RMSNorm.

---

**Q36: Explain the principle of the SwiGLU activation function.**
- Difficulty: ⭐⭐⭐
- Tags: #ActivationFunction #SwiGLU
- Companies: ByteDance, Alibaba

**Key Points**:
- GLU variant: Swish(xW) ⊙ (xV)
- Standard in mainstream models such as LLaMA, Qwen
- Better performance compared to ReLU/GELU

---

**Q37: Why do large models use GQA (Group Query Attention)?**
- Difficulty: ⭐⭐⭐⭐
- Tags: #GQA #AttentionMechanism
- Companies: ByteDance, Alibaba (High-Frequency)

**Key Points**:
- MHA → GQA → MQA: Balancing quality and efficiency
- GQA: Multiple queries share a set of KV, reducing KV Cache
- LLaMA2, Qwen are using GQA

---

**Q74: In the Transformer model, is the MLP layer the most parameter-intensive?**
- Difficulty: ⭐⭐⭐
- Tags: #ParameterAnalysis #Transformer
- Companies: Meituan, ByteDance

**Key Points**:
- MLP layer: 2 × d_model × d_ff (usually d_ff = 4d_model)
- Attention layer: 4 × d_model²
- Conclusion: The MLP layer typically accounts for 60-70% of the parameters.

---

**Q75: Analysis of computational cost (FLOPs) in the Transformer model.**
- Difficulty: ⭐⭐⭐⭐
- Tags: #ComputationalCost #FLOPs
- Companies: ByteDance, Alibaba

**Key Points**:
- Attention: 2n²d + 2nd²
- MLP: 16nd²
- Short sequences: MLP dominates; Long sequences: Attention dominates
- Critical point: n ≈ 8d

---

**Q76: Table analysis of computational cost (FLOPs) and parameters in the Transformer model.**
- Difficulty: ⭐⭐⭐⭐
- Tags: #ModelAnalysis #Parameters
- Companies: ByteDance, Alibaba
**Key Points**:
- Comparison of parameter and computational complexity between Attention and MLP
- Analysis of bottlenecks under different sequence lengths
- Optimization directions: optimize MLP for short texts, optimize Attention for long texts

---

**Q84: What is Multi-head Latent Attention (多头隐变量注意力)?**
- Difficulty: ⭐⭐⭐⭐
- Tags: #MLA #Attention
- Companies: ByteDance, Alibaba

**Key Points**:
- New architecture proposed in DeepSeek-V3
- Compress K/V to a low-dimensional latent space to reduce K/V Cache
- Principle: K/V = Compress(X) → Decompress

---

**Q85: What is Linear Attention (线性注意力)?**
- Difficulty: ⭐⭐⭐⭐
- Tags: #LinearAttention #Optimization
- Companies: ByteDance, Kuaishou

**Key Points**:
- Reducing the complexity of Attention from O(n²) to O(n)
- Core: rewriting softmax(QK^T)V using kernel trick
- Issue: typically less effective than standard Attention

---

**Q86: What is Cross-Attention (交叉注意力)?**
- Difficulty: ⭐⭐⭐
- Tags: #CrossAttention #Attention
- Companies: All major companies

**Key Points**:
- Q comes from one sequence, K/V from another sequence
- Applications: Encoder-Decoder, multimodal fusion
- Example: image tokens as K/V, text query as Q

---

**Q87: What is Sparse Attention (稀疏注意力)?**
- Difficulty: ⭐⭐⭐⭐
- Tags: #SparseAttention #LongText
- Companies: ByteDance, Alibaba

**Key Points**:
- Only compute attention between some tokens
- Patterns: local window, fixed stride, global tokens
- Commonly used in long text models like Longformer, BigBird

---

**Q88: What are the differences between different types of Attention?**
- Difficulty: ⭐⭐⭐
- Tags: #Attention #Comparison
- Companies: ByteDance, Alibaba (Summary Question)

**Key Points**:
- Comparison of Self, Cross, Sparse, and Linear Attention
- Trade-offs between MHA, MQA, and GQA
- Selection criteria for different scenarios

---

**Q89: What are the differences between Group Normalization (GN) and Instance Normalization (IN)?**
- Difficulty: ⭐⭐⭐
- Tags: #Normalization #GN #IN
- Companies: Meituan, ByteDance

**Key Points**:
- GN: normalization in groups along the channel dimension
- IN: normalization of each sample and each channel independently
- Applications: GN for small batch sizes, IN for style transfer

---

**Q90: What are the differences between different Normalization techniques?**
- Difficulty: ⭐⭐⭐
- Tags: #Normalization #Comparison
- Companies: ByteDance, Alibaba (Summary Question)

**Key Points**:
- Comparison of BatchNorm, LayerNorm, RMSNorm, and GroupNorm
- Selection of normalization dimensions
- Applicable scenarios for different tasks

---

## Part Two: PEFT Parameter-Efficient Fine-Tuning (8 Questions)

**Q2: Explain the principle of LoRA**
- Difficulty: ⭐⭐⭐⭐
- Tags: #LoRA #PEFT
- Companies: All major companies (Mandatory)

**Key Points**:
- Low-rank decomposition: ΔW = BA (B: d×r, A: r×k)
- Freeze pre-trained weights, only train A and B
- Typical r=8/16, reducing the number of parameters to 0.1%

---

**Q3: How does LoRA initialize the matrices?**
- Difficulty: ⭐⭐⭐
- Tags: #LoRA #Initialization
- Companies: ByteDance, Alibaba

**Key Points**:
- A is initialized using Kaiming initialization (or Gaussian initialization)
- B is initialized to all zeros to ensure ΔW=0 at the beginning of training
- Ensures the starting point of training is the pre-trained model

---

**Q4: Explain the principles of AdaLoRA and QLoRA**
- Difficulty: ⭐⭐⭐⭐
- Tags: #AdaLoRA #QLoRA #PEFT
- Companies: ByteDance, Alibaba (Advanced Question)

**Key Points**:
- AdaLoRA: adaptively adjust the rank of each layer
- QLoRA: quantize the pre-trained model + LoRA fine-tuning
- Core of QLoRA: 4-bit quantization + NF4 data type + paging optimization

---

**Q5: Explain the principle of Adapter**
- Difficulty: ⭐⭐⭐
- Tags: #Adapter #PEFT
- Companies: Alibaba, Tencent

**Key Points**:
- Insert a small bottleneck network into the Transformer layer
- Structure: down-projection → activation → up-projection
- Freeze the main model, only train the Adapter

---

**Q6: Introduce several common types of Adapter**
- Difficulty: ⭐⭐⭐
- Tags: #Adapter #PEFT
- Companies: Alibaba, Tencent

**Key Points**:
- Series Adapter: inserted in series
- Parallel Adapter: added in parallel
- AdapterFusion: fusion of multiple task-specific Adapters

---

**Q7: Explain the principle of prefix-tuning**
- Difficulty: ⭐⭐⭐
- Tags: #PrefixTuning #PEFT
- Companies: ByteDance, Alibaba

**Key Points**:
- Add a trainable continuous vector before the input
- Do not modify model parameters, only optimize the prefix
- Each task learns a different prefix

---

**Q8: Explain the principle of P-tuning**
- Difficulty: ⭐⭐⭐
- Tags: #PTuning #PEFT
- Companies: ByteDance, Alibaba

**Key Points**:
- Insert learnable pseudo-tokens into the input
- Similar to prefix-tuning but more flexible
- P-tuning v2: add trainable parameters at each layer

---

**Q9: Explain the principle of Prompt-tuning**
- Difficulty: ⭐⭐⭐
- Tags: #PromptTuning #PEFT
- Companies: Alibaba, Tencent

**Key Points**:
- Only add a soft prompt at the input layer
- Lighter than prefix-tuning
- Suitable for fine-tuning large models

---

## Part Three: Training Techniques (15 Questions)

**Q10: Explain the principle of mixed precision**
- Difficulty: ⭐⭐⭐
- Tags: #MixedPrecision #TrainingOptimization
- Companies: ByteDance, Alibaba (Frequent)

**Key Points**:
- FP16 computation + FP32 master weights
- Loss Scaling to prevent gradient underflow
- Training speed increases 2-3 times, memory usage is halved

---

**Q11: Should you use float16, bfloat16, or float32 during training, and why?**
- Difficulty: ⭐⭐⭐
- Tags: #DataTypes #Training
- Companies: ByteDance, Alibaba (Common)

**Key Points**:
- FP32: high precision but slow
- FP16: fast but prone to overflow
- BF16: larger dynamic range, less prone to overflow, mainstream choice

---

**Q12: How do you solve the overflow problem when using float16 during training?**
- Difficulty: ⭐⭐⭐
- Tags: #FP16 #Overflow
- Companies: ByteDance, Meituan

**Key Points**:
- Loss Scaling: amplify the loss to prevent gradient underflow
- Dynamic Loss Scaling: automatically adjust the scale factor
- Gradient Clipping: prevent gradient explosion

---

**Q40: Explain the principles of the ZeRO series in DeepSpeed**
- Difficulty: ⭐⭐⭐⭐⭐
- Tags: #DeepSpeed #ZeRO #Distributed
- Companies: ByteDance, Alibaba (Mandatory)
**Exam Points**:
- ZeRO-1: Partition optimizer states
- ZeRO-2: Partition optimizer + gradients
- ZeRO-3: Partition optimizer + gradients + parameters
- ZeRO-Offload: CPU offloading

---

**Q68: How to handle inconsistent data lengths during training, and how to optimize training speed**
- Difficulty: ⭐⭐⭐
- Tags: #DataProcessing #TrainingOptimization
- Companies: ByteDance, Alibaba

**Exam Points**:
- Padding + Attention Mask
- Dynamic Batching: Group by length
- Pack multiple short samples into one sequence

---

**Q80: Why is incremental pre-training needed?**
- Difficulty: ⭐⭐⭐
- Tags: #IncrementalPreTraining #PreTraining
- Companies: ByteDance, Alibaba

**Exam Points**:
- Domain Adaptation: General model → Domain-specific model
- Knowledge Update: Inject the latest data
- Cost-effective: Saves 90%+ compared to training from scratch

---

**Q81: Is it normal for the loss to increase during incremental pre-training?**
- Difficulty: ⭐⭐⭐
- Tags: #IncrementalPreTraining #Training
- Companies: ByteDance, Alibaba

**Exam Points**:
- Short-term increase may be normal: Data distribution changes
- Persistent increase indicates issues: Learning rate too high / Poor data quality
- Monitoring metrics: Perplexity, downstream task evaluation

---

**Q82: How to set the learning rate (learning rate, LR) during incremental pre-training?**
- Difficulty: ⭐⭐⭐
- Tags: #LearningRate #Training
- Companies: ByteDance, Alibaba

**Exam Points**:
- Typically set to 10%-50% of the original pre-training rate
- Use cosine decay or linear decay
- Requires a warmup phase

---

**Q83: What is the warmup ratio? How to set it during training?**
- Difficulty: ⭐⭐⭐
- Tags: #Warmup #Training
- Companies: ByteDance, Alibaba

**Exam Points**:
- Warmup: Learning rate linearly increases from 0 to peak
- Purpose: Stabilize early training, prevent gradient explosion
- Typical setting: warmup_ratio = 0.03-0.1

---

**Q97: Why is mixed precision training needed?**
- Difficulty: ⭐⭐⭐
- Tags: #MixedPrecision #TrainingOptimization
- Companies: ByteDance, Alibaba

**Exam Points**:
- Acceleration: Tensor Core provides hardware acceleration for FP16/BF16
- Memory savings: Activation values and gradients are halved
- Precision retention: Main weights remain in FP32

---

## Part Four: Model Architecture (13 Questions)

**Q13: What are CLM and MLM, and what are the differences between them?**
- Difficulty: ⭐⭐⭐
- Tags: #CLM #MLM #PreTraining
- Companies: ByteDance, Alibaba (Basic Question)

**Exam Points**:
- CLM (Causal LM): GPT, autoregressive generation
- MLM (Masked LM): BERT, cloze task
- Differences: CLM is unidirectional, MLM is bidirectional; CLM is for generation, MLM is for understanding

---

**Q14: What are the differences between the autoregressive span filling method in GLM and the masked language model (MLM) used in BERT, and what advantages does it bring to natural language understanding (NLU) tasks?**
- Difficulty: ⭐⭐⭐⭐
- Tags: #GLM #MLM
- Companies: ByteDance, Alibaba

**Exam Points**:
- GLM: Autoregressive span filling, unifies understanding and generation
- Advantages: Variable-length generation, suitable for generation tasks
- Comparison with BERT: GLM can directly perform generation

---

**Q16: What are the differences between Encoder-only, Decoder-only, and Encoder-Decoder models, and how are they used?**
- Difficulty: ⭐⭐⭐
- Tags: #Architecture #Transformer
- Companies: All major companies (Basic Question)

**Exam Points**:
- Encoder-only (BERT): Bidirectional understanding, suitable for classification
- Decoder-only (GPT): Unidirectional generation, suitable for dialogue
- Encoder-Decoder (T5): Sequence-to-sequence, suitable for translation

---

**Q17: Why do current large language models use Decoder-only architecture?**
- Difficulty: ⭐⭐⭐⭐
- Tags: #ArchitectureChoice #DecoderOnly
- Companies: ByteDance, Alibaba (High Frequency)

**Exam Points**:
- Unified Paradigm: All tasks are solved using generation
- Scalability: Simple pre-training objectives, large data scale
- In-context Learning: Decoder-only is more suitable for ICL

---

**Q35: Introduce the structure of BERT**
- Difficulty: ⭐⭐⭐
- Tags: #BERT #Encoder
- Companies: All major companies (Classic Question)

**Exam Points**:
- Encoder-only architecture
- Pre-training tasks: MLM + NSP
- Bidirectional context modeling

---

**Q38: Introduce the structure of LLaMA**
- Difficulty: ⭐⭐⭐⭐
- Tags: #LLaMA #Architecture
- Companies: ByteDance, Alibaba (High Frequency)

**Exam Points**:
- RMSNorm replaces LayerNorm
- SwiGLU activation function
- RoPE position encoding
- GQA (LLaMA2)

---

**Q39: How does the LLaMA model handle the problems of vanishing and exploding gradients during training?**
- Difficulty: ⭐⭐⭐⭐
- Tags: #LLaMA #Training
- Companies: ByteDance, Alibaba

**Exam Points**:
- Residual connections: Alleviate vanishing gradients
- RMSNorm: Stabilize training
- Gradient clipping: Prevent exploding gradients
- Warmup: Stabilize early training

---

**Q51: What is MoE (Mixture of Experts)?**
- Difficulty: ⭐⭐⭐⭐
- Tags: #MoE #Architecture
- Companies: ByteDance, Alibaba (Hot Topic)

**Exam Points**:
- Multiple expert networks + router
- Sparse activation: Only a portion of experts are activated each time
- Increase model capacity without increasing computational load

---

**Q52: Differences between Dense and MoE models**
- Difficulty: ⭐⭐⭐⭐
- Tags: #MoE #Comparison
- Companies: ByteDance, Alibaba

**Exam Points**:
- Dense: All parameters participate in computation
- MoE: Sparse activation, only a portion of experts participate
- MoE advantages: More parameters but controllable computational load

---

**Q53: Introduce the structure of Qwen, the general-purpose Qwen model**
- Difficulty: ⭐⭐⭐⭐
- Tags: #Qwen #Architecture
- Companies: Alibaba (Mandatory)

**Exam Points**:
- Based on improvements to LLaMA
- Uses SwiGLU, RoPE, RMSNorm
- Supports 32k/100k context lengths

---

**Q54: What improvements does Qwen2 have?**
- Difficulty: ⭐⭐⭐⭐
- Tags: #Qwen2 #Improvements
- Companies: Alibaba

**Exam Points**:
- GQA replaces MHA
- Larger vocabulary (151k)
- Longer training data and context window

---

**Q55: Introduce the innovations in LLaMA3.1**
- Difficulty: ⭐⭐⭐⭐
- Tags: #LLaMA3 #Innovations
- Companies: ByteDance, Alibaba

**Exam Points**:
- 128k context window
- Tool invocation capability
- Enhanced multilingual capability
- 405B ultra-large model

---

**Q92: What are the technical features of DeepSeekV3?**
- Difficulty: ⭐⭐⭐⭐⭐
- Tags: #DeepSeek #MoE
- Companies: ByteDance, Alibaba (Latest)

**Exam Points**:
- MLA (Multi-head Latent Attention)
- Efficient MoE architecture
- FP8 training
- Auxiliary loss for load balancing

---

## Part Five: Inference Optimization (9 Questions)

**Q27: Introduce the acceleration methods of vLLM**
- Difficulty: ⭐⭐⭐⭐
- Tags: #vLLM #InferenceOptimization
- Companies: ByteDance, Alibaba (High Frequency)
**考点**：
- PagedAttention：paged management of KV Cache
- Continuous Batching：dynamic batching
- 高效内存管理：reduce fragmentation

---

**Q28: 介绍一下FlashAttention的原理**
- 难度：⭐⭐⭐⭐⭐
- 标签：#FlashAttention #优化
- 公司：ByteDance, Alibaba (mandatory)

**考点**：
- IO-aware algorithm：reduce HBM access
- Tiling technique：block-based computation
- Speed up by 2-4 times without loss of accuracy

---

**Q67: 如何缓解大模型inference的时候的重复问题**
- 难度：⭐⭐⭐
- 标签：#推理 #重复问题
- 公司：ByteDance, Meituan

**考点**：
- Repetition Penalty：penalize already generated tokens
- Temperature调节：increase randomness
- Top-k/Top-p sampling：avoid greedy decoding

---

**Q69: 什么是Prefill-Decode分离？为什么分离？**
- 难度：⭐⭐⭐⭐
- 标签：#推理优化 #Prefill
- 公司：ByteDance, Alibaba

**考点**：
- Prefill：parallel processing of prompts
- Decode：autoregressive generation
- 分离原因：different computational characteristics, separation can optimize throughput

---

**Q93: 为什么要优化KV Cache？**
- 难度：⭐⭐⭐⭐
- 标签：#KVCache #优化
- 公司：ByteDance, Alibaba

**考点**：
- KV Cache is a bottleneck for inference memory
- Long text scenarios：KV Cache can occupy 80%+ of memory
- 优化方法：MQA/GQA, quantization, MLA

---

**Q94: MLA (Multi-head Latent Attention) 是什么？**
- 难度：⭐⭐⭐⭐⭐
- 标签：#MLA #DeepSeek
- 公司：ByteDance, Alibaba (latest)

**考点**：
- Core technology of DeepSeek-V3
- Compress KV to a low-dimensional latent space
- Significantly reduce KV Cache memory usage

---

**Q99: 为什么推理速度受限于显存带宽？**
- 难度：⭐⭐⭐⭐
- 标签：#推理 #显存带宽
- 公司：ByteDance, Alibaba

**考点**：
- Decode stage is a memory-bound task
- Each generated token requires reading all model parameters
- Small computation but large IO

---

## 第六部分：Tokenization（3题）

**Q29: 介绍一下Tokenizer怎么训练的**
- 难度：⭐⭐⭐
- 标签：#Tokenizer #训练
- 公司：ByteDance, Alibaba

**考点**：
- Statistically analyze character/subword frequencies in the corpus
- Iteratively merge high-frequency pairs (BPE)
- Build vocabulary (usually 30k-100k)

---

**Q30: WordPiece如何考虑语言模型的概率**
- 难度：⭐⭐⭐
- 标签：#WordPiece #Tokenizer
- 公司：Alibaba, Tencent

**考点**：
- Choose the pair that maximizes the language model probability after merging
- Difference from BPE：BPE only considers frequency
- BERT uses WordPiece

---

**Q31: 介绍一下BPE&BBPE这两种Tokenization方法**
- 难度：⭐⭐⭐
- 标签：#BPE #Tokenizer
- 公司：ByteDance, Alibaba

**考点**：
- BPE：iteratively merge high-frequency character pairs
- BBPE（Byte-level BPE）：operate at the byte level
- GPT-2/GPT-3 use BBPE

---

## 第七部分：强化学习与对齐（17题）

**Q41: 解释下强化学习**
- 难度：⭐⭐⭐
- 标签：#强化学习 #基础
- 公司：all major companies (basic question)

**考点**：
- Agent interacts with Environment
- Learn Policy through Reward
- Goal：maximize cumulative reward

---

**Q42: 强化学习中策略函数和值函数是什么**
- 难度：⭐⭐⭐
- 标签：#强化学习 #策略函数
- 公司：ByteDance, Alibaba

**考点**：
- 策略函数π(a|s)：mapping from state to action
- 值函数V(s)：expected return of a state
- Q函数Q(s,a)：expected return of a state-action pair

---

**Q43: DPO的原理**
- 难度：⭐⭐⭐⭐⭐
- 标签：#DPO #对齐
- 公司：all major companies (mandatory)

**考点**：
- Directly optimize the policy without a reward model
- Model preferences using the Bradley-Terry model
- Loss function：-log σ(β log(π/π_ref))

---

**Q44: PPO的原理**
- 难度：⭐⭐⭐⭐⭐
- 标签：#PPO #强化学习
- 公司：all major companies (mandatory)

**考点**：
- Proximal Policy Optimization
- Clipped Surrogate Objective：limit the magnitude of policy updates
- OpenAI RLHF uses PPO

---

**Q45: 分析一下DPO和PPO的区别**
- 难度：⭐⭐⭐⭐⭐
- 标签：#DPO #PPO #对比
- 公司：ByteDance, Alibaba (frequent)

**考点**：
- PPO：requires a reward model, complex training
- DPO：directly optimizes preferences, simpler training
- PPO is more flexible, DPO is more stable and efficient

---

**Q46: DPO的正负样本怎么构造**
- 难度：⭐⭐⭐⭐
- 标签：#DPO #数据
- 公司：ByteDance, Alibaba

**考点**：
- Manual annotation：ranking multiple responses to the same prompt
- Model generation：SFT model generation + manual filtering
- Quality requirement：positive and negative samples must have clear differences

---

**Q47: DPO的loss是什么？**
- 难度：⭐⭐⭐⭐
- 标签：#DPO #损失函数
- 公司：ByteDance, Alibaba

**考点**：
- L = -E[log σ(β log(π_θ(y_w|x)/π_ref(y_w|x)) - β log(π_θ(y_l|x)/π_ref(y_l|x)))]
- y_w is chosen, y_l is rejected
- β controls the deviation from the reference model

---

**Q48: OpenAI对齐为什么要用强化学习，别的方法不行吗？**
- 难度：⭐⭐⭐⭐
- 标签：#对齐 #RLHF
- 公司：ByteDance, Alibaba

**考点**：
- Human preferences are difficult to model directly with supervised learning
- RL can handle non-differentiable reward signals
- Explore better responses, surpass training data

---

**Q49: 预训练和微调任务有什么区别，两者的目的**
- 难度：⭐⭐⭐
- 标签：#预训练 #微调
- 公司：all major companies (basic question)

**考点**：
- 预训练：unsupervised learning of general language knowledge
- 微调：supervised learning for specific tasks
- Two stages：pre-training lays the foundation, fine-tuning adapts to tasks

---

**Q50: SFT后会出现哪些问题**
- 难度：⭐⭐⭐⭐
- 标签：#SFT #问题
- 公司：ByteDance, Alibaba

**考点**：
- Overfitting：model only mimics training data
- Capability degradation：forgets pre-training knowledge
- Distribution shift：bias in training data affects generalization

---

**Q70: 什么是PRM过程监督奖励？OpenAI的秘密武器？**
- 难度：⭐⭐⭐⭐⭐
- 标签：#PRM #强化学习
- 公司：ByteDance, Alibaba (cutting-edge)
**Key Points**:
- Process Reward Model: Supervising the reasoning process
- Comparison with ORM: ORM only looks at the results, PRM looks at each step
- Advantages: Correcting reasoning errors, improving mathematical reasoning ability

---

**Q91: How is reinforcement learning algorithms classified?**
- Difficulty: ⭐⭐⭐
- Tags: #ReinforcementLearning #Classification
- Companies: ByteDance, Alibaba

**Key Points**:
- Model-based vs Model-free
- On-policy vs Off-policy
- Value-based vs Policy-based vs Actor-Critic

---

**Q95: How to understand the loss function of DPO?**
- Difficulty: ⭐⭐⭐⭐⭐
- Tags: #DPO #LossFunction
- Companies: ByteDance, Alibaba

**Key Points**:
- Derived from the Bradley-Terry model
- Implicit reward: r(x,y) = β log(π/π_ref)
- Maximizing the log-odds difference between chosen and rejected

---

**Q96: DPO fine-tuning process**
- Difficulty: ⭐⭐⭐⭐
- Tags: #DPO #Process
- Companies: ByteDance, Alibaba

**Key Points**:
1. Prepare the SFT model as π_ref
2. Construct preference data pairs (x, y_w, y_l)
3. Calculate the DPO loss and optimize
4. Evaluate the alignment effect

---

**Q102: What does Zero mean in DeepSeek-R1-Zero?**
- Difficulty: ⭐⭐⭐⭐
- Tags: #DeepSeek #R1
- Companies: ByteDance, Alibaba (Latest)

**Key Points**:
- Zero: Does not rely on supervised data, pure RL training
- Starting from an SFT model, evolving solely through RL
- Demonstrating the potential of RL

---

**Q103: What is the principle of reinforcement learning (RL) in DeepSeek-R1-Zero?**
- Difficulty: ⭐⭐⭐⭐⭐
- Tags: #DeepSeek #RL
- Companies: ByteDance, Alibaba

**Key Points**:
- Using PPO/GRPO algorithms
- Reward: Task correctness (e.g., math problem answers)
- Exploring reasoning strategies, automatically emerging CoT

---

**Q104: What are the drawbacks of DeepSeek-R1-Zero?**
- Difficulty: ⭐⭐⭐⭐
- Tags: #DeepSeek #Issues
- Companies: ByteDance, Alibaba

**Key Points**:
- Training instability: RL is difficult to converge
- Redundant reasoning: Generating a large amount of invalid content
- Requires cold start optimization

---

**Q105: What is cold start? Why is cold start needed?**
- Difficulty: ⭐⭐⭐
- Tags: #ColdStart #Training
- Companies: ByteDance, Alibaba

**Key Points**:
- Cold start: Starting RL training from a strongly supervised model
- Reason: Pure RL is difficult to converge, requiring a good initial policy
- DeepSeek-R1 uses an SFT model for cold start

---

**Q106: Are PRM and MCTS useful in DeepSeek-R1?**
- Difficulty: ⭐⭐⭐⭐⭐
- Tags: #PRM #MCTS #DeepSeek
- Companies: ByteDance, Alibaba

**Key Points**:
- PRM: Process reward, guiding the reasoning direction
- MCTS: Monte Carlo Tree Search, enhancing reasoning planning
- Combined use: Significantly improves complex reasoning ability

---

**Q107: What is distillation R1 in DeepSeek? Is it better than training RL from scratch?**
- Difficulty: ⭐⭐⭐⭐⭐
- Tags: #Distillation #R1 #DeepSeek
- Companies: ByteDance, Alibaba

**Key Points**:
- Distillation R1: Training a smaller model using inference data generated by R1
- Advantages: Stable training, low cost, performance close to R1
- More practical than training RL from scratch: Easier to engineer

---

## Part Eight: Positional Encoding and Length Extrapolation (4 Questions)

**Q78: What is length extrapolation?**
- Difficulty: ⭐⭐⭐
- Tags: #LengthExtrapolation #PositionalEncoding
- Companies: ByteDance, Alibaba

**Key Points**:
- Model infers sequences longer than the training length
- Challenge: Positional encoding for unseen positions
- Solutions: ROPE, ALiBi, NTK, etc.

---

**Q79: What is the idea behind ALiBi (Attention with Linear Biases)?**
- Difficulty: ⭐⭐⭐⭐
- Tags: #ALiBi #PositionalEncoding
- Companies: ByteDance, Alibaba

**Key Points**:
- No positional encoding, directly adding linear bias to attention scores
- Bias ∝ distance, the farther the distance, the more negative the bias
- Strong extrapolation ability, BloomZ uses ALiBi

---

**Q98: What is the NTK length extrapolation method?**
- Difficulty: ⭐⭐⭐⭐
- Tags: #NTK #LengthExtrapolation
- Companies: ByteDance, Alibaba

**Key Points**:
- ROPE extrapolation inspired by Neural Tangent Kernel
- Adjusting the base frequency of ROPE: base' = base × scale
- Low-cost expansion of the context window

---

## Part Nine: Model Evaluation (2 Questions)

**Q100: PPL (Perplexity) and its mathematical formula**
- Difficulty: ⭐⭐⭐
- Tags: #Perplexity #Evaluation
- Companies: All major companies

**Key Points**:
- PPL = exp(-1/N Σ log P(w_i|context))
- Lower perplexity is better
- Measuring the model's prediction ability on the test set

---

**Q101: What are the needle in the haystack test and probability probes?**
- Difficulty: ⭐⭐⭐⭐
- Tags: #Evaluation #LongText
- Companies: ByteDance, Alibaba

**Key Points**:
- Needle in the haystack: Inserting facts into long texts to test retrieval ability
- Probability probes: Evaluating the model's attention distribution over positions
- Assessing long context ability

---

## Part Ten: Engineering Practices (6 Questions)

**Q15: Do you understand transfer learning? How is transfer learning used in large models?**
- Difficulty: ⭐⭐⭐
- Tags: #TransferLearning #FineTuning
- Companies: All major companies

**Key Points**:
- Pre-trained model as initialization
- Fine-tuning on downstream tasks
- Key technology in low-resource scenarios

---

**Q71: What files are included when downloading a model from Hugging Face?**
- Difficulty: ⭐⭐
- Tags: #HuggingFace #Practice
- Companies: ByteDance, Alibaba

**Key Points**:
- pytorch_model.bin / model.safetensors: Model weights
- config.json: Model configuration
- tokenizer.json / tokenizer_config.json: Tokenizer
- generation_config.json: Generation configuration

---

**Q72: What exactly is an end-to-end model?**
- Difficulty: ⭐⭐
- Tags: #EndToEnd #Concept
- Companies: All major companies

**Key Points**:
- Input raw data, directly output the final result
- No need for manual feature engineering
- Train once to optimize the entire pipeline

---

**Q73: What is the long-tail problem? How to solve the long-tail distribution problem?**
- Difficulty: ⭐⭐⭐
- Tags: #LongTailProblem #Data
- Companies: ByteDance, Alibaba

**Key Points**:
- A few categories dominate the data, while most categories have few samples
- Solutions: Resampling, class weighting, data augmentation, Few-shot learning

---

**Q77: What is the cross-entropy loss function? Where is the cross-entropy loss function used in large models?**
- Difficulty: ⭐⭐⭐
- Tags: #LossFunction #CrossEntropy
- Companies: All major companies

**Key Points**:
- L = -Σ y_i log(p_i)
- Used for classification tasks
- Large models: Next token prediction (multi-class classification on the vocabulary)
## 💡 Preparation Tips

### Key Points for Algorithm Positions
1. **Transformer Basics** (Q18-Q26): Must be thoroughly familiar
2. **Positional Encoding** (Q32-Q33): Must be able to derive the ROPE principle
3. **PEFT Methods** (Q2-Q9): LoRA principle is a must-know
4. **Reinforcement Learning** (Q43-Q50): Must clearly understand the comparison between DPO and PPO
5. **Inference Optimization** (Q27-Q28): Must understand the principle of FlashAttention

### Key Points for Development Positions
1. **Model Architecture** (Q38, Q53-Q55): Must be familiar with mainstream models
2. **Training Techniques** (Q10-Q12, Q40): Mixed precision, ZeRO
3. **Inference Optimization** (Q27, Q69, Q93): vLLM, KV Cache
4. **Engineering Practices** (Q71-Q73): Practical operational experience

### Learning Path
- **Day 1-3**: Transformer Basics (Part 1)
- **Day 4-5**: PEFT Methods (Part 2)
- **Day 6-7**: Training Techniques (Part 3)
- **Day 8-9**: Reinforcement Learning and Alignment (Part 7)
- **Day 10**: Inference Optimization and Engineering Practices

### Answering Techniques
- **Algorithm Positions**: Must be able to derive formulas, draw diagrams, and analyze complexity
- **Development Positions**: Emphasize engineering implementation, performance optimization, and troubleshooting
- **Advanced Questions**: Combine the latest papers (DeepSeek, LLaMA3, etc.)
- **Comparison Questions**: Use tables for comparison, explain applicable scenarios

---

## 📖 Reference Resources
- Papers: Attention is All You Need, LoRA, DPO, FlashAttention
- Models: LLaMA3.1, Qwen2, DeepSeek-V3
- Frameworks: Transformers, DeepSpeed, vLLM
- Blogs: LLM inference optimization, RLHF practice

---

**Last Updated**: 2025-01-15
**Number of Questions**: 96 theoretical questions + 11 code implementation questions = 107 questions