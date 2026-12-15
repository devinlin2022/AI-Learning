---
type: Career Guide
status: Published
level: Beginner
topic:
  - Interview & Job Search
---
## 1. Key Focus Points for Fall Recruitment
Fall recruitment places more emphasis on **comprehensive skills** compared to internships, reducing the "lottery" opportunities. The following are the key focus points:
1. **Priority**:
   - **First-author papers**: Particularly important for research positions, proving academic ability.
   - **Vertical domain internships**: Internship experiences related to the target position are the most convincing.
   - **Project experience**: Secondary but should demonstrate technical depth and business understanding.
2. **Engineering skills** are crucial:
   - Apart from top algorithm experts (such as ACM gold medalists) and top conference authors, fall recruitment places more emphasis on practical engineering skills rather than pure algorithm competition performance.
   - It is recommended to prepare around popular directions (such as LLM training, RAG, Agent, etc.), showcasing your understanding and implementation capabilities in business scenarios.

---
## 2. Preparation for Project Experience
Project experience is the core of your resume and interviews, and should be prepared differently based on whether you have internship experience:
#### 1. No Internship Experience
- **Resume content**:
  - Focus on **cross-laboratory projects**, prioritize including **RAG** (Retrieval-Augmented Generation) or **training-related** projects (such as LoRA, SFT, RLHF).
  - Projects should cover popular directions: **intelligent customer service**, **document parsing**, **code generation**, etc., demonstrating your ability to handle specific domain data structures.
  - Suggestion: Ensure your project experience is comprehensive, highlight training experience, and increase your "lottery" chances (being selected for interviews).
- **Precautions**:
  - Avoid vague descriptions; projects should demonstrate technical depth, such as specific implementations of data synthesis and model fine-tuning.
  - Projects should align as closely as possible with the business scenarios of the target position.

#### 2. With Internship Experience (Business Position)
- **Resume content**:
  - Projects and internship experiences should be related to **popular directions**.
  - **Avoid repetition**: If both your internship and projects involve RAG, write only one, highlighting the most representative experience.
  - **Specialized domain data processing**: Avoid writing about overused open-source datasets (such as GSM8K), instead highlight your experience in processing specific business data, demonstrating your business understanding.
- **Paper handling**:
  - List papers only in the "Education" section of your resume (e.g., "Under submission"), avoiding excessive space usage.
  - Business algorithm positions value engineering skills more, so research experience should be concise.
- **Summary**:
  - Projects and internship experiences should **cover a wide range** (such as post-training, Agent).
  - Highlight **popular directions** (such as RL, Agent Memory).
  - Emphasize **specialized domain data processing** and **training experience**.
  - Keep your resume to **one page**, streamline repetitive content, and highlight key strengths.

#### 3. Recommended Open-Source Project Tools
The following open-source projects are widely used in business positions and can be selectively used based on your target company:

#### Basic Frameworks and Platforms
- **LLM frameworks**: Transformers, vLLM, TGI, LMDeploy, SGLang
- **Training frameworks**: DeepSpeed, FairScale, Megatron-LM, ColossalAI
- **Inference optimization**: TensorRT-LLM, OpenVINO, ONNX Runtime, BitsAndBytes

#### Model Fine-Tuning and Training
- **Fine-tuning tools**: Llama-Factory, Swift, Axolotl, Unsloth, PEFT
- **Data processing**: DataTrove, FineWeb, RedPajama, Dolma
- **Evaluation frameworks**: OpenCompass, LM-Eval-Harness, HELM, BigBench

#### RAG-Related Technologies
----

- **RAG frameworks**: LangChain, LlamaIndex, Haystack, RAGFlow, Dify
- **Vector databases**: Milvus, Weaviate, Pinecone, Chroma, Qdrant, FAISS
- **Embedding models**: BGE, E5, Sentence-Transformers, Instructor
- **Document parsing**: MinerU, Unstructured, LlamaParse, PyPDF2, Docling

#### Agent-Related Technologies
- **Agent frameworks**: AutoGPT, LangGraph, CrewAI, MetaGPT, AutoGen, Swarm
- **Tool invocation**: ToolBench, Gorilla, ToolLLM, ReAct, Function Calling
- **Memory modules**: Mem0, MemGPT, LangChain Memory, Zep
- **GUI Agents**: AppAgent, SeeAct, WebShop, Mind2Web

#### Multimodal Technologies
- **Visual understanding**: CLIP, BLIP, LLaVA, Qwen-VL, InternVL, MiniGPT-4
- **Image generation**: Stable Diffusion, DALL-E, Midjourney API, ComfyUI
- **Video understanding**: VideoChatGPT, Video-LLaVA, LLaMA-VID, VideoChat
- **OCR technologies**: PaddleOCR, EasyOCR, TrOCR, GOT-OCR, Rapid_OCR

#### Deployment and Monitoring
- **Model serving**: FastAPI, Flask, Gradio, Streamlit, BentoML
- **Containerization**: Docker, Kubernetes, Helm Charts
- **Monitoring tools**: MLflow, Weights & Biases, TensorBoard, Neptune
- **API management**: OpenAI API, Anthropic API, Together API, Replicate

#### Data Processing and Storage
- **Databases**: PostgreSQL, Redis, MongoDB, ElasticSearch
- **Data processing**: Pandas, Polars, Dask, Apache Spark
- **Feature engineering**: Scikit-learn, Feature-engine, Category Encoders

---

## 3. Preparation for Popular Directions
To prepare for fall recruitment, the following 5 directions should be prioritized:

1. **Multimodal direction**:
   - Combining image, text, and other multimodal data processing techniques
   - Focus on core technologies such as multimodal understanding, generation, and inference

2. **RAG direction**:
   - **Multimodal RAG**, **GraphRAG**, **AI search**, etc.
   - Various variants and optimizations of retrieval-augmented generation technology

3. **Reasoning direction**:
   - **Deep Research RL** (tool invocation), **Long COT Reasoning** (such as M2-Reasoning)
   - Note: There is a high demand for internships in the reasoning direction, but fall recruitment may offer fewer interview opportunities due to the difficulty of implementation, so choose carefully.

4. **Agent direction**:
   - **Agent Memory**: Such as Mem0 (be cautious of reproducibility issues, use with caution)
   - **Agent RL**: Application of reinforcement learning in agents
   - Focus on **DeepResearch**-related technologies (such as MiroMind Agent, CognitiveKernel-Pro, WebShaper, Owl, AgentOrchestra)
   - Evaluation benchmarks: **GAIA**, **Human Last Exam**
   - **GUI Agents**: Refer to papers like GUI TARs

---
5. **Context Engineering**:
   - Techniques for long context handling, context compression, and context optimization
   - Related technologies such as prompt engineering and context learning

**Recommendation**: Prioritize **RAG** and **Agent** directions, as they have high job demand and are easier to implement.

---

## Four, LeetCode and Algorithm Preparation
1. **Written Test**:
   - Difficulty varies by company (e.g., Meituan is difficult, PDD and Xiaohongshu are relatively easier), relying on luck and solid preparation.
   - It is recommended to practice **LeetCode Hot 100** + **Interview 150**, covering common question types, which is sufficient for most written tests.
2. **Coding Interview**:
   - Business roles typically require mastery of the Hot 100, and those aiming for high goals (such as SSP offers) need more in-depth preparation.
   - **High-Quality Practice Suggestions**:
     - **Read Comments**: Study the solutions of experts after solving, learning elegant code and mathematical proofs.
     - **Don't Obsess**: If you have no idea after 10-15 minutes, identify and fill knowledge gaps to quickly improve.
     - **Watch Tutorial Videos**: Recommend Bilibili "Spirit Tea Mountain Ai Fu", reinforcing specialized knowledge through typical examples.

---

## Five, Preparation for Technical Questions
Technical questions (common in technical interviews) are a key focus, and preparation should be differentiated based on internship experience:
1. **With Internship Experience**:
   - Emphasize **internship project stories**, structuring your answers:
     - **Challenges**: Difficulties encountered in the project.
     - **Your Contributions**: Specific optimization measures.
     - **Optimization Results**: Metrics improved from XX to XX.
   - Avoid unnecessary details, highlighting technical depth and business value.
2. **Without Internship Experience**:
   - Focus on **Training-related technical questions**, such as SFT and RLHF experience, emphasizing:
     - Reasons for parameter settings and optimization motivations.
     - Practical experience (such as communication optimization, training stability).
   - Use technical questions to demonstrate engineering skills and technical understanding, compensating for the lack of internship experience.

---

## Six, Additional Recommendations
1. **Papers**:
   - Write and submit a paper (e.g., to OpenReview), which has a low threshold and can be listed on your resume (marked as "under review").
   - For non-research roles, do not elaborate too much on papers; reserve resume space for projects and internships.
2. **Resume Optimization**:
   - **One-Page Principle**: Remove repetitive or minor experiences, highlighting core achievements.
   - Clear structure, presenting education background, internship experience, project experience, and technical skills in separate sections.
3. **Time Management**:
   - Prepare in advance (1-2 months of problem-solving, 3-4 months of project accumulation).
   - Continuously follow hot trends (such as R1 distillation, Agent), ensuring your resume stays up-to-date.

---

## Seven, Summary
- **Core Objectives**: Demonstrate **engineering skills** and **business understanding**, showcasing mastery of popular directions (such as RAG, Agent) through projects and internship experiences.
- **Key Preparations**:
  - **Projects**: Cover RAG and Training, emphasizing proprietary domain data processing.
  - **Algorithms**: Practice Hot 100 + Interview 150, focusing on high-quality problem-solving.
  - **Technical Questions**: Share project stories if you have internships, highlight Training experience if you don't.
- **Mindset**: The fall recruitment season is highly competitive, maintain a positive attitude, submit more resumes, and opportunities will come.

Wishing everyone a successful fall recruitment season and the offer of their dreams!

---

### 🔥 Series Preview: In-Depth Analysis of LLM Sub-Directions

**New Series: "Is LLM XX Worth Doing? How to Do It?"**

#### 🗓️ Series Plan:
1. **AI Infra Direction** - Large model infrastructure, in-depth analysis of the track
2. **Multimodal Direction** - Integration of vision and language, strategic layout for future trends
3. **RAG Direction** - Retrieval-augmented generation, the most implementable technical direction
4. **Agent Direction** - Agent technology, the most innovative and imaginative field
5. **Reasoning Direction** - Breakthroughs in reasoning capabilities, core technology on the path to AGI
6. **Context Engineering** - Long text processing, key technology for large model applications

- **📢 Follow the author for the latest series updates!**

- #Internet Giants #LLM #Algorithms #Fall Recruitment #Campus Recruitment #RAG #Agent #Multimodal #AI Infrastructure