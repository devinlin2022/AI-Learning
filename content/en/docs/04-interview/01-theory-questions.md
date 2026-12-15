---
type: Question Bank
status: Published
level: Intermediate
topic:
  - Interview & Job Search
  - Foundation Models
  - Model Training
---
# AI Agent Interview Question Bank - Theoretical Foundation

## 📚 Target Audience
- ✅ **Algorithm Engineers**: Essential, in-depth understanding of principles, able to derive formulas
- ✅ **Development Engineers**: Essential, understanding of basic concepts, know how to apply them
- ⏱️ **Recommended Study Time**: 5 days for algorithm positions, 3 days for development positions

## 📖 Usage Guide
- **Study Suggestions**: Think independently about each question, try to construct your own answers, then compare with the reference solutions to identify gaps
- **Difficulty Levels**: ⭐ Basic ⭐⭐ Intermediate ⭐⭐⭐ Advanced
- **Company Sources**: Mark the source companies of real questions (ByteDance/Alibaba/Tencent, etc.)

---

## Part One: Core LLM Theory (32 Questions)

### 1.1 Transformer Architecture and Attention Mechanism (Mandatory ⭐⭐⭐)

#### Q1: Please explain in detail how the self-attention mechanism works in the Transformer model. Why is it more suitable for handling long sequences compared to RNN?

**Difficulty**: ⭐⭐
**Position**: General
**Tags**: #Transformer #Attention #Architecture
**Companies**: ByteDance, Alibaba, Tencent (High Frequency)

**Key Points**:
- Calculation process of Q/K/V matrices
- Derivation of the Attention formula
- Why it is better than RNN

**Key Points for Algorithm Engineers**:
1. **Principle of Self-Attention Mechanism**
   - The input sequence is transformed through three linear transformations to get Q(Query), K(Key), and V(Value)
   - Calculate attention scores: scores = QK^T / √d_k
   - Normalize attention weights using Softmax
   - Weighted sum: output = softmax(scores) · V

2. **Mathematical Derivation**
   ```
   Attention(Q,K,V) = softmax(QK^T/√d_k)V
   ```
   - Why divide by √d_k? To prevent large dot products from causing gradient vanishing
   - Multi-Head mechanism: Parallel computation of multiple attention heads to capture features in different subspaces

3. **Advantages over RNN**
   - **Parallel Computation**: RNN must compute sequentially, while Transformer can process the entire sequence in parallel
   - **Long-Distance Dependencies**: RNN suffers from gradient vanishing/exploding, while Transformer resolves this through direct attention mechanisms
   - **Computational Complexity**: For sequence length n, RNN is O(n), and Self-Attention is O(n²) but can be parallelized

**Key Points for Development Engineers**:
1. **Understanding the Role of Attention Mechanism**
   - The model can automatically focus on important parts of the sequence
   - Similar to "weighted average," where weights are learned by the model

2. **Engineering Implementation Points**
   - Use the built-in Attention layers in mature frameworks (PyTorch/TensorFlow)
   - Pay attention to the use of Attention Masks (Padding mask, Causal mask)
   - Use KV Cache to speed up inference

3. **Optimization Techniques**
   - Flash Attention: Reduces memory usage and accelerates computation
   - Multi-Query Attention (MQA): Shares K/V to reduce memory usage

**Extended Questions**:
- What is the role of Multi-Head Attention?
  - Answer: Similar to multi-channels in CNNs, different heads focus on different feature subspaces
- What is the difference between Self-Attention and Cross-Attention?
  - Answer: In Self-Attention, Q/K/V come from the same sequence; in Cross-Attention, Q comes from one sequence, and K/V come from another sequence (e.g., Encoder-Decoder)

**Interview Tips**:
- Start with the core formula to demonstrate theoretical knowledge
- Use diagrams to explain the calculation process (matrix multiplication of Q/K/V)
- Mention optimization techniques (Flash Attention) to gain extra points

---

#### Q2: What is positional encoding? Why is it necessary in the Transformer model? Please list at least two implementation methods.

**Difficulty**: ⭐⭐
**Position**: General
**Tags**: #PositionalEncoding #Transformer
**Companies**: ByteDance, Alibaba (High Frequency)

**Key Points**:
- Why positional encoding is needed
- Absolute Positional Encoding vs. Relative Positional Encoding
- Sinusoidal vs. Learned Positional Encoding

**Standard Answer**:

1. **Why Positional Encoding is Needed**
   - The Self-Attention in Transformer is **permutation invariant**
   - This means that shuffling the input order does not change the output (only the distribution of attention weights changes)
   - However, language is sequential, "I love you" ≠ "You love me"
   - Therefore, explicit position information needs to be injected

2. **Two Main Implementation Methods**

**Method One: Sinusoidal Position Encoding (SPE)**
```python
PE(pos, 2i) = sin(pos / 10000^(2i/d_model))
PE(pos, 2i+1) = cos(pos / 10000^(2i/d_model))
```
Advantages:
- No training required, good generalization (can handle longer inputs than training sequences)
- Fixed function, relative position relationships are constant

Disadvantages:
- Limited expressive power

**Method Two: Learned Positional Embedding (LPE)**
```python
pos_embedding = nn.Embedding(max_seq_len, d_model)
```
Advantages:
- More flexible, the model can learn the optimal position representation

Disadvantages:
- Cannot handle sequences longer than max_seq_len
- Requires additional parameters

**Bonus Points for Algorithm Engineers**:
- Discuss relative positional encoding (ROPE, ALiBi)
- Analyze the impact of different positional encodings on long text modeling

**Bonus Points for Development Engineers**:
- Know that BERT uses Learned Embedding
- Know that GPT series use Learned Embedding
- Understand how to implement and use it in code

---

#### Q3: Please provide a detailed introduction to ROPE. What are its advantages and disadvantages compared to absolute positional encoding?

**Difficulty**: ⭐⭐⭐
**Position**: Key for Algorithm Engineers
**Tags**: #ROPE #RotaryPositionEncoding #LongText
**Companies**: ByteDance (Real Question)

**Key Points**:
- Principle of ROPE (Rotary Position Embedding)
- Why it is suitable for long text
- Comparison with absolute positional encoding

**Standard Answer**:

1. **Core Idea of ROPE**
   - Positional encoding of Q and K in the complex domain using rotation matrices
   - Key characteristic: **relative position dependency**, meaning only the relative distance between two positions affects the attention score

2. **Mathematical Principle** (Must be mastered by Algorithm Engineers)
```
q_m = (W_q · x_m) · e^(imθ)
k_n = (W_k · x_n) · e^(inθ)

attention_score = q_m · k_n^T
                = (W_q · x_m) · (W_k · x_n)^T · e^(i(m-n)θ)
```
Core: The attention score depends only on the relative position (m-n), not the absolute positions m and n
3. **Advantages**
   - **Good Extrapolation**: Trained on 2k length, inference can scale to 16k+ (with NTK-Aware Scaling)
   - **Relative Position Awareness**: Aligns with the relative position characteristics of language
   - **Computationally Efficient**: Only applies rotational transformations to Q/K, no additional parameters

4. **Disadvantages**
   - Relatively complex implementation (requires understanding of complex number rotations)
   - May perform worse than absolute position encoding for certain tasks (such as position-sensitive tasks)

**Comparison with Absolute Position Encoding**:

| Dimension | Absolute Position Encoding (APE) | ROPE |
|-----------|--------------------------------|------|
| Generalization | Performance degrades beyond training length | Strong extrapolation |
| Parameters | Requires additional parameters (Learned Embedding) | No additional parameters |
| Long Text | Poor performance | Excellent performance |
| Applications | BERT, early versions of GPT | LLaMA, GPT-NeoX, Qwen |

**Interview Bonus Points**:
- Can derive the mathematical formula for ROPE
- Knows that models like LLaMA, Qwen use ROPE
- Understands NTK-Aware ROPE Scaling (for further context expansion)

---

#### Q4: Do you know the differences between MHA, MQA, and GQA? Explain in detail.

**Difficulty**:⭐⭐⭐
**Position**: General (developers should also understand)
**Tags**:#Multi-Head Attention #MQA #GQA
**Companies**: ByteDance, Alibaba (real questions)

**Standard Answer**:

All three are variants of the Attention mechanism, with the core differences lying in the **number of K/V heads**.

**1. MHA (Multi-Head Attention) - Standard Multi-Head Attention**
- Each head has independent Q/K/V
- Parameter count: heads × d_k × d_model × 3 (one set each for Q, K, V)
- Memory usage: **Maximum** (all K/V need to be cached during inference)

**2. MQA (Multi-Query Attention) - Multi-Query Attention**
- **All heads share the same K/V**, each head has an independent Q
- Parameter count: heads × d_k × d_model (Q) + d_k × d_model × 2 (shared K/V)
- Memory usage: **Minimum** (KV Cache stores only one set)
- Advantages: Fast inference (small KV Cache), suitable for inference deployment
- Disadvantages: Slightly reduced accuracy

**3. GQA (Grouped-Query Attention) - Grouped-Query Attention**
- **Compromise**: Heads are divided into G groups, each group shares K/V
- Example: 8 heads divided into 2 groups, each group of 4 heads shares a set of K/V
- Parameter count: Between MHA and MQA
- Balance point between accuracy and speed

**Comparison Table**:

| Type | K/V Heads | Q Heads | KV Cache | Accuracy | Speed | Representative Models |
|------|-----------|---------|----------|----------|-------|----------------------|
| **MHA** | H | H | Maximum | Highest | Slow | BERT, GPT-3 |
| **MQA** | 1 | H | Minimum | Slightly reduced | Fastest | PaLM, Falcon |
| **GQA** | G (1<G<H) | H | Moderate | Balanced | Balanced | LLaMA-2, Mistral |

**Algorithm Position Deep Understanding**:
- Why does MQA work? Theoretically, the information bottleneck is in K/V, but experiments show that sharing K/V has minimal impact
- How to choose the number of groups G in GQA? Typically set to H/4 or H/8, balancing accuracy and efficiency

**Development Position Practical Application**:
- Prioritize MQA/GQA in inference scenarios (reduce memory usage, speed up inference)
- Use MHA in training scenarios (prioritize accuracy)
- LLaMA-2 70B uses GQA, with 8 heads divided into 2 groups

**Interview Tips**:
- Use diagrams to explain the differences (number of K/V heads)
- Mention the impact of KV Cache on inference
- Provide examples of which models use which approach

---

#### Q5: Compare the common LLM architectures, such as Encoder-Only, Decoder-Only, and Encoder-Decoder, and explain the types of tasks they excel at.

**Difficulty**:⭐⭐
**Position**: General
**Tags**:#Model Architecture #Encoder-Decoder
**Companies**: Alibaba, Tencent (frequent)

**Standard Answer**:

**1. Encoder-Only (Encoder Architecture)**
- **Representative Models**: BERT, RoBERTa, ALBERT
- **Attention Mechanism**: Bidirectional Attention (can see both past and future context)
- **Pre-training Task**: MLM (Masked Language Modeling)
- **Tasks They Excel At**:
  - ✅ Text Classification (sentiment analysis, topic classification)
  - ✅ Sequence Labeling (NER, part-of-speech tagging)
  - ✅ Question Answering (extractive QA)
  - ✅ Text Similarity Calculation
- **Not Good At**: Text Generation (because it is bidirectional, it cannot generate text autoregressively)

**2. Decoder-Only (Decoder Architecture)**
- **Representative Models**: GPT series, LLaMA, Qwen
- **Attention Mechanism**: Unidirectional Attention (Causal Attention, can only see past context)
- **Pre-training Task**: CLM (Causal Language Modeling / Next Token Prediction)
- **Tasks They Excel At**:
  - ✅ Text Generation (continuation, creation)
  - ✅ Dialogue Tasks (ChatGPT)
  - ✅ Code Generation (Codex)
  - ✅ In-Context Learning (few-shot learning)
- **Characteristics**: Best Scaling Law performance, the mainstream architecture for current large models

**3. Encoder-Decoder (Encoder-Decoder Architecture)**
- **Representative Models**: T5, BART, mT5
- **Attention Mechanism**:
  - Encoder: Bidirectional Attention
  - Decoder: Unidirectional Attention + Cross-Attention (connecting to Encoder output)
- **Pre-training Task**: Seq2Seq tasks (such as text denoising, Span Masking)
- **Tasks They Excel At**:
  - ✅ Machine Translation
  - ✅ Text Summarization
  - ✅ Text Rewriting
  - ✅ Any task that requires "understanding input + generating output"

**Summary of Comparisons**:

| Architecture | Attention | Tasks They Excel At | Representative Models | Scaling Potential |
|--------------|-----------|--------------------|-----------------------|------------------|
| **Encoder-Only** | Bidirectional | Understanding tasks | BERT | Moderate |
| **Decoder-Only** | Unidirectional (Causal) | Generation tasks | GPT, LLaMA | **Highest** |
| **Encoder-Decoder** | Hybrid | Seq2Seq tasks | T5 | Moderate |
**Trend Insights** (Bonus):
- **Current Mainstream**: Decoder-Only Models Dominating (GPT, LLaMA, Qwen, etc.)
- **Reasons**:
  1. Best **Scaling Law**
  2. Strong **In-Context Learning** capability
  3. All tasks (including comprehension tasks) can be completed through **prompts**

---

### 1.2 Training and Optimization (⭐⭐)

#### Q6: What are Scaling Laws? What relationship do they reveal between model performance, computational resources, and data volume? What guidance do they provide for LLM development?

**Difficulty**: ⭐⭐
**Position**: Focus on Algorithm Roles
**Tags**: #Scaling Law #Model Training
**Companies**: ByteDance, OpenAI (Real Interview Questions)

**Standard Answer**:

**1. Definition of Scaling Laws**
- An empirical law proposed by OpenAI in 2020
- Key finding: Model performance has a **power-law relationship** with three factors:
  - N: Model parameter count
  - D: Training data volume
  - C: Computational resources (FLOPs)

**2. Core Formula** (Simplified Version)
```
Loss ∝ N^(-α) ∝ D^(-β) ∝ C^(-γ)
```
where α, β, γ are empirical coefficients (approximately 0.05-0.1)

Key conclusions:
- Under a fixed computational budget, both **model size and data volume** should be increased, not just one of them
- Optimal ratio: N ∝ D^0.5 (Corrected by the Chinchilla paper)

**3. Chinchilla Scaling Laws (2022 Update)**
The Chinchilla paper by DeepMind found:
- **Previous models were undertrained**: Parameters increased, but data volume did not keep up
- Optimal ratio: For computational resources C, model parameters N and data volume D should **grow proportionally**
  ```
  N_optimal ≈ D_optimal ≈ C^0.5
  ```
- Practice: Training a 70B model should use 1.4T tokens, not the previous 300B tokens

**4. Guidance for LLM Development**

**Guidance One: Resource Allocation**
- Do not blindly increase parameters; data quality is equally important
- Chinchilla (70B) outperformed Gopher (280B) by using more data

**Guidance Two: Training Strategy**
- **Sufficiently trained small models** > Undertrained large models
- LLaMA-2 7B trained on 2T tokens, surpassing many larger models

**Guidance Three: Cost Optimization**
- Given a computational budget, the optimal N and D can be estimated
- Avoid waste (either too many parameters with insufficient data, or sufficient data with too small a model)

**Guidance Four: Performance Prediction**
- Large-scale training effects can be extrapolated from small-scale experiments
- Guide decision-making: Whether it is worth investing resources to train larger models

**Practical Examples**:
- **LLaMA Series**: Based on Scaling Laws, chose moderate parameter sizes (7B/13B/70B) and trained with more data
- **Mistral 7B**: 7B parameters, outperformed 13B and even 30B models, proving the importance of data quality

**Interview Bonus Points**:
- Can distinguish between OpenAI Scaling Laws and Chinchilla Scaling Laws
- Knows Chinchilla's core contribution: Corrected the optimal ratio of N and D
- Understands the latest trend: Small models + high-quality data (e.g., Phi series)

---

#### Q7: What are common decoding strategies during the inference phase of LLMs? Please explain the principles and pros and cons of Greedy Search, Beam Search, Top-K Sampling, and Nucleus Sampling (Top-P).

**Difficulty**: ⭐⭐
**Position**: General
**Tags**: #Decoding Strategies #Inference
**Companies**: ByteDance, Alibaba (Frequent)

**Standard Answer**:

How does an LLM select the next token from the vocabulary during each generation step? This is the decoding strategy.

**1. Greedy Search (Greedy Search)**
- **Principle**: Always choose the token with the highest probability
  ```python
  next_token = argmax(P(token | context))
  ```
- **Advantages**:
  - Simple and fast
  - Deterministic (consistent output for the same input)
- **Disadvantages**:
  - Prone to repetition
  - Lacks diversity
  - May miss the globally optimal solution
- **Applicable Scenarios**: Deterministic output required (e.g., code generation, mathematical reasoning)

**2. Beam Search (Beam Search)**
- **Principle**: Retain the k highest-probability candidate sequences
  ```
  Expand k candidates at each step, retain the k with the highest cumulative probability
  Finally, select the sequence with the highest total probability
  ```
- **Parameter**: beam_size (typically 2-10)
- **Advantages**:
  - Better than Greedy Search (considers the global context)
  - Higher quality
- **Disadvantages**:
  - Still biased towards high-frequency, conservative outputs
  - Computational cost is k times that of Greedy Search
  - Generated text lacks creativity
- **Applicable Scenarios**: Machine translation, summarization (accuracy required)

**3. Top-K Sampling (Top-K Sampling)**
- **Principle**: Randomly sample from the K tokens with the highest probability
  ```python
  # Filter out the tokens with the lowest probability
  top_k_probs = sort(probs, descending=True)[:K]
  next_token = sample(top_k_probs)
  ```
- **Parameter**: K (typically 20-100)
- **Advantages**:
  - Introduces randomness, increasing diversity
  - Avoids sampling from extremely low-probability tokens (quality assurance)
- **Disadvantages**:
  - K is a fixed value, not flexible enough
  - When the probability distribution is steep, K tokens may be insufficient
  - When the probability distribution is flat, K tokens may be too many
- **Applicable Scenarios**: Generation tasks requiring some diversity

**4. Nucleus Sampling / Top-P Sampling (Nucleus Sampling)**
- **Principle**: Sample from the smallest set of tokens whose cumulative probability reaches P
  ```python
  # Dynamically select the number of tokens
  sorted_probs = sort(probs, descending=True)
  cumsum_probs = cumsum(sorted_probs)
  nucleus = sorted_probs[cumsum_probs <= P]
  next_token = sample(nucleus)
  ```
- **Parameter**: P (typically 0.9-0.95)
- **Advantages**:
  - **Dynamically adjusts** the sampling range (fewer samples when the distribution is steep, more when it is flat)
  - Balances quality and diversity
  - Currently the most mainstream method (default for GPT, LLaMA)
- **Disadvantages**:
  - Still random, sometimes uncontrollable
- **Applicable Scenarios**: Open-ended text generation (creative writing, dialogue)

**5. Combined Strategies**
Often used in combination in practical applications:
```python
# Top-P + Temperature
P(token) = softmax(logits / temperature)
# temperature > 1: Increase randomness
# temperature < 1: More deterministic
# temperature → 0: Approaches Greedy
```
**Comparison Summary**:

| Strategy | Determinism | Diversity | Quality | Speed | Applicable Scenarios |
|----------|-------------|-----------|---------|------|---------------------|
| **Greedy** | High | Low | Medium | Fastest | Code generation, mathematics |
| **Beam Search** | High | Low | High | Slow | Translation, summarization |
| **Top-K** | Low | Medium | Medium | Fast | General generation |
| **Top-P** | Low | **High** | **High** | Fast | **Dialogue, creative writing (mainstream)** |

**Interview Bonus Points**:
- Able to explain why Top-P is better than Top-K (dynamic adjustment)
- Know the role of the Temperature parameter
- Understand that ChatGPT uses the Top-P + Temperature strategy

---

#### Q8: What is Tokenization? Please compare BPE and WordPiece, two mainstream subword segmentation algorithms.

**Difficulty**:⭐⭐
**Position**: General
**Tags**:#Tokenization #BPE #WordPiece
**Companies**: ByteDance, Alibaba (frequent)

**Standard Answer**:

**1. What is Tokenization?**
- Splitting text into the smallest units (tokens) that a model can process
- Bridge: Natural language (continuous characters) → Discrete tokens → Numeric IDs → Embeddings

**2. Why do we need Subword Segmentation?**
Problems with traditional methods:
- **Character-level**: Sequences are too long, slow training, difficult to learn semantics
- **Word-level**:
  - OOV problem (Out-of-Vocabulary unknown words)
  - Vocabulary size is too large (millions)
  - Difficulty in handling morphological variations (run/running/runs)

**Advantages of Subwords**:
- ✅ Moderate vocabulary size (30,000-100,000)
- ✅ Solves OOV (rare words are split into common subwords)
- ✅ Retains semantic information (better than characters)
- ✅ Handles morphological variations (shared roots)

**3. BPE (Byte-Pair Encoding)**

**Principle**:
1. Initial vocabulary: all single characters
2. Count the frequency of adjacent token pairs
3. Merge the most frequent token pair → new token
4. Repeat steps 2-3 until the vocabulary reaches the target size

**Example**:
```
Text: "low low low lower lower newest newest newest newest"

Iteration 1: Merge the most frequent "l" + "o" → "lo"
  → "low" → "lo" "w"

Iteration 2: Merge "lo" + "w" → "low"
  → "low" as a token

Iteration 3: Merge "low" + "e" → "lowe"
  → "lowe" "r"

Final vocabulary: ["l", "o", "w", "e", "r", "s", "t", "n", "lo", "low", "lowe", "new", "newest", ...]
```

**Encoding Process**:
```
"lowest" → Look up table: ["low", "e", "st"] or ["lowe", "st"]
```

**Characteristics**:
- ✅ Simple and efficient
- ✅ No predefined vocabulary required
- ✅ Can handle any text (including rare words, spelling errors)
- ❌ Insufficient utilization of linguistic knowledge

**4. WordPiece**

**Principle**:
- Similar to BPE but with different merging rules
- BPE: Choose the **most frequent** token pair
- WordPiece: Choose the token pair that **reduces the language model's perplexity the most**

Merging criterion:
```
score(x, y) = P(xy) / (P(x) * P(y))
Choose the (x, y) pair that maximizes the score
```

**Characteristics**:
- ✅ Based on a language model, more semantically reasonable
- ✅ Proposed by Google, used in BERT
- ❌ Slightly higher training cost (requires a language model)

**Example**:
```
WordPiece segmentation: "playing" → ["play", "##ing"]
  ## indicates non-initial word segment
```

**5. Comparison of BPE vs WordPiece**

| Dimension | BPE | WordPiece |
|-----------|-----|-----------|
| **Merging Rule** | Most frequent | Language model perplexity |
| **Training Speed** | Fast | Slow (requires LM training) |
| **Semantic Reasonableness** | Medium | High |
| **Representative Models** | GPT, LLaMA, Qwen | BERT, T5 |
| **Special Markers** | None | ## (non-initial word segment marker) |

**6. Tokenizer Trends in Modern LLMs**

- **SentencePiece**: An improved version of BPE, supports multiple languages, no pre-tokenization required
  - Models used: LLaMA, Qwen, ChatGLM
  - Characteristics: Treats spaces as tokens, supports any language

- **Byte-Level BPE**: Used in GPT-2/3
  - Operates at the byte level, completely avoids UNK
  - 256 bytes as the base vocabulary

**Interview Bonus Points**:
- Able to explain the iterative merging process of BPE
- Know that BERT uses WordPiece and GPT uses BPE
- Understand SentencePiece (mainstream in modern LLMs)
- Mention the special characteristics of Chinese tokenization (jieba vs character-level)

---

### 1.3 Model Capabilities and Phenomena (⭐⭐)

#### Q9: What do you think is the biggest difference between NLP and LLM? What are the similarities and differences between the two?

**Difficulty**:⭐
**Position**: General
**Tags**:#NLP #LLM #Paradigm Shift
**Companies**: ByteDance, Alibaba (open-ended question)

**Standard Answer**:

This is a great open-ended question to demonstrate your understanding of AI development.

**Core Difference**: Paradigm Shift

**1. Traditional NLP (Pre-LLM Era)**
- **Paradigm**: Task-driven (Task-Specific)
  - Each task requires independently designed models
  - Sentiment classification, NER, text summarization are different models
- **Data Requirement**: Large amounts of labeled data for each task
- **Model Size**: Small (millions to tens of millions of parameters)
- **Capability Boundary**: Can only perform tasks they were trained on

**2. Large Language Model Era (LLM Era)**
- **Paradigm**: General model + Prompt (Prompt-based)
  - One model can handle all NLP tasks
  - Tasks can be switched by changing the prompt
- **Data Requirement**: Pre-trained on large amounts of unlabeled data, fine-tuned with few or zero samples
- **Model Size**: Large (billions to trillions of parameters)
- **Capability Boundary**: Emergent capabilities, can perform tasks they were not trained on

**Comparison Table**:

| Dimension | Traditional NLP | LLM |
|-----------|-----------------|-----|
| **Core Paradigm** | Task-specific models | General model + Prompt |
| **Data Requirement** | Large amounts of labeled data | Massive amounts of unlabeled data |
| **Model Size** | Small (1M-100M parameters) | Large (1B-1000B parameters) |
| **Training Method** | Supervised learning | Self-supervised pre-training + fine-tuning/ICL |
| **Generalization Ability** | Weak (limited to trained tasks) | Strong (zero-shot/few-shot generalization) |
| **Emergent Capabilities** | None | Yes (inference, planning, tool usage) |
| **Application Method** | Integrating multiple specialized models | One model + different prompts |
**Inherent Differences: Understanding vs Generation**

Traditional NLP:
- Focuses on **understanding** tasks (classification, tagging, extraction)
- Primarily uses encoder architectures (BERT)

LLM:
- Focuses on **generation** tasks (continuation, dialogue, creation)
- Primarily uses decoder architectures (GPT)
- Generation capabilities lead to emergent abilities

**Similarities**:
- Both are based on the Transformer architecture
- Both require large amounts of data for training
- Both rely on the Self-Attention mechanism
- Both utilize the pre-training + fine-tuning paradigm (although LLMs often use ICL)

**Interview Bonus Points**:
- Mention "paradigm shift": from Task-Specific → Foundation Model
- Discuss "emergent abilities": qualitative changes brought by the Scaling Law
- Look ahead to the future: integration of LLMs with traditional NLP (e.g., LLM + retrieval, LLM + knowledge graphs)

---

#### Q10: What are L1 and L2 regularization, and in what scenarios are they suitable?

**Difficulty**:⭐
**Position**: Algorithm role
**Tags**:#regularization #machine-learning-basics
**Company**: Alibaba, Tencent (basic question)

**Standard Answer**:

Regularization is an important technique to prevent overfitting.

**1. L1 Regularization (Lasso)**
```
Loss = MSE(y, ŷ) + λ Σ|w_i|
```
Characteristics:
- Absolute value penalty
- **Sparsity**: tends to compress unimportant weights to 0
- Effect: **Feature selection**

**2. L2 Regularization (Ridge)**
```
Loss = MSE(y, ŷ) + λ Σ(w_i)²
```
Characteristics:
- Squared penalty
- Weights are uniformly reduced, but do not become 0
- Effect: **Weight decay**, prevents certain weights from becoming too large

**Comparison**:

| Dimension | L1 Regularization | L2 Regularization |
|-----------|------------------|------------------|
| **Formula** | λΣ\|w\| | λΣw² |
| **Effect** | Sparse weights (some are 0) | Weight decay (close to 0 but not 0) |
| **Derivative** | Not differentiable (at w=0) | Differentiable |
| **Application** | Feature selection, model compression | Preventing overfitting |

**Usage Scenarios**:

**L1 Regularization is suitable for**:
- High feature dimensions, requiring feature selection
- Models that need to be more interpretable (retaining only important features)
- Model compression, pruning

**L2 Regularization is suitable for**:
- **Deep learning** (almost standard)
- Features are all important, do not want to completely discard any
- Models where you want the weights to be generally small

**Application in Deep Learning**:
- **Weight Decay** (weight decay) is essentially L2 regularization
- AdamW optimizer: decouples weight decay from gradients
```python
w = w - lr * grad - lr * lambda * w  # Weight Decay
```

**Interview Bonus Points**:
- Can derive the reason why L1 leads to sparsity (diamond vs circle contour lines)
- Understands the role of Weight Decay in deep learning
- Familiar with Elastic Net (combination of L1 and L2)

---

#### Q11: "Emergent abilities" is a phenomenon of great interest in large models. How do you understand this concept, and at what scale of model parameters do they typically appear?

**Difficulty**:⭐⭐
**Position**: General
**Tags**:#emergent-abilities #scaling-law
**Company**: ByteDance, OpenAI (frequent)

**Standard Answer**:

**1. Definition of Emergent Abilities (Emergent Abilities)**
- When the number of model parameters reaches a certain scale, **suddenly new abilities emerge** that were not present in smaller models
- These abilities are not explicitly trained but naturally "emerge"
- Key characteristic: **Qualitative changes driven by scale**

**2. Typical Emergent Abilities**

**Ability One: In-Context Learning (In-Context Learning)**
- Small models (<1B): unable to learn from examples
- Large models (>10B): can learn new tasks from a few examples
- Example:
  ```
  English to Chinese:
  Apple → 苹果
  Banana → 香蕉
  Orange → ?

  Large model can infer: 橙子
  ```

**Ability Two: Chain-of-Thought Reasoning (Chain-of-Thought Reasoning)**
- Small models: provide answers directly, often incorrect
- Large models (>100B): can reason step-by-step
- Example:
  ```
  Q: The store has 23 apples, sells 17, and then gets 5 more. How many are there now?
  Small model: 11 (incorrect)
  Large model: Let me calculate step-by-step:
    1. Initially: 23
    2. Sold 17: 23-17=6
    3. Got 5 more: 6+5=11
    Answer: 11
  ```

**Ability Three: Instruction Following (Instruction Following)**
- Small models: struggle to accurately understand complex instructions
- Large models: can precisely execute multi-step, conditional instructions
- Example: ChatGPT's ability to execute complex instructions

**3. Scale Threshold for Emergence**

Different abilities emerge at different scales:

| Emergent Ability | Emergence Scale (Parameters) | Representative Model |
|------------------|-----------------------------|---------------------|
| **Basic In-Context Learning** | ~10B | GPT-3 (13B) |
| **Chain-of-Thought Reasoning (CoT)** | ~100B | GPT-3 (175B) |
| **Complex Reasoning, Planning** | ~500B | GPT-4 (estimated 1.7T) |

**Key Observations**:
- Not linear growth, but **sudden emergence** (similar to phase transitions)
- Emergent abilities are almost non-existent below 10B
- Emergent abilities are significant above 100B

**4. Why Do They Emerge?**

Current theoretical explanations:
- **Hypothesis One**: Synergy between data and parameters
  - Small models: limited memory capacity, can only learn surface patterns
  - Large models: can learn deep structures and abstract concepts

- **Hypothesis Two**: Critical point of the Scaling Law
  - Some abilities require crossing an "understanding gap"
  - Only sufficiently large models can cross this gap

- **Hypothesis Three**: Quantitative changes lead to qualitative changes
  - Similar to the "synaptic density threshold" in neuroscience

**5. Controversies and Reflections**

**Supporting Views**:
- The capability leap from GPT-3 to GPT-4 demonstrates emergence
- Sudden appearance of mathematical reasoning and code generation abilities

**Skeptical Views** (Schaeffer et al. 2023):
- "Emergence" might be an issue with evaluation metrics
- Using continuous metrics might show smooth growth rather than a sudden change
- Some "emergence" might be due to data contamination

**Interview Bonus Points**:
- Can list 3-5 specific emergent abilities
- Knows the scale thresholds for emergence (10B/100B)
- Understands the academic debate on "emergence"
- Mentions the relationship between the Scaling Law and emergence

---

#### Q12: Do you understand activation functions? Which activation functions are commonly used in LLMs, and why are they chosen?

**Difficulty**:⭐⭐
**Position**: Key algorithm role
**Tags**:#activation-functions #model-architecture
**Company**: ByteDance, Alibaba (frequent)

**Standard Answer**:

Activation functions in LLMs are primarily used in the FFN (Feed-Forward Network) layer.

**1. Transformer FFN Structure**
```python
FFN(x) = activation(x W1 + b1) W2 + b2
```

**2. Commonly Used Activation Functions in LLMs**
**Function One: GELU (Gaussian Error Linear Unit)**
```
GELU(x) = x * Φ(x)
Φ(x) = cumulative distribution function of the standard normal distribution
```
Approximation formula:
```
GELU(x) ≈ 0.5x(1 + tanh(√(2/π)(x + 0.044715x³)))
```

**Features**:
- ✅ Smooth, differentiable
- ✅ Non-monotonic (non-zero output when x < 0)
- ✅ Better gradient propagation
- **Models Used**: BERT, GPT-2, GPT-3

**Why Choose GELU?**
- Experiments show better performance than ReLU
- Introduces stochastic regularization (similar to Dropout)
- Smoothness aids optimization

**Function Two: SwiGLU (Swish + GLU)**
```
Swish(x) = x * sigmoid(x)
SwiGLU(x) = Swish(x) * (x W1) ⊙ (x W2)
```

**Features**:
- ✅ Proposed by Google, best experimental results
- ✅ Introduces gating mechanism (GLU)
- **Models Used**: PaLM, LLaMA, Qwen

**Why Choose SwiGLU?**
- In large-scale experiments, SwiGLU > GELU > ReLU
- LLaMA open-source, driving community adoption
- The gating mechanism (GLU) is theoretically stronger

**Function Three: GeGLU (GELU + GLU)**
```
GeGLU(x) = GELU(x W1) ⊙ (x W2)
```

**Features**:
- Combination of GELU and GLU
- **Models Used**: T5

**3. Comparison Table**

| Activation Function | Formula | Features | Representative Models | Complexity |
|---------------------|---------|----------|----------------------|------------|
| **ReLU**            | max(0,x) | Simple, fast | Early Transformer | Low |
| **GELU**            | x·Φ(x)  | Smooth, effective | BERT, GPT-2/3 | Medium |
| **Swish**           | x·sigmoid(x) | Self-gating | Some models | Medium |
| **SwiGLU**          | Swish⊙Gate | Gated, optimal | **LLaMA, Qwen** | High |
| **GeGLU**           | GELU⊙Gate | GELU + gating | T5 | High |

**4. Trend Analysis**

**Early (2017-2019)**: ReLU, GELU
- BERT: GELU
- GPT-2: GELU

**Modern (2020-Present)**: SwiGLU as the main choice
- PaLM: SwiGLU
- LLaMA: SwiGLU
- Qwen: SwiGLU
- Mistral: SwiGLU

**Why Has SwiGLU Become the Mainstream?**
1. Large-scale experiments in the Google PaLM paper show the best performance
2. LLaMA open-source, driving community adoption
3. The gating mechanism (GLU) is theoretically stronger

**5. Evolution of FFN**

**Standard FFN**:
```python
FFN(x) = GELU(xW1)W2
```

**GLU-based FFN** (50% increase in parameters):
```python
FFN(x) = (Swish(xW1) ⊙ xW2) W3
```

**Interview Bonus Points**:
- Able to explain the formula and intuition of GELU
- Know that LLaMA and Qwen use SwiGLU
- Understand the GLU (Gated Linear Unit) mechanism
- Mention the performance comparison between SwiGLU and GELU

---

#### Q13: How does the Mixture of Experts (MoE) model effectively increase the model parameter scale without significantly increasing the inference cost? Please briefly describe its working principle.

**Difficulty**:⭐⭐⭐
**Position**: Algorithm focus
**Tags**: #MoE #ModelArchitecture #SparseActivation
**Companies**: ByteDance, DeepMind (frequent)

---

#### Q14: What are the main engineering and algorithmic challenges you would face when training an LLM with hundreds of billions of parameters? (For example: memory, communication, training instability, etc.)

**Difficulty**:⭐⭐⭐
**Position**: Algorithm focus
**Tags**: #DistributedTraining #EngineeringChallenges
**Companies**: ByteDance, Alibaba, Tencent (frequent)

---

#### Q15: Which open-source frameworks have you worked with? Have you read the papers on Qwen and Deepseek? What are the main innovations in these papers?

**Difficulty**:⭐⭐
**Position**: General
**Tags**: #OpenSourceModels #TechnicalReports
**Companies**: Alibaba, ByteDance (common)

---

#### Q16: What are some of the most recent and advanced LLM papers you have read? Discuss the methods, the problems they address, the proposed solutions, and the comparative experiments.

**Difficulty**:⭐⭐⭐
**Position**: Algorithm focus
**Tags**: #AdvancedPapers #ResearchDirections
**Companies**: All companies (open-ended)

---

## Part Two: VLM Multimodal (11 Questions)

### 2.1 Core Concepts and Challenges (⭐⭐⭐)

#### Q1: What are the core challenges of multimodal large models (such as VLM)? That is, how can we effectively align and integrate information from different modalities (such as vision and language)?

**Difficulty**:⭐⭐
**Position**: Algorithm, Multimodal direction
**Tags**: #VLM #MultimodalAlignment
**Companies**: ByteDance, Alibaba (frequent in multimodal positions)

**Standard Answer**:

The core challenge of VLM (Vision-Language Model): **Semantic alignment of heterogeneous modalities**

**1. Core Challenges**

**Challenge One: Modality Heterogeneity**
- Vision: Continuous, high-dimensional, spatial structure (image: H×W×C)
- Language: Discrete, sequential, symbolic representation (text: token sequence)
- How to map both into the same semantic space?

**Challenge Two: Semantic Gap**
- Significant differences in the representation of the same concept across different modalities
- For example: "a cat" (text) vs. a picture of a cat (vision)
  - The image contains color, pose, background, etc.
  - The text only has the symbol "cat"
- How to establish a correspondence?

**Challenge Three: Granularity Mismatch**
- An image is holistic
- Text can describe parts ("cat's ears"), the whole ("a cat"), or abstract concepts ("cute")
- How to establish alignment at different granularities?

**2. Main Solutions**

**Solution One: Contrastive Learning - CLIP**
```
Core idea: Bring matching image-text pairs closer, push non-matching pairs further apart

Loss = -log( exp(sim(img, text+)) / Σ exp(sim(img, text_i)) )
```
Advantages:
- No need for fine-grained annotations, only image-text pairs required
- Trained on large-scale data (400 million image-text pairs)
- Strong zero-shot capabilities

Representatives: CLIP, ALIGN

**Solution Two: Cross-Modal Attention**
```
Visual Tokens → Cross-Attention → Language Model
```
Mechanism:
- Images are encoded into a sequence of visual tokens
- The language model focuses on relevant visual regions through Cross-Attention
- Achieves fine-grained alignment

Representatives: Flamingo, BLIP-2

**Solution Three: Unified Multimodal Pretraining**
```
[IMG] + [TEXT] → Unified Transformer → Joint Representation
```
- Treat images and text as equal token sequences
- Train in a unified space
- Challenges: High computational cost
Representatives: BEiT-3, CoCa

**3. Comparison of Alignment Strategies**

| Strategy | Alignment Method | Advantages | Disadvantages | Representative Model |
|----------|------------------|------------|--------------|---------------------|
| **Contrastive Learning** | Global Matching | Simple, efficient, zero-shot | Coarse-grained | CLIP |
| **Cross-modal Attention** | Fine-grained Interaction | Precise Alignment | High computational cost | Flamingo |
| **Unified Pre-training** | Unified Representation Space | Theoretically optimal | Extremely high training cost | BEiT-3 |

**Interview Bonus Points**:
- Can clearly explain the "semantic gap" issue
- Understands the contrastive learning principle of CLIP
- Is familiar with the latest VLM architectures (LLaVA, Qwen-VL)

---

#### Q2: Please explain the working principle of the CLIP model. How does it connect images and text through contrastive learning?

**Difficulty**:⭐⭐⭐
**Position**: Algorithm, Multimodal Direction
**Tags**:#CLIP #ContrastiveLearning
**Companies**: ByteDance, Alibaba (High Frequency)

---

#### Q3: How do models like LLaVA or MiniGPT-4 connect a pre-trained vision encoder (Vision Encoder) and a large language model (LLM)? Please describe the key architectural design.

**Difficulty**:⭐⭐⭐
**Position**: Algorithm, Key Focus
**Tags**:#VLMArchitecture #ModalityConnection
**Companies**: ByteDance, Alibaba (High Frequency)

---

#### Q4: What is visual instruction fine-tuning? Why is it a key step in enabling VLMs to have good dialogue and instruction-following capabilities?

**Difficulty**:⭐⭐
**Position**: Algorithm
**Tags**:#VisualInstructionFineTuning #VLMTraining
**Companies**: ByteDance, Alibaba

---

#### Q5: When processing multimodal data such as videos, what additional challenges does a VLM need to address compared to static images? (For example, how to represent temporal information?)

**Difficulty**:⭐⭐⭐
**Position**: Algorithm, Key Focus
**Tags**:#VideoUnderstanding #TemporalModeling
**Companies**: ByteDance, Tencent

---

#### Q6: Please explain the meaning of Grounding in the VLM domain. How do we evaluate whether a VLM can accurately map text descriptions to specific regions in images?

**Difficulty**:⭐⭐⭐
**Position**: Algorithm, Key Focus
**Tags**:#Grounding #VisualLocalization
**Companies**: ByteDance, Alibaba

---

#### Q7: Please compare at least two different VLM architecture paradigms (e.g., shared encoder vs. cross-modal attention fusion) and analyze their pros and cons.

**Difficulty**:⭐⭐⭐
**Position**: Algorithm, Key Focus
**Tags**:#VLMArchitecture #ArchitectureComparison
**Companies**: ByteDance, Alibaba

---

#### Q8: In the application of VLMs, how do you handle high-resolution input images? What computational and model design challenges does this bring?

**Difficulty**:⭐⭐⭐
**Position**: Algorithm, Engineering Optimization
**Tags**:#HighResolution #ComputationalOptimization
**Companies**: ByteDance, Tencent

---

#### Q9: VLMs also encounter the "hallucination" problem when generating content, but how does its manifestation differ from that of pure text LLMs? Please provide examples.

**Difficulty**:⭐⭐
**Position**: General
**Tags**:#HallucinationProblem #VLMDefects
**Companies**: ByteDance, Alibaba, Tencent

---

#### Q10: Besides image description and visual question answering (VQA), can you list other cutting-edge or potential application directions for VLMs?

**Difficulty**:⭐⭐
**Position**: General
**Tags**:#VLMApplications #CuttingEdgeDirections
**Companies**: All Companies

---

#### Q11: Have you performed fine-tuning on VLM-related models? Which models?

**Difficulty**:⭐
**Position**: General (Project Experience)
**Tags**:#VLMFineTuning #ProjectExperience
**Companies**: All Companies

---

### 2.2 Multimodal Training and Optimization (⭐⭐⭐)

#### Q12: What are the common fusion methods in multimodal learning? What are the differences and applicable scenarios between early fusion, late fusion, and intermediate fusion?

**Difficulty**:⭐⭐⭐
**Position**: Algorithm, Key Focus
**Tags**:#MultimodalFusion #FusionStrategies
**Companies**: ByteDance (Real Question)

---

#### Q13: What are the advantages and disadvantages of Vision Transformer (ViT) and CNN in image feature extraction?

**Difficulty**:⭐⭐
**Position**: Algorithm
**Tags**:#ViT #CNNComparison
**Companies**: ByteDance, Alibaba

---

#### Q14: What is contrastive learning (Contrastive Learning)? What is the formula and purpose of the InfoNCE loss?

**Difficulty**:⭐⭐⭐
**Position**: Algorithm, Key Focus
**Tags**:#ContrastiveLearning #InfoNCE
**Companies**: ByteDance (High Frequency)

---

#### Q15: What are the commonly used optimizers in large model training? What is the difference between AdamW and Adam?

**Difficulty**:⭐⭐
**Position**: Algorithm
**Tags**:#Optimizers #AdamW
**Companies**: ByteDance, Alibaba

---

#### Q16: How do you evaluate the performance of multimodal models? Besides accuracy, what other metrics are there? (e.g., Recall@K, mAP)

**Difficulty**:⭐⭐
**Position**: Algorithm
**Tags**:#EvaluationMetrics #MultimodalEvaluation
**Companies**: ByteDance (Real Question)

---

#### Q17: What is instruction tuning? How is it done in a multimodal context?

**Difficulty**:⭐⭐⭐
**Position**: Algorithm, Key Focus
**Tags**:#InstructionTuning #MultimodalTraining
**Companies**: ByteDance

---

#### Q18: What are the core innovations of BLIP / BLIP-2? How do they differ from Flamingo?

**Difficulty**:⭐⭐⭐
**Position**: Algorithm, Key Focus
**Tags**:#BLIP #VLMModel
**Companies**: ByteDance (Cutting Edge)

---

## Part Three: RLHF Alignment Techniques (13 Questions)

### 3.1 Core Process of RLHF (⭐⭐⭐)

#### Q1: Compared to traditional SFT, what core issues does RLHF aim to solve in language models? Why is SFT itself insufficient to achieve the expected "alignment" goal?

**Difficulty**:⭐⭐
**Position**: Algorithm, Key Focus
**Tags**:#RLHF #ModelAlignment
**Companies**: OpenAI, DeepMind, ByteDance (High Frequency)

**Standard Answer**:

**1. Limitations of SFT**

**Limitation One: Can only learn "what to say," not "how good"**
- SFT: Given (instruction, response) pairs, the model learns to imitate
- Problem: Cannot distinguish between "good responses" and "better responses"
- Example:
  ```
  Instruction: Explain quantum mechanics
  Response A: Quantum mechanics is... (correct but mediocre)
  Response B: Quantum mechanics is... (deep and interesting)

  SFT: No difference, as long as both are correct
  RLHF: Can learn that B is better
  ```

**Limitation Two: Insufficient data coverage**
- SFT requires a large number of high-quality (instruction, response) pairs
- But human annotation is costly, and the data volume is limited
- Difficult to cover all scenarios

**Limitation Three: Unable to handle diverse preferences**
- Different people have different standards for "good responses"
- SFT can only learn a single style
- RLHF can learn the distribution of human preferences

**2. Core Issues Solved by RLHF**

**Issue One: Aligning with human preferences**
- SFT: Aligns with human demonstrations (behavior cloning)
- RLHF: Aligns with human preferences (preference learning)
- Preference data is easier to obtain (only requires comparison, not writing answers)
**Question Two: Handling Subjectivity**
- For open-ended questions (creation, conversation), there is no single correct answer
- RLHF captures the distribution of human preferences through rewards

**Question Three: Online Optimization**
- SFT: Offline learning, no further improvement after training
- RLHF: Model generation → Human evaluation → Model improvement (closed loop)

**3. Three-Stage Process of RLHF**

```
Stage 1: SFT (Supervised Fine-Tuning)
  Pre-trained model + High-quality instruction data → SFT model

Stage 2: Reward Model Training
  Collect human preference data (A vs B, which is better)
  → Train Reward Model

Stage 3: Reinforcement Learning Optimization (PPO)
  SFT model generates responses → Reward Model scores
  → PPO algorithm optimizes → Aligns the model
```

**4. Why is SFT Not Enough?**

**Theoretical Perspective**:
- SFT is **Behavior Cloning**, learning only surface-level behavior
- RLHF is **Reward Modeling**, learning intrinsic values
- Analogy:
  - SFT: Learning to dance by watching videos, can only mimic movements
  - RLHF: Learning to dance with a coach's feedback, understanding the standard of "good"

**Practical Perspective**:
- InstructGPT experiment:
  - Pure SFT: Can follow instructions, but response quality is inconsistent
  - SFT + RLHF: Significant improvement in response quality, more aligned with human preferences

**5. Comparison of SFT vs RLHF**

| Dimension | SFT | RLHF |
|-----------|-----|------|
| **Learning Objective** | Imitate human demonstrations | Optimize human preferences |
| **Data Requirement** | High-quality (instruction, response) pairs | Human preference comparison data |
| **Data Cost** | High (requires experts to write responses) | Medium (only requires comparisons) |
| **Coverage** | Limited (data coverage) | Broader (generalizes to similar scenarios) |
| **Subjective Tasks** | Poor (cannot learn preferences) | Good (explicitly models preferences) |
| **Representative Models** | Alpaca, Vicuna | ChatGPT, Claude |

**Interview Bonus Points**:
- Able to explain the meaning of "alignment" (Alignment)
- Knowledge of the core contributions of the InstructGPT paper
- Understanding of the three-stage process of RLHF
- Mentioning the limitations of RLHF (high cost, instability)

---

#### Q2: Please elaborate on the three core stages of the classic RLHF process. For each stage, what are the inputs, outputs, and key objectives?

**Difficulty**:⭐⭐⭐
**Position**: Algorithm focus
**Tags**:#RLHF Process #Three Stages
**Companies**: OpenAI, ByteDance, Alibaba (frequent)

---

#### Q3: During the RM training stage, we typically collect pairwise comparison data rather than having human annotators assign an absolute score to responses. What do you think are the main advantages and potential disadvantages of this approach?

**Difficulty**:⭐⭐
**Position**: Algorithm
**Tags**:#Reward Model #Data Annotation
**Companies**: OpenAI, ByteDance

---

#### Q4: The design of the reward model is crucial. How is its model architecture typically chosen? What is its relationship with the LLM we ultimately want to optimize? What are the commonly used loss functions in training the reward model? Please explain the mathematical principles behind them (for example, using the Bradley-Terry model).

**Difficulty**:⭐⭐⭐
**Position**: Algorithm focus
**Tags**:#Reward Model #Bradley-Terry
**Companies**: OpenAI, DeepMind (frequent)

---

#### Q5: In the third stage of RLHF, PPO is the most mainstream reinforcement learning algorithm. Why choose PPO over other simpler policy gradient algorithms (such as REINFORCE) or Q-learning algorithms? What is the key role of the KL divergence penalty term in PPO?

**Difficulty**:⭐⭐⭐
**Position**: Algorithm focus
**Tags**:#PPO #Reinforcement Learning
**Companies**: OpenAI, DeepMind, ByteDance (frequent)

---

#### Q6: If the coefficient β of the KL divergence penalty term is set too high or too low during PPO training, what problems might arise? How would you adjust this hyperparameter through experimentation and observation?

**Difficulty**:⭐⭐⭐
**Position**: Algorithm focus
**Tags**:#PPO #Hyperparameter Tuning
**Companies**: OpenAI, ByteDance

---

#### Q7: What is "reward hacking" (Reward Hacking)? Please provide an example in a specific LLM application scenario and discuss several possible mitigation strategies.

**Difficulty**:⭐⭐⭐
**Position**: Algorithm focus
**Tags**:#Reward Hacking #Safety Alignment
**Companies**: OpenAI, Anthropic, ByteDance (important)

---

#### Q8: The RLHF process is complex and unstable. In recent years, some alternative approaches have emerged, such as DPO. Please explain the core idea of DPO and compare its main differences and advantages with traditional RLHF (based on PPO).

**Difficulty**:⭐⭐⭐
**Position**: Algorithm focus
**Tags**:#DPO #RLHF Alternative
**Companies**: ByteDance, Alibaba (frequent)

---

#### Q9: Imagine that your trained RLHF model performs excellently in offline evaluation, with high reward model scores, but after going live, users report that its responses become increasingly "formulaic," flattering, and lack information. What do you think are the possible reasons? How would you approach analyzing and solving this problem?

**Difficulty**:⭐⭐⭐⭐
**Position**: Algorithm focus
**Tags**:#RLHF Problem Diagnosis #Model Degradation
**Companies**: OpenAI, Anthropic, ByteDance

---

#### Q10: Have you heard of Deepseek's GRPO? What are the main differences between GRPO and PPO? What are their respective advantages and disadvantages?

**Difficulty**:⭐⭐⭐
**Position**: Algorithm focus
**Tags**:#GRPO #DeepSeek
**Companies**: ByteDance, Alibaba (cutting-edge technology)

---

#### Q11: Have you heard of GSPO and DAPO? How do they differ from GRPO?

**Difficulty**:⭐⭐⭐⭐
**Position**: Algorithm (cutting-edge)
**Tags**:#GSPO #DAPO #Cutting-Edge Algorithms
**Companies**: ByteDance, Alibaba (cutting-edge technology)

---

#### Q12: How can the credit assignment problem be addressed? What are the differences between token-level and sequence-level rewards?

**Difficulty**:⭐⭐⭐
**Position**: Algorithm focus
**Tags**:#Credit Assignment #Reward Design
**Companies**: OpenAI, DeepMind

---

#### Q13: Besides human feedback, we can also use AI's own feedback for alignment, known as RLAIF. Please discuss your understanding of RLAIF, its potential, and risks.

**Difficulty**:⭐⭐⭐
**Position**: Algorithm focus
**Tags**:#RLAIF #AI Feedback
**Companies**: OpenAI, Anthropic, ByteDance (cutting-edge)

---

### 3.2 SFT Training Practice (⭐⭐⭐)

#### Q14: How does the SFT loss only calculate the response part? (How to ignore padding tokens?)

**Difficulty**:⭐⭐
**Position**: Algorithm
**Tags**:#SFT #Training Techniques
**Companies**: Meituan (real question)

---

#### Q15: What is your understanding of SFT? What are the differences compared to pre-training?

**Difficulty**:⭐⭐
**Position**: General
**Tags**:#SFT #Pre-training Comparison
**Companies**: ByteDance, Alibaba
---

#### Q16: What factors should be considered when constructing a dataset for SFT cold start? Why is data cleaning and balanced sampling necessary?

**Difficulty**:⭐⭐⭐  
**Position**: Algorithm Focus  
**Tags**:#Data Construction #Data Cleaning  
**Companies**: ByteDance, Alibaba (Frequent)

---

#### Q17: How is the training data constructed during fine-tuning? How can sample diversity and quality be ensured?

**Difficulty**:⭐⭐⭐  
**Position**: Algorithm Focus  
**Tags**:#Data Construction #Sample Quality  
**Companies**: ByteDance, Alibaba (Frequent)

---

#### Q18: How is the data organized for SFT+DPO training? Is it constructed in-house or using public data?

**Difficulty**:⭐⭐⭐  
**Position**: Algorithm Focus  
**Tags**:#Data Organization #DPO Data  
**Companies**: Meituan, ByteDance (Real Questions)

---

#### Q19: Is a larger dataset always better for SFT? Does a scaling law exist?

**Difficulty**:⭐⭐⭐  
**Position**: Algorithm Focus  
**Tags**:#Data Scale #Scaling Law  
**Companies**: ByteDance, Alibaba (Real Questions)

---

#### Q20: The data used in SFT may differ significantly from the data distribution used during the original model's pre-training. How can this be addressed?

**Difficulty**:⭐⭐⭐  
**Position**: Algorithm Focus  
**Tags**:#Data Distribution #Domain Adaptation  
**Companies**: ByteDance, Alibaba (Real Questions)

---

#### Q21: What are the advantages and disadvantages of SFT and reinforcement learning, and in what scenarios are they each applicable?

**Difficulty**:⭐⭐⭐  
**Position**: Algorithm Focus  
**Tags**:#SFT #RL Comparison  
**Companies**: ByteDance, DeepSeek (Real Questions)

---

#### Q22: In what scenarios should SFT be used, and in what scenarios should RL be used?

**Difficulty**:⭐⭐  
**Position**: Algorithm  
**Tags**:#Method Selection #Scenario Adaptation  
**Companies**: ByteDance, Alibaba

---

### 3.3 Advanced Reinforcement Learning (⭐⭐⭐⭐)

#### Q23: After fine-tuning with PPO/GRPO, how can you prevent the model from collapsing in performance on out-of-distribution (OOD) problems?

**Difficulty**:⭐⭐⭐⭐  
**Position**: Algorithm Focus  
**Tags**:#OOD #Model Robustness  
**Companies**: Meituan, ByteDance (Frequent)

---

#### Q24: Have you ever implemented the RLHF process yourself? Can you write the core logic of PPO without using a framework?

**Difficulty**:⭐⭐⭐⭐  
**Position**: Algorithm Focus  
**Tags**:#RLHF Implementation #Programming Ability  
**Companies**: Meituan, ByteDance

---

#### Q25: Why does PPO use a value baseline and GAE? How do they make training more stable?

**Difficulty**:⭐⭐⭐⭐  
**Position**: Algorithm Focus  
**Tags**:#PPO #Training Stability  
**Companies**: DeepSeek, ByteDance (Real Questions)

---

#### Q26: Why does GRPO encounter issues when training MOE? What are the reasons, and how can the strategy be improved?

**Difficulty**:⭐⭐⭐⭐  
**Position**: Algorithm (Cutting-edge)  
**Tags**:#GRPO #MoE Training  
**Companies**: DeepSeek (Real Questions)

---

#### Q27: What is the KL divergence in GRPO? How are the hyperparameters in KL divergence designed?

**Difficulty**:⭐⭐⭐  
**Position**: Algorithm Focus  
**Tags**:#GRPO #KL Divergence  
**Companies**: DeepSeek, ByteDance (Real Questions)

---

#### Q28: Why does using reinforcement learning often lead to unstable training? Why is it still used in the industry?

**Difficulty**:⭐⭐⭐  
**Position**: Algorithm Focus  
**Tags**:#RL Stability #Trade-offs  
**Companies**: ByteDance, Alibaba

---

#### Q29: What is the relationship between the number of rollouts, batch size, and computational resources (number of GPUs)? Is it linear or non-linear?

**Difficulty**:⭐⭐⭐  
**Position**: Algorithm Focus  
**Tags**:#Resource Scheduling #Distributed RL  
**Companies**: ByteDance (Real Questions)

---

#### Q30: Is the number of real samples always equal to the number of rollouts?

**Difficulty**:⭐⭐  
**Position**: Algorithm  
**Tags**:#Sampling Strategy #RLHF Practice  
**Companies**: ByteDance (Real Questions)

---

#### Q31: What are the connections and differences between cross-entropy and KL divergence? Can the KL divergence in PPO be replaced with cross-entropy? Can KL divergence be used for classification tasks?

**Difficulty**:⭐⭐⭐  
**Position**: Algorithm Focus  
**Tags**:#Loss Function #Theoretical Foundation  
**Companies**: ByteDance (Real Questions)

---

#### Q32: When using GRPO to enhance the Function Calling capability of large models, besides outcome reward, how can process reward be designed?

**Difficulty**:⭐⭐⭐⭐  
**Position**: Algorithm Focus  
**Tags**:#Reward Design #Process Reward  
**Companies**: ByteDance (Real Questions)

---

### 1.4 Inference and Optimization (⭐⭐⭐)

#### Q17: How can the computational complexity of Transformer be reduced? What are some common sparse attention variants?

**Difficulty**:⭐⭐⭐  
**Position**: Algorithm Focus  
**Tags**:#Computational Optimization #Sparse Attention  
**Companies**: ByteDance, Alibaba (Real Questions)

---

#### Q18: What is KV Cache? Why does it significantly improve inference speed?

**Difficulty**:⭐⭐⭐  
**Position**: General  
**Tags**:#KVCache #Inference Optimization  
**Companies**: ByteDance, Alibaba, Tencent (Frequent)

---

#### Q19: What is the principle behind LoRA fine-tuning? How does the choice of rank r affect model performance?

**Difficulty**:⭐⭐⭐  
**Position**: Algorithm Focus  
**Tags**:#LoRA #Parameter-efficient Fine-tuning  
**Companies**: ByteDance, Alibaba, Meituan (Frequent)

---

#### Q20: What are some common methods for fine-tuning large models with limited computational resources?

**Difficulty**:⭐⭐⭐  
**Position**: Algorithm Focus  
**Tags**:#Fine-tuning Strategy #Resource Optimization  
**Companies**: ByteDance, Alibaba

---

#### Q21: How much VRAM is required to train a 7B model? How much VRAM can different ZeRO stages save?

**Difficulty**:⭐⭐⭐  
**Position**: Algorithm Focus  
**Tags**:#VRAM Calculation #Distributed Training  
**Companies**: ByteDance, Alibaba (Frequent)

---

#### Q22: What are the differences between DeepSpeed ZeRO Stage 1-3? When is FSDP a better choice?

**Difficulty**:⭐⭐⭐  
**Position**: Algorithm Focus  
**Tags**:#DeepSpeed #Distributed Training  
**Companies**: ByteDance, Alibaba (Frequent)

---

#### Q23: How does the vLLM framework achieve inference acceleration?

**Difficulty**:⭐⭐⭐  
**Position**: Algorithm, Development  
**Tags**:#vLLM #Inference Optimization  
**Companies**: ByteDance, Alibaba (Engineering Focus)

---

#### Q24: If the model's understanding ability decreases after quantization, what can be done to compensate for the precision loss?

**Difficulty**:⭐⭐⭐  
**Position**: Algorithm Focus  
**Tags**:#Model Quantization #Precision Optimization  
**Companies**: ByteDance, Tencent

---

#### Q25: How does QLoRA reduce resource costs? Why is the combination of NF4 and FP16 effective?

**Difficulty**:⭐⭐⭐  
**Position**: Algorithm Focus  
**Tags**:#QLoRA #Quantization Technology  
**Companies**: Meituan, ByteDance (Real Questions)

---

#### Q26: How can the VRAM usage of the LLaMA-7B model during inference be estimated?

**Difficulty**:⭐⭐⭐  
**Position**: Algorithm Focus  
**Tags**:#VRAM Estimation #Resource Planning  
**Companies**: Meituan, ByteDance (Real Questions)
---

#### Q27: Applicable Scenarios and Pros and Cons of Prefix LM, Causal LM, and Encoder-Decoder Architectures?

**Difficulty**:⭐⭐
**Position**: Algorithm
**Tags**:#model-architecture #architecture-comparison
**Company**: Meituan (Real Question)

---

#### Q28: What is the difference between bf16 and float16? How many bits do they each occupy? How to choose between them during training?

**Difficulty**:⭐⭐
**Position**: Algorithm
**Tags**:#numerical-precision #training-techniques
**Company**: Meituan, ByteDance (Real Question)

---

#### Q29: Why does Transformer use LayerNorm instead of BatchNorm?

**Difficulty**:⭐⭐
**Position**: Algorithm
**Tags**:#normalization #architecture-design
**Company**: Meituan, ByteDance (Frequent)

---

#### Q30: Why is warmup needed during LLM training?

**Difficulty**:⭐⭐
**Position**: Algorithm
**Tags**:#training-strategies #learning-rate-scheduling
**Company**: Alibaba, Tencent

---

#### Q31: In contrastive learning, is a larger batch size better or a smaller batch size better? Why?

**Difficulty**:⭐⭐
**Position**: Algorithm
**Tags**:#contrastive-learning #training-techniques
**Company**: Alibaba (Real Question)

---

#### Q32: How does Tokenization work? What are the differences between BPE and WordPiece?

**Difficulty**:⭐⭐
**Position**: General
**Tags**:#tokenization #encoding
**Company**: ByteDance, Alibaba (Detailed Answer in Q8)

---

## Appendix: Learning Suggestions

### Learning Path for Algorithm Position
1. **Deep Understanding of Principles** (3-5 days)
   - Manually derive the Attention formula
   - Understand the mathematical derivation of Scaling Laws
   - Master the PPO/DPO loss functions

2. **Paper Reading** (Ongoing)
   - Read 1-2 top conference papers per week
   - Focus on: Transformer, RLHF, Scaling Laws

3. **Experimental Verification** (Optional)
   - Reproduce classic experiments
   - Practice ablation studies

### Learning Path for Development Position
1. **Understanding Core Concepts** (2-3 days)
   - Know what Attention is
   - Understand common model architectures
   - Understand decoding strategies

2. **Framework Practice** (Priority)
   - Familiarize yourself with the Transformers library
   - Know how to use Tokenizer
   - Understand inference optimization techniques

3. **Engineering Application** (Priority)
   - KV Cache optimization
   - Quantization deployment
   - API calls and cost control

---

**Total Number of Questions**: 56 questions (LLM 32 questions + VLM 11 questions + RLHF 13 questions)

**Next Steps**:[View RAG System Questions](./02-rag-questions.md) | [View Core Agent Questions](./03-agent-questions.md)