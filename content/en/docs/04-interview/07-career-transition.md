---
type: Career Guide
status: Published
level: Beginner
topic:
  - Interview & Job Search
---
## 0. Job Type Selection Guide⭐ (Must Read)

### Core Insight: Two Main Tracks for LLM Positions

**Key Question: How to divide algorithm and development roles?**

In the LLM era, the core job division is: **LLM Algorithm Engineer vs LLM Development Engineer**

```
┌─────────────────────────────────────────────────────────────┐
│                    LLM Algorithm Engineer 🔬                          │
│  Core: Algorithm innovation, paper publication, experimental research  │
│  Output: Papers, patents, algorithm libraries, open-source contributions│
└─────────────────────────────────────────────────────────────┘
                              ↕️
┌─────────────────────────────────────────────────────────────┐
│                    LLM Development Engineer 🛠️                          │
│  Core: System building, business implementation, performance optimization│
│  Output: Production systems, business metrics, user satisfaction          │
└─────────────────────────────────────────────────────────────┘
```

**Note:** The two tracks are not mutually exclusive but intersect! Excellent engineers often possess skills from both.

---

## 1. Detailed Explanation of the Two Main Tracks

### 🔬 **Track 1: LLM Algorithm Engineer**

**Core Definition:** Focuses on algorithm innovation and technical breakthroughs, pushing the boundaries of technology

**Judgment Criteria (Meet 2 or more):**
- ✅ Daily Work: Reading papers, conducting experiments, writing papers
- ✅ Core Output: Paper publication, algorithm libraries, patents
- ✅ Technical Characteristics: Deep research in a specific area
- ✅ Evaluation Criteria: Algorithm performance improvement, innovativeness

**Typical Work Scenario:**
```
Morning: Reading the latest papers (AAAI/NeurIPS/EMNLP)
Afternoon: Designing new algorithms, implementing prototypes
Evening: Running experiments, comparing baselines, conducting ablation studies
Night: Analyzing results, optimizing algorithms, preparing papers
```

**Job Quantity:** ⭐⭐⭐ Moderate (Major companies + leading startups)

---

### 🛠️ **Track 2: LLM Development Engineer**

**Core Definition:** Focuses on system implementation and business value, using technology to solve practical problems

**Judgment Criteria (Meet 2 or more):**
- ✅ Daily Work: Writing code, optimizing systems, interfacing with business
- ✅ Core Output: Production systems, business metrics, user feedback
- ✅ Technical Characteristics: Integration of multiple technology stacks, end-to-end delivery
- ✅ Evaluation Criteria: System stability, performance metrics, user satisfaction

**Typical Work Scenario:**
```
Morning: Stand-up meetings, requirement reviews, technical solution discussions
Afternoon: Coding development, integrating third-party components
Evening: Performance optimization, issue troubleshooting, code reviews
Night: Monitoring alerts, system maintenance, documentation writing
```

**Job Quantity:** ⭐⭐⭐⭐⭐ Most! (All AI companies need)

---

## 2. Technical Direction Subdivisions

### 🔬 **Algorithm Track: Subdivisions by Technical Direction**

#### 1️⃣ Model Algorithm Engineer

**Technical Directions:**
- **Reasoning Algorithms**: Long COT, tool invocation RL, reasoning capability optimization
- **Alignment Algorithms**: RLHF, DPO, Constitutional AI
- **Model Architecture**: MoE, long text modeling, attention mechanism improvements
- **Pre-training**: Data ratio, loss function, training stability

**✅ Project Example:**
```
【Long COT Reasoning Algorithm Optimization】
- Problem: Traditional COT has only 68% accuracy in complex reasoning tasks
- Method: Propose a hierarchical reasoning strategy, combining reinforcement learning to optimize reasoning paths
- Experiment: Compare with 5 baselines on a math reasoning dataset, accuracy improved by 15%
- Output: Paper submitted to NeurIPS, code open-sourced with 400+ stars
```

**Corresponding Section in This Article:** Reasoning

**Job Quantity:** ⭐⭐ Few (Primarily in major company research institutes)

---

#### 2️⃣ Context Engineering Algorithm Engineer ⭐⭐⭐ **(Popular!)**

**Technical Directions:**

**A. RAG Algorithm Direction:**
- GraphRAG algorithm optimization, Agentic RAG strategy design
- Reranker model training, retrieval recall optimization
- Multimodal RAG fusion algorithms
- Agent Memory mechanism design, memory compression algorithms

**B. Agent Algorithm Direction:**
- Planning algorithm optimization (ReAct improvements, Tree-of-Thought)
- Multi-Agent collaboration strategies, communication protocol design
- Agent + RL: Reward model design, strategy optimization

**C. Multimodal Algorithm Direction:**
- Cross-modal alignment algorithms (CLIP improvements, contrastive learning)
- Multimodal fusion strategies (Attention mechanism design)
- Multimodal pre-training (Data ratio, loss function)

**Core Insight:** RAG, Agent, and multimodal algorithms are essentially about "how to provide better context to the model"

**✅ Project Example:**
```
【GraphRAG Retrieval Algorithm Optimization】
- Problem: Low recall rate (62%) in multi-hop reasoning scenarios
- Method: Design a subgraph sampling strategy based on reinforcement learning, optimize path ranking
- Experiment: F1 score improved by 12% on the KGQA dataset, ablation study confirms RL contribution of 8%
- Output: Paper submitted to EMNLP, contributed to the GraphRAG open-source project

【Agent Memory Mechanism Design】
- Problem: High memory overhead and slow retrieval in long conversation scenarios
- Method: Propose a hierarchical memory compression algorithm, combined with semantic clustering
- Experiment: Storage reduced by 60%, retrieval speed increased by 3 times, information retention rate 99%
- Output: Submitted to ICLR, integrated into the Mem0 project

【Multimodal Alignment Algorithm Optimization】
- Problem: Poor performance of CLIP in vertical domains (medical imaging)
- Method: Improve negative sample sampling strategy, introduce domain knowledge distillation
- Experiment: mAP@10 improved by 12% in medical imaging retrieval tasks
- Output: Published in CVPR Workshop, open-sourced dataset
```

**Corresponding Section in This Article:** RAG, Agent, Multimodal

**Job Quantity:** ⭐⭐⭐⭐ Moderate (High technical content, large growth potential)

---

#### 3️⃣ AI Infrastructure Algorithm Engineer

**Technical Directions:**
- **Training Optimization Algorithms**: ZeRO improvements, communication algorithm optimization, mixed precision strategies
- **Inference Acceleration Algorithms**: KV Cache optimization, Flash Attention improvements
- **Model Compression Algorithms**: Quantization algorithms, distillation strategies, pruning methods

**✅ Project Example:**
```
【Distributed Training Communication Optimization】
- Problem: Communication becomes a bottleneck in multi-machine training, GPU utilization only 60%
- Method: Design gradient compression algorithms, optimize AllReduce scheduling strategies
- Experiment: GPU utilization increased to 85% in 128-card training, training time reduced by 30%
- Output: Paper submitted to MLSys, contributed to DeepSpeed
```

**Corresponding Section in This Article:** AI Infra

**Job Quantity:** ⭐⭐ Few (Primarily in major company infrastructure teams)

---
### 🛠️ **Development Line: Categorized by Technical Direction**

#### 1️⃣ Context Engineering Developer ⭐⭐⭐⭐⭐ **(Most Positions! Recommended)**

**Technical Direction:**

**A. RAG System Development:**
- Corporate knowledge base Q&A systems, intelligent customer service
- Document parsing pipeline, AI search engine
- Technologies used: LangChain, Milvus, GraphRAG framework

**B. Agent Application Development:**
- RPA automation, research assistant, workflow Agent
- GUI Agent, Web interaction Agent
- Technologies used: LangChain, AutoGen, Mem0

**C. Multimodal System Development:**
- Multimodal document parsing, image-text retrieval systems
- OCR pipeline, visual Q&A systems
- Technologies used: CLIP, PaddleOCR, Milvus

**D. Prompt Engineering:**
- Business prompt optimization, few-shot construction
- COT chain design, system prompt tuning

**Comparison of Four Context Engineering Forms:**

| Form                     | Essence      | Technical Implementation                       | Typical Applications       |
| ---------------------- | ------- | -------------------------- | ---------- |
| **RAG**                | Retrieval-Augmented Context | Vector retrieval, Reranker, knowledge graphs         | Corporate knowledge base, intelligent customer service |
| **Agent**              | Dynamic Context Construction | Tool invocation, Memory, task planning           | RPA, research assistant   |
| **Prompt Engineering** | Instruction Design Context | COT, Few-shot, System Prompt | Business task optimization     |
| **Multimodal**                | Cross-Modal Context  | Image-text alignment, OCR, visual understanding              | Document parsing, image-text retrieval  |

**✅ Project Examples:**
```
【Enterprise-level GraphRAG Knowledge Q&A System】
- Background: 100,000+ internal documents require intelligent retrieval
- Technologies: GraphRAG + Neo4j + Milvus + FastAPI
- Optimization: Hybrid retrieval + caching mechanism, response time reduced from 2s to 300ms
- Outcome: Served 1,000+ employees, 2,000+ queries per day, 85% accuracy, 90% satisfaction

【Agent-driven RPA System】
- Background: Customer service department processes 5,000+ repetitive tickets daily
- Technologies: LangChain + WebShaper + Mem0 memory module
- Optimization: Multi-Agent collaboration, exception handling, integration of 20+ tools
- Outcome: 80% automation rate, 3x efficiency improvement, annual cost savings of 2 million

【Multimodal Document Parsing System】
- Background: Processing complex PDF documents such as contracts and reports
- Technologies: PaddleOCR + LayoutParser + structured extraction
- Optimization: Parallel processing + GPU acceleration, throughput increased by 5x
- Outcome: Processes 100,000+ pages per day, 90% accuracy, error rate reduced by 70%
```

**Corresponding Sections in This Article:** RAG, Agent, Multimodal

**Number of Positions:** ⭐⭐⭐⭐⭐ Most! (All AI companies need)

---

#### 2️⃣ AI Infrastructure Developer

**Technical Direction:**
- **Inference Service**: Deployment and optimization of Triton, vLLM, TGI
- **Training Platform**: Building and maintaining KubeFlow, Ray
- **Model Serving**: API gateway, load balancing, monitoring and alerts
- **Resource Scheduling**: GPU resource management, task scheduling

**✅ Project Examples:**
```
【High-performance Inference Service Platform】
- Background: Supporting 100+ model services, peak QPS 10,000+
- Technologies: vLLM + K8s + Istio + Prometheus
- Optimization: Dynamic batching, model concurrency, KV Cache reuse
- Outcome: P99 latency <500ms, GPU utilization 85%, cost reduction of 40%
```

**Corresponding Sections in This Article:** AI Infra

**Number of Positions:** ⭐⭐⭐ Moderate (High demand from large companies)

---

#### 3️⃣ AI Application Developer

**Technical Direction:**
- API encapsulation, front-end integration, user systems
- Productization, commercialization, operational support

**Number of Positions:** ⭐⭐⭐⭐ (Lower technical content, not the focus of this article)

---

## Three, Comparison and Summary of Two Main Lines

| Dimension       | Large Model Algorithm Engineer 🔬       | Large Model Development Engineer 🛠️   |
| -------- | ----------------- | -------------- |
| **Core Work** | Algorithm innovation, paper research         | System building, business implementation      |
| **Daily Tasks** | Reading papers, conducting experiments, writing code+papers    | Writing code, optimizing systems, interfacing with business  |
| **Output Form** | Papers, patents, algorithm libraries         | Production systems, business metrics      |
| **Technical Characteristics** | Depth: Drilling down to the extreme in one area        | Breadth: Integrating multiple technology stacks      |
| **Evaluation Criteria** | Algorithm performance, innovation, impact      | System stability, performance, user satisfaction |
| **Skill Requirements** | Mathematics/ML theory, experimental design, paper writing | System design, engineering implementation, business understanding |
| **Number of Positions** | ⭐⭐⭐ Moderate            | ⭐⭐⭐⭐⭐ Most       |
| **Barrier to Entry** | High (Requires papers/competitions)         | Moderate (Requires project experience)       |
| **Typical Companies** | Large company research institutes, leading startups      | All AI companies         |

---

## Four, Position Selection Decision Tree

```
Step 1: What is your core strength?
│
├─ Strong in mathematics/theory + enjoys researching principles + has published papers
│   → 【Algorithm Line】
│   ├─ Want to improve the model itself → Model Algorithm Engineer (Reasoning, alignment)
│   ├─ Want to optimize context algorithms → Context Engineering Algorithm Engineer (RAG/Agent/Multimodal algorithms)⭐ Recommended
│   └─ Want to optimize underlying systems → AI Infra Algorithm Engineer (Training/inference optimization)
│
└─ Strong in engineering + enjoys building systems + focuses on implementation
    → 【Development Line】
    ├─ Want to develop business applications → Context Engineering Developer (RAG/Agent/Multimodal systems)⭐⭐ Recommended
    └─ Want to develop infrastructure → AI Infra Developer (Inference deployment, training platform)
```

**⭐ Best Strategy: Cover Both!**
- Include algorithm projects (papers, algorithm optimization) in your resume
- Also include development projects (complete systems, business metrics)
- You can apply for both types of positions, adapting flexibly

---

## Five, Resume Preparation Strategy ⭐ Key!

### Strategy 1: Differentiated Descriptions for Two Main Lines

#### 🔬 **Applying for Algorithm Engineer Positions**

**Resume Focus:**

✅ **Must Emphasize:**
- **Algorithm Innovation**: "Proposed XX algorithm", "Improved XX method", "Designed XX strategy"
- **Experimental Validation**: Comparative experiments, ablation studies, baseline comparisons, metric improvements
- **Papers/Patents**: "Paper under review at XXX", "Published in XXX", "Patent application in progress"
- **Open-source Contributions**: "Open-source code with XX stars", "Contributed to XX project"
- **Technical Depth**: Algorithm principles, mathematical derivations, parameter analysis
❌ **Minimize Mentioning:**
- Business Metrics (user count, QPS, cost savings)
- System Architecture (caching, monitoring, deployment)
- Engineering Details (API design, exception handling)

**Project Description Template (Algorithm Track):**
```
【GraphRAG Retrieval Algorithm Optimization】(Innovative Algorithm)
- Problem: Low recall rate in multi-hop reasoning scenarios (experimentally measured at 62%)
- Method: Proposed a subgraph sampling algorithm based on RL, optimized path ranking strategy
- Experiment: F1 score improved by 12% on the KGQA dataset, compared with 5 baselines
       Ablation Study: RL strategy contributed 8%, path ranking contributed 4%
- Output: Paper submitted to EMNLP (first author), code open-sourced with 300+ stars
- Skills: Reinforcement Learning, Graph Neural Networks, Knowledge Graphs

【Agent Memory Compression Algorithm】(Innovative Algorithm)
- Problem: High memory consumption for long conversations (5GB memory usage after 10 rounds)
- Method: Designed a hierarchical memory compression algorithm, combining semantic clustering and importance sampling
- Experiment: Storage reduced by 60%, retrieval speed increased 3x, information retention rate 99%
       Validated effectiveness on 3 benchmarks
- Output: Paper submitted to ICLR, integrated into the Mem0 open-source project
- Skills: Sequence Modeling, Clustering Algorithms, Information Theory
```

---

#### 🛠️ **Applying for a Software Engineer Position**

**Key Points in Resume:**

✅ **Must Emphasize:**
- **Complete Systems**: "Built XX system", "End-to-end implementation", "Launched service"
- **Business Value**: Number of users served, processing volume, improvement in business metrics
- **Performance Optimization**: QPS improvement, latency reduction, cost savings, resource utilization
- **Technology Stack**: Specific frameworks, tools, databases, deployment solutions
- **Engineering Skills**: High concurrency, high availability, monitoring and alerts, exception handling

❌ **Do Not Overemphasize:**
- Algorithm details and theoretical derivations (unless particularly outstanding)
- Papers (development positions prioritize systems)

**Project Description Template (Development Track):**
```
【Enterprise-level GraphRAG Knowledge Q&A System】(System Implementation)
- Background: The company has over 100,000 documents requiring intelligent retrieval, with the original solution having only 60% accuracy
- Technology: GraphRAG + Neo4j + Milvus + FastAPI
       Hybrid retrieval (BM25 + vector + graph), three-way recall fusion
- Optimization: Introduced Redis caching, reducing response time from 2s to 300ms
       Batch processing optimization, increasing QPS from 50 to 200
- Outcome: Served over 1,000 employees, with an average of 2,000+ queries per day
       Accuracy 85%, user satisfaction 90%
- Skills: System Design, Performance Optimization, Vector Retrieval, Distributed Caching

【Agent-driven RPA System】(System Implementation)
- Background: The customer service department handles over 5,000 repetitive tickets daily, with high labor costs
- Technology: LangChain + WebShaper + Mem0
       Multi-Agent collaboration (Planning Agent, Execution Agent, Review Agent)
       Integrated 20+ tools (databases, APIs, browser operations)
- Optimization: Exception retry mechanism, increasing success rate from 70% to 95%
       Concurrent processing, increasing throughput by 5 times
- Outcome: Automation rate 80%, efficiency improved 3 times
       Saved labor costs of 2 million/year, won the department's best project award
- Skills: Agent Development, Tool Integration, Exception Handling, System Monitoring
```

---

### Strategy 2: Both Hands on the Wheel! ⭐⭐⭐ (Most Recommended)

**Why Both Hands on the Wheel?**
1. **Increase Interview Opportunities**: Apply for both algorithm and development positions, doubling your chances
2. **Showcase Full-Stack Capabilities**: In the era of large models, both algorithm and engineering are crucial
3. **Adapt to Different Companies**: Large companies lean towards algorithms, startups lean towards engineering, both can be adapted

**Ideal Resume Structure (3-4 Projects):**

```
Project 1: Innovative Algorithm 🔬
  - Highlight algorithm skills: GraphRAG algorithm optimization / Agent RL strategy
  - Keywords: Paper, Experiment, Open-source
  
Project 2: System Implementation 🛠️
  - Highlight engineering skills: Complete RAG system / Agent application
  - Keywords: Business metrics, Performance optimization, Launch
  
Project 3: Training Experience (Essential!)
  - Highlight training skills: Model fine-tuning / Distributed training
  - Keywords: Number of GPUs, parameter settings, training stability
  
(Optional) Project 4: Competition/Open-source Contributions
  - Highlight comprehensive skills: Top 5% in Kaggle / Open-source contributions with 500+ stars
```

**Adjustments for Different Positions:**
- Applying for an Algorithm Position: Place Project 1 at the front, emphasizing algorithm innovation
- Applying for a Development Position: Place Project 2 at the front, emphasizing system implementation
- Applying for an Infra Position: Place Project 3 at the front, emphasizing training/inference optimization

---

## Six. Differences in Interview Preparation

### 🔬 **Algorithm Engineer Interview**

**Frequent Question Types:**

1. **Algorithm Design:**
   - "What are the innovative points of your algorithm? Why did you design it this way?"
   - "Did you consider other methods? Why did you choose this one?"
   - "What is the time/space complexity of your algorithm?"

2. **Experimental Validation:**
   - "What comparison experiments did you conduct? What was the basis for selecting the baselines?"
   - "How did you perform the ablation study? What is the contribution of each module?"
   - "Did you have any failed attempts? Why did they fail?"

3. **Theoretical Depth:**
   - "Can you derive the mathematical principles of this algorithm?"
   - "Why is this loss function effective?"
   - "If the data distribution changes, will the algorithm still be effective?"

**Answer Template:**
```
Question: What are the improvements in your GraphRAG algorithm?

Answer:
1. 【Problem Analysis】Traditional GraphRAG has low recall in multi-hop reasoning because the subgraph sampling strategy is random
2. 【Method Design】I proposed a sampling strategy based on reinforcement learning:
   - State: Current set of subgraph nodes
   - Action: Select which node to expand
   - Reward: Reward based on whether the final answer is correct
3. 【Experimental Validation】F1 score improved by 12% on the KGQA dataset
   - Compared with 5 baselines (Random, BFS, PageRank, etc.)
   - Ablation study proved that the RL strategy contributed 8%
4. 【Theoretical Analysis】The essence is to transform a discrete optimization problem into a sequential decision-making problem
5. 【Future Work】Graph attention mechanisms can be introduced for further optimization
```

---

### 🛠️ **Software Engineer Interview**

**Frequent Question Types:**

1. **System Design:**
   - "How did you design the system architecture? Why did you design it this way?"
   - "If QPS increases by 10 times, how would you scale?"
   - "How do you ensure high availability of the system?"

2. **Performance Optimization:**
   - "What performance bottlenecks have you encountered? How did you identify and resolve them?"
   - "Why was the response time reduced from 2s to 300ms? What specific actions did you take?"
   - "How do you monitor and diagnose performance issues?"

3. **Business Scenarios:**
   - "Why did you choose this technical solution? Did you consider other solutions?"
   - "What was the biggest challenge in the business scenario? How did you solve it?"
   - "How did user feedback go? What iterations were made based on feedback?"

4. **Exception Handling:**
   - "What do you do when the system fails? What fault tolerance mechanisms do you have?"
   - "What issues have you encountered in production? How did you troubleshoot and fix them?"
   - "How do you set up monitoring and alerts?"

**Answer Template:**
```
Question: How did you optimize the RAG system's response time from 2s to 300ms?

Answer:
1. 【Problem Identification】Used flame graphs to analyze and found bottlenecks in:
   - Vector retrieval: 800ms (repeated retrieval of hot queries)
   - Reranker inference: 1000ms (model too large)
   - LLM generation: 200ms (acceptable)

2. 【Optimization Plan】
   - Introduced Redis caching: Cached retrieval results of hot queries, hit rate 70%
   - Reranker quantization: INT8 quantization, inference speed 3x, accuracy loss <1%
   - Batch processing optimization: Batched reranker inference, increased throughput

3. 【Effect Verification】
   - P99 latency reduced from 2s to 300ms
   - QPS increased from 50 to 200
   - Cache hit rate stabilized at 70%
   - User satisfaction increased from 75% to 90%

4. 【Monitoring and Alerts】
   - Prometheus monitoring for latency, QPS, and cache hit rate
   - Grafana visualization
   - Automatic alerts when latency > 500ms

5. 【Future Optimization】Consider pre-fetching and pre-computation strategies
```
---

## Seven, Technical Directions and Corresponding Positions

### 📊 **Direction-Position Mapping Table**

| Article Section | Algorithm Engineer🔬 | Development Engineer🛠️ | Priority Recommendation |
|---------|------------|------------|----------|
| **RAG** | GraphRAG Algorithm, Agentic RAG, Reranker Training | RAG System Development, Document Parsing, Intelligent Customer Service | ⭐⭐⭐⭐⭐ |
| **Agent** | Memory Mechanism, Planning Algorithm, Agent+RL | Agent Application, RPA System, Workflow | ⭐⭐⭐⭐⭐ |
| **Multimodal** | Cross-modal Alignment, Fusion Algorithm, Pre-training | Multimodal System, OCR, Text-Image Retrieval | ⭐⭐⭐⭐⭐ |
| **AI Infra** | Communication Optimization, Compression Algorithm, Acceleration Algorithm | Inference Deployment, Training Platform, Monitoring | ⭐⭐⭐ |
| **Reasoning** | Long COT, Tool Calling RL, Inference Optimization | Inference System (fewer development positions) | ⭐⭐ |

### 🎯 **Position Priority Recommendations**

**Sorted by Number of Positions:**
1. ⭐⭐⭐⭐⭐ **Context Engineering Development Engineer** (RAG/Agent/Multimodal Systems)
   - Most positions, required by all AI companies
   - Moderate threshold, easy to get started
   - Large growth potential, high technical content

2. ⭐⭐⭐⭐ **Context Engineering Algorithm Engineer** (RAG/Agent/Multimodal Algorithms)
   - Moderate number of positions, mainly in large companies and leading startups
   - High technical content, with potential for academic publications
   - Requires algorithm background and experimental skills

3. ⭐⭐⭐ **AI Infrastructure Development Engineer**
   - More positions in large companies, fewer in startups
   - Requires strong system engineering skills
   - Suitable for candidates with strong engineering skills

4. ⭐⭐ **AI Infrastructure Algorithm Engineer**
   - Few positions, mainly in large companies
   - High threshold, requires low-level optimization skills
   - CUDA/system programming

5. ⭐⭐ **Model Algorithm Engineer**
   - Few positions, mainly in research institutes
   - High threshold, requires research and theoretical skills
   - Suitable for PhD candidates or those with deep algorithm backgrounds

**Sorted by Direction:**
- **Priority**: RAG, Agent, Multimodal (Context Engineering) — Many positions, easy to implement
- **Secondary Choice**: AI Infra — Suitable for those with strong engineering skills
- **Cautious Choice**: Reasoning — Few positions, high threshold, difficult to implement

---

## Eight, Key Points Summary

### ✅ **Key Conclusions**

1. **Two Clear Main Lines:**
   - 🔬 **Algorithm Engineer**: Focus on algorithm innovation, producing papers/patents
   - 🛠️ **Development Engineer**: Focus on system implementation, delivering business value
   - Both are not mutually exclusive; excellent engineers possess both skills

2. **Context Engineering is Core:**
   - RAG, Agent, Prompt, Multimodal are essentially "optimizing model input context"
   - This is the area with the highest current demand for positions
   - **Strongly recommended to focus on this!**

3. **Resume Strategy: Two-pronged Approach**
   - Include algorithm projects (papers, algorithm optimization)
   - Include development projects (complete systems, business metrics)
   - Flexibly adapt to different positions, increasing interview opportunities

4. **Direction Selection Recommendations:**
   - **First Choice**: RAG/Agent/Multimodal (many positions, moderate technical content)
   - **Suitable for Strong Engineering Skills**: AI Infra Development
   - **Suitable for Strong Algorithm Skills**: Context Engineering Algorithms, Model Algorithms
   - **Cautious Choice**: Reasoning (few positions, high threshold)

5. **Interview Preparation Differences:**
   - Algorithm Interview: Emphasize theory, experiments, and innovation
   - Development Interview: Emphasize systems, performance, and business impact

### 🎯 **Action Recommendations**

**For Fresh Graduates/ Career Changers:**
- Suggested to start with the **development line** (lower threshold, more positions)
- Implement 1-2 complete RAG/Agent system projects
- Accumulate engineering experience and gradually develop towards the algorithm line

**For Those with Algorithm Background:**
- Suggested to **balance algorithm and development**
- Work on algorithm innovation projects (publish papers, open-source)
- Simultaneously work on system implementation projects (demonstrate engineering skills)

**For Those with Engineering Background:**
- Suggested to start with **context engineering development**
- Focus on building RAG/Agent systems
- Learn basic algorithm principles and gradually deepen technical expertise

---

## 1. RAG (Retrieval-Augmented Generation)

### Overview

RAG combines retrieval and generation, widely used in intelligent customer service, document parsing, and search scenarios. In the fall recruitment season, RAG-related projects are highlights on resumes and in interviews, especially suitable for candidates without internship experience.

### Core Technologies

- **Traditional RAG**: Retrieve relevant documents from a knowledge base and combine them with LLM to generate answers.
- **Multimodal RAG**: Integrate text, images, tables, and other multimodal data to enhance retrieval and generation quality.
- **GraphRAG**: RAG based on knowledge graphs, enhancing complex relationship reasoning.
- **Agentic RAG**: Autonomous retrieval by Agents, dynamically planning query strategies to optimize information acquisition for complex questions.
- **AI Search**: Search systems integrated with RAG, optimizing query efficiency and result relevance.

### Preparation Key Points

- **Project Experience**:
    - Implement an RAG project (such as an intelligent customer service system) including data preprocessing, embedding generation, retrieval optimization, and generation fine-tuning.
    - Use **domain-specific data** (such as internal company documents, industry datasets) to avoid generic datasets (such as GSM8K).
    - Demonstrate **training experience**, such as fine-tuning LLMs with LoRA or SFT to adapt to specific tasks.
- **Technical Details**:
    - **Embedding Models**: Familiarize yourself with Sentence-BERT, CLIP, etc., to optimize text/image embeddings.
    - **Vector Database**: Master Milvus, Faiss, Chroma, etc., for efficient retrieval.
    - **Optimization Techniques**: Such as recall rate optimization (BM25 + neural networks), and generation quality improvement (Prompt Engineering).
- **Recommended Tools**:
    - **MinerU**: Document parsing, suitable for handling PDFs, images, and other multimodal inputs.
    - **Milvus**: Vector database, supporting high-dimensional embedding storage and fast retrieval.
    - **Llama-factory**: Model fine-tuning tool, quickly implementing LoRA/SFT.

### Precautions

- Highlight the uniqueness of **data processing** in your projects, such as cleaning domain-specific data or optimizing multimodal retrieval.
- Avoid repetitive descriptions of RAG experience in your resume; select the projects that best demonstrate your technical depth.
- Prepare to answer questions about **recall rate** and **generation quality** optimization methods in interviews.

---

## 2. Agent

### Overview

The Agent direction focuses on designing intelligent agents, emphasizing autonomous decision-making, tool calling, and task planning. There is a high demand for Agent-related positions, and Agent-related projects in the fall recruitment season can significantly boost competitiveness.

### Core Technologies

- **DeepResearch-related Technologies**:
    - **MiroMind Agent**: Multimodal task planning agent.
    - **CognitiveKernel-Pro**: Cognition-driven Agent framework, emphasizing reasoning and memory.
    - **WebShaper**: Web interaction Agent, skilled at automating tasks.
    - **Owl**: Cross-domain task handling agent.
    - **AgentOrchestra**: Multi-Agent collaboration framework.
- **GUI Agent**: Agents based on graphical user interfaces, referencing papers such as **GUI TARs**, to automate interface interactions.
- **Agent Memory**: Such as **Mem0**, providing long-term memory for Agents, but note the reproducibility issues.
- **Evaluation Benchmarks**:
    - **GAIA**: General AI assessment, testing Agent task completion ability.
    - **Human Last Exam**: Simulating complex human tasks, evaluating Agent's comprehensive ability.
### Preparation Points

- **Project Experience**:
    - Develop an Agent project, such as an automated web crawler based on WebShaper or a GUI Agent interface operation tool.
    - Demonstrate **tool invocation** capabilities, such as calling APIs, databases, or external tools.
    - Showcase applications of **multi-Agent collaboration** or **memory modules** (e.g., Mem0).

- **Technical Details**:
    - **Frameworks**: Be familiar with Agent development frameworks like LangChain and LlamaIndex.
    - **Memory Management**: Implement context memory or external memory storage (e.g., Mem0, Redis).
    - **Evaluation**: Use GAIA or custom tasks to evaluate Agent performance.

- **Recommended Tools**:
    - **LangChain**: Quickly build Agent workflows.
    - **Mem0**: Lightweight memory module (use with caution, verify reproducibility stability).
    - **Milvus**: Support Agent retrieval of external knowledge.

### Precautions

- **Mem0 Reproducibility Issues**: Community feedback suggests there may be bugs; it is recommended to verify before including it in your resume.
- **Interview Preparation**: Be familiar with Agent **task planning** (such as ReAct, Plan-and-Execute) and **evaluation metrics** (such as task success rate, response time).
- Prioritize **DeepResearch** and **GUI Agent**, as there are more job openings in these areas.

---

### Additional: Core Competencies for an Agent Development Engineer⭐

> Based on real recruitment requirements from companies like OpenAI, DeepMind, Meta, and Ant Group

#### 🎯 **Three-Layer Competency Model**

**Layer 1: Backend and System Fundamentals (Basic)**
- Experience in designing large-scale distributed, high-concurrency, and high-performance systems
- Understanding of cloud-native PaaS platforms and Kubernetes architecture
- **Core Value**: The essence of an Agent system is a complex distributed service, requiring stability, observability, and cost control

**Layer 2: Core Agent Technologies (Key)**
- **Hybrid Agent Architecture**: Single Agent vs. multi-Agent collaboration (Supervisor mode, expert Agent division)
- **Context Engineering**: How to build high-quality contexts for specific tasks (dynamic packaging, vector indexing, information retrieval)
- **Tool Orchestration**: Tool design, Function Calling, tool invocation management
- **Memory and Personalization**: Memory design (when to store, how to recall, long conversation handling) memo0 zep
- **Task Planning**: Orchestration, Workflow, multi-Agent collaboration
- **Evaluation System**: How to prove that the Agent is better than human? How to quantify the optimization effect?

**Layer 3: Model Understanding (Bonus)**
- Understanding the strengths and weaknesses of mainstream models (GPT-4/Claude/Llama selection strategies)
- Fine-tuning capabilities (fine-tuning tool invocation capabilities, vertical domain adaptation)
- Basics of reinforcement learning (Agent RL, DPO, etc.)

---

#### 💡 **Key Transition from "Package User" to "Real Projects"

**❌ Characteristics of Toy Projects:**
- Only running a demo with LangChain/LlamaIndex
- A few lines of code to chain a few LLM calls
- No evaluation, no optimization, no production considerations

**✅ Characteristics of Real Projects:**
```
1. Specific Business Scenarios
   - Example: Intelligent post-investment report analysis assistant (processing PDF financial reports, answering key questions)
   - Example: Automated RPA system (handling tickets, tool invocation, exception handling)

2. Complete Technology Stack
   - Complex data processing (PDF parsing, table extraction, image OCR)
   - Advanced RAG strategies (HyDE, Multi-Query, Graph RAG)
   - Agentic logic (ReAct loop, Tool Use, multi-Agent collaboration)

3. Quantitative Evaluation System⭐ Important!
   - Build an evaluation set (20 reports, 100 questions, standard answers)
   - Use frameworks like Ragas (faithfulness, answer_relevancy)
   - Continuously track optimization results (from 60% to 85%)

4. Production Considerations
   - Cost control (pay-per-token, caching strategies, small model alternatives)
   - Performance optimization (latency, concurrency, batch processing)
   - Observability (LangSmith, W&B tracking each invocation)
   - Stability (exception retries, fault tolerance, monitoring alerts)
```

---

#### 🔧 **Practical Issues in Agent Development**

**1. Memory Design Challenges:**
- Should the Supervisor update the task directly after planning, or should the sub-Agent callback after execution?
- How to determine whether to store large amounts of irrelevant information in daily conversations?
- How to handle long conversation contexts? How to summarize and store them? How many rounds before backtracking is no longer supported?

**2. Semantic Understanding:**
- Embedding model selection (how to determine the most suitable model for the business?)
- Multi-intent concurrent recognition (what is the user's true intent?)
- Intent recognition accuracy (both knowledge base retrieval and intent recognition are required)

**3. Task Management:**
- What to do if a task is forcibly terminated mid-way? How to roll back?
- How to handle distributed tool invocations?
- How to plan task flows? (Orchestration strategies)

**4. RAG Optimization:**
- How to perform single/multi-modal RAG retrieval?
- How to improve recall rates? How to evaluate the quality of retrieved information?
- How to appropriately slice knowledge base documents?
- How to conduct ablation experiments under multiple tools and prompts?

**5. Evaluation Standards:**
- How to evaluate the quality of the Agent's problem-solving?
- Completing the user-specified task vs. the quality of completion at each task node?
- How to design an automated evaluation process?

---

#### 📚 **Recommended Learning Resources**
**Open Source Projects (for in-depth understanding of architecture):**
- **OpenManus**: Clearer Agent implementation compared to LangChain
- **AgentUniverse**: Alibaba's open-source Agent framework
- **AutoGen**: Microsoft's multi-Agent framework
- **LangGraph**: State machine-driven Agent orchestration

**Key Suggestions:**
1. **Study Source Code**: Understand how frameworks manage state, tool routing, and output parsing
2. **Implement RAG Manually**: Use sentence-transformers + Faiss to manually implement and understand each step
3. **Establish Evaluation**: Without evaluation, all optimizations are guesswork
4. **Focus on Cost**: A poorly designed Agent chain may call the LLM dozens of times per request

---

#### ⚠️ **Pitfall Avoidance Guide**

1. **Over-reliance on Frameworks**
   - LangChain/LangGraph are over-abstracted and encapsulated, making debugging difficult when issues arise
   - Suggestion: Understand the principles and implement or modify them yourself when necessary

2. **Evaluation Set Issues**
   - Impressive demo results ≠ online usability
   - Too small or too "clean" evaluation sets cannot cover real-world complex scenarios
   - Suggestion: Build real, diverse, and challenging evaluation sets

3. **Lack of Production Awareness**
   - Focusing only on functional implementation while neglecting cost, latency, and stability
   - Suggestion: Consider caching, monitoring, and exception handling from the beginning

4. **Neglect of Backend Advantages**
   - If you have a backend background, this is your greatest advantage
   - Agent systems require service governance, high availability design, and observability
   - Suggestion: Highlight how you use backend capabilities to solve engineering problems in Agent systems
## 3. AI Infra (AI Infrastructure)

### Overview

AI Infra focuses on large model training, deployment, and optimization, emphasizing engineering capabilities. It is suitable for candidates interested in distributed systems and parallel computing. In the fall recruitment, AI Infra positions require high levels of training experience.

### Core Technologies

- **Training Optimization**: Distributed training (DDP, FSDP), mixed precision training, gradient accumulation.
- **Deployment Optimization**: Model compression (distillation, quantization), inference acceleration (Triton, ONNX).
- **Infrastructure Tools**: KubeFlow, Ray, DeepSpeed, Megatron-LM.
- **Communication Optimization**: NCCL, Gloo, optimizing multi-GPU communication efficiency.

### Preparation Points

- **Project Experience**:
    - Implement a distributed training project, such as training the LLaMA model using DeepSpeed.
    - Demonstrate **model distillation** (e.g., R1 distillation) or **quantization** (e.g., INT8) experience.
    - Optimize training efficiency, such as reducing GPU memory usage or accelerating communication.
- **Technical Details**:
    - **Parameter Settings**: Understand the principles of learning rate, batch size, Warmup, etc.
    - **Communication Optimization**: Such as AllReduce optimization, communication scheduling.
    - **Monitoring Tools**: Use TensorBoard or W&B to monitor training metrics.
- **Recommended Tools**:
    - **DeepSpeed**: A distributed training framework supporting ZeRO optimization.
    - **Llama-factory**: Quickly implement LoRA/SFT.
    - **Triton**: An inference server optimizing model deployment.

### Precautions

- Highlight **training scale** (e.g., number of GPUs used, number of epochs trained) and **optimization results** (e.g., GPU memory reduced by XX%) in your resume.
- Be prepared to answer questions about **communication bottlenecks** and **training stability** in interviews.
- AI Infra positions place more emphasis on engineering implementation, so demonstrate your coding skills and understanding of system design.

---

## 4. Reasoning

### Overview

The Reasoning direction focuses on the inference capabilities of large models, such as tool invocation and long-chain reasoning (Long COT). In the fall recruitment, Reasoning positions have more demand compared to internships, but due to the high implementation difficulty, interview opportunities may be fewer.

### Core Technologies

- **Deep Research RL**: Reinforcement learning-driven tool invocation, referencing MiroMind Agent-related papers.
- **Long COT Reasoning**: Long-chain reasoning, such as M2-Reasoning, for complex tasks in specific domains.
- **Evaluation Benchmark**: GAIA, Human Last Exam, testing reasoning capabilities.

### Preparation Points

- **Project Experience**:
    - Implement a Reasoning project, such as mathematical reasoning or tool invocation tasks based on Long COT.
    - Combine **domain-specific data**, such as reasoning tasks in finance or law.
    - Demonstrate **prompt optimization** (e.g., COT, Self-Consistency) or RLHF experience.
- **Technical Details**:
    - **COT (Chain of Thought)**: Design structured reasoning prompts.
    - **Tool Invocation**: Implement API calls or external tool integration.
    - **Evaluation**: Use GAIA or custom metrics to evaluate reasoning accuracy.
- **Recommended Tools**:
    - **Llama-factory**: Supports RLHF and COT fine-tuning.
    - **LangChain**: Quickly implement tool invocation.
    - **HuggingFace Datasets**: Obtain domain-specific datasets.

### Precautions

- The technical threshold for the Reasoning direction is high, requiring a deep understanding of prompt design and RL principles.
- In the fall recruitment, interview opportunities may be fewer, so it is recommended to consider this as a secondary direction, prioritizing RAG or Agent.
- Be prepared to answer questions about **inference failure cases** and **optimization strategies** in interviews.

---

## 5. Multimodal

### Overview

The Multimodal direction combines text, image, audio, and other data, widely applied in AI search, document parsing, and other scenarios. In the fall recruitment, multimodal RAG and multimodal Agent are popular areas.

### Core Technologies

- **Multimodal RAG**: Integrating text, image, and table retrieval and generation.
- **Multimodal Agent**: Agents supporting multimodal inputs, such as image-guided task planning.
- **Multimodal Pretraining**: Such as CLIP, BLIP, handling cross-modal embeddings.
- **OCR and Document Parsing**: Extracting and structuring text from images.

### Preparation Points

- **Project Experience**:
    - Implement a multimodal RAG project, such as an image+text retrieval system based on CLIP and Milvus.
    - Develop a document parsing project, extracting text, tables, and images from PDFs.
    - Demonstrate multimodal data preprocessing, such as image augmentation and text cleaning.
- **Technical Details**:
    - **Embedding Models**: Familiar with cross-modal embedding generation using CLIP, BLIP.
    - **Data Fusion**: Implement joint representation learning for text+image.
    - **Evaluation**: Use multimodal benchmarks (such as MSCOCO, VisualQA) to evaluate performance.
- **Recommended Tools**:
    - **PaddleOCR**: An efficient OCR tool suitable for document parsing.
    - **Rapid_OCR**: A lightweight OCR tool suitable for quick deployment.
    - **CLIP**: Cross-modal embedding generation.
    - **Milvus**: Supports multimodal vector retrieval.

### Precautions

- Highlight the **uniqueness** of multimodal data processing, such as handling complex tables or low-quality images.
- Be prepared to answer questions about **cross-modal alignment** and **data noise** in interviews.
- The demand for multimodal direction positions is high, so it is recommended to prioritize preparation.

---

## General Suggestions

1. **Resume Optimization**:
    - Keep it to **one page**, highlighting core projects and removing repetitive or minor experiences.
    - Structure it to show: educational background, internship experience, project experience, technical skills.
    - List papers in a single line (e.g., "under submission"), leaving space for engineering experience.
2. **Interview Preparation**:
    - Prepare **project stories**: problem points, optimization measures, outcome metrics.
    - Be familiar with the eight stock questions, emphasizing training experience (e.g., number of GPUs, parameter settings).
    - When answering technical details, combine them with business scenarios to demonstrate practical implementation capabilities.
3. **Time Planning**:
    - Start brushing LeetCode (Hot 100 + Interview 150) 1-2 months in advance.
    - Accumulate projects 3-4 months in advance, focusing on popular directions (such as R1 distillation, Agent).
4. **Open Source Project Contributions**:
    - Submit papers to OpenReview, record the "under submission" status, and add highlights to your resume.
    - Participate in open source projects (such as Llama-factory, MinerU) to enhance your technical influence.

---

## Summary

- **Priority Directions**: **Multimodal** and **Agent** positions have high demand and are easy to implement, so it is recommended to focus on these.
- **Secondary Directions**: **RAG** is suitable for candidates without internship experience, **AI Infra** is suitable for candidates with strong engineering skills, and **Reasoning** should be chosen with caution.
- **Core Objectives**: Demonstrate **engineering capabilities** and **business understanding** through projects and the eight stock questions, highlighting training experience and domain-specific data processing.
- **Mindset**: The fall recruitment competition is intense. Submit multiple resumes, continuously optimize, and opportunities will come.

Wishing everyone a successful fall recruitment and securing the desired offer! #InternetGiant #LargeModel #Algorithm #FallRecruitment #CampusRecruitment