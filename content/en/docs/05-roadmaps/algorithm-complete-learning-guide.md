---
type: Roadmap
status: Published
level: General
topic:
  - Interview & Job Search
  - Model Training
  - Research
---
# Complete Learning Guide for Cutting-Edge Algorithm Positions

> Based on real technical responsibilities, hard requirements, and bonus points from algorithm positions in Beijing, Shanghai, Hangzhou, and Shenzhen. Generated time: 2026-07-15T16:13:26+08:00.

## Usage

This guide consolidates the technical responsibilities, hard requirements, and bonus skills into stage capability modules. The modules are used to define learning boundaries, and practical tasks, deliverables, acceptance criteria, and technical references are organized uniformly by stage.

It is recommended to maintain a unified experimental repository throughout the entire process, to save environments, data, training, evaluation, deployment, failure cases, and technical decisions. Do not treat each stage as isolated toy projects.

### Completeness Criteria

- 6635 technical requirements are mapped to a stage capability module; the main document no longer repeats each sentence.
- 357 algorithm main keywords and supplementary technical terms are included in the technical index of each stage; each term is placed in the most suitable main stage to avoid redundant accumulation.
- The basic technical vocabulary list contains 535 items, and abbreviations, frameworks, and tool names are supplemented from the technical requirements.
- Responsibility actions are supported by capability loops, practical tasks, and acceptance criteria; specific technical objects are supported by module content and technical indices.
- Education, institutions, graduation batches, and numerical years have been removed from the upstream screening documents and are not reintroduced in this guide.

## Capability Overview

| Stage | Capability Domain | Suggested Pace | Capability Modules | Technical Keywords | Core Deliverables |
|---:|---|---:|---:|---:|---|
| 0 | Engineering Environment, Programming, and Experiment Standards | 2-4 weeks | 6 | 62 | Training template repository, troubleshooting manual |
| 1 | Mathematics, Statistics, Machine Learning, and Optimization Fundamentals | 4-6 weeks | 6 | 86 | Mathematical derivation notes, traditional ML baseline repository |
| 2 | Deep Learning, Transformers, and Generative Modeling | 5-8 weeks | 6 | 32 | Transformer implementation, generative model experiments |
| 3 | Data Engineering, Corpus Governance, and Synthetic Data | 4-7 weeks | 7 | 73 | Versioned datasets, data quality reports |
| 4 | Pre-training, Model Architecture, MoE, and Long Context | 6-10 weeks | 7 | 102 | Pre-training recipes, Scaling experiments |
| 5 | Post-training, PEFT, Reinforcement Learning, and Model Alignment | 7-12 weeks | 7 | 137 | Post-training pipeline, preference and reward data |
| 6 | RAG, Agents, Tool Invocation, Memory, and Long-term Planning | 6-10 weeks | 7 | 95 | RAG system, long-term Agent |
| 7 | Multi-modal, Vision-Language, Speech, Video, and Embodied Models | 7-12 weeks | 7 | 134 | Multi-modal fine-tuning projects, generative model projects |
| 8 | Evaluation, Benchmarking, Experiment Engineering, and Causal Analysis | 4-7 weeks and ongoing | 7 | 50 | Evaluation framework, Benchmark data cards |
| 9 | AI Safety, Red Teaming, Robustness, Factual Accuracy, and Privacy | 4-8 weeks and ongoing | 7 | 29 | Threat models, red teaming, and safety evaluation sets |
| 10 | Distributed Training, Training Platforms, and AI Infra | 5-9 weeks | 7 | 58 | Multi-GPU training plans, profiling reports |
| 11 | Inference, Serving, Compression, and Performance Optimization | 5-8 weeks | 7 | 55 | Inference services, performance benchmarks |
| 12 | Vertical Algorithm Branches and Business Modeling | Choose 1-2 directions, each 6-10 weeks | 8 | 75 | Domain end-to-end projects, business metrics trees |
| 13 | Paper Reproduction, Research Methods, Product Implementation, and Portfolio | Throughout the process, concentrated organization 4-6 weeks | 7 | 207 | Paper reproduction repository, open-source contributions |

## Recommended Progression

1. Stages 0-2 are the common foundation and should be completed first, including reproducible training templates, mathematical baselines, and Transformer/generative model experiments.
2. Stages 3-5 connect data, pre-training, and post-training, forming the core mainline for foundational model algorithm positions.
3. Stages 6-9 gradually expand into Agents, multi-modal, evaluation, and safety, with all directions requiring reproducible evaluation.
4. Stages 10-11 focus on transforming algorithms into scalable training and stable service systems.
5. Stage 12 selects one to two vertical directions to form depth; Stage 13 accumulates evidence from day one.

Do not measure progress by the number of courses. Each stage must leave behind code, data descriptions, experimental results, failure analyses, and acceptance records.

## Stage 0: Engineering Environment, Programming, and Experiment Standards

> Suggested pace: 2-4 weeks. Capability modules: 6.

### Learning Objectives

Establish a reproducible, debuggable, and extensible foundation for algorithm development, capable of independently completing data processing, training, evaluation, and service interfaces.

### Mandatory Content

> Capability loop: Principle research and reproduction, data construction and governance, algorithm modeling and implementation, training tuning and stability, evaluation, ablation and error analysis, engineering systems and toolchains, deployment, performance and operations, scenario adaptation and product loops, security, robustness, and compliance, principle understanding and practical application.

- **Module 0.1**: Python, C/C++, SQL, Shell; supplement the usage boundaries of Go/Java/Rust in service and high-performance modules.
- **Module 0.2**: Linux, Git, Docker, Conda/uv, CUDA environment, dependency locking, configuration management, and random seeds.
- **Module 0.3**: NumPy, Pandas, SciPy, scikit-learn; PyTorch Dataset, DataLoader, autograd, and custom operators.
- **Module 0.4**: Logging, checkpoint resumption, metric recording, experiment tracking, data validation, unit testing, regression testing, and issue reproduction.
- **Module 0.5**: Data structures, complexity, concurrency, networking, databases, RPC/REST, caching, message queues, and microservices fundamentals.
- **Module 0.6**: Profiling, numerical anomalies, gradient anomalies, OOM, I/O bottlenecks, and online issue diagnosis.

### Practical Tasks

1. Implement a configurable PyTorch training template that supports AMP, checkpoint resumption, independent evaluation, and experiment tracking.
2. Write reproduction and fix cases for data being null, label out of bounds, NaN, gradient explosion, OOM, and training interruptions.
3. Package the model as a REST/RPC service, adding timeout, retry, idempotence, batch processing, monitoring, and load testing.

### Deliverables

- Training template repository
- Troubleshooting manual
- Interface and load testing report

### Acceptance Criteria

- Experiments can be reproduced on different machines according to the documentation, with key dependencies and sources of randomness traceable.
- Able to explain specific reasons for slow training, high GPU memory usage, result drift, and service instability.
- Code includes testing, logging, configuration, versioning, and minimal observability.

### Technical Keyword Index

- `AI-Native`, `c++`, `cuda`, `docker`, `FastAPI`, `FForking`, `Full-stack`, `git`
- `GitHub`, `golang`, `Go language`, `GtHub`, `huggingface`, `ICPC`, `java`, `jax`
- `JS`, `k8s`, `keras`, `kubernetes`, `linux`, `MATLAB`, `mindspore`, `MMDetection`
- `ModelScope`, `MySQL`, `numpy`, `OD`, `OOP`, `OpenCode`, `opencv`, `PaddleDetection`
- `paddlepaddle`, `pandas`, `PostgreSQL`, `PR`, `PyQt`, `python`, `pytorch`, `QNN`
- `repo-level`, `RT-DETR`, `rust`, `scala`, `scikit-learn`, `scipy`, `shell`, `SIMULINK`
- `sklearn`, `SPSS`, `sql`, `SWE-bench`, `TCP`, `tensorflow`, `transformers`, `triton`
- `XZ0000580`, `concurrent programming`, `databases`, `network programming`, `computer fundamentals`, `software engineering`
## Stage 1: Foundations of Mathematics, Statistics, Machine Learning, and Optimization

> Recommended Pace: 4-6 weeks. Competency Modules: 6.

### Learning Objectives

Be able to explain algorithms from the perspective of objective functions, data distributions, and statistical assumptions, rather than just calling frameworks.

### Essential Content

> Competency Loop: Principle Research and Replication, Data Construction and Governance, Algorithm Modeling and Implementation, Training Tuning and Stability, Evaluation, Ablation and Error Analysis, Engineering Systems and Toolchains, Deployment, Performance and Operations, Scenario Adaptation and Product Loop, Security, Robustness, and Compliance, Principle Understanding and Practical Application.

- **Module 1.1**: Linear Algebra: Vector spaces, matrix decomposition, eigenvalues, SVD, low-rank approximation, and tensor operations.
- **Module 1.2**: Probability and Statistics: Conditional probability, Bayes, common distributions, maximum likelihood, hypothesis testing, confidence intervals, and calibration.
- **Module 1.3**: Optimization: Gradient descent, momentum, AdamW, constrained optimization, convex optimization, Lagrange, and numerical stability.
- **Module 1.4**: Machine Learning: Linear/Logistic regression, tree models, Boosting, clustering, dimensionality reduction, anomaly detection, and feature engineering.
- **Module 1.5**: Generalization: Bias-variance, regularization, cross-validation, data leakage, distribution shift, and uncertainty.
- **Module 1.6**: Experimental Statistics: Effect size, significance, power, variance reduction, causal inference, and basics of uplift modeling.

### Practical Tasks

1. Implement linear models, MLP, and backpropagation without using deep learning frameworks, and perform gradient checks.
2. Complete a comparison of tree models and neural networks using the same data, analyzing data scale, features, and error types.
3. Design a set of controlled experiments with confidence intervals, explaining when conclusions hold and when they cannot be extrapolated.

### Deliverables

- Mathematical derivation notes
- Traditional ML baseline repository
- Statistical experiment report

### Acceptance Criteria

- Be able to derive common loss functions and optimization updates, and explain stability and convergence issues.
- Be able to identify data leakage, confounding, overfitting, and metric misguidance.
- Be able to establish reasonable baselines for new problems, rather than directly using large models.

### Technical Keyword Index

- `AI+`, `ARM`, `BLOOM`, `C#`, `CANN`, `CCPC`, `co-design`, `DALI`
- `DeepSpeedd`, `Diffusion-based`, `DLRover`, `DNN`, `DQN`, `DSA`, `end-to-end`, `ESPnet`
- `fasterTransformer`, `GBDT`, `GNN`, `GO`, `GPGPU`, `hands-on`, `HMM`, `IEG`
- `Inference`, `IP`, `LIO-SAM`, `LLaMA`, `LLamaFactory`, `LM`, `Long-CoT`, `LP`
- `LSTM`, `MACE`, `MapTR`, `MASt3R`, `MCTS`, `MDP`, `MILP`, `MINLP`
- `MIP`, `MLIR`, `MLM`, `mniGuard`, `MXNet`, `NN`, `NPU`, `NVIDIA`
- `Objective-C`, `PhD`, `PHP`, `Python+Pytorch`, `QWen`, `RDMA`, `RESTful`, `Self-Evolving`
- `SFTRLHF`, `Spec-Decoding`, `SwiftUI`, `SysML`, `TCN`, `TensorBoard`, `TF`, `TorchScript`
- `TRT-LLM`, `VAD`, `VGGT`, `VideoMAE`, `ViT`, `WeNet`, `WFST`, `x86`
- `XLA`, `convex optimization`, `causal inference`, `numerical computation`, `mathematical model`, `data structure`, `mathematical statistics`, `optimization`
- `machine learning`, `probability and statistics`, `probability theory`, `feature engineering`, `feature extraction`, `linear algebra`

## Stage 2: Deep Learning, Transformer, and Generative Modeling

> Recommended Pace: 5-8 weeks. Competency Modules: 6.

### Learning Objectives

Master the principles of representation learning, sequence modeling, and generative modeling common to modern foundational models.

### Essential Content

> Competency Loop: Principle Research and Replication, Algorithm Modeling and Implementation, Training Tuning and Stability, Evaluation, Ablation and Error Analysis, Engineering Systems and Toolchains, Deployment, Performance and Operations, Scenario Adaptation and Product Loop, Principle Understanding and Practical Application.

- **Module 2.1**: MLP, CNN, RNN/LSTM, residuals, normalization, initialization, activation functions, regularization, and loss design.
- **Module 2.2**: Attention, Transformer, positional encoding, RoPE, Encoder/Decoder, KV representation, and autoregressive modeling.
- **Module 2.3**: BERT/GPT/ViT, contrastive learning, self-supervised learning, masked modeling, and representation learning.
- **Module 2.4**: VAE/VQ-VAE, GAN, Diffusion, Flow Matching, energy models, and autoregressive generation.
- **Module 2.5**: Optimizers, learning rate, warmup, gradient clipping, mixed precision, stability, and ablation experiments.
- **Module 2.6**: Basic relationships between parameter count, computational cost, memory usage, throughput, context length, and data scale.

### Practical Tasks

1. Implement a small Transformer from scratch and validate the mask, positional encoding, and decoding strategies on sequence tasks.
2. Train a visual or text encoder and compare supervised, contrastive, and self-supervised objectives.
3. Implement a small Diffusion or Flow Matching project and complete a comparison of sampling speed and quality.

### Deliverables

- Transformer implementation
- Generative model experiments
- Ablation and failure analysis

### Acceptance Criteria

- Be able to explain how architecture, objective functions, and data collectively determine model behavior.
- Be able to read and modify mainstream model code, rather than just calling inference APIs.
- Each conclusion is supported by baselines, ablation, and failure cases.

### Technical Keyword Index

- `ACT`, `attention`, `BaiChuan`, `bert`, `bge-m3`, `ChatGPT`, `DLRM`, `gpt`
- `GR`, `HTML`, `LLM-based`, `MindGPT`, `MindStudio`, `MindX`, `MiniCPM`, `Model-Based`
- `PPT`, `PSI`, `Representation Engineering`, `SeedVL`, `TMT`, `transformer`, `Transformer Architecture`, `preference model`
- `foundational model`, `large model`, `large language model`, `reward model`, `diffusion model`, `deep learning`, `generative model`, `language model`

## Stage 3: Data Engineering, Corpus Governance, and Synthetic Data

> Recommended Pace: 4-7 weeks. Competency Modules: 7.

### Learning Objectives

Establish a complete pipeline from raw data to trainable, evaluable, and traceable data assets.

### Essential Content

> Competency Loop: Principle Research and Replication, Data Construction and Governance, Algorithm Modeling and Implementation, Training Tuning and Stability, Evaluation, Ablation and Error Analysis, Engineering Systems and Toolchains, Deployment, Performance and Operations, Scenario Adaptation and Product Loop, Security, Robustness, and Compliance.

- **Module 3.1**: Collection, parsing, cleaning, deduplication, filtering, anonymization, labeling, quality scoring, versioning, and lineage.
- **Module 3.2**: Web-scale data processing, MinHash/LSH, near-duplicates, contamination detection, copyright and privacy constraints.
- **Module 3.3**: Tokenizer: BPE, Byte-level, SentencePiece, Tiktoken, vocabulary training, and compression rate.
- **Module 3.4**: Data ratio, Data Mixture, Curriculum, hard example mining, active learning, and data value assessment.
- **Module 3.5**: Schema and quality standards for instructions, preferences, processes, trajectories, multimodal, and domain-specific data.
- **Module 3.6**: Synthetic Data, Self-Instruct, rejection sampling, distillation data, Self-Play, and data flywheel.
- **Module 3.7**: Spark/Flink/Hadoop/Ray, object storage, batch and stream processing, parallel preprocessing, and incremental updates.

### Practical Tasks

1. Implement a small Transformer from scratch and validate the mask, positional encoding, and decoding strategies on sequence tasks.
2. Train a visual or text encoder and compare supervised, contrastive, and self-supervised objectives.
3. Implement a small Diffusion or Flow Matching project and complete a comparison of sampling speed and quality.

### Deliverables

- Data pipeline implementation
- Corpus governance plan
- Synthetic data generation and validation report

### Acceptance Criteria

- Be able to design and implement a complete data pipeline from raw data to training data.
- Be able to handle data quality, deduplication, and privacy issues effectively.
- Be able to generate and validate synthetic data for specific tasks and domains.
### Practical Tasks

1. Build a pipeline for cleaning and deduplicating a million-level sample dataset, outputting the retention rate, quality changes, and cost at each step.
2. Train and compare two Tokenizers, analyzing the encoding efficiency for domain-specific terms, long texts, and multilingual content.
3. Generate a batch of instruction or preference data, establishing an automatic filtering and manual spot-checking protocol.
4. Conduct data mixture ablation studies, attributing performance changes to data sources, quality, difficulty, and contamination.

### Deliverables

- Versioned datasets
- Data quality reports
- Synthetic data and mixture experiments

### Acceptance Criteria

- Any model results can be traced back to the data version, rules, and sample distribution.
- The benefits and side effects of deduplication, filtering, mixture, and synthesis strategies can be quantified.
- There is no unexplained contamination between the training set, validation set, and evaluation set.

### Technical Keyword Index

- `/ Synthetic Environments`、`AB`、`Adaptive Curriculum Learning`、`AUC`、`CC`、`CDK`、`ClickHouse`、`ColossalAl`
- `Cross-functional Collaboration (Product / Design / Data / Human Trainers Team)`、`Data Curriculum`、`Data Filtering`、`Data Filtering / Quality Filtering / Deduplication`、`Data Mixture Optimization`、`Data Mixture Optimization / Data Curriculum`、`Data-Centric`、`Deduplication`
- `DFL`、`DFT`、`DSP`、`EasyR1`、`ETA`、`Graph-LLM`、`HDFS`、`High-Quality Data Curation`
- `IMAGE`、`IO`、`IoT`、`IoU`、`KS`、`LaMMA-Factory`、`LGB`、`LR`
- `LTV`、`mAP`、`MapReduce`、`MaxCompute`、`MongoDB`、`MQTT`、`MVS`、`NebulaGraph`
- `Neo4j`、`NLU`、`NoSQL`、`PB`、`PE`、`Pipeline`、`Quality Filtering`、`query-doc`
- `retrieval`、`RTOS`、`S3`、`SfM`、`Synthetic Data Generation`、`Table+`、`TB`、`UMI`
- `user-item`、`Web-scale Data Filtering`、`Web-scale Data Filtering / Quality Filtering / Deduplication`、`Web-scale Data Processing Pipeline`、`XGB`、`preference data`、`synthetic data`、`vector database`
- `data analysis`、`data deduplication`、`data synthesis`、`data annotation`、`data governance`、`data cleaning`、`data pipeline`、`data quality`
- `data mixture`

## Phase 4: Pre-training, Model Architecture, MoE, and Long Context

> Recommended pace: 6-10 weeks. Competency modules: 7.

### Learning Objectives

Understand and practice the core methods of foundational models from data recipes to stable training, scaling, and architectural iteration.

### Required Content

> Competency loop: principle research and reproduction, data construction and governance, algorithm modeling and implementation, training tuning and stability, evaluation, ablation, and error analysis, engineering systems and toolchains, deployment, performance and operations, scenario adaptation and product loop, security, robustness, and compliance, principle understanding and practical application.

- **Module 4.1**: Next-token prediction, self-supervised pre-training, Continued/Domain-Adaptive Pre-training.
- **Module 4.2**: Scaling Laws, Compute-optimal, Chinchilla, data/parameter/compute budgeting and training curve extrapolation.
- **Module 4.3**: Dense Transformer, MoE, sparse activation, routing, expert load balancing, and capacity planning.
- **Module 4.4**: AdamW/Lion/Muon/Sophia, learning rate, warmup, cosine decay, gradient clipping, and stability.
- **Module 4.5**: Long context: RoPE, YaRN, NTK-aware, ALiBi, Ring Attention, and context expansion.
- **Module 4.6**: FlashAttention, Activation/Gradient Checkpointing, BF16/FP8, and training efficiency.
- **Module 4.7**: Data mixture, Tokenizer, checkpoint, loss spike, degradation detection, and pre-training evaluation.

### Practical Tasks

1. Pre-train a small language model, fully documenting tokens, FLOPs, loss, throughput, and validation capabilities.
2. Complete a domain-specific continued pre-training, making a fair comparison with direct SFT.
3. Implement or reproduce a small MoE, analyzing the routing distribution, load imbalance, and communication cost.
4. Extend the context window, comparing position encoding extrapolation, training cost, and the actual benefits of long text processing.

### Deliverables

- Pre-training recipes
- Scaling experiments
- MoE/long context reports

### Acceptance Criteria

- Ability to diagnose training anomalies from data, optimization, numerical, parallel, and model architecture perspectives.
- Ability to explain model and data scale choices under budget constraints.
- Ability to demonstrate that changes in long context or MoE bring real task benefits, not just improvements in a single metric.

### Technical Keyword Index

- `/ Sparse MoE`、`AD`、`AdamW`、`ADK`、`ALiBi`、`Autoregressive Language Modeling`、`Baichuan-Omni`、`BERT4Rec`
- `CFA`、`Chinchilla-optimal`、`CLIP-type`、`Continued Pre-training`、`Continued Pre-training / Domain-Adaptive Pre-training`、`Cosine Decay`、`CosyVoice`、`CP`
- `CPA`、`Cross-Attention`、`Cross-lingual`、`DCN`、`DeepSpeed-MoE`、`DiT`、`Domain-Adaptive Pre-training`、`DP`
- `DualPipe`、`E2E`、`embedding`、`EP`、`EPLB`、`FlashMLA`、`FRM`、`GQA`
- `GraphRAG`、`Hessian-free`、`HSTU`、`K+`、`KV`、`Learning Rate Schedule / Warmup / Cosine Decay`、`Lion`、`Long-context`
- `Long-Context Modeling`、`Long-Context Pre-training`、`LongCat`、`Mid-training`、`MindDiffusion`、`MindFormers`、`MindPet`、`MindSpeed-LLM`
- `Mixture of Experts`、`Mixture of Experts (MoE)`、`MLA`、`MoE`、`MoE Pre-training`、`MoE Routing`、`MTP`、`Multi-task`
- `Muon`、`MuP`、`Next-Token Prediction / Autoregressive Language Modeling`、`NTK-aware Scaling`、`NTP`、`Omni-model`、`Optimizer`、`Optimizer (AdamW / Lion / Muon / Sophia)`
- `PaddleOCR`、`PAI`、`PP`、`Pre-training`、`Pre-training / Self-Supervised Pre-training`、`ReAct`、`ResidualNet`、`Ring Attention`
- `RoPE`、`RoPE / YaRN / NTK-aware Scaling / ALiBi`、`scale-up`、`Scaling Laws`、`Scaling Laws / Compute-Optimal Training / Chinchilla-optimal`、`self-attention`、`self-improve`、`Self-Supervised Pre-training`
- `Sophia`、`SP`、`Sparse Activation`、`Sparse Activation / MoE Routing`、`STEM`、`Tokenizer`、`TP`、`Transformer Architecture / Mixture of Experts (MoE) / Sparse MoE`
- `U2++`、`V-LLM`、`VAE`、`VALLE`、`VITS`、`VQ`、`Warmup`、`Wav2Vec`
- `WLLM`、`XML`、`YaRN`、`self-supervised pre-training`、`long context`、`pre-training`
## Stage 5: Post-Training, PEFT, Reinforcement Learning, and Model Alignment

> Recommended Pace: 7-12 weeks. Competency Modules: 7.

### Learning Objectives

Master the complete chain from SFT, instruction tuning, reward models to verifiable reinforcement learning and continuous alignment.

### Required Content

> Competency Loop: Principle Research and Reproduction, Data Construction and Governance, Algorithm Modeling and Implementation, Training Tuning and Stability, Evaluation, Ablation and Error Analysis, Engineering Systems and Toolchains, Deployment, Performance and Operations, Scenario Adaptation and Product Loop, Security, Robustness, and Compliance, Principle Understanding and Practical Application.

- **Module 5.1**: SFT, Instruction Tuning, Cold Start, Data Recipes, Templates, Packing, and Catastrophic Forgetting.
- **Module 5.2**: LoRA/QLoRA/DoRA/AdaLoRA, Adapter, Prompt/Prefix/P-Tuning, and Full-parameter Fine-tuning.
- **Module 5.3**: Preference Modeling, Reward Model, PRM/ORM, Process/Outcome Supervision.
- **Module 5.4**: RLHF, RLAIF, RLVR, PPO, GRPO, DAPO, RLOO, DPO, SimPO, KTO, ORPO.
- **Module 5.5**: Verifiable Reward, Advantage, Credit Assignment, Reward Hacking, and Training Stability.
- **Module 5.6**: Scalable Oversight, Constitutional AI, Weak-to-Strong, Debate, IDA, and Recursive Improvement.
- **Module 5.7**: Continuous Post-Training, Online Feedback, Self-Play, Self-Improvement, Model Degradation, and Safety Boundaries.

### Practical Tasks

1. Complete the comparison between SFT and LoRA/QLoRA, recording accuracy, memory usage, throughput, and forgetting.
2. Construct preference data, train a reward model, and complete at least one method from DPO/GRPO.
3. Design verifiable rewards for math, code, or tool tasks, and analyze cheating and reward speculation.
4. Compare process supervision and outcome supervision, and perform KL, length, format, and generalization ablation.

### Deliverables

- Post-Training Pipeline
- Preference and Reward Data
- Alignment/RL Experiment Report

### Acceptance Criteria

- Able to explain the objectives, data requirements, biases, and applicability boundaries of different post-training methods.
- Able to diagnose reward collapse, length bias, KL drift, mode collapse, and validation set overfitting.
- Model improvements are validated through capability, safety, style, factuality, and regression evaluations.

### Technical Keyword Index

- `/ OpenRLHF`, `/ Outcome Reward Model`, `/ Preference Modeling`, `AdaLoRA`, `Adapter Tuning`, `Adapter Tuning / Prompt Tuning / Prompt Tuning v2`, `AgenticSearch`, `alignment`
- `AutoML`, `Best-of-N`, `CodeAgent`, `Context Window Extension / Long-Context Fine-tuning`, `Continuous Post-Training`, `CoT`, `DAPO`, `Debate-style Oversight`
- `DecoderOnly`, `DeepResearch`, `DeepSpeed-Chat`, `DJI`, `DocVQA`, `DPO`, `DPO / SimPO / KTO / ORPO / RLOO / RiskPO`, `Dr. GRPO`
- `Dynamic Preference Modeling`, `End-to-End Post-Training`, `fine-tuning`, `FT`, `Full-parameter Fine-tuning vs PEFT Hybrid Strategy`, `GPT-4V`, `GRPO`, `GRPO / DAPO / Dr. GRPO`
- `GSPO`, `ICL`, `IM`, `IPO`, `ISP`, `Iterative Post-Training`, `Iterative Post-Training / Continuous Post-Training`, `JD-LLM`
- `KL`, `KTO`, `KV-Cache`, `Large-scale Preference Data Pipeline`, `Latent Space Alignment`, `Latent Space Alignment / Representation Engineering (RepE)`, `LLaMA-2`, `LLaMA-Factory`
- `Long-Context Fine-tuning`, `Long-Term`, `Long-thought`, `LoRA`, `LoRA / QLoRA / DoRA / AdaLoRA / Prefix Tuning / P-Tuning`, `Meta-learning`, `Model`, `MoE Fine-tuning`
- `MoE Post-training`, `MoE Pre-training / MoE Post-training / MoE Fine-tuning`, `MS-Swift`, `NL2SQL`, `On-policy`, `OneTrans`, `OPD`, `OpenRLHF`
- `ORPO`, `Parameter-Efficient Fine-Tuning`, `PEFT`, `PEFT (Parameter-Efficient Fine-Tuning)`, `Post-Training`, `Post-Training Pipeline`, `Post-Training Pipeline / End-to-End Post-Training`, `PostTraining`
- `PPL`, `Preference Collection Pipeline`, `Preference Data Construction`, `Preference Data Construction / Synthetic Preference Data`, `Pretraining`, `Process Reward Model`, `Process Reward Model (PRM) / Outcome Reward Model (ORM)`, `QLoRA`
- `Qwen2.5-Coder`, `RankMixer`, `Reasoning`, `Recursive Reward Modeling`, `Recursive Reward Modeling (RRM)`, `Recursive Self-Improvement`, `Recursive Self-Improvement (RSI)`, `Reinforcement Learning Post-Training`
- `Reinforcement Learning with Verifiable Rewards`, `reward model`, `Reward Modeling`, `Reward Modeling (RM) / Preference Modeling`, `RL`, `RL Stage / Reinforcement Learning Post-Training`, `RLAIF`, `RLHF`
- `RLHF / RLAIF / RLVF`, `RLOO`, `RLVR`, `RLVR (Reinforcement Learning with Verifiable Rewards)`, `ROLL`, `rollout`, `SAM`, `Scalable Oversight`
- `Self-Alignment`, `Self-Improvement Loops`, `Self-Play`, `SFT`, `SFT / Supervised Fine-Tuning / Instruction Tuning / Cold Start`, `SimPO`, `SL`, `STR`
- `Supervised Fine-Tuning`, `Synthetic Data Generation / Synthetic Preference Data Pipeline`, `Synthetic Preference Data`, `Synthetic Preference Data Pipeline`, `Tiktoken`, `Tokenizer (BPE / Byte-level / SentencePiece / Tiktoken)`, `ToSQL`, `Training`
- `UGC`, `Value Alignment`, `VeOmni`, `Verifiable Reward`, `Verifiable Reward / Verifiable Feedback`, `verifier-driven`, `verl (ByteDance RL Framework) / OpenRLHF / TRL / Axolotl`, `Vision-Language`
- `Weak-to-Strong Generalization`, `Weak-to-Strong Generalization / Weak-to-Strong Preference Optimization`, `Weak-to-Strong Preference Optimization`, `value alignment`, `post-training`, `alignment`, `fine-tuning`, `instruction tuning`
- `model alignment`
## Stage 6: RAG, Agent, Tool Calling, Memory, and Long-term Planning

> Recommended Pace: 6-10 weeks. Capability Modules: 7.

### Learning Objectives

Build an agent system that can retrieve, plan, call tools, maintain state, and stably recover in long tasks.

### Required Content

> Capability Loop: Principle Research and Replication, Data Construction and Governance, Algorithm Modeling and Implementation, Training Tuning and Stability, Evaluation, Ablation and Error Analysis, Engineering Systems and Toolchains, Deployment, Performance and Operations, Scenario Adaptation and Product Loop, Security, Robustness and Compliance, Principle Understanding and Practical Application.

- **Module 6.1**: RAG: Splitting, Embedding, Recall, Hybrid Retrieval, Re-ranking, Referencing, Permissions, and Knowledge Updates.
- **Module 6.2**: Function Calling, Tool Use, MCP/API, Code Execution, Browser/Database Tools, and Sandboxes.
- **Module 6.3**: ReAct, Plan-and-Execute, Reflection, Search, Task Decomposition, State Machines, and Workflow Orchestration.
- **Module 6.4**: Short-term/Long-term/Episodic/Semantic Memory, Cross-session Memory, Retrieval, Compression, Decay, and Privacy.
- **Module 6.5**: Multi-Agent, Role Collaboration, Communication Protocols, Conflicts, Shared State, and Observability.
- **Module 6.6**: Agentic RL, Long-horizon Rollout, Asynchronous Environments, Trajectory Optimization, Agent World Model.
- **Module 6.7**: Harness Engineering, Failure Recovery, Idempotence, Cost, Latency, Security, and Long-term Benchmarking.

### Practical Tasks

1. Implement a hybrid retrieval RAG with references, evaluate recall, re-ranking, answer factuality, and permission leakage.
2. Build an agent that can call code, search, and database tools, add timeouts, retries, and execution auditing.
3. Design a cross-session memory experiment, compare summarization, vector retrieval, structured memory, and forgetting strategies.
4. Complete a 20-step or more task benchmark, statistics on success rate, error propagation, cost, and recovery rate.

### Deliverables

- RAG System
- Long-term Agent
- Trajectory and Failure Classification Report

### Acceptance Criteria

- Retrieval, inference, tool, memory, and environment errors can be independently located.
- Agent outputs can be traced to evidence, tool calls, and state changes.
- Long-term task improvements are based on repeatable benchmarks, not demonstration cases.

### Technical Keyword Index

- `Agent`, `Agent World Model`, `Agent World Model (AWM) / Synthetic Environments`, `Agent-RL`, `Agent-to-Agent`, `AgentBench`, `Agentic RL`, `Agentic RL / Tool-augmented RL / Long-horizon RL`
- `Agentic-RL`, `AgenticLLM`, `AgentOS`, `Agents`, `AgentScope`, `AI-Agent`, `AIagents`, `AIGuard`
- `APP`, `arXiv`, `AutoGen`, `AutoGPT`, `B2B`, `Chain-of-Thought`, `chatBI`, `Coevolving World Model`
- `Connector`, `Continual Learning`, `CrewAI`, `CRM`, `crop_video`, `Cross-session Memory`, `Cross-session Memory / Behavioral State Decay Mitigation`, `DataEngineer`
- `DE`, `DeepReaserch`, `Dynamic Preference Modeling / Personalization`, `Episodic-Semantic Memory`, `Fact-Checking`, `FRIDAY`, `FunctionCalls`, `GB10`
- `GUI`, `Hierarchical Agentic RL`, `Hierarchical Agentic RL / Multi-Agent RL`, `Hierarchical Long-Term Memory`, `Hierarchical Long-Term Memory / Episodic-Semantic Memory`, `IDE`, `LangChain`, `LangGraph`
- `Lifelong Learning`, `Lifelong Learning / Continual Learning`, `LlamaIndex`, `LLM-as-a-Judge`, `long-horizon`, `Long-horizon Planning`, `Long-horizon Planning / Strategic Tool Utilization`, `Long-horizon RL`
- `Long-term Memory Modeling`, `MaaS`, `MCP`, `Memory`, `Multi-Agent`, `Multi-Agent RL`, `MultiAgent`, `o3`
- `OpenClaw`, `OS`, `Persistent Memory`, `Persistent Memory / Long-term Memory Modeling`, `Personalization`, `planning`, `Pre-trained`, `Proactive Memory Agent`
- `PydanticAI`, `QA`, `R1`, `Scalable Agentic Rollouts`, `Self-Evolution`, `Self-Evolving Agents`, `Self-Instruct`, `Self-Play / Self-Improvement loops / Self-Evolving Agents`
- `SKILL`, `Stateful Agents`, `Stateful Agents / Proactive Memory Agent`, `Strategic Tool Utilization`, `Tool-augmented RL`, `Tool-use`, `ToT`, `UGC+`
- `workflow`, `XZ0000602`, `zoom-in`, `多智能体`, `工具调用`, `智能体`, `长期记忆`

## Stage 7: Multimodal, Vision-Language, Speech, Video, and Embodied Models

> Recommended Pace: 7-12 weeks. Capability Modules: 7.

### Learning Objectives

Master the representation, alignment, generation, and unified modeling of images, videos, speech, text, and actions.

### Required Content

> Capability Loop: Principle Research and Replication, Data Construction and Governance, Algorithm Modeling and Implementation, Training Tuning and Stability, Evaluation, Ablation and Error Analysis, Engineering Systems and Toolchains, Deployment, Performance and Operations, Scenario Adaptation and Product Loop, Security, Robustness and Compliance, Principle Understanding and Practical Application.

- **Module 7.1**: Visual Encoders, CLIP, ViT, Projection Layers, Cross-Attention, Q-Former, and Multimodal Tokens.
- **Module 7.2**: Image/Video Understanding, OCR, Detection, Segmentation, Grounding, Spatiotemporal Modeling, and Open Vocabulary Perception.
- **Module 7.3**: ASR, TTS, Audio Encoding, Speech Dialog, Speaker Identification, and Audio-Video Synchronization.
- **Module 7.4**: VLM Instruction Fine-tuning, Multimodal Pre-training, Data Mixing, Alignment, Hallucination, and Fine-grained Evaluation.
- **Module 7.5**: Text-to-Image/Video Generation, Diffusion/Flow, Controllable Generation, Editing, Consistency, and Generation Evaluation.
- **Module 7.6**: VLA, World Model, Behavior Prediction, Action Generation, Robot Learning, and Autonomous Driving Multimodal.
- **Module 7.7**: Input Pipelines for Multimodal Deployment, VRAM, Latency, Frame Rate, Resolution, and Edge Constraints.
### Practical Tasks

1. Fine-tune an open-source VLM, establish categories for visual omission, text misunderstanding, temporal errors, and hallucination.
2. Complete joint tasks involving at least two modalities (image, video, audio) and compare them with single-modality baselines.
3. Implement a small-scale controllable generation or editing project, and evaluate its quality, consistency, controllability, and safety.
4. Choose a direction from VLA, autonomous driving, or embodied systems, and complete a minimal project from data to closed-loop evaluation.

### Deliverables

- Multimodal fine-tuning project
- Generative model project
- Modality error analysis

### Acceptance Criteria

- Able to explain the choices of encoding, alignment, fusion, and decoding for different modalities.
- Evaluation covers perception, understanding, inference, generation, temporality, and safety.
- Able to attribute multimodal failures to data, encoder, alignment, language model, or decoder.

### Technical Keyword Index

- `A2A`, `ActionInsight`, `AdaRound`, `Agent+`, `AI4SE`, `AIGC`, `AIOps`, `API`
- `asr`, `BEV`, `BLIP`, `CapCut`, `Claude3.5Sonnet`, `CLE`, `CLIP`, `CNC`
- `Co-pilot`, `CoTraining`, `CPT`, `DALL-E`, `DataLoader`, `DAU`, `DETR`, `DiffusionModels`
- `DINO`, `DM`, `dots.mocr`, `dots.mocr-svg`, `dots.ocr`, `DVR`, `Few-shot`, `FlexRound`
- `FLUX`, `FM`, `FP`, `GAN`, `GenAI`, `GenFlare`, `GenX`, `GNSS`
- `GOD`, `GPT-4o`, `GPT4V`, `Grounding`, `HDR`, `HyperOS`, `i2i`, `IC`
- `ID`, `Image2Code`, `IMU`, `INT`, `JSON`, `k+star`, `LBS`, `LiDAR`
- `LLaVA`, `LLM+Recsys`, `llm4rec`, `LLMOps`, `LLMs`, `LMM`, `MindSpeed`, `MindSpeed-MM`
- `ML`, `MLLM`, `MLOps`, `MMBench`, `MR`, `Multimodal Pre-training`, `NCNN`, `OmniGuard`
- `OneRec`, `OneSearch`, `OpenCompass`, `OpenVLA`, `OPPO`, `Outcome Supervision`, `PDF`, `PGC`
- `POC`, `POI`, `Post-Train`, `Pre-train`, `PrefixQuant`, `Process Supervision`, `Process Supervision / Outcome Supervision`, `PSIG`
- `Qwen-Audio`, `Qwen-Coder`, `Qwen-Image`, `Qwen-Omni`, `Qwen-VL`, `QwenVL`, `RFT`, `RKNN`
- `ROI`, `ROL`, `RPM`, `RQ-VAE`, `RTK`, `RTL`, `ScalingUp`, `SenseNova`
- `SOP`, `SOTA`, `SpeechLLM`, `SpinQuant`, `SVA`, `TA`, `tts`, `UI`
- `UID`, `Video-LLaMA`, `VL`, `vla`, `vlm`, `VLMs`, `VP`, `VQ-VAE`
- `VQA`, `WAN`, `Wav2Vec2`, `WLM`, `world model`, `XR`, `YOLO`, `YOLOX`
- `Z-Image`, `ZeRO`, `multimodal`, `generative AI`, `vision-language`, `video editing`

## Stage 8: Evaluation, Benchmarking, Experimental Engineering, and Causal Analysis

> Recommended Pace: 4-7 weeks and ongoing. Competency Modules: 7.

### Learning Objectives

Establish a credible, reproducible, and iterative offline and online evaluation system.

### Required Content

> Competency Loop: Principle Research and Replication, Data Construction and Governance, Algorithm Modeling and Implementation, Training Tuning and Stability, Evaluation, Ablation and Error Analysis, Engineering Systems and Toolchains, Deployment, Performance and Operations, Scenario Adaptation and Product Loop, Safety, Robustness, and Compliance, Principle Understanding and Practical Application.

- **Module 8.1**: Competency Matrix, Benchmark Design, Data Pollution, Difficulty Stratification, Slicing, and Gold Sets.
- **Module 8.2**: Accuracy, F1, NDCG, BLEU/ROUGE, Perplexity, Calibration, Robustness, and Task Success Rate.
- **Module 8.3**: LLM-as-Judge, Pairwise/Rubric, Position Bias, Coherence, Calibration, and Human Review.
- **Module 8.4**: Human Evaluation, Preference Collection, Consistency, Annotation Standards, and Quality Control.
- **Module 8.5**: A/B Testing, Online Metrics, Guardrail Metrics, Variance Reduction, Sequential Testing, and Uplift.
- **Module 8.6**: Experiment Management, Ablation, Regression, Significance, Error Classification, Bad Case, and Root Cause Analysis.
- **Module 8.7**: Agent/Long-term/Multimodal/Safety Evaluation, and Joint Evaluation of Performance, Cost, and Latency.

### Practical Tasks

1. Establish a stratified evaluation set, automatic evaluation, human review, and regression gate for existing projects.
2. Compare at least two Judge strategies and analyze bias and confidence using human labels.
3. Design an A/B or offline counterfactual experiment, provide effect size, intervals, and go-live decisions.
4. Establish a bad case database, attribute errors, and integrate corrective actions into the next round of training.

### Deliverables

- Evaluation Framework
- Benchmark Data Card
- Experiment and Regression Report

### Acceptance Criteria

- Metrics align with real objectives, slicing results and uncertainties are transparent.
- Conclusions can withstand repeated experiments, statistical tests, and human audits.
- Each model iteration includes capability, safety, performance, and cost regression.

### Technical Keyword Index

- `a/b`, `A/B Testing`, `A/B Testing / Online Experimentation / Uplift Modeling`, `AED`, `Agentic Benchmark`, `Agentic Benchmark / Long-horizon Benchmark`, `ATH`, `Automated Evaluation Framework`
- `Automated Judging Pipeline`, `BadCase`, `benchmark`, `ChatSVA`, `CNN`, `DMC`, `ECU`, `ELO`
- `Framework`, `GAIA`, `GenBen`, `GSB`, `Human Evaluation`, `Human Evaluation / Preference Collection Pipeline`, `learning-based`, `LLM-as-Judge`
- `LLM-as-Judge / Automated Judging Pipeline`, `Long-Context Evaluation`, `Long-horizon Benchmark`, `MMLU`, `MOS`, `Online Experimentation`, `Online Experimentation & Iteration`, `PRD`
- `Process vs Outcome Evaluation`, `QPS`, `RNN`, `RT`, `RTL-LLM`, `RTLCoder`, `Seed3D`, `Self-Correction`
- `SigLIP`, `TPOT`, `TTFT`, `Uplift Modeling`, `VeriCoder`, `Verifiable Rewards Evaluation`, `VerilogEval`, `VeriRL`
- `ablation experiment`, `evaluation`
## Stage 9: AI Safety, Red Teaming, Robustness, Factualness, and Privacy

> Recommended Pace: 4-8 weeks and ongoing. Competency Modules: 7.

### Learning Objectives

Transform safety from pre-launch checks into a full-chain capability covering data, training, evaluation, and service.

### Required Content

> Competency Loop: Principle Research and Replication, Data Construction and Governance, Algorithm Modeling and Implementation, Training Tuning and Stability, Evaluation, Ablation and Error Analysis, Engineering Systems and Toolchains, Deployment, Performance and Operations, Scenario Adaptation and Product Loop, Safety, Robustness, and Compliance.

- **Module 9.1**: Safety/Value Alignment, Policy Constraints, Refusal Boundaries, Constitutional AI, and Safety Data.
- **Module 9.2**: Jailbreak, Prompt Injection, Unauthorized Tool Invocation, Data Leakage, and Indirect Injection.
- **Module 9.3**: Automated Red Teaming, Attack Generation, Adversarial Examples, Risk Classification, Severity, and Fix Verification.
- **Module 9.4**: Hallucination, Factualness, Citation, Calibration, Uncertainty, Knowledge Timeliness, and Grounded Generation.
- **Module 9.5**: Reward Hacking, Deception, Backdoors, Model Theft, Poisoning, Membership Inference, and Privacy.
- **Module 9.6**: Representation Engineering, Circuit Breakers, Robust Training, and Monitoring Alerts.
- **Module 9.7**: Domain-specific Safety Constraints in Content, Finance, Risk Control, Healthcare, Driving, and Agent Execution.

### Practical Tasks

1. Establish a threat model for RAG/Agent systems, covering injection, unauthorized access, leakage, and dangerous execution.
2. Build an automated red teaming set, recording attack success rates, false rejection rates, fix rates, and capability loss.
3. Implement factualness and citation evaluation, comparing retrieval, training, and decoding layer fixes.
4. Add least privilege, confirmation, sandboxing, auditing, and rollback for tool invocations.

### Deliverables

- Threat Model
- Red Teaming and Security Evaluation Set
- Fix and Regression Report

### Acceptance Criteria

- Risks are clearly defined with assets, attack surfaces, severity, detection, and mitigation measures.
- Security improvements do not come at the cost of unexplained capability loss.
- Deployed systems have continuous monitoring, incident review, and rapid rollback capabilities.

### Technical Keyword Index

- `AI Safety via Debate`、`AI Safety via Debate / Debate-style Oversight`、`Automated Red Teaming`、`Automated Red Teaming / Red-teaming Automation`、`CBG`、`Circuit Breakers`、`Circuit Breakers / Representation Engineering for Safety`、`Constitutional AI`
- `Constitutional AI / Self-Critique / Self-Alignment`、`Constitutional Constraints`、`Deceptive Behavior Mitigation`、`Factuality Alignment`、`Hallucination Mitigation`、`Hallucination Mitigation / Factuality Alignment`、`Jailbreak Defense`、`Jailbreak Defense / Adversarial Robustness`
- `Representation Engineering for Safety`、`Reward Hacking Prevention`、`Reward Hacking Prevention / Deceptive Behavior Mitigation`、`Safety Alignment`、`Safety Alignment / Value Alignment`、`Factualness`、`Safety Alignment`、`Adversarial Robustness`
- `Hallucination`、`Red Teaming`、`Jailbreak`、`Jailbreak Defense`、`Robustness`

## Stage 10: Distributed Training, Training Platforms, and AI Infrastructure

> Recommended Pace: 5-9 weeks. Competency Modules: 7.

### Learning Objectives

Stably scale models to multi-GPU, multi-machine, and large-scale training platforms, and identify performance and reliability bottlenecks.

### Required Content

> Competency Loop: Principle Research and Replication, Data Construction and Governance, Algorithm Modeling and Implementation, Training Tuning and Stability, Evaluation, Ablation and Error Analysis, Engineering Systems and Toolchains, Deployment, Performance and Operations, Scenario Adaptation and Product Loop, Principle Understanding and Practical Application.

- **Module 10.1**: DDP, ZeRO, FSDP, Tensor/Pipeline/Sequence/Expert Parallel, and 3D Parallelism.
- **Module 10.2**: DeepSpeed, Megatron-LM, Colossal-AI, verl, OpenRLHF, TRL, and Ray.
- **Module 10.3**: NCCL, Topology, Communication, Overlap, Sharding, Checkpoint, Recovery, and Fault Tolerance.
- **Module 10.4**: BF16/FP16/FP8, Gradient/Activation Checkpointing, FlashAttention, and Memory Estimation.
- **Module 10.5**: Data Loading, Sample Packing, Dynamic Batching, Throughput, MFU, Stragglers, and Long-tail Tasks.
- **Module 10.6**: Kubernetes, Queues, Resource Scheduling, Elasticity, Priority, Observability, and Cost Governance.
- **Module 10.7**: Asynchronous Rollout, Environment Isolation, Preference Data Pipelines, and Post-training Infrastructure.

### Practical Tasks

1. Migrate single-GPU training to DDP/FSDP/DeepSpeed, layer-by-layer recording throughput, VRAM usage, and communication.
2. Complete a fault injection test: automatic recovery after process, node, storage, or network failure.
3. Implement a training task scheduling and monitoring dashboard, tracking GPU utilization, queueing, and failure causes.
4. Set up a small asynchronous rollout or preference training pipeline, analyze producer-consumer bottlenecks.

### Deliverables

- Multi-GPU Training Plan
- Profiling Report
- Fault Tolerance and Scheduling Experiments

### Acceptance Criteria

- Ability to estimate VRAM and communication for different models, sequences, and parallel strategies.
- Ability to identify bottlenecks in computation, communication, I/O, data, scheduling, and stragglers.
- Training is recoverable, observable, reproducible, and has clear cost metrics.

### Technical Keyword Index

- `3D Parallelism`、`3D Parallelism / Activation Checkpointing`、`3D Parallelism / Pipeline Parallelism / Tensor Parallelism`、`A100`、`Activation Checkpointing`、`Activation Checkpointing / Gradient Checkpointing`、`ADAS`、`AI-infra`
- `Asynchronous Rollout Infrastructure`、`B+`、`BF16`、`Checkpoint`、`Colossal-AI`、`ColossalAI`、`CPUGPU`、`DDP`
- `deepspeed`、`DeepSpeed ZeRO`、`DeepSpeed ZeRO / FSDP / Megatron-DeepSpeed`、`FlashAttention`、`FlashAttention / Ring Attention / FlashAttention-2/3`、`FlashAttention for Long Context`、`FlashAttention-2/3`、`FP8`
- `FSDP`、`GLM`、`GPU`、`GPU+CPU`、`Gradient Checkpointing`、`HPC`、`HugeCTR`、`Kernel`
- `Kubernetes for Distributed Training`、`megatron`、`Megatron-DeepSpeed`、`Megatron-LM`、`Mixed Precision Training (BF16 / FP8)`、`MPI`、`oneDNN`、`PC`
- `Pipeline Parallelism`、`Ray`、`Ray / Kubernetes for Distributed Training`、`Ring Attention / FlashAttention for Long Context`、`SGLang`、`Tensor Parallelism`、`TileLang`、`UCX`
- `XZ0000582`、`ZeRO-1`、`Zero-Shot`、`Distributed Systems`、`Distributed Training`、`Heterogeneous Clusters`、`Tensor Parallelism`、`Data Parallelism`
- `Model Parallelism`、`Pipeline Parallelism`
## Stage 11: Inference, Serving, Compression, and Performance Optimization

> Recommended Pace: 5-8 weeks. Capability Modules: 7.

### Learning Objectives

Make quantifiable trade-offs between accuracy, latency, throughput, memory usage, cost, and reliability.

### Required Content

> Capability Loop: Principle Research and Reproduction, Data Construction and Governance, Algorithm Modeling and Implementation, Training Tuning and Stability, Evaluation, Ablation and Error Analysis, Engineering System and Toolchain, Deployment, Performance and Operations, Scenario Adaptation and Product Loop, Principle Understanding and Practical Application.

- **Module 11.1**: Prefill/Decode, KV Cache, PagedAttention, Continuous Batching, and Scheduling.
- **Module 11.2**: vLLM, TensorRT-LLM, TGI, Triton, ONNX Runtime, llama.cpp, and Service Frameworks.
- **Module 11.3**: INT4/INT8/FP8, GPTQ/AWQ, Quantization Awareness, Distillation, Pruning, and Sparsification.
- **Module 11.4**: Speculative Decoding, Parallel Decoding, Prefix Cache, Long Context, and Multi-LoRA Serving.
- **Module 11.5**: CUDA/Triton Kernel, Operator Fusion, Memory Bandwidth, CPU/GPU Collaboration, and Hardware-aware Optimization.
- **Module 11.6**: Online Batching, Rate Limiting, Circuit Breaking, Degradation, Gradual Rollout, Elasticity, SLA, and Multi-tenancy.
- **Module 11.7**: Quality Regression, Monitoring, Drift, Cost, Capacity Planning, and Edge Deployment.

### Practical Tasks

1. Deploy a model using vLLM/TensorRT-LLM, measure TTFT, TPOT, throughput, memory usage, and cost.
2. Complete two quantization or distillation schemes, compare sub-task accuracy and hardware benefits.
3. Design capacity and degradation strategies for long context, high concurrency, and burst traffic.
4. Optimize a CUDA/Triton or data preprocessing hotspot, provide profiler evidence.

### Deliverables

- Inference Service
- Performance Baseline
- Compression and Capacity Planning Report

### Acceptance Criteria

- Performance conclusions cover different batch sizes, sequence lengths, concurrency levels, and hardware.
- Post-compression capabilities, security, and long-tail tasks have been regressed.
- The system meets clear SLA and can explain bottlenecks and scaling strategies.

### Technical Keyword Index

- `AMP`, `AutoResearch`, `AWQ`, `AWS`, `Continuous Batching`, `CPU`, `Distillation`, `FP16`
- `GCP`, `GMV`, `GPTQ`, `Hardware-aware Optimization`, `Inference Optimization`, `Inference Optimization / Serving Infrastructure`, `Iterated Distillation and Amplification`, `Iterated Distillation and Amplification（IDA）`
- `KV Cache Optimization`, `KV Cache Optimization / PagedAttention / Continuous Batching`, `LVM`, `MNN`, `Model Compression`, `PagedAttention`, `Privacy-Preserving`, `PTQ`
- `QAT`, `QNX`, `Quantization`, `Quantization（INT4 / INT8 / FP8 / GPTQ / AWQ）`, `RTC`, `Serving`, `Serving Infrastructure`, `SLA`
- `Speculative Decoding`, `Speculative Decoding / Model Compression / Distillation`, `tensorrt`, `TensorRT-LLM`, `test-time`, `TGI`, `ToB`, `TPU`
- `Triton Inference Server`, `TVM`, `vLLM`, `vLLM / TensorRT-LLM / TGI / Triton Inference Server`, `WebSocket`, `X-Learner`, `Pruning`, `Inference Optimization`
- `Inference Acceleration`, `Inference Engine`, `Model Compression`, `Model Distillation`, `Model Quantization`, `Distillation`, `Quantization`

## Stage 12: Vertical Algorithm Branches and Business Modeling

> Recommended Pace: Choose 1-2 directions, each 6-10 weeks. Capability Modules: 8.

### Learning Objectives

Transform the capabilities of general models into domain-specific problem definitions, data, metrics, constraints, and online benefits.

### Required Content

> Capability Loop: Principle Research and Reproduction, Data Construction and Governance, Algorithm Modeling and Implementation, Training Tuning and Stability, Evaluation, Ablation and Error Analysis, Engineering System and Toolchain, Deployment, Performance and Operations, Scenario Adaptation and Product Loop, Security, Robustness, and Compliance, Principle Understanding and Practical Application.

- **Module 12.1**: NLP: Classification, Extraction, Retrieval, Question Answering, Translation, Text Generation, Knowledge Graphs, and Multilingual.
- **Module 12.2**: CV/AIGC: Detection, Segmentation, OCR, 3D, Image/Video Understanding, Generation, Editing, and Quality Evaluation.
- **Module 12.3**: Speech: ASR, TTS, Acoustic/Language Models, End-to-End, Multilingual, Dialogue, and Real-time Streaming.
- **Module 12.4**: Search/Recommendation/Advertising: Recall, Ranking, Re-ranking, CTR/CVR, Sequence Modeling, Generative Recommendation, and Causality.
- **Module 12.5**: Graph Learning, Time Series Prediction, Anomaly Detection, Anti-fraud, Financial Modeling, and Data Mining.
- **Module 12.6**: Operations Research Optimization: Planning, Scheduling, Combinatorial Optimization, Heuristics, Integer Programming, and Learning-enhanced Optimization.
- **Module 12.7**: Autonomous Driving/Robotics: Perception, Prediction, Planning, Control, VLA, World Models, and Closed-loop Safety.
- **Module 12.8**: Business Abstraction, Objective Function, Proxy Metrics, Constraints, Cold Start, Feedback Loop, and Research-to-Production.

### Practical Tasks

1. Choose a direction and establish three-layer baselines: traditional algorithms, deep models, and foundational models.
2. Derive training objectives and evaluation metrics from business goals, analyze the deviation between proxy metrics and real value.
3. Connect offline data, training, evaluation, online service, monitoring, and feedback loop.
4. Conduct cross-domain, cold start, long-tail, distribution drift, and cost constraint experiments.

### Deliverables

- Domain-specific End-to-End Project
- Business Metrics Tree
- Online Implementation and Iteration Plan

### Acceptance Criteria

- Ability to convert vague requirements into verifiable algorithmic problems and constraints.
- Results are better than simple baselines, and explain the differences between offline and online performance.
- The solution includes data, algorithms, systems, evaluation, security, and cost.

### Technical Keyword Index

- `AF`, `AIMET`, `APA`, `AR`, `AUDIO`, `AVP`, `catboost`, `CTR`
- `cv`, `cvpr`, `CVPR2023`, `CVR`, `DGS`, `e.g`, `eccv`, `ECCV2022`
- `emnlp`, `ETL`, `G2O`, `GPT4`, `GroundingDINO`, `GTSAM`, `HPA`, `ICBU`
- `iccv`, `ICLR2020`, `ICSE`, `isaac`, `LI-SLAM`, `lightgbm`, `LTR`, `MPC`
- `mujoco`, `NeRF`, `nlp`, `o1`, `OMPL`, `OpenAI`, `OWL-ViT`, `PaLM`
- `peer-reviewed`, `Perception-to-Control`, `re-caption`, `ros`, `ROS2`, `S-curve`, `SDK`, `SE`
- `slam`, `UniAD`, `VI-SLAM`, `VIO`, `VL-BERT`, `xgboost`, `Anti-fraud`, `Recall`
- `Advertising Algorithms`, `Anomaly Detection`, `Ranking Algorithms`, `Recommendation Systems`, `Search Algorithms`, `Knowledge Graphs`, `Coarse Ranking`, `Fine Ranking`
- `Autonomous Driving`, `Natural Language Processing`, `Computer Vision`, `Text-to-Speech`, `Speech Recognition`, `Resource Scheduling`, `Trajectory Planning`, `Motion Planning`
- `Operations Research Optimization`, `Re-ranking`, `Risk Control`
## Stage 13: Paper Replication, Research Methods, Product Implementation, and Portfolio

> Recommended Pace: Throughout the entire process, concentrated organization for 4-6 weeks. Skill Modules: 7.

### Learning Objectives

Transform learning into verifiable evidence of research, engineering, and business capabilities.

### Essential Content

> Capability Loop: Principle Research and Replication, Data Construction and Governance, Algorithm Modeling and Implementation, Training Tuning and Stability, Evaluation, Ablation and Error Analysis, Engineering Systems and Toolchains, Deployment, Performance and Operations, Scenario Adaptation and Product Closure, Security, Robustness and Compliance, Principle Understanding and Practical Application.

- **Module 13.1**: Paper Search, Problem Definition, Hypotheses, Related Work, Replication, Baselines, Fair Comparison, and Ablation.
- **Module 13.2**: Directional Reading from ICLR, NeurIPS, ICML, ACL, EMNLP, CVPR, KDD, SIGIR, etc.
- **Module 13.3**: Experiment Design, Statistics, Negative Results, Error Analysis, Reproducibility, Code Quality, and Data Cards.
- **Module 13.4**: Open-source Collaboration, Issues/PRs, Code Review, Licenses, Model Cards, Technical Reports, and Presentations.
- **Module 13.5**: System Design, Technical Roadmap, Cross-team Interfaces, Milestones, Risks, Costs, and Iteration Priorities.
- **Module 13.6**: Research-to-Production, User Feedback, Online Experiments, Product Research Collaboration, and Technical Impact.
- **Module 13.7**: Interview Expression: Problems, Choices, Implementation, Metrics, Failures, Fixes, Contributions, and Boundaries.

### Practical Tasks

1. Fully replicate a paper, fill in unreported details, and perform at least three ablations.
2. Submit mergeable contributions to real open-source projects, leaving design, testing, and review records.
3. Integrate previous projects into a flagship project, providing training, evaluation, deployment, and demonstration.
4. Write a one-page technical decision record and a post-mortem for each project.

### Deliverables

- Paper Replication Repository
- Open-source Contributions
- Flagship Project
- Technical Reports and Portfolio

### Acceptance Criteria

- Third parties can reproduce core results according to the documentation and understand your contributions.
- You can explain why you chose a certain technology, what the alternatives were, and where the failures occurred.
- The portfolio simultaneously demonstrates research depth, engineering quality, and practical effectiveness.

### Technical Keyword Index

- `aaai`, `acl`, `ACLNeUrIPS`, `ACM`, `ACM-ICPC`, `ACMICPC`, `across tasks/domains`, `Advantage Normalization`
- `Advantage Normalization（across tasks/domains）`, `Adversarial Robustness`, `AGI`, `AI`, `ASE`, `ASI`, `ASi8`, `ASPLOS`
- `ASRU`, `Asynchronous RL Training`, `Asynchronous RL Training / Isolated Environment Execution`, `AWM`, `Axolotl`, `Behavioral State Decay Mitigation`, `BPE`, `BU`
- `Byte-level`, `ByteDance RL Framework`, `CCF`, `CCF-A`, `CCS`, `ChatGLM`, `CIKM`, `Cold Start`
- `coling`, `Compute-Optimal Training`, `Context Window Extension`, `CORL`, `Cross-functional Collaboration`, `CT`, `DeepSeek`, `DL`
- `DoRA`, `DROID-SLAM`, `EDA`, `elasticsearch`, `Execution-Grounded Credit Assignment`, `Expert Specialization`, `Expert Specialization / Load Balancing`, `faiss`
- `Fast-LIVO`, `flink`, `FSE`, `Group Relative Advantage Estimation`, `grpc`, `GS-Cacl`, `H5`, `hadoop`
- `HIL`, `Human-AI Hybrid Feedback`, `Human-AI Hybrid Feedback / Real-user Feedback Loop`, `ICASSP`, `ICDE`, `iclr`, `icml`, `ICRA`
- `IDA`, `ijcai`, `IJCV`, `IJRR`, `iLAM`, `Instruction Tuning`, `INT4`, `INT8`
- `interspeech`, `IOI`, `iOS`, `IR`, `IROS`, `Isolated Environment Execution`, `JD`, `kdd`
- `KDDCup`, `Learning Rate Schedule`, `llm`, `Load Balancing`, `LQR`, `LSH`, `MFU`, `MICCAI`
- `milvus`, `Mixed Precision Training`, `MLSys`, `MM`, `MRI`, `Multi-turn Trajectory Optimization`, `naacl`, `nccl`
- `neurips`, `NeurLPS`, `NeurPS`, `Next-Token`, `Next-Token Prediction`, `NFV`, `NIPS`, `NOI`
- `NPC`, `NV`, `OCC`, `ocr`, `On-device`, `onnx`, `onnxruntime`, `OOD`
- `opencl`, `openvino`, `ORB-SLAM`, `ORM`, `P-Tuning`, `PDAF`, `PID`, `PM`
- `PMO`, `ppo`, `Prefix Tuning`, `PRM`, `Product-Research co-design`, `Prompt Tuning`, `Prompt Tuning v2`, `rag`
- `RAL`, `Real-user Feedback Loop`, `RECSYS`, `Red-teaming Automation`, `redis`, `RepE`, `Research-to-Production Pipeline`, `RiskPO`
- `RL Stage`, `RLVF`, `RM`, `RoboBrain`, `RRM`, `RSI`, `SAC`, `SAFe`
- `SDN`, `Self-Critique`, `SentencePiece`, `SIGGRAPH`, `sigir`, `SIGKDD`, `SIL`, `Slam-Former`
- `spark`, `SplatFusion`, `TASLP`, `TIP`, `TMM`, `Token-level MDP`, `Token-level MDP / Execution-Grounded Credit Assignment`, `TOP`
- `TorchTitan`, `TPAMI`, `TPM`, `TRL`, `TRO`, `USENIX`, `Verifiable Feedback`, `verl`
- `vibe coding`, `VINS`, `WSDM`, `www`, `context window`, `patent`, `expert mixture`, `business modeling`
- `personalization`, `human training team`, `function calls`, `explainability`, `verifiable rewards`, `post-production`, `benchmarking`, `workflow`
- `open-source projects`, `reinforcement learning`, `technical solutions`, `continual learning`, `operating systems`, `retrieval-augmented`, `mixed precision`, `remixing`
- `user behavior`, `sparsification`, `sparse activation`, `algorithm competitions`, `algorithm implementation`, `lifelong learning`, `compiler principles`, `papers`
- `load balancing`, `long text`, `long time series`, `audio processing`, `top conferences`, `top journals`, `high-performance computing`