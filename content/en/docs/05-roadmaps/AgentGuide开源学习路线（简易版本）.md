---
type: Roadmap
status: Published
level: General
topic:
  - Interview & Job Search
  - Foundation Models
  - Agent
---
# 🚀 LLM / Agent Full-Stack Learning Path

<img src="https://youke1.picui.cn/s1/2025/12/03/692f10fac4dcf.png" height="700" alt="Complete Path from Zero to Offer">

![1764693346990.png](https://youke1.picui.cn/s1/2025/12/03/692f15359ede7.png)
![1764693461348.png](https://youke1.picui.cn/s1/2025/12/03/692f15a7e331a.png)

**Core Logic**: First, clarify the target position → learn according to the position track → practical project experience → resume packaging → interview preparation. The entire process is oriented towards "getting an offer" to avoid blind learning.

### **Phase 1: Positioning and Route Planning (1 Week)**

**Priority Resources**: 🎯 **AgentGuide Job Bible** 🌐 GitHub: adongwanai/AgentGuide "Agent Job Passage Guide":
![1764692344870.png](https://youke1.picui.cn/s1/2025/12/03/692f114d004bc.png)

- **Position Tracks**: Clarify the core differences between "Algorithm Position (10-15 weeks)" and "Development Position (8-12 weeks)" (Algorithm position focuses on strategy optimization / RL, Development position focuses on engineering implementation / RAG).
- **Route Breakdown**:
    - Algorithm Position: Basics (Python/ML) → LLM Principles (Transformer) → Agent Paradigms (ReAct/CoT) → Advanced RAG → RLHF / Alignment → Paper Reproduction.
    - Development Position: Basics (Python / Database) → LLM Deployment (API / Local) → Full RAG Workflow → Agent Frameworks (Dify/Coze) → System Integration → Project Launch.
- **Job Hunting Tools**: Resume templates (adapted for algorithm / development positions), high-frequency interview questions (such as "Differences between Agents and traditional software", "RAG performance optimization"), salary negotiation / HR strategies, and early avoidance of job hunting pitfalls.
    
    **Output**: Determine the target position, develop a weekly learning plan, and mark "must-know interview points".

### **Phase 2: Strengthening Basic Skills (2-4 Weeks)**

**Core for Algorithm Position**:

1. **Python and ML Basics**:
    - Recommended: "Python Programming: From Beginner to Practitioner" + LeetCode medium problems (arrays / strings / dynamic programming, interview basics).
2. **LLM Underlying Principles**:
    - Recommended:
        
        🧠 **nanoGPT** (karpathy/nanoGPT): Understand the Transformer attention mechanism, word embeddings, and generation logic with 300 lines of code, and grasp the "black box of large models".
    ![1764692441549.png](https://youke1.picui.cn/s1/2025/12/03/692f11ab92b4c.png)
        
        📚 **Andrew Ng's LLM Series in Chinese** (datawhalechina/llm-cookbook): Localized courses by the AI guru, covering core concepts of pre-training and fine-tuning.
    ![1764692379509.png](https://youke1.picui.cn/s1/2025/12/03/692f1173c2e7b.png)        
        **Core for Development Position**:
3. **Python and Engineering Basics**:
    - Recommended: FastAPI/Flask (API development), Docker (environment encapsulation), Git (version control), and master "code reusability".
4. **LLM Application Introduction**:
    - Recommended:
        
        🎓 **AI-Guide-and-Demos-zh_CN** (Hoper-J): From calling OpenAI API → local deployment (Llama 3/Qwen3) → basic fine-tuning, providing a Colab online environment for beginners.
    ![1764692512488.png](https://youke1.picui.cn/s1/2025/12/03/692f11f2c02f2.png)
        💻 **Hands-On Learning of Large Models** (Lordog/dive-into-llms): Open-source tutorials from Shanghai Jiao Tong University, including practical projects like GUI Agents and mathematical reasoning.
    ![1764692568091.png](https://youke1.picui.cn/s1/2025/12/03/692f122ea5721.png)
    
        **Output**: Algorithm position can reproduce simple Transformer modules; Development position can independently call LLM APIs and deploy local models.

### **Phase 3: Core Technology Breakthrough (Algorithm Position 6-8 Weeks / Development Position 4-6 Weeks)**

#### **Module A: Agent Core (Required for both Algorithm and Development Positions)**

- **Priority Resources**:
    
    🔫 **Hello-Agents** (datawhalechina/hello-agents)
    
    "Guide to Building AI-Native Agents from 0 to 1":
    - Algorithm Position Focus: Break down classic paradigms like ReAct and Plan-and-Solve, implement single-agent decision logic, and advance to multi-agent communication (MCP protocol) and Agentic RL training.
    - Development Position Focus: Quickly build an "intelligent travel assistant" using low-code platforms like Coze/Dify, then try to develop a lightweight Agent framework (e.g., task scheduling + tool invocation).
    - ![1764692676925.png](https://youke1.picui.cn/s1/2025/12/03/692f1299dfa34.png)
- **Practical Projects**:
    - Algorithm Position: Reproduce a "paper search Agent" (combine RAG to achieve automatic summarization and citation of academic papers).
    - Development Position: Build a "Cyber Town" multi-agent system (simulate resident interactions, involving Agent collaboration and memory mechanisms).

#### **Module B: RAG Technology (Foundation for Agent Knowledge)**

- **Priority Resources**:
    
    🔍 **All-in-RAG** (datawhalechina/all-in-rag)
    ![1764692753750.png](https://youke1.picui.cn/s1/2025/12/03/692f12e4f3228.png)
    "Comprehensive RAG Manual":
    - Algorithm Position Focus: Vector indexing optimization (e.g., IVF-PQ quantization), hybrid retrieval strategies (BM25 + vector retrieval), and retrieval evaluation metric design (e.g., MRR, Hit@k).
    - Development Position Focus: Data loading → text chunking → Milvus deployment → retrieval interface development, complete an "intelligent food recommendation RAG system" (matching 300+ recipes).
- **Output**: Algorithm position can optimize RAG retrieval accuracy; Development position can independently build a production-level RAG Q&A system.

#### **Module C: Fine-Tuning Technology (Core for Algorithm Position / Optional for Development Position)**

- **Priority for Algorithm Position**:
⚡ **Unsloth** (unslothai/unsloth): 2x training speed + 70% memory savings, train a 20B model with a 14GB GPU, compatible with GPT-OSS/Qwen3, natively supports GRPO reinforcement learning (to improve Agent tool invocation accuracy).

🚀 **LLaMA-Factory** (hiyouga/LLaMA-Factory): A unified fine-tuning framework for over 100 models, covering SFT/DPO/GRPO, enabling multimodal fine-tuning (such as Qwen3-VL image-text retrieval).
![1764692883236.png](https://youke1.picui.cn/s1/2025/12/03/692f1365caa80.png)
- **Optional for Developers**: Complete LoRA fine-tuning using the LLaMA-Factory Web UI, tailored for specific scenarios (such as customer service Q&A).
- **Data Support**:

    📊 **Easy-Dataset** (ConardLi/easy-dataset): Automatically processes PDF/Markdown documents, generates CoT-based Q&A data, exports in Alpaca format for direct integration with fine-tuning frameworks, eliminating manual annotation.

    **Output**: Algorithm roles can complete LLM policy fine-tuning; Developer roles can quickly adapt models based on open-source data.

### **Phase 4: Project Implementation and Resume Packaging (2-3 weeks)**

1. **Resume Project Polishing**:
    - Refer to AgentGuide's "Project Killer":
        - Algorithm roles: Highlight the "Paper Search Agent" (technical points: ReAct paradigm + Graph RAG + GRPO reinforcement learning), "Large Model Alignment Experiments" (DPO training).
        - Developer roles: Highlight the "Travel Planning Multi-Agent" (technical points: Dify low-code + Milvus vector database + Docker deployment), "Corporate Knowledge Base RAG System" (technical points: hybrid retrieval + permission control).
    - Label each project with "Technology Stack + Problem Solved + Quantitative Metrics" (e.g., "Retrieval accuracy improved by 25%", "Deployment cost reduced by 40%").
2. **Practical Project Implementation**:
    - Algorithm roles: Replicate core modules of top conference Agent papers (such as AutoGPT, MetaGPT), open-source on GitHub, and write technical blogs.
    - Developer roles: Deploy the RAG+Agent system to a cloud server (such as Alibaba Cloud ECS), provide a public Demo link.
        
        **Output**: A resume tailored to the target position + 2-3 demonstrable practical projects.

### **Phase 5: Interview Sprint (1-2 weeks)**

1. **High-Frequency Exam Focus**:
    - Algorithm roles: Compare Agent paradigms (ReAct vs Plan-and-Solve), RAG performance optimization (chunking strategies / vector quantization), RLHF principles (DPO vs PPO).
    - Developer roles: LLM deployment solutions (vLLM/Ollama), vector database selection (Milvus vs Pinecone), high-availability system design (caching / degradation).
2. **Mock Interviews**:
    - Use AgentGuide's "Interview Question Bank" for self-testing, focus on "Project Retrospectives" (e.g., "What was the biggest challenge you faced in the RAG system and how did you solve it?").
3. **Salary Negotiation and HR Strategy**:
    - Refer to AgentGuide's "Salary Negotiation Techniques", clarify industry salary ranges, highlight project value (e.g., "The RAG system I built saved the company 500,000 in annotation costs").
        
        **Output**: Increase interview pass rate by 30%+, secure the target Offer.

### **Learning Suggestions**

1. **Focus by Role**: Algorithm roles should delve deep into principles and strategies, while Developer roles should focus on engineering and implementation, avoiding being "jack-of-all-trades but master of none".
2. **Learn and Output Simultaneously**: After completing each module, submit code to GitHub and write technical notes (such as on CSDN / Zhihu) to build a personal brand.
3. **Stay Updated with the Community**: Follow project updates (such as Unsloth adding TTS support, LLaMA-Factory adapting to Llama 4) to demonstrate technical acumen during interviews.

**Summary**: Use AgentGuide as a roadmap, first determine the role → then solidify the foundation → tackle core technologies → implement practical projects → prepare for interviews. The entire process is goal-oriented and highly efficient! By following this route, you can acquire the hard skills needed for large model/Agent domain job hunting in 8-15 weeks.