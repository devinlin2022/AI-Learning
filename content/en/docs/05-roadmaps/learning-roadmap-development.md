---
type: Roadmap
status: Published
level: General
topic:
  - Interview & Job Search
  - Agent
  - Hands-on Projects
---
# AI Agent Development Engineer Learning Roadmap (Engineering Implementation Version)

> **Target Position**: AI Agent Development Engineer (Applied, Engineering-focused)  
> **Learning Duration**: 8 weeks (full-time commitment)  
> **Final Output**: 2-3 production-grade, deployable Agent systems + comprehensive full-stack technical skills
>
> **LangChain Version Guidelines**: Current implementation focuses on the official `create_agent`, models/messages, tools, middleware, and checkpointer; the old version of the course can be used for conceptual reference, and code migration can be compared with the [v1 Migration Guide](https://docs.langchain.com/oss/python/migrate/langchain-v1). The following LangChain official documentation was last verified on 2026-11-05 (links and API documentation; no model calls were executed). Verification scope for other external links can be found in the [Resource Verification Record](../../resources/resource-verification.md).

---

## 1. What You Will Gain

> **Build complete engineering capabilities from prototype to production in 8 weeks**
>
> ✅ **8-week systematic course**: From LangChain basics to production-grade Agent system architecture
>
> ✅ **Weekly code practice**: Implement RAG, Agents, and multi-agents, turning ideas into highly available services
>
> ✅ **2 industrial-grade projects**: Complete the entire process from requirement analysis, technology selection, development and deployment to monitoring and optimization
>
> ✅ **Production-grade technology stack**: Master FastAPI, Docker, Redis, Prometheus, and other essential backend skills
>
> ✅ **Top interview skills**: Ace system design, performance optimization, and troubleshooting interview questions

---

## 2. Core Requirements for the Development Position

### Skills You Need to Possess

<table>
<tr>
<td width="33%">

**System Design**
- High availability and high concurrency architecture
- Performance and cost optimization
- Monitoring, alerting, and logging
- Fault diagnosis and fault tolerance

</td>
<td width="33%">

**Engineering Implementation**
- Proficient use of Agent frameworks
- High-quality, maintainable code
- Rapid development and iteration capabilities
- Strong debugging and problem localization

</td>
<td width="33%">

**Business Understanding**
- Converting user requirements into technical solutions
- Scenario adaptation and solution selection
- Data-driven system optimization
- Evaluating the ROI of technical solutions

</td>
</tr>
</table>

### Essential Items for Your Development Resume

✅ **At least 2 complete system projects**: End-to-end runnable, with online deployment experience  
✅ **Quantifiable business metric improvements**: Such as QPS+100%, P99 latency-80%, cost-50% data  
✅ **Rich production-grade technology stack**: LangChain + FastAPI + Milvus + Redis + Docker + Prometheus  
✅ **Production experience**: Practical experience in deployment, monitoring, performance optimization, and exception handling

---

## 3. Recommended Learning Resources and Tools

### 📚 Core Courses and Books
- **Course**: [Andrew Ng: Generative AI for Everyone](https://www.deeplearning.ai/courses/generative-ai-for-everyone/)
- **Course**: [Microsoft: Generative AI for Beginners](https://github.com/microsoft/generative-ai-for-beginners)
- **Course**: [HuggingFace NLP Course](https://huggingface.co/learn/nlp-course/chapter1/1)
- **Tutorial**: [Hands-on Large Model Application Development](https://datawhalechina.github.io/llm-universe/#/) - Datawhale open-source tutorial
- **Documentation**: [LangChain Official Quickstart](https://docs.langchain.com/oss/python/langchain/quickstart) - Entry to current Agent API; install Python and provider packages as required on the page
- **Tutorial**: [Open-source Large Model Usage Guide](https://github.com/datawhalechina/self-llm) - Quick fine-tuning and deployment tutorial
- **Tutorial**: [AI-Guide-and-Demos](https://github.com/Hoper-J/AI-Guide-and-Demos-zh_CN) - API to local deployment fine-tuning guide
- **Book**: [Build a Large Language Model (From Scratch)](https://github.com/rasbt/LLMs-from-scratch)

### 🛠️ Development Frameworks and Tools
- **LLM Frameworks**: [LangChain](https://github.com/langchain-ai/langchain), [LlamaIndex](https://github.com/run-llama/llama_index), [Dify](https://github.com/langgenius/dify)
- **Agent Frameworks**: [AutoGen](https://github.com/microsoft/autogen), [CrewAI](https://github.com/joaomdmoura/crewAI), [AgentScope](https://github.com/modelscope/agentscope)
- **Vector Databases**: [Milvus](https://github.com/milvus-io/milvus), [Qdrant](https://github.com/qdrant/qdrant), [Chroma](https://github.com/chroma-core/chroma)
- **Inference Engines**: [vLLM](https://github.com/vllm-project/vllm), [SGLang](https://github.com/sgl-project/sglang), [Ollama](https://github.com/ollama/ollama)
- **Evaluation Tools**: [RAGAs](https://github.com/vibrantlabsai/ragas), [DeepEval](https://github.com/confident-ai/deepeval), [LangSmith](https://docs.langchain.com/langsmith/observability)

### 🌐 Learning Communities and Resources
- **Community**: [HuggingFace](https://huggingface.co/), [ModelScope](https://modelscope.cn/), [Moloch Community](https://modelers.cn/)
- **Blog**: [Lil'Log (OpenAI)](https://lilianweng.github.io/), [Science Space (Su Jianlin)](https://kexue.fm/), [Chip Huyen](https://huyenchip.com/blog/)
- **Resource Repository**: [Awesome LLM Resources](https://github.com/WangRongsheng/awesome-LLM-resources)
- **Visualization**: [100+ LLM/RL Algorithm Diagrams](https://github.com/changyeyu/LLM-RL-Visualized) - Understand algorithm principles through diagrams
- **Visualization**: [Interactive Transformer Explainer](https://poloclub.github.io/transformer-explainer/) - Interactive understanding of Transformers
---

## Week 4: Detailed 8-Week Learning Plan

### **Week 1: LLM Application Development Basics + Building a Naive RAG**

> **Learning Content:**
> - **Backend Basics**: FastAPI routing, asynchronous I/O, Pydantic data validation
> - **LangChain Core**: Models, messages, tools, structured output with `create_agent`; LCEL for explicitly composed call chains
> - **Naive RAG Workflow**: Document Loaders, Text Splitters, Embeddings, Vector Stores
> - **Vector Database**: Localized use of FAISS/ChromaDB
>
> **Hands-On Series:**
> - [ ] Set up a "Hello, World" API service with FastAPI
> - [ ] Complete a model/message call using the model/message interface, then integrate a tool using `create_agent`
> - [ ] Build a complete Naive RAG application in 30 minutes
>
> **Skills Unlocked:**
> - Proficient in setting up APIs with FastAPI
> - Understand the boundaries between model calls, message states, tool execution, and the Agent Loop
> - Able to quickly build a document-based Q&A RAG demo from scratch

**🌟 Daily Learning Plan**

| **Day** | **Learning Topic**           | **Resource Links**                                                                                                                                                                                                                                                                                                                                      | **Objective**                                   |
| ------ | ------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| 1      | FastAPI Quick Start       | Tutorial: [FastAPI Official Tutorial](https://fastapi.tiangolo.com/tutorial/)                                                                                                                                                                                                                                                                       | Master FastAPI basics, able to create routes and handle requests                |
| 2 | LangChain Current API | Documentation: [Quickstart](https://docs.langchain.com/oss/python/langchain/quickstart)<br>Documentation: [Models](https://docs.langchain.com/oss/python/langchain/models)<br>Migration: [LangChain v1](https://docs.langchain.com/oss/python/migrate/langchain-v1) | Run through model/message calls and `create_agent`; understand tools, states, and middleware |
| 3      | RAG Part 1: Loading and Splitting  | Documentation: [LlamaIndex Loaders](https://developers.llamaindex.ai/python/framework/module_guides/loading/documents_and_nodes/)<br>Tools: [Unstructured.io](https://unstructured-io.github.io/unstructured/), [MinerU](https://github.com/opendatalab/MinerU), [Docling](https://github.com/DS4SD/docling)                                                    | Master loading and text chunking strategies for different document formats (PDF, MD)            |
| 4      | RAG Part 2: Vectorization and Storage | Tutorial: [FAISS Intro](https://github.com/facebookresearch/faiss/wiki/Getting-started)<br>Tutorial: [Sentence Transformers](https://www.sbert.net/)                                                                                                                                                                                                      | Understand Embedding principles, build a local vector index using FAISS/Chroma |
| 5-6 | Building a Naive RAG System | Documentation: [Semantic Search / Knowledge Base](https://docs.langchain.com/oss/python/langchain/knowledge-base)<br>Documentation: [Retrieval and RAG Architecture](https://docs.langchain.com/oss/python/deepagents/retrieval)<br>Concept: [LLM Powered Autonomous Agents](https://lilianweng.github.io/posts/2023-06-23-agent/) | Integrate document loading, chunking, retrieval, and generation, complete a FastAPI document Q&A API; document dependency versions |
| 7      | Weekly Summary and Project Deployment          |                                                                                                                                                                                                                                                                                                                                               | Package the week's RAG project with Docker and run it successfully             |
---

### **Week 2: Advanced RAG and Production-Grade Vector Databases**

> **Learning Content:**
> - **Advanced RAG Techniques**: Query Transformation, Re-ranking, Hybrid Search
> - **RAG Evaluation**: Automated evaluation using RAGAs, TruLens
> - **Production-Grade Vector Databases**: Deployment and usage of Milvus/Zilliz Cloud
> - **Data Processing**: Parsing complex documents with Unstructured.io
>
> **Hands-On Series:**
> - [ ] Implement BM25 + vector hybrid retrieval
> - [ ] Introduce the Cohere Rerank model to improve retrieval accuracy
> - [ ] Evaluate the Faithfulness and Answer Relevancy of the RAG system using RAGAs
> - [ ] Deploy Milvus using Docker and perform CRUD operations

**🌟 Daily Learning Plan**

| **Day** | **Learning Topic**             | **Resource Links**                                                                                                                                                                                                                                                                                                  | **Objective**                                  |
| ------ | -------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------- |
| 8      | Query Transformation | Tutorial: [LlamaIndex Query Transformations](https://developers.llamaindex.ai/python/framework/optimizing/advanced_retrieval/query_transformations/)                                                                                                                                                            | Implement HyDE, Multi-Query, and other query rewriting strategies            |
| 9      | Hybrid Retrieval and Re-ranking | Tutorial: [LlamaIndex Cohere Rerank](https://developers.llamaindex.ai/python/examples/node_postprocessor/coherererank/)<br>Paper: [Modular RAG](https://arxiv.org/pdf/2407.21059)                                                                                                                                  | Implement BM25 + Embedding hybrid retrieval and integrate a Reranker   |
| 10-11  | RAG Evaluation System           | Documentation: [RAGAs Evaluation Framework](https://docs.ragas.io/en/latest/index.html)<br>Tools: [FlashRAG](https://github.com/RUC-NLPIR/FlashRAG), [DeepEval](https://github.com/confident-ai/deepeval), [Lighteval](https://github.com/huggingface/lighteval)                                                                        | Learn core RAG evaluation metrics and evaluate system performance before and after optimization using RAGAs      |
| 12     | Production-Grade Vector Database (Milvus) | Documentation: [Milvus Quick Start](https://milvus.io/docs/install_standalone-docker.md)<br>Alternatives: [Infinity](https://github.com/infiniflow/infinity), [Qdrant](https://qdrant.tech/)                                                                                                                                   | Deploy Milvus using Docker and master its Python SDK     |
| 13     | Advanced Data Processing        | Documentation: [Unstructured.io](https://unstructured-io.github.io/unstructured/)<br>Tools: [MinerU](https://github.com/opendatalab/MinerU), [PDF-Extract-Kit](https://github.com/opendatalab/PDF-Extract-Kit), [Docling](https://github.com/DS4SD/docling), [GOT-OCR2.0](https://github.com/Ucas-HaoranWei/GOT-OCR2.0) | Use Unstructured/MinerU to parse complex PDFs containing tables and images |
| 14     | Weekly Summary and System Upgrade |                                                                                                                                                                                                                                                                                                           | Upgrade the RAG system from Week 1, integrating hybrid retrieval, Reranker, and Milvus |
---

### **Week 3: Agent Development and Tool Calling**

> **Learning Content:**
> - **Agent Core**: ReAct Framework, Planning, Tool Use, Memory
> - **Tool Calling**: OpenAI Function Calling, Tool Schema Definition
> - **Tool Development**: How to encapsulate APIs, database queries, etc., into tools usable by Agents
> - **Error Handling**: Retry and fallback strategies for failed tool calls
>
> **Hands-On Series:**
> - [ ] Implement 3 custom tools (weather query, SQL database query, API call)
> - [ ] Build an Agent that can chain tool calls using LangChain
> - [ ] Implement structured data extraction using OpenAI Function Calling
>
> **Unlock Skills:**
> - Deep understanding of the Agent's "think-act" workflow
> - Ability to develop, test, and maintain a custom toolset
> - Mastery of the principles and applications of Function Calling
> - Capability to build Agents that can handle real-world tasks

**🌟 Daily Learning Plan**

| **Day** | **Learning Topic**            | **Resource Links**                                                                                                                                                                                                                     | **Objective**                                      |
| ------ | ------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| 15     | Agent Core Concepts          | Blog: [LLM Powered Autonomous Agents](https://lilianweng.github.io/posts/2023-06-23-agent/)<br>Documentation: [LangChain Agents](https://docs.langchain.com/oss/python/langchain/agents)<br>Paper: [ReAct](https://arxiv.org/abs/2210.03629) | Understand the ReAct framework and run an official LangChain Agent example    |
| 16     | Custom Tool Development             | Tutorial: [LangChain Custom Tools](https://docs.langchain.com/oss/python/langchain/tools)<br>Reference: [MCP Protocol](https://smithery.ai/), [MCP Tutorial](https://www.youtube.com/watch?v=McNRkd5CxFY)                                  | Write a custom tool for weather queries and integrate it into the Agent                 |
| 17     | SQL & Database Tools         | Tutorial: [LangChain SQL Agent](https://docs.langchain.com/oss/python/langchain/sql-agent)                                                                                                                                             | Build an SQL Agent that can query a database based on natural language                 |
| 18     | Function Calling in Practice | Documentation: [OpenAI Function Calling](https://platform.openai.com/docs/guides/function-calling)<br>Guide: [GPT Best Practices](https://platform.openai.com/docs/guides/gpt-best-practices)                                              | Implement an Agent using the OpenAI API that can call functions based on user questions        |
| 19     | Agent Memory        | Documentation: [LangChain Memory](https://docs.langchain.com/oss/python/langchain/short-term-memory)<br>Tools: [Mem0](https://github.com/mem0ai/mem0), [MemoryScope](https://github.com/modelscope/MemoryScope)                                       | Save session state using message status, `thread_id`, and checkpointer; verify thread isolation and recovery |
| 20     | Agent Error Handling          | Tutorial: [Error Handling in Agents](https://docs.langchain.com/oss/python/langchain/middleware/custom)                                                                                                                | Return diagnosable tool failures through middleware; distinguish between retryable errors and business failures            |
| 21     | Weekly Summary and Project Building           |                                                                                                                                                                                                                              | Build a "research assistant" Agent that integrates RAG and web search tools         |
---

### **Week 4: System Performance Optimization**

> **Learning Content:**
> - **Caching Strategies**: Redis caching LLM responses and Embedding results
> - **Asynchronous Processing**: `asyncio`, `aiohttp` for high concurrency
> - **Batch Processing Optimization**: Batch processing for Embedding and LLM calls
> - **Inference Acceleration**: vLLM, TensorRT-LLM deployment and usage
>
> **Hands-On Series:**
> - [ ] Introduce Redis caching to the RAG system and compare performance before and after optimization
> - [ ] Convert FastAPI synchronous endpoints to asynchronous endpoints
> - [ ] Deploy vLLM and perform inference via API
>
> **Skills to Unlock:**
> - Master core performance optimization techniques for LLM applications
> - Be able to increase the system's QPS by more than 10 times
> - Proficient in using Redis for cache design
> - Capable of deploying and using high-performance inference engines

**🌟 Daily Learning Plan**

| **Day** | **Learning Topic**         | **Resource Links**                                                                                                                                                                                                                                                                                                                                                               | **Objective**                                               |
| ------ | ---------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------- |
| 22     | Performance Bottleneck Analysis | Tools: [py-spy](https://github.com/benfred/py-spy), [Scalene](https://github.com/plasma-umass/scalene)                                                                                                                                                                                                                                                                    | Learn to use `cProfile`, `py-spy` and other tools to analyze performance bottlenecks in the existing Agent system      |
| 23     | Caching Optimization (Redis) | Tutorial: [FastAPI with Redis](https://testdriven.io/blog/fastapi-redis/)<br>Tool: [LiteLLM Caching](https://docs.litellm.ai/docs/caching)                                                                                                                                                                                                                                     | Add Redis caching to the Agent system to cache LLM responses                      |
| 24-25  | Asynchronous Processing (Async) | Tutorial: [FastAPI Async](https://fastapi.tiangolo.com/async/)<br>Example: [LangChain Async](https://docs.langchain.com/oss/python/langchain/models)                                                                                                                                                                                                                                     | Convert I/O-intensive operations (such as API calls) in the system to asynchronous                      |
| 26     | Batch Processing Optimization (Batching) | Tutorial: [Batch Processing](https://docs.langchain.com/oss/python/langchain/models#batch)                                                                                                                                                                                                                                                                                                | Implement batch processing for Embedding and Reranker to improve throughput                   |
| 27     | High-Performance Inference (vLLM) | Documentation: [vLLM Quickstart](https://docs.vllm.ai/en/latest/getting_started/quickstart.html)<br>Alternatives: [SGLang](https://github.com/sgl-project/sglang), [TensorRT-LLM](https://github.com/NVIDIA/TensorRT-LLM), [LMDeploy](https://github.com/InternLM/lmdeploy)<br>Overview: [Awesome Inference](https://github.com/WangRongsheng/awesome-LLM-resources#%E6%8E%A8%E7%90%86-inference) | Deploy an open-source model (such as Llama 3) using vLLM and test its throughput                 |
| 28     | Weekly Summary and Performance Testing |                                                                                                                                                                                                                                                                                                                                                                        | Use `locust` or `jmeter` to perform load testing on the system before and after optimization, and record metrics such as QPS, P99 |
---

### **Week 5: Monitoring, Observability, and Deployment**

> **Learning Content:**
> - **Agent Tracing**: LangSmith, OpenTelemetry
> - **Metric Monitoring**: Prometheus for monitoring business and system metrics
> - **Visualization**: Creating monitoring dashboards with Grafana
> - **Logging System**: ELK Stack (Elasticsearch, Logstash, Kibana)
> - **Containerized Deployment**: Docker, Docker Compose
>
> **Hands-On Series:**
> - [ ] Integrate LangSmith into the Agent application to trace each call and latency
> - [ ] Expose custom metrics using Prometheus (e.g., Token consumption, cache hit rate)
> - [ ] Use Docker Compose to deploy the entire FastAPI + Milvus + Redis system with one command
>
> **Skills Unlocked:**
> - Ability to build a comprehensive observability system for LLM applications
> - Ability to quickly locate and diagnose online issues
> - Proficiency in containerized deployment and orchestration using Docker
> - Complete DevOps experience for LLM Apps

**🌟 Daily Learning Plan**

| **Day** | **Learning Topic**              | **Resource Links**                                                                                                                                                                   | **Objective**                                   |
| ------ | --------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| 29     | Tracing (LangSmith)      | Documentation: [LangSmith](https://docs.langchain.com/langsmith/observability)<br>Alternatives: [OpenTelemetry](https://opentelemetry.io/docs/languages/python/), [LangFuse](https://langfuse.com/)              | Integrate LangSmith into the existing Agent application and analyze the call chain       |
| 30     | Metric Monitoring (Prometheus)     | Tutorial: [Prometheus Python Client](https://github.com/prometheus/client_python)<br>Integration: [FastAPI Instrumentator](https://github.com/trallnag/prometheus-fastapi-instrumentator) | Expose core metrics such as QPS, latency, and error rate for the API               |
| 31     | Visualization (Grafana)         | Tutorial: [Grafana Dashboard](https://grafana.com/docs/grafana/latest/getting-started/)                                                                                          | Install Grafana and create a simple monitoring dashboard to display Prometheus metrics |
| 32     | Containerization (Docker)          | Tutorial: [Docker for FastAPI](https://fastapi.tiangolo.com/deployment/docker/)<br>Best Practices: [Docker Best Practices](https://docs.docker.com/develop/dev-best-practices/)            | Write a Dockerfile for the FastAPI application and successfully build the image        |
| 33     | Service Orchestration (Docker Compose) | Tutorial: [Docker Compose](https://docs.docker.com/compose/)<br>Example: [Full Stack FastAPI](https://github.com/tiangolo/full-stack-fastapi-template)                                | Write a `docker-compose.yml` file to start the entire application stack with one command     |
| 34     | Logging System                  | Tutorial: [Python Logging](https://docs.python.org/3/howto/logging.html)<br>Tools: [Loguru](https://github.com/Delgan/loguru), [structlog](https://www.structlog.org/)              | Configure the application to output logs in JSON format, preparing for integration with ELK           |
| 35     | Weekly Summary and Production Environment Simulation           |                                                                                                                                                                            | Simulate an online failure and use the toolchain learned this week to diagnose the issue               |

---

### **Week 6: Multi-Agent System Development**

> **Learning Content:**
> - **Multi-Agent Frameworks**: AutoGen vs. CrewAI
> - **Agent Role Definition**: How to design Agents with different responsibilities and capabilities
> - **Communication Mechanisms and Workflows**: GroupChat, Sequential/Hierarchical flow
> - **State Management**: How to share and pass state between multiple Agents
>
> **Hands-On Series:**
> - [ ] Build a software development team with "Researcher-Programmer-Tester" collaboration using AutoGen
> - [ ] Build a travel Agent with "Travel Planner-Local Guide-Booking Specialist" collaboration using CrewAI
>
> **Skills Unlocked:**
> - Proficiency in at least two mainstream Multi-Agent development frameworks
> - Ability to design and implement multi-agent collaboration systems based on complex business requirements
> - Understanding the pros and cons of different collaboration modes (e.g., hierarchical vs. conversational)
**🌟 Daily Learning Plan**

| **Day** | **Learning Topic** | **Resource Links**                                                                                                                                                                                                                                                                                                                                                                                     | **Objective**                                           |
| ------- | ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------ |
| 36-37   | AutoGen Core Concepts | Documentation: [AutoGen Tutorial](https://microsoft.github.io/autogen/docs/getting-started/)<br>Paper: [AutoGen Framework](https://arxiv.org/abs/2308.08155)                                                                                                                                                                                                                                                       | Learn core concepts such as `ConversableAgent`, `GroupChat`, and run official examples |
| 38      | AutoGen Practical Application | Examples: [AutoGen Examples](https://github.com/microsoft/autogen/tree/main/notebook)                                                                                                                                                                                                                                                                                                                      | Implement a "Researcher-Programmer-Tester" Multi-Agent system                |
| 39-40   | CrewAI Core Concepts  | Documentation: [CrewAI Docs](https://docs.crewai.com/)<br>Tutorial: [CrewAI Quickstart](https://docs.crewai.com/quickstart)                                                                                                                                                                                                                                                                                           | Learn concepts of Agent, Task, Crew, Process, and run official examples        |
| 41      | CrewAI Practical Application | Examples: [CrewAI Examples](https://github.com/joaomdmoura/crewAI-examples)                                                                                                                                                                                                                                                                                                                                | Implement a "Travel Planner-Local Guide-Booking Specialist" Multi-Agent system            |
| 42      | Framework Comparison and Summary | More Frameworks: [agentUniverse](https://github.com/alipay/agentUniverse), [AgentScope](https://github.com/modelscope/agentscope), [Qwen-Agent](https://github.com/QwenLM/Qwen-Agent), [Lagent](https://github.com/InternLM/lagent), [PraisonAI](https://github.com/MervinPraison/PraisonAI)<br>Overview: [Awesome Agents](https://github.com/WangRongsheng/awesome-LLM-resources#%E6%99%BA%E8%83%BD%E4%BD%93-agents) | Compare the design philosophies, advantages, disadvantages, and use cases of AutoGen and CrewAI               |
---

### **Week 7-8: Industrial-Level Project Practice and Interview Preparation**

> **Core Objective**: Complete 1-2 full systems that can be added to your resume and prepare for interviews.

#### **Project 1: Enterprise-Level Intelligent Customer Service RAG System**

> **Business Scenario**: Build an intelligent customer service system for an e-commerce company to automatically answer 80% of repetitive user questions (order status, logistics, refunds, etc.).
>
> **Technical Requirements**:
> -   **Data Source**: Integrate with FAQ documents and product information database (PostgreSQL).
> -   **Core**: Implement a hybrid retrieval RAG, prioritizing precise queries from the database and falling back to fuzzy searches from documents if necessary.
> -   **Performance**: System QPS > 200, P99 latency < 500ms.
> -   **Monitoring**: Complete LangSmith + Prometheus + Grafana monitoring system.
> -   **Deployment**: Deploy using Docker Compose.
>
> **Resume Highlights**: High concurrency, low latency, production-level monitoring, saved XX labor costs.

#### **Project 2: Agent-Driven Automated Investment Research System**

> **Business Scenario**: Build an automated report generation Agent for investment analysts, which can automatically complete information collection, analysis, and report writing by inputting a company name.
>
> **Technical Requirements**:
> -   **Multi-Agent**: Construct using CrewAI, including `Information Collection Agent` (calling search engines, APIs), `Financial Report Analysis Agent` (parsing PDF financial reports, calculating key metrics), and `Report Writing Agent`.
> -   **Toolset**: Integrate at least 5 tools, such as Google Search, SEC API, file read/write, etc.
> -   **Stability**: Robust exception handling and retry mechanisms, task success rate > 95%.
> -   **Workflow**: Design a sequential workflow and record intermediate outputs at each step.
>
> **Resume Highlights**: Multi-Agent collaboration, complex workflow automation, improved analyst efficiency by XX%.

**🌟 Learning Plan (2 Weeks)**

| **Day** | **Learning Topic**        | **Objective**                                                                                                                                                                                                                                                                                                                           |                        |
| ------ | --------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------- |
| 43-47  | Project 1: Intelligent Customer Service RAG    | Complete requirement analysis, architecture design, and core functionality development                                                                                                                                                                                                                                              |                        |
| 48-51  | Project 1: Optimization and Deployment       | Complete performance optimization, monitoring integration, and Docker deployment, write project documentation                                                                                                                                                                                                                           |                        |
| 52-56  | Project 2: Automated Investment Research Agent | Complete requirement analysis, Agent design, tool development, and workflow implementation                                                                                                                                                                                                                                           |                        |
| 57-58  | Resume Writing and Project Summary       | Guide: [Tech Resume Guide](https://www.techinterviewhandbook.org/resume/)<br>Reference: [AI Interview Guide](https://github.com/WangRongsheng/awesome-LLM-resources/tree/main/docs/04-interview)                                                                                                                                                       | Write the two project experiences into the resume quantitatively, following the developer role template |
| 59-60  | System Design and Mock Interview    | Resources: [OpenAI Cookbook](https://github.com/openai/openai-cookbook), [GPT Best Practices](https://platform.openai.com/docs/guides/gpt-best-practices)<br>Question Bank: [LLM System Design Interview Questions](https://www.analyticsvidhya.com/blog/2024/04/rag-interview-questions/)<br>Course: [LLM Evaluation: A Complete Course](https://www.comet.com/site/llm-course/) | Prepare for high-frequency system design questions and conduct 1v1 mock interviews |
---

## 📚 Recommended Core Learning Resources

> **Curated top-quality learning resources to help you quickly enhance your engineering skills**

### 🤖 Agent Development

**[Hello-Agents - Datawhale](https://datawhalechina.github.io/hello-agents/)**
- ⭐ **Recommendation Level**: ★★★★★
- 📖 **Content**: Complete tutorial for Agent development, from basics to advanced
- 🎯 **Suitable For**: Quickly getting started with Agent development, mastering framework usage
- 💡 **Highlights**: Chinese-friendly, practical orientation, rich in examples

---

### 📊 RAG System Construction

**[All-in-RAG - Datawhale](https://github.com/datawhalechina/all-in-rag)**
- ⭐ **Recommendation Level**: ★★★★★
- 📖 **Content**: Complete implementation of RAG systems, covering document parsing, retrieval, and generation
- 🎯 **Suitable For**: Building enterprise-level RAG systems, performance optimization
- 💡 **Highlights**: Complete code, best practices, production-grade solutions

---

### 🔧 Model Fine-Tuning (Optional)

**[Unsloth - Efficient Fine-Tuning Framework](https://github.com/unslothai/unsloth)**
- ⭐ **Recommendation Level**: ★★★★☆
- 📖 **Content**: Rapid fine-tuning tools, reducing resource consumption
- 🎯 **Suitable For**: Scenarios requiring quick fine-tuning and limited resources
- 💡 **Highlights**: Fast, easy to use, low cost

**[LLaMA-Factory - One-Stop Fine-Tuning Platform](https://github.com/hiyouga/LLaMA-Factory)**
- ⭐ **Recommendation Level**: ★★★★★
- 📖 **Content**: Web UI fine-tuning platform, supporting SFT, LoRA, DPO
- 🎯 **Suitable For**: Function Call fine-tuning, model customization
- 💡 **Highlights**: Visual interface, comprehensive features, easy to use

---

### 🗃️ Data Processing

**[Easy-Dataset - Data Processing Toolkit](https://github.com/ConardLi/easy-dataset)**
- ⭐ **Recommendation Level**: ★★★★☆
- 📖 **Content**: Data cleaning, format conversion, quality assessment
- 🎯 **Suitable For**: RAG data preparation, knowledge base construction
- 💡 **Highlights**: Automated tools, improved data quality

---

### 🧠 Understanding LLM Principles (Bonus)

**[nanoGPT - Karpathy](https://github.com/karpathy/nanoGPT)**
- ⭐ **Recommendation Level**: ★★★★★
- 📖 **Content**: Implementing GPT from scratch, understanding model principles
- 🎯 **Suitable For**: Deeply understanding how LLMs work, interview preparation
- 💡 **Highlights**: Clean code, detailed comments, fundamental understanding

**[nanochat - Karpathy](https://github.com/karpathy/nanochat)**
- ⭐ **Recommendation Level**: ★★★★☆
- 📖 **Content**: Building a chat model from scratch
- 🎯 **Suitable For**: Understanding chat systems, end-to-end implementation
- 💡 **Highlights**: Complete process, practical orientation

---

### 🎯 Complete Learning Path

**[AgentGuide - Comprehensive AI Agent Learning Path](https://github.com/adongwanai/AgentGuide)**
- ⭐ **Recommendation Level**: ★★★★★
- 📖 **Content**: Agent development, RAG systems, context engineering, interview guide
- 🎯 **Suitable For**: Systematic learning, job preparation, technical career planning
- 💡 **Highlights**: Dual tracks for development and algorithm roles, practical projects, resume templates

---

### 💡 Learning Suggestions

#### **Beginner Stage (Week 1-2)**
1. Start with **Hello-Agents** to build a foundation in Agent development
2. Browse **nanoGPT** to understand model principles (optional)

#### **Intermediate Stage (Week 3-6)**
3. Dive into **All-in-RAG** to learn RAG system construction
4. Use **LLaMA-Factory** for Function Call fine-tuning (optional)
5. Process data using **Easy-Dataset**

#### **Practical Stage (Week 7-8)**
6. Complete projects by referring to **AgentGuide**
7. Build a complete production-grade system
8. Prepare for interviews and resumes

---

### 🛠️ Recommended Technology Stack Combinations

#### **RAG System Project**
```
Backend: FastAPI + LangChain + Milvus/Chroma
Data Processing: Easy-Dataset
Monitoring: LangSmith + Prometheus + Grafana
Deployment: Docker + Docker Compose
```

#### **Multi-Agent Project**
```
Framework: CrewAI / AutoGen / LangGraph
Tools: LangChain Tools + Custom Tools
Workflow: State Machine + Task Queue
Monitoring: LangSmith + Custom Logs
```

---

## 👉 Return to Main Document: [README.md](../../README.md)