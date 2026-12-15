---
type: Tutorial
status: Published
level: Intermediate
topic:
  - Model Training
  - Foundation Models
---
# Practical SFT (Supervised Fine-Tuning) Experience Sharing (Adong Playing with AI)

## 📚 Basic Concepts

### 1. Why Do We Need Model Fine-Tuning?

#### Core Reasons
General large models may perform poorly in specific domains or tasks, and fine-tuning can achieve:

- **Domain Specialization**: Deep internalization of professional knowledge and terminology
- **Task Adaptation**: Optimized performance for specific tasks
- **Bias Correction**: Correction of model biases in specific scenarios
- **Data Security**: Private data remains within the domain, ensuring security and control
- **Cost Efficiency**: Lower cost compared to training from scratch

#### Fine-Tuning vs. Other Approaches

**Compared to Long Text Processing**:
- Fine-tuning can deeply internalize knowledge without relying on real-time retrieval
- Stronger customization, significantly improving performance in specific scenarios

**Compared to Knowledge Base Retrieval**:
- No need for a complex retrieval system architecture
- Faster response times, not dependent on external data sources
- Can deeply internalize professional knowledge and task logic
- Data security and control, higher cost efficiency

#### Three-Stage Training Workflow

Pre-training, SFT, and RLHF are the standard three-stage training workflow for large models:

- **Pre-training Stage**: The model learns the basic rules of language from large-scale unlabeled text, acquiring general capabilities such as vocabulary understanding, grammatical structure, and world knowledge. However, at this stage, the model cannot perform tasks according to human instructions.

- **SFT Stage**: The model is trained with supervised instruction-response pairs to learn how to understand and follow human instructions, while also acquiring professional capabilities in specific domains (such as code, mathematics, healthcare, etc.).

- **RLHF Stage**: The model is trained using reinforcement learning with human feedback to make its output more aligned with human values and preferences, reducing harmful, biased, or inappropriate content.

> 💡 This process addresses the progressive issues from "able to speak" to "able to chat" to "chatting well."

### 2. Differences Between SFT and Pre-training

- **Pre-training**: Enables large models to acquire general capabilities
- **SFT**: Enhances large models' capabilities in specific domains

### 3. Differences Between SFT and RLHF

| Dimension | SFT | RLHF |
|-----------|-----|------|
| **Objective** | Enhance specific domain capabilities | Align with human intent, constrain output |
| **Learning Method** | Supervised Learning | Reinforcement Learning |
| **Feedback Type** | Positive Feedback | Positive + Negative Feedback |
| **Optimization Granularity** | Token Level | Sentence Level |
| **Capability Ceiling** | Limited by training data | Can surpass the teacher through experience |

### 4. Differences Between SFT and RAG

| Comparison Dimension | SFT | RAG |
|----------------------|-----|-----|
| **Implementation Method** | Supervised training data fine-tuning | External knowledge base retrieval |
| **Knowledge Acquisition** | Deep cognitive alignment | Surface feature extraction |
| **Applicable Scenarios** | Customized capabilities, low latency | Dynamic data, high explainability |
| **Implementation Difficulty** | Highest | Moderate |
| **General Capabilities** | May decrease | Maintained well |

### 5. Differences Between SFT and Incremental Pre-training

- **Purpose**:
  - SFT: Evoke specific domain or task capabilities
  - Continue-pretrain: Address domain mismatch issues

- **Process**:
  - Continue-pretrain → Pretrain → SFT

- **Data Volume**:
  - Incremental Pre-training >> SFT (99% of the time, incremental pre-training is not used)

### 6. Differences Between SFT and In-context Learning

**In-context Learning**:
- Evoke model capabilities through a few examples (prompt engineering)
- Does not modify model parameters, no backpropagation
- First proposed in the GPT-3 paper

### 7. Differences Between SFT and LoRA, PEFT

- **Full Parameter Fine-Tuning (SFT)**:
  - ✅ Higher accuracy ceiling
  - ❌ High resource requirements, prone to overfitting

- **PEFT Methods**:
  - **LoRA**: Low-rank matrix approximation, saves memory but slightly lower accuracy
  - **Prefix Tuning**: Adds trainable prefix embeddings
  - **Adapter Tuning**: Inserts small neural networks

## 🔧 Practical Operations

### 8. Common Model Task Classifications

#### Types of Supervised Fine-Tuning

**Instruction Fine-Tuning**:
- Clear task instructions, such as translation, summarization, etc.
- Single-turn task-oriented, instruction-output format

**Dialogue Fine-Tuning**:
- Trained on multi-turn dialogue data
- Suitable for customer service, assistants, etc.

**Domain Adaptation**:
- Specific domain terminology and knowledge
- Such as healthcare, legal, finance, and other professional fields

**Text Classification**:
- Structured labeled data
- Such as sentiment analysis, intent recognition, etc.

**Model Inference Fine-Tuning**:
- Chain-of-thought labeled data
- Such as math problem solving, logical reasoning, etc.

#### Other Fine-Tuning Types

**Knowledge Distillation**:
- Transfers knowledge from complex models to lightweight models
- Reduces inference costs while maintaining performance

**Reinforcement Learning Fine-Tuning**:
- Optimizes generation quality with human feedback
- Enhances safety and style consistency

**Multimodal Fine-Tuning**:
- Processes cross-modal data such as text, images, and audio
- Enables scenarios like text-image Q&A, video analysis, etc.

#### Classification by Parameter Update Method

- **Full Parameter Fine-Tuning** (mainstream approach for large companies)
- **PEFT Fine-Tuning** (LoRA, Adapter, etc.)
- **Partial Parameter Freezing Fine-Tuning**

### 9. Basic Fine-Tuning Workflow

The complete fine-tuning workflow includes the following steps:

1. **Select Pre-trained Model**: Choose a suitable base model
2. **Prepare Fine-Tuning Dataset**: Build high-quality training data
3. **Baseline Testing**: Test the pre-fine-tuned model (for subsequent comparison)
4. **Set Hyperparameters**: Configure key parameters such as learning rate, batch size, etc.
5. **Execute Fine-Tuning Training**: Start the training process
6. **Monitor Training Process**: Observe loss curves and metric changes
7. **Effectiveness Testing and Comparison**: Evaluate the performance of the fine-tuned model
8. **Iterative Optimization**: If the results are unsatisfactory, adjust the dataset and hyperparameters
9. **Model Export and Deployment**: Export and deploy the satisfactory fine-tuned model

### 10. Prerequisites for SFT

**Three Basic Conditions**:

1. **Base Model**: Download from platforms like ModelScope
2. **Fine-Tuning Data**: Format, quantity, and quality
3. **Fine-Tuning Environment**: Hardware, software, and tools

**Main Tools and Frameworks**:
- **LLaMA-Factory**: Comprehensive fine-tuning tool platform
- **DeepSpeed**: Distributed training framework
- **Transformers**: HuggingFace open-source library
- **Unsloth**: Optimized fine-tuning tool

### 11. Base Model Selection Strategy

**Model Type Selection**:
- **Base Model**: Basic language capabilities, no instruction following
- **Chat Model**: Already has dialogue capabilities (recommended)
- **Quantized Model**: Compressed version to save GPU memory

**Model Size Selection**:
- Single Task: Small models (0.6B-7B) are sufficient
- Complex Tasks: Large models (70B+) perform better

## 📊 Data Construction

### 12. Fine-Tuning Dataset Formats

#### Common Data Formats

There are no strict format requirements for model fine-tuning datasets; differences are generally eliminated in the code and converted into formatted string arrays. The mainstream formats are:

**Alpaca Format** (most commonly used):
- Simple structure, suitable for single-turn tasks and instruction fine-tuning
```json
{
  "instruction": "Task Description",
  "input": "Specific Input", 
  "output": "Expected Output"
}
```

**ShareGPT Format** (multi-turn dialogue):
- Supports multi-turn dialogues and tool calls
```json
[
  {"from": "human", "value": "User Message"},
  {"from": "gpt", "value": "Assistant Response"}
]
```
**COT Format** (Inference Task):
- Question: Problem Description
- Thinking: Thought Process
- Answer: Final Answer

### 13. Dataset Purpose Classification

#### Three Types of Datasets Form a Learning Loop

**Training set, validation set, test set** are like daily practice problems, mock exam papers, and the final exam, respectively, and none of them can be missing:

- **Training Set**: Helps the model learn patterns, like daily practice
- **Validation Set**: Adjusts strategies to prevent overfitting, like a mock exam
- **Test Set**: Evaluates true performance and must be isolated, like the final exam

#### Data Splitting Strategies

- **Complete Dataset**: Contains all three types of data, usually split by ratio
- **When Data is Insufficient**: Methods such as cross-validation can be used
- **Time Series Data**: Split according to time order to avoid data leakage

### 14. Training Dataset Construction

#### Data Acquisition Strategies

1. **Manual Annotation**: Highest quality, highest cost
2. **Model Generation + Manual Screening**: GPT-4 generates, human quality checks
3. **Rewriting Existing Data**: Format conversion and reorganization
4. **Web Scraping + Cleaning**: Acquiring and filtering web data

#### Data Quality Control

- **Consistency Check**: Unify response styles, avoid contradictions
- **Diversity Assurance**: Enrich instruction expression methods
- **Noise Injection**: Appropriately add spelling errors to enhance robustness
- **Format Standardization**: Standardize JSON, markdown processing

#### Practical Experience

> ⚠️ **Key Points**:
> - Data Quality > Data Quantity
> - Conflicting answers in complex reasoning tasks can make the model "go crazy"
> - The Instructions field must clearly define the role
> - It is recommended to test in small batches before large-scale production

### 12. Data Volume Requirements

**Recommended Range**: 2K-10W samples

**Classic Cases**:
- **LIMA Paper**: About 10,000 high-quality samples can achieve ideal results
- **InstructGPT**: Uses about 10,000 data pairs in the fine-tuning stage

> 💡 **Core Concept**: Quality over quantity, meticulous work beats rough production

### 13. Data Quality Evaluation

#### Quantitative Metrics
- **Coverage**: Comprehensiveness of instruction types
- **Diversity**: Measured by n-gram repetition rate
- **Length Distribution**: Reasonableness of input and output lengths
- **Label Consistency**: Uniformity of annotations for similar tasks

#### Qualitative Evaluation
- **Answer Quality**: Accuracy, completeness, usefulness
- **Logical Consistency**: No contradictions
- **Role Consistency**: Consistent character style
- **Safety**: No harmful or biased content

#### Practical Inspection Methods
1. **Random Sampling**: Check 50-100 samples out of every 1000
2. **Cross-Validation**: Multiple people annotate and calculate consistency
3. **Model Comparison**: Compare existing model predictions with standard answers
4. **A/B Testing**: Compare the effects of different quality data

## 💻 Technical Implementation Section

### 14. Hardware Requirements

#### Estimating VRAM Requirements
**Empirical Formula**: VRAM ≈ Model Parameter Count × 12 times

**Example**: 1B model → Approximately 12GB VRAM

#### Hardware Compatibility
- **V100**: Does not support Flash Attention and BF16
- **Quantized Models**: GPTQ needs to be used with PEFT
- **LoRA Fine-Tuning**: Training and testing code are different, model merging is required

### 15. Characteristics of the Training Process

#### Patterns in the Loss Curve
- **Training Loss**: Initially drops sharply, then levels off
- **Validation Loss**: Initially drops, then rises (signal of overfitting)

#### Overfitting Phenomenon
- **2nd Epoch**: Loss suddenly drops sharply
- **Reason**: Large models memorize the training set in the 1st epoch

> 📈 **Judgment Criteria**: If the model hasn't learned after 10 epochs, it indicates insufficient model capacity

## ⚙️ Parameter Tuning Section

### 16. Core Parameter Tuning Strategies

#### Overview of Key Parameters for Fine-Tuning

The key hyperparameters for model training have three core aspects:

> 💡 **Parameter Relationships**:
> - **Number of Training Epochs**: Refers to the number of times the training data is traversed, too few leads to underfitting, too many leads to overfitting
> - **Learning Rate**: Determines the magnitude of parameter adjustments, a large rate leads to rapid progress but can deviate, a small rate is stable but slow
> - **Batch Size**: The number of samples used for each update, a large batch is fast but rough, a small batch is slow but fine
>
> Actual tuning is required, beginners can use defaults.

#### One, Learning Rate (Learning Rate)
- **Recommended Range**: 4e-5 to 5e-5
- **Full Parameter Fine-Tuning**: 1e-5 (to prevent destruction of original knowledge)
- **LoRA Fine-Tuning**: 5e-5 (larger learning rates can be used)
- **Dataset Relationship**: Larger datasets use larger learning rates
- **Model Size**: Small models (1-7B) use larger learning rates, large models (70B+) use smaller learning rates
- **Adjustment Principle**: Determines the magnitude of parameter adjustments, a large rate leads to rapid progress but can deviate, a small rate is stable but slow

#### Two, Number of Training Epochs (Epochs)
- **Recommended Range**: 3-10 epochs
- **Data Volume Relationship**: Larger datasets use fewer epochs
- **Convergence Judgment**: Increase epochs if not converged, stop early if converging too quickly
- **Learning Rate Decay**: Maintain between 0.5-1.5
- **Core Principle**: Refers to the number of times the training data is traversed, too few leads to underfitting, too many leads to overfitting

#### Three, Batch Size (Batch Size)
- **VRAM Impact**: Larger batches consume more VRAM
- **Calculation Formula**: Actual batch_size = per_device_batch_size × gradient_accumulation_steps × number of GPUs
- **Gradient Accumulation**: Recommended 16/32/64/128
- **Effect Trade-off**: Large batches lead to rapid convergence but are prone to overfitting
- **Feature Comparison**: The number of samples used for each update, large batches are fast but rough, small batches are slow but fine

#### Four, Cutoff Length (Cutoff Length)
- **VRAM Consumption**: Every 1024 tokens ≈ 2.5G VRAM
- **Length Setting**: Set to the maximum length of the dataset
- **Data Processing**: It is recommended to remove data longer than 5% before training

**Length Check Tools**:
- LLaMA-Factory: `scripts/stat_utils/length_cdf.py`
- Online Tool: https://tiktokenizer.vercel.app/

#### Five, LoRA Rank (LoRA Rank)
- **Recommended Range**: 8-16
- **VRAM Consumption**: Approximately 2G
- **Capability Trade-off**: Small rank is stable, large rank adapts to complex tasks
- **Adjustment Strategy**: Increase the rank if the model hasn't learned

#### Six, Validation Set Size (Validation Size)
- **Small Datasets** (<1000): 0.1-0.2, validation set ≥ 100 samples
- **Large Datasets** (>10000): 0.05-0.1, validation set ≥ 1000 samples
- **Overfitting Judgment**: Training loss ↓, validation loss ↑
- **Regularization**: L1/L2 regularization, Dropout

#### Seven, VRAM Optimization Strategies
**VRAM Composition**: Model weights + activation values + training framework + LoRA adapters

**Optimization Methods**:
- **liger_kernel**: Reduces activation value memory usage
- **DeepSpeed Stage**:
  - Stage 0: Simple and fast, high VRAM consumption
  - Stage 1/2/3: VRAM distribution, increasing communication overhead

## 📈 Effect Evaluation Section

### 17. Effect Evaluation System

#### Objective Evaluation Metrics
- **Loss Curve**: Training convergence status
- **Perplexity**: Prediction uncertainty
- **BLEU/ROUGE**: Similarity to reference answers
- **Accuracy/F1**: Precision of classification and extraction tasks
#### Subjective Evaluation Dimensions
- **Task Completion**: Instruction understanding and execution capability
- **Answer Quality**: Accuracy, completeness, usefulness
- **Language Fluency**: Natural expression, logical clarity
- **Role Consistency**: Consistency in personality style

#### Practical Evaluation Methods
1. **Test Set Validation**: Regular evaluation using a high-quality test set
2. **Human Scoring**: Multiple evaluations to compute consistency
3. **A/B Comparison**: Comparison with baseline model performance
4. **Online Feedback**: Real user feedback

#### Evaluation Precautions
- Focus on practical application effects, not just training metrics
- Establish a multi-dimensional evaluation system
- Regularly update the test set to avoid overfitting
- Emphasize the handling of edge cases

## ⚠️ Risk Prevention

### 18. Adverse Consequences and Avoidance Methods

#### Main Risks
1. **Decreased General Capabilities**: Specific domain capabilities ↑, general capabilities ↓
2. **Overfitting Phenomenon**: Model memorizes the training set, poor generalization
3. **Model Hallucination**: Incoherent speech, context contradictions, factual errors

#### Solutions
- **Data Proportioning**: Add general data to maintain general capabilities
- **PEFT Methods**: Reduce overfitting risk
- **Learning Rate Adjustment**: Prevent overfitting
- **Regularization Techniques**: L1/L2, Dropout, etc.

### 19. Inference Latency Evaluation

**Latency Formula**: `Prediction Time = k×x + b`
- `b`: Time for the first token (positively correlated with prompt length)
- `k`: Time for each subsequent token
- `x`: Total number of generated tokens

> 💡 **Practical Insight**: COT performs well but is time-consuming, requiring a balance between effectiveness and efficiency

### 20. SFT Packing Technique

**Definition**: Packing multiple SFT data into a single sample for training

**Advantages**: Fully utilizes GPU computing power, accelerates training speed
**Disadvantages**: Not suitable for short texts and multi-round dialogues
**Recommendation**: Generally not recommended for use

## 🎯 Core Principles

### 21. Summary of SFT Principles

> **In a Nutshell**:
> - Pre-training = Self-supervised learning of next token prediction
> - SFT = Supervised learning of next token prediction
> - Feedback granularity is at the token level

> **Metaphor**: SFT is like memorizing a book; it generally doesn't fail to learn, but it may not generalize well

---

## 📝 Summary

SFT, as a critical step in training large models, requires meticulous design in multiple dimensions such as data quality, parameter tuning, and performance evaluation. Successful SFT projects often adhere to the principle of "data is king, quality first, continuous iteration." We hope this experience sharing provides valuable references for your SFT practices!

> 🚀 **Remember**: Good SFT is not achieved overnight; it requires continuous optimization and improvement in practice!