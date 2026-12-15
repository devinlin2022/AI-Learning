---
type: Question Bank
status: Published
level: Intermediate
topic:
  - Interview & Job Search
  - Foundation Models
  - Agent
---
# AI Agent Interview Question Bank - Programming Practice

## 📚 Target Audience
- ✅ Algorithm Engineers (Implementing Core Algorithms)
- ✅ Development Engineers (Implementing System Modules)
- ⏱️ Recommended Study Time: 3-5 days

## Part One: LLM Basic Programming (Essential)

**Q1: Implement Self-Attention Mechanism**
- Difficulty: ⭐⭐⭐
- Time: 30 minutes
- Language: Python + PyTorch
- Tags: #Attention #Transformer #Coding
- Companies: ByteDance, Alibaba, Tencent (High Frequency)

**Requirements**: Implement the self-attention mechanism, with inputs Q, K, V (batch, seq_len, d_model) and output attention output

---

**Q2: Implement BPE Tokenizer**
- Difficulty: ⭐⭐⭐
- Time: 40 minutes
- Language: Python
- Tags: #Tokenizer #BPE #Encoding

**Requirements**: Implement the BPE tokenization algorithm from scratch, including the training and encoding stages

---

**Q3: Implement Top-K/Top-P Sampling**
- Difficulty: ⭐⭐
- Time: 20 minutes
- Language: Python + PyTorch
- Tags: #Sampling #DecodingStrategy

**Requirements**: Implement the Top-K and Nucleus (Top-P) sampling algorithms

---

**Q4: Implement Multi-Head Attention**
- Difficulty: ⭐⭐⭐
- Time: 35 minutes
- Language: Python + PyTorch
- Tags: #MHA #Transformer

**Requirements**: Implement the multi-head attention mechanism, supporting a configurable number of heads

---

**Q5: Implement ROPE Positional Encoding**
- Difficulty: ⭐⭐⭐⭐
- Time: 45 minutes
- Language: Python + PyTorch
- Tags: #ROPE #PositionalEncoding

**Requirements**: Implement the rotary positional encoding (Rotary Position Embedding)

---

## Part Two: Core Agent Modules

**Q6: Implement ReAct Agent**
- Difficulty: ⭐⭐⭐⭐
- Time: 45 minutes
- Language: Python
- Tags: #ReAct #Agent #Framework
- Companies: ByteDance, Alibaba (High Frequency)

**Requirements**: Implement the ReAct framework, supporting the Thought → Action → Observation loop

---

**Q7: Implement Tool Registry System**
- Difficulty: ⭐⭐⭐
- Time: 30 minutes
- Language: Python
- Tags: #ToolUse #Agent

**Requirements**: Implement a complete system for tool registration, querying, and invocation

---

**Q8: Implement Memory System (Short-term + Long-term Memory)**
- Difficulty: ⭐⭐⭐⭐
- Time: 50 minutes
- Language: Python
- Tags: #Memory #Agent #Storage

**Requirements**: Implement conversation history management (short-term) + vector retrieval (long-term memory)

---

**Q9: Implement Chain-of-Thought Prompting**
- Difficulty: ⭐⭐
- Time: 20 minutes
- Language: Python
- Tags: #CoT #Prompt #Inference

**Requirements**: Implement CoT prompt engineering to guide LLM step-by-step reasoning

---

**Q10: Implement Self-Reflection Mechanism**
- Difficulty: ⭐⭐⭐⭐
- Time: 40 minutes
- Language: Python
- Tags: #Reflection #Agent #Optimization

**Requirements**: Implement the self-assessment and correction mechanism for the Agent

---

## Part Three: RAG System Implementation

**Q11: Implement Document Chunking Strategy**
- Difficulty: ⭐⭐
- Time: 20 minutes
- Language: Python
- Tags: #RAG #DocumentProcessing #Chunking
- Companies: Alibaba, Tencent (Common)

**Requirements**: Implement fixed-size chunking, overlapping chunking, and semantic chunking

---

**Q12: Implement Hybrid Retrieval (BM25 + Vector Retrieval)**
- Difficulty: ⭐⭐⭐
- Time: 35 minutes
- Language: Python
- Tags: #RAG #HybridRetrieval #BM25

**Requirements**: Implement BM25 keyword retrieval + vector semantic retrieval and merge the results

---

**Q13: Implement Reranker Module**
- Difficulty: ⭐⭐⭐
- Time: 30 minutes
- Language: Python
- Tags: #RAG #Reranker #Ranking

**Requirements**: Implement a reranking algorithm based on a cross-encoder

---

**Q14: Implement Semantic Cache**
- Difficulty: ⭐⭐⭐
- Time: 30 minutes
- Language: Python
- Tags: #RAG #Cache #Optimization

**Requirements**: Implement a query caching system based on semantic similarity

---

**Q15: Implement HyDE (Hypothetical Document Embedding)**
- Difficulty: ⭐⭐⭐⭐
- Time: 35 minutes
- Language: Python
- Tags: #RAG #HyDE #QueryOptimization

**Requirements**: Implement query rewriting to generate hypothetical answers for retrieval

---

## Part Four: Model Optimization and Inference

**Q16: Implement KV Cache**
- Difficulty: ⭐⭐⭐⭐
- Time: 45 minutes
- Language: Python + PyTorch
- Tags: #InferenceOptimization #KVCache

**Requirements**: Implement KV Cache to accelerate autoregressive generation

---

**Q17: Implement Beam Search Decoding**
- Difficulty: ⭐⭐⭐
- Time: 35 minutes
- Language: Python
- Tags: #Decoding #BeamSearch

**Requirements**: Implement the Beam Search algorithm, supporting length penalty

---

**Q18: Implement LoRA Fine-Tuning**
- Difficulty: ⭐⭐⭐⭐⭐
- Time: 60 minutes
- Language: Python + PyTorch
- Tags: #LoRA #FineTuning #PEFT

**Requirements**: Implement LoRA low-rank adapters

---

## Part Five: Evaluation and Monitoring

**Q19: Implement BLEU/ROUGE Evaluation Metrics**
- Difficulty: ⭐⭐
- Time: 25 minutes
- Language: Python
- Tags: #Evaluation #Metrics

**Requirements**: Implement BLEU-N and ROUGE-L calculations from scratch

---

**Q20: Implement LLM-as-a-Judge Evaluation Framework**
- Difficulty: ⭐⭐⭐
- Time: 30 minutes
- Language: Python
- Tags: #Evaluation #LLMJudge

**Requirements**: Use an LLM to evaluate the output quality of another model

---

**Q21: Implement Agent Task Success Rate Statistics**
- Difficulty: ⭐⭐
- Time: 20 minutes
- Language: Python
- Tags: #Evaluation #Agent #Monitoring

**Requirements**: Statistically track the success rate, average steps, and token consumption of Agent tasks

---

## Part Six: Comprehensive Practice

**Q22: Implement a Complete Mini RAG System**
- Difficulty: ⭐⭐⭐⭐⭐
- Time: 90 minutes
- Language: Python
- Tags: #RAG #ComprehensivePractice #SystemDesign
- Companies: ByteDance, Alibaba (Major Question)

**Requirements**:
- Document loading and chunking
- Vectorization and storage
- Retrieval and generation
- Support for streaming output

---

**Q23: Implement an Agent Supporting Tool Invocation**
- Difficulty: ⭐⭐⭐⭐⭐
- Time: 90 minutes
- Language: Python
- Tags: #Agent #ComprehensivePractice #ToolUse
- Companies: ByteDance, Alibaba, Tencent (Major Question)
**Requirements**:
- Tool definitions (weather query, calculator, search)
- ReAct inference loop
- Exception handling and retry
- Conversation history management

---

## 💡 Exam Preparation Tips

### Key Points for Algorithm Positions
- Part 1: Must practice (Attention, ROPE)
- Part 2: Focus (ReAct, Memory)
- Part 4: Focus (LoRA, KV Cache)

### Key Points for Development Positions
- Part 2: Must practice (ReAct, Tool Registry)
- Part 3: Must practice (RAG all)
- Part 6: Must practice (comprehensive practical exercises)

### Time Allocation Suggestions
- Easy questions (⭐⭐): Quickly implement to ensure correctness
- Medium questions (⭐⭐⭐): Focus on practice and repeated optimization
- Hard questions (⭐⭐⭐⭐+): Understand the approach and be able to explain it clearly

---

## Part Seven: Implementing Core Components of Transformer (11 Questions)

**Q24: Implement Self-Attention Mechanism (using PyTorch)**
- Difficulty: ⭐⭐⭐
- Time: 30 minutes
- Language: Python + PyTorch
- Tags: #SelfAttention #Transformer
- Companies: All major companies (mandatory)

**Requirements**:
- Implement the standard Self-Attention mechanism
- Input shape: (batch, seq_len, d_model)
- Support Attention Mask
- Include Scaled Dot-Product Attention

```python
import torch
import torch.nn as nn

class SelfAttention(nn.Module):
    def __init__(self, d_model):
        super().__init__()
        # Implement linear transformations for Q, K, V
        pass

    def forward(self, x, mask=None):
        # Implement attention calculation
        pass
```

---

**Q25: Implement Self-Attention Mechanism (without PyTorch)**
- Difficulty: ⭐⭐⭐⭐
- Time: 40 minutes
- Language: Python + NumPy
- Tags: #SelfAttention #NumPy
- Companies: ByteDance, Alibaba (algorithm positions)

**Requirements**:
- Implement Self-Attention using pure NumPy
- Include matrix multiplication, Softmax, and Scaled
- Understand the underlying mathematical principles

---

**Q26: Implement Multi-Head Attention Mechanism (using PyTorch)**
- Difficulty: ⭐⭐⭐⭐
- Time: 35 minutes
- Language: Python + PyTorch
- Tags: #MultiHeadAttention #Transformer
- Companies: All major companies (frequent)

**Requirements**:
- Implement Multi-Head Attention
- Support configurable number of heads `num_heads`
- Include multi-head concatenation and output projection
- Maintain consistent input and output shapes

```python
class MultiHeadAttention(nn.Module):
    def __init__(self, d_model, num_heads):
        super().__init__()
        assert d_model % num_heads == 0
        # Implement multi-head attention
        pass

    def forward(self, x, mask=None):
        # 1. Split heads
        # 2. Compute attention
        # 3. Concatenate
        # 4. Output projection
        pass
```

---

**Q27: Implement Multi-Head Attention Mechanism (without PyTorch)**
- Difficulty: ⭐⭐⭐⭐⭐
- Time: 50 minutes
- Language: Python + NumPy
- Tags: #MultiHeadAttention #NumPy
- Companies: ByteDance, Alibaba (algorithm positions, hard questions)

**Requirements**:
- Implement MHA using pure NumPy
- Handle reshaping and concatenation for multiple heads
- Fully implement including weight matrices

---

**Q28: Implement MQA (Multi-Query Attention)**
- Difficulty: ⭐⭐⭐⭐
- Time: 35 minutes
- Language: Python + PyTorch
- Tags: #MQA #Attention
- Companies: ByteDance, Alibaba

**Requirements**:
- Implement MQA: Multiple queries share a single set of K and V
- Compare with MHA: Reduce the size of KV Cache
- Support mask and caching

```python
class MultiQueryAttention(nn.Module):
    def __init__(self, d_model, num_heads):
        super().__init__()
        # MQA: K and V have only 1 head, Q has num_heads heads
        pass

    def forward(self, x, kv_cache=None, mask=None):
        # Implement MQA logic
        pass
```

---

**Q29: Implement Absolute Positional Encoding**
- Difficulty: ⭐⭐⭐
- Time: 25 minutes
- Language: Python + PyTorch
- Tags: #PositionalEncoding #PositionEncoding
- Companies: All major companies (commonly tested)

**Requirements**:
- Implement the sin/cos positional encoding of the original Transformer
- PE(pos, 2i) = sin(pos / 10000^(2i/d_model))
- PE(pos, 2i+1) = cos(pos / 10000^(2i/d_model))

```python
def positional_encoding(max_len, d_model):
    """
    Generate absolute positional encoding
    Args:
        max_len: Maximum sequence length
        d_model: Model dimension
    Returns:
        pos_encoding: shape (max_len, d_model)
    """
    pass
```

---

**Q30: Implement RoPE (Rotary Positional Encoding)**
- Difficulty: ⭐⭐⭐⭐⭐
- Time: 50 minutes
- Language: Python + PyTorch
- Tags: #ROPE #PositionalEncoding
- Companies: ByteDance, Alibaba (mandatory)

**Requirements**:
- Implement RoPE positional encoding
- Inject positional information through rotation matrices
- Support extrapolation (lengths exceeding training lengths)

```python
class RotaryPositionEmbedding(nn.Module):
    def __init__(self, dim, max_len=2048, base=10000):
        super().__init__()
        # Calculate rotation angles
        pass

    def forward(self, q, k, seq_len):
        """
        Apply rotary positional encoding to Q and K
        Args:
            q: (batch, num_heads, seq_len, head_dim)
            k: (batch, num_heads, seq_len, head_dim)
        """
        pass
```
---

**Q31: Implement Transformer FFN from Scratch**
- Difficulty: ⭐⭐⭐
- Time: 20 minutes
- Language: Python + PyTorch
- Tags: #FFN #Transformer
- Company: All major tech companies

**Requirements**:
- Implement the Position-wise Feed-Forward Network
- Two linear transformations + activation function
- FFN(x) = max(0, xW1 + b1)W2 + b2

```python
class FeedForward(nn.Module):
    def __init__(self, d_model, d_ff, dropout=0.1):
        super().__init__()
        # Typically d_ff = 4 * d_model
        pass

    def forward(self, x):
        # x: (batch, seq_len, d_model)
        pass
```

---

**Q32: Implement Layer Norm from Scratch**
- Difficulty: ⭐⭐⭐
- Time: 25 minutes
- Language: Python + PyTorch
- Tags: #LayerNorm #Normalization
- Company: ByteDance, Alibaba (frequently tested)

**Requirements**:
- Implement Layer Normalization
- Normalize along the last dimension (feature dimension)
- Include learnable γ and β parameters

```python
class LayerNorm(nn.Module):
    def __init__(self, d_model, eps=1e-6):
        super().__init__()
        self.gamma = nn.Parameter(torch.ones(d_model))
        self.beta = nn.Parameter(torch.zeros(d_model))
        self.eps = eps

    def forward(self, x):
        """
        x: (batch, seq_len, d_model)
        Normalization formula: (x - mean) / sqrt(var + eps) * gamma + beta
        """
        pass
```

---

**Q33: Implement RMSNorm from Scratch**
- Difficulty: ⭐⭐⭐
- Time: 20 minutes
- Language: Python + PyTorch
- Tags: #RMSNorm #Normalization
- Company: ByteDance, Alibaba (related to LLaMA)

**Requirements**:
- Implement Root Mean Square Normalization
- Compared to LayerNorm: remove mean, use only RMS
- RMSNorm(x) = x / RMS(x) * γ, where RMS(x) = sqrt(mean(x²) + eps)

```python
class RMSNorm(nn.Module):
    def __init__(self, d_model, eps=1e-6):
        super().__init__()
        self.weight = nn.Parameter(torch.ones(d_model))
        self.eps = eps

    def forward(self, x):
        """
        x: (batch, seq_len, d_model)
        RMSNorm: x / sqrt(mean(x^2) + eps) * weight
        """
        pass
```

---

**Q34: Implement FlashAttention (Simplified Version)**
- Difficulty: ⭐⭐⭐⭐⭐
- Time: 60 minutes
- Language: Python + PyTorch
- Tags: #FlashAttention #Optimization
- Company: ByteDance, Alibaba (top-tier challenge)

**Requirements**:
- Understand the tiling computation concept of FlashAttention
- Implement Tiling optimization (load blocks into SRAM)
- Reduce HBM access count

```python
def flash_attention_forward(Q, K, V, block_size=64):
    """
    Simplified FlashAttention implementation
    Core idea: Compute attention in blocks to reduce GPU memory I/O

    Args:
        Q, K, V: (batch, num_heads, seq_len, head_dim)
        block_size: Block size

    Returns:
        O: (batch, num_heads, seq_len, head_dim)
    """
    # 1. Initialize output and normalization statistics
    # 2. Iterate over K and V in blocks
    # 3. Compute local attention for each block
    # 4. Update global statistics and output online
    pass
```

**Key Points**:
- I/O Complexity Analysis: Standard Attention vs FlashAttention
- Tiling Technique: How to choose block_size
- Online Softmax: How to incrementally update normalization

**Hints**:
- Standard Attention: O(N²) HBM read/writes
- FlashAttention: O(N²/B) HBM read/writes, where B is block_size
- Core is the online update of Softmax denominator and output

---

## 💡 Part 7 Study Recommendations

### Must-Practice Questions (High Interview Frequency)
1. **Q24: Implement Self-Attention from Scratch (PyTorch)** - 100% tested
2. **Q26: Implement Multi-Head Attention from Scratch (PyTorch)** - 90% tested
3. **Q30: Implement RoPE from Scratch** - ByteDance/Alibaba must-test
4. **Q32/Q33: Layer Norm / RMSNorm** - Fundamental essentials

### Additional Practice for Algorithm Roles
- **Q25/Q27**: Non-PyTorch versions, test mathematical foundation
- **Q34: FlashAttention** - Tested for top-tier algorithm roles
- **Q28: MQA** - Understand KV Cache optimization

### Key Focus for Development Roles
- **Q24/Q26**: Able to implement quickly with PyTorch
- **Q31: FFN** - Simple but frequently tested
- Understanding the principle is more important than implementing from scratch

### Time Planning
- **Basic Questions (Q24/Q29/Q31/Q32)**: Master in 2 days
- **Advanced Questions (Q26/Q28/Q30/Q33)**: Grasp in 3 days
- **Top-tier Questions (Q25/Q27/Q34)**: Understand the approach in 2 days

### Answering Techniques
1. **Explain the approach first**: Illustrate the computation flow with diagrams
2. **Write pseudocode**: Ensure logical correctness
3. **Test while writing**: Verify with small examples
4. **Optimization space**: Discuss time/space complexity
5. **Mention applications**: Which models use this technique