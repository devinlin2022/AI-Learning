---
type: Tutorial
status: Published
level: Intermediate
topic:
  - Context Engineering
  - Hands-on Projects
---
# Context Engineering: A Guide to AI Application Architecture from Prompts to Systems

> **Tutorial Positioning**: A systematic learning path for context engineering, covering a complete knowledge system from theoretical understanding to production practice
> 
> **Core Concept**: Context engineering is the art and science of carefully selecting the most relevant content from the ever-changing universe of information and placing it into a limited context window—essentially a process of "entropy reduction"

---

## 📖 Table of Contents

- [Part One: Cognitive Chapter - Understanding Context Engineering](#part-one-cognitive-chapter---understanding-context-engineering)
- [Part Two: Foundation Chapter - Structuring Context](#part-two-foundation-chapter---structuring-context)
- [Part Three: Strategy Chapter - Dynamic Context Management](#part-three-strategy-chapter---dynamic-context-management)
- [Part Four: Architecture Chapter - Agents and Tool Systems](#part-four-architecture-chapter---agents-and-tool-systems)
- [Part Five: Advanced Chapter - Programming and Automation](#part-five-advanced-chapter---programming-and-automation)
- [Part Six: Practical Chapter - Corporate Case Studies and Projects](#part-six-practical-chapter---corporate-case-studies-and-projects)
- [Appendix: Resource Index](#appendix-resource-index)

---

## Part One: Cognitive Chapter - Understanding Context Engineering

### Chapter 1: What is Context Engineering?

**Learning Objectives**:
- Understand the evolution from Prompt Engineering to Context Engineering
- Master the essence and limitations of the context window
- Establish the core formula: "Correct Information + Correct Tools + Correct Timing + Correct Format = Effective Agent"

**Core Content**:
1. Definition and boundaries of context engineering
2. Six-layer context model: instructions/prompts, short-term memory, long-term memory, RAG retrieval, tool definitions, structured output
3. The fundamental difference between a simple demo and a magical agent
4. The theoretical framework of context engineering as an "entropy reduction" process

**Reference Resources**:

| Resource Name | Type | Link | Core Value |
|---------------|------|------|------------|
| Phil Schmid - The New Skill in AI is Not Prompting | Blog | https://www.philschmid.de/context-engineering | ★★★★★ Essential reading, first systematic definition |
| A Survey of Context Engineering for LLMs | Paper | https://arxiv.org/abs/2507.13334 | ★★★★★ The most authoritative review analyzing over 1400 papers |
| Anthropic - Effective Context Engineering | Official Guide | https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents | ★★★★★ Practical experience from the Claude team |
| Zhihu - Context Engineering: Introducing Engineering Standards to Prompts | Chinese Blog | https://zhuanlan.zhihu.com/p/1928378624261731252 | ★★★★☆ The most thorough in Chinese |
| addyo.substack - Context Engineering Bringing Engineering Standards | Blog | https://addyo.substack.com/p/context-engineering-bringing-engineering | ★★★★☆ Engineering standards perspective |

---

### Chapter 2: Core Principles - Why Context Works?

**Learning Objectives**:
- Understand the Self-Attention mechanism of Transformers
- Master the working principle of In-Context Learning (context learning)
- Recognize the "Lost in the Middle" phenomenon and its engineering impact

**Core Content**:
1. Attention mechanism: the physical basis of the context window
2. Few-Shot learning: how models "learn" new tasks without updating weights
3. The role of examples: counterintuitive conclusions about format vs. content
4. Long text pitfalls: the "Lost in the Middle" phenomenon and Re-ranking strategies

**Reference Resources**:

| Resource Name | Type | Link | Core Value |
|---------------|------|------|------------|
| Attention Is All You Need | Paper | https://arxiv.org/abs/1706.03762 | The foundation for understanding the Attention mechanism |
| Language Models are Few-Shot Learners (GPT-3) | Paper | https://arxiv.org/abs/2005.14165 | Defines Few-Shot, understanding context learning |
| Rethinking the Role of Demonstrations | Paper | https://arxiv.org/abs/2202.12837 | Counterintuitive conclusion: format is more important than label correctness |
| Lost in the Middle: How LLMs Use Long Contexts | Paper | https://arxiv.org/abs/2307.03172 | ★★★★★ Must-read, guiding Re-ranking in RAG |
| Context Engineering 2.0 | Paper | https://arxiv.org/abs/2510.26493 | Entropy reduction theoretical framework, tracing historical evolution |
| GAIR-NLP/Context-Engineering-2.0 | GitHub | https://github.com/GAIR-NLP/Context-Engineering-2.0 | Accompanying code and resources |

---

### Chapter 3: Context Failure Modes and Diagnosis

**Learning Objectives**:
- Identify four common context failure modes
- Master targeted repair strategies
- Establish a basic framework for assessing context quality

**Core Content**:
1. **Context Poisoning (Poisoning)**: hallucination errors being repeatedly referenced
2. **Context Distraction (Distraction)**: overlong context leading to repeated historical actions
3. **Context Confusion (Confusion)**: irrelevant tools/information interfering with responses
4. **Context Clash (Clash)**: information contradictions in multi-turn dialogues
5. Repair strategies: dynamic tool loading, context isolation, summarization and compression

**Reference Resources**:

| Resource Name | Type | Link | Core Value |
|---------------|------|------|------------|
| How Contexts Fail—and How to Fix Them | Blog | https://www.dbreunig.com/2025/06/22/how-contexts-fail-and-how-to-fix-them.html | ★★★★★ Case studies and countermeasures |
| Practical Tips on Building LLM Agents | Blog | https://letters.lossfunk.com/p/practical-tips-on-building-llm-agents | ★★★★☆ Frontline experience and cost considerations |
| DataCamp - Context Engineering | Blog | https://www.datacamp.com/blog/context-engineering | Common failure cases and mitigation |
---

## Part Two: Fundamentals - Structured Context

### Chapter 4: Prompting Techniques

**Learning Objectives**:
- Master classic prompting techniques: CoT, Few-Shot
- Learn advanced strategies: ToT, ReAct
- Understand token efficiency optimization techniques

**Core Content**:
1. Chain of Thought (CoT): Making the model "show its work"
2. Few-Shot Prompting: Selection and arrangement of examples
3. Tree of Thoughts (ToT): Exploring multiple reasoning paths
4. ReAct: Alternating cycles of reasoning and action
5. Best practices for combining CoT and Few-Shot

**Reference Resources**:

| Resource Name | Type | Link | Core Value |
|---------------|------|------|------------|
| Anthropic User Guides - Prompt Engineering | Official Documentation | https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview | XML Tags, Prefill, Quote Citations |
| OpenAI Cookbook | GitHub | https://github.com/openai/openai-cookbook | Token counting, Function Calling |
| Lilian Weng - Prompt Engineering / LLM Agents | Blog | https://lilianweng.github.io/posts/2023-06-23-agent/ | CoT, ReAct classification framework |
| PromptingGuide.ai - Context Engineering Guide | Guide | https://www.promptingguide.ai/guides/context-engineering-guide | Complete code examples |

---

### Chapter 5: Query Augmentation & Intent Recognition

**Learning Objectives**:
- Understand the importance of query processing in context engineering
- Master the three key techniques: query rewriting, expansion, and decomposition
- Learn intent recognition as a prerequisite for context construction
- Master intent-driven context strategy selection

**Core Content**:
1. Query Rewriting: Converting ambiguous input into precise terms
2. Query Expansion: Generating multiple related queries
3. Query Decomposition: Breaking down complex questions into sub-queries
4. Query Agent: Intelligent handling of the entire query pipeline
5. **Intent Recognition and Routing**:
   - Intent Classification: Identifying the user's true needs
   - Slot Filling: Extracting key parameters
   - Multi-Intent Recognition and Disambiguation: Handling compound requests
   - Intent-Driven Context Strategies: Different intents → Different tools/knowledge bases/retrieval strategies

**The Role of Intent Recognition in Context Engineering**:

```
User Input → 【Intent Recognition】→ Determine Context Construction Strategy
                ↓
        ┌───────┴───────┐
        ↓               ↓
   Factual Questions    Open-ended Discussions
        ↓               ↓
   RAG Precise Retrieval  Long Context Conversations
```

| Intent Type | Context Strategy | Example |
|-------------|-----------------|---------|
| Information Query | RAG retrieval + precise matching | "What's the weather like in Beijing today?" |
| Task Execution | Tool invocation + parameter extraction | "Help me book a flight to Shanghai" |
| Casual Conversation | Short-term memory + personality setting | "How was your day today?" |
| Complex Reasoning | CoT + long context | "Analyze the key trends in this report" |
| Multi-Intent | Parallel processing + result merging | "Check the weather and book a flight for me" |

**Reference Resources**:

| Resource Name | Type | Link | Core Value |
|---------------|------|------|------------|
| LangChain - The Rise of Context Engineering | Blog | https://blog.langchain.com/the-rise-of-context-engineering/ | Transition from "prompt" to "context" |
| LangChain - Context Engineering for Agents | Blog | https://blog.langchain.com/context-engineering-for-agents/ | ★★★★★ Four major strategies: writing, selection, compression, isolation |
| langchain-ai/how_to_fix_your_context | GitHub | https://github.com/langchain-ai/how_to_fix_your_context | Accompanying code examples |
| Weaviate - The Context Engineering Guide (eBook) | eBook | https://weaviate.io/ebooks/the-context-engineering-guide | Guide to architectural patterns |
| Semantic Router | GitHub | https://github.com/aurelio-labs/semantic-router | ★★★★☆ Fast intent routing based on semantics |
| LangChain Router Chains | Documentation | https://python.langchain.com/docs/how_to/routing/ | Intent routing practices |
| Rasa NLU Intent Recognition | Open Source Framework | https://rasa.com/docs/rasa/nlu-training-data/ | Classic intent classification implementation |

---

## Part Three: Strategies - Dynamic Context Management

### Chapter 6: Retrieval Systems (Retrieval/RAG)

**Learning Objectives**:
- Understand the core architecture of RAG
- Master the design principles of chunking strategies
- Learn the balance between retrieval accuracy and context richness

**Core Content**:
1. RAG Architecture: The complete process of retrieval-augmented generation
2. Simple Chunking Techniques: Fixed size, recursive, document structure
3. Advanced Chunking Techniques: Semantic chunking, LLM chunking, agentic chunking, hierarchical chunking, delayed chunking
4. Trade-offs between pre-chunking and post-chunking
5. Hybrid Retrieval: Keywords + semantics + graph retrieval

**Reference Resources**:

| Resource Name                                   | Type     | Link                                                             | Core Value                                   |
| ----------------------------------------------- | -------- | ---------------------------------------------------------------- | -------------------------------------------- |
| LlamaIndex High-Level Concepts                  | Official Documentation | https://docs.llamaindex.ai/en/stable/getting_started/concepts/ | Sentence Window, Auto-Merging Retrieval       |
| Weaviate Chunking Strategies Blog               | Blog     | https://weaviate.io/blog/chunking-strategies-for-rag             | Detailed chunking strategies                  |
| Codecademy - Context Engineering in AI          | Guide    | https://www.codecademy.com/article/context-engineering-in-ai     | Complete implementation of RAG and memory systems |
| phodal/build-agent-context-engineering          | GitHub   | https://github.com/phodal/build-agent-context-engineering        | ★★★★★ Most systematic in Chinese, keywords + semantics + graph retrieval |
---

### Chapter 7: Memory Systems

**Learning Objectives**:
- Understand the difference between short-term memory and long-term memory
- Master the design of hybrid memory architectures
- Learn key principles of memory management

**Core Content**:
1. Short-term Memory: Immediate workspace, context learning
2. Long-term Memory: Episodic memory vs Semantic memory
3. Hybrid Memory Setup: Working memory, procedural memory
4. Memory Management Principles: Pruning and refinement, selective storage, retrieval optimization
5. "Brainwash" Agent: Active memory cleanup, discarding noise

**Reference Resources**:

| Resource Name | Type | Link | Core Value |
|---------------|------|------|------------|
| Generative Agents (Stanford Town) | Paper | https://arxiv.org/abs/2304.03442 | Memory Stream → Retrieval → Reflection |
| MemGPT: Towards LLMs as Operating Systems | Paper | https://arxiv.org/abs/2310.08560 | Virtual memory concept, Main vs External Context |
| Brainwash Your Agent | Blog | https://www.camel-ai.org/blogs/brainwash-your-agent-how-we-keep-the-memory-clean | ★★★★☆ Memory management techniques |
| LangChain LangMem | Documentation | - | Short-term/long-term memory implementation |

---

## Part 4: Architecture - Agent and Tool Systems

### Chapter 8: Agent Architecture Design

**Learning Objectives**:
- Understand the core characteristics of AI Agents
- Master the selection of single-agent and multi-agent architectures
- Learn core strategies and task management for Agents

**Core Content**:
1. Four major capabilities of Agents: Dynamic decision-making, maintaining state, adaptive tool usage, modifying methods based on results
2. Single-agent vs Multi-agent architecture
3. Challenges and management strategies for the context window
4. Core strategies for Agents: Summarization, verification, pruning, adaptive retrieval, offloading, dynamic tool selection

**Reference Resources**:

| Resource Name | Type | Link | Core Value |
|---------------|------|------|------------|
| Agentic Context Engineering: Evolving Contexts | Paper | https://arxiv.org/abs/2510.04618 | ACE framework, context as an evolving "script" |
| Context Engineering for Multi-Agent Code Assistants | Paper | https://arxiv.org/abs/2508.08322 | Workflow for multi-agent code assistants |
| Context Engineering for AI Agents in OSS | Paper | https://arxiv.org/abs/2510.21413 | Analysis of AGENTS.md in 466 OSS projects |
| ginobefun/agentic-design-patterns-cn | GitHub | https://github.com/ginobefun/agentic-design-patterns-cn | ★★★★☆ Design patterns in Chinese and English |

---

### Chapter 9: Tool Integration

**Learning Objectives**:
- Understand the evolution from prompts to actions
- Master function calling and toolchain design
- Learn the Thought-Action-Observation cycle

**Core Content**:
1. Function Calling / Tool Calling
2. Toolchain Design: Orchestration of multiple tools
3. Orchestration Challenges: Discovery, selection, parameter setting, reflection
4. Thought-Action-Observation Cycle (TAO Cycle)
5. Model Context Protocol (MCP) standard

**Reference Resources**:

| Resource Name | Type | Link | Core Value |
|---------------|------|------|------------|
| Model Context Protocol (MCP) Introduction | Blog | https://humanloop.com/blog/mcp | New standard for tool integration |
| Elysia Agentic RAG Framework | Blog | https://weaviate.io/blog/elysia-agentic-rag | Practical case study of orchestration framework |
| AWS China - Context Engineering | Blog | https://aws.amazon.com/cn/blogs/china/agentic-ai-infrastructure-practice-series-nine-context-engineering/ | Enterprise-level infrastructure perspective |

---

### Chapter 10: 12-Factor Agents Engineering Principles

**Learning Objectives**:
- Understand the engineering principles of production-grade Agents
- Master the core concept of "owning your context window"
- Learn cost optimization and state management

**Core Content**:
1. 12 core principles (analogous to 12-Factor App)
2. Factor 3: Owning your context window (most critical)
3. 80% deterministic code + 20% LLM calls
4. Costs grow quadratically, optimization is essential
5. State management, pause/resume, human-computer collaboration

**Reference Resources**:

| Resource Name | Type | Link | Core Value |
|---------------|------|------|------------|
| 12-Factor Agents | GitHub | https://github.com/humanlayer/12-factor-agents | ★★★★★ Production-grade methodology |
| AI Engineer World's Fair Talk | YouTube | https://www.youtube.com/watch?v=8kMaTybvDUw | Live presentation video |

---

## Part 5: Advanced Topics - Programming and Automation

### Chapter 11: Automation and Compiled Context

**Learning Objectives**:
- Understand the paradigm shift from "prompt" to "compilation"
- Master the core concepts of DSPy
- Learn Many-Shot In-Context Learning

**Core Content**:
1. DSPy: Treating context as an optimizable "parameter"
2. Automatic Prompt Optimization (APO)
3. Many-Shot ICL: Massive example effects of million-scale context models
4. Context engineering moving from "mysticism" to "science"

**Reference Resources**:

| Resource Name | Type | Link | Core Value |
|---------------|------|------|------------|
| DSPy: Compiling Declarative LM Calls | Paper/Library | https://arxiv.org/abs/2310.03714 / https://github.com/stanfordnlp/dspy | ★★★★★ Compiled context |
| Many-Shot In-Context Learning | Paper | https://arxiv.org/abs/2404.11018 | Massive example effects surpass fine-tuning |
| Context Engineering with DSPy Tutorial | Tutorial | https://towardsdatascience.com/context-engineering-a-comprehensive-hands-on-tutorial-with-dspy/ | DSPy practical + 1 hour 20 minutes video |
---

### Chapter 12: Security and Defense

**Learning Objectives**:
- Understand the principles of Prompt Injection attacks
- Master context isolation strategies
- Learn secure context architecture design

**Core Content**:
1. Prompt Injection (提示注入) Attack
2. Context Isolation Strategies
3. Delimiters Defense
4. Secure Context Architecture Design

**Reference Resources**:

| Resource Name | Type | Link | Core Value |
|---------------|------|------|------------|
| Simon Willison - Prompt Injection | Blog | https://simonwillison.net/2022/Sep/12/prompt-injection/ | Principles and defense of prompt injection attacks |
| Gartner - Context Engineering | Report | https://www.gartner.com/en/articles/context-engineering | Business implementation and security considerations |

---

## Part Six: Practical Cases - Corporate Examples and Projects

### Chapter 13: Corporate Practical Cases

**Learning Objectives**:
- Learn production-level experience from Manus
- Master KV cache optimization strategies
- Understand optimization techniques for long-running Agents

**Core Content**:
1. **Manus Case**:
   - KV Cache Optimization: Append-only, no modifications, 10x hit rate improvement
   - Tool Masking: Dynamic display/hiding of tools
   - File System as Context
   - Repetition to Manipulate Attention
   - Retaining Error Information
2. **Anthropic Claude Code Case**:
   - Context Compression, Note System, Sub-Agent Isolation
3. **Cost Optimization**:
   - Cost grows quadratically over multiple rounds (50 rounds=$2.5, 100 rounds=$100)
   - KV cache hits can reduce costs by 90%

**Reference Resources**:

| Resource Name | Type | Link | Core Value |
|---------------|------|------|------------|
| Manus - Context Engineering for AI Agents | Blog | https://manus.im/zh-cn/blog/Context-Engineering-for-AI-Agents-Lessons-from-Building-Manus | ★★★★★ Corporate-level pitfalls |
| Anthropic - Effective Context Engineering | Official Guide | https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents | Practices from the Claude team |
| CSDN《上下文工程才是核心竞争力》 | Chinese Blog | https://blog.csdn.net/Baihai_IDP/article/details/149437955 | Chinese practical cases |

---

### Chapter 14: Comprehensive Project Practice

**Learning Objectives**:
- Build a complete context engineering system from scratch
- Master the full pipeline of structured prompts, RAG, tool systems, and multi-Agent
- Learn context strategies from products like GitHub Copilot

**Core Content**:
1. Structured Prompt Engineering: Input/output structuring, chain design, routing distribution
2. Context Engineering and RAG: Query rewriting, HyDE, reordering
3. Tool System Design: Clear semantics, stateless, atomic, minimal permissions, MCP protocol
4. Agent Planning and Multi-Agent: Pre-decomposition vs. interleaved decomposition, memory systems, self-improvement
5. Classic Case Analysis: GitHub Copilot context priority sorting, Cursor Rule design

**Reference Resources**:

| Resource Name | Type | Link | Core Value |
|---------------|------|------|------------|
| phodal/build-agent-context-engineering | GitHub | https://github.com/phodal/build-agent-context-engineering | ★★★★★ Most systematic Chinese practice |
| davidkimai/Context-Engineering | GitHub | https://github.com/davidkimai/Context-Engineering | ★★★★★ Best learning path, 4.1K+ Stars |
| WakeUp-Jin/Practical-Guide-to-Context-Engineering | GitHub | https://github.com/WakeUp-Jin/Practical-Guide-to-Context-Engineering | Seven types of context decomposition |
| Awesome-Context-Engineering | GitHub | https://github.com/Meirtz/Awesome-Context-Engineering | Hundreds of papers, frameworks, and implementation guides |

---

## Appendix: Resource Index

### A. Complete Resource List

#### Academic Papers

| Paper Name | arXiv Number | Core Value |
|------------|-------------|------------|
| Attention Is All You Need | 1706.03762 | Foundation of Transformers |
| Language Models are Few-Shot Learners (GPT-3) | 2005.14165 | Definition of in-context learning |
| Rethinking the Role of Demonstrations | 2202.12837 | Research on the role of examples |
| Lost in the Middle | 2307.03172 | Long context pitfalls |
| Generative Agents (Stanford Town) | 2304.03442 | Memory system architecture |
| MemGPT | 2310.08560 | Virtual memory concept |
| DSPy | 2310.03714 | Compiled context |
| Many-Shot In-Context Learning | 2404.11018 | Effects of large numbers of examples |
| A Survey of Context Engineering for LLMs | 2507.13334 | ★★★★★ Review of over 1400 papers |
| Context Engineering 2.0 | 2510.26493 | Entropy reduction theoretical framework |
| Agentic Context Engineering | 2510.04618 | ACE framework |
| Context Engineering for Multi-Agent | 2508.08322 | Multi-Agent code assistants |
| Context Engineering for AI Agents in OSS | 2510.21413 | OSS project analysis |
#### Official Documentation and Guides

| Resource Name | Link |
|--------------|------|
| Anthropic - Effective Context Engineering | https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents |
| Anthropic User Guides - Prompt Engineering | https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview |
| OpenAI Cookbook | https://github.com/openai/openai-cookbook |
| LlamaIndex High-Level Concepts | https://docs.llamaindex.ai/en/stable/getting_started/concepts/ |
| PromptingGuide.ai | https://www.promptingguide.ai/guides/context-engineering-guide |

#### Blogs and Articles

| Resource Name | Author/Organization | Link |
|--------------|---------------------|------|
| The New Skill in AI is Not Prompting | Phil Schmid | https://www.philschmid.de/context-engineering |
| How Contexts Fail—and How to Fix Them | Drew Breunig | https://www.dbreunig.com/2025/06/22/how-contexts-fail-and-how-to-fix-them.html |
| Practical Tips on Building LLM Agents | Paras Chopra | https://letters.lossfunk.com/p/practical-tips-on-building-llm-agents |
| The Rise of Context Engineering | LangChain | https://blog.langchain.com/the-rise-of-context-engineering/ |
| Context Engineering for Agents | LangChain | https://blog.langchain.com/context-engineering-for-agents/ |
| Lilian Weng - LLM Agents | Lilian Weng | https://lilianweng.github.io/posts/2023-06-23-agent/ |
| Brainwash Your Agent | CAMEL-AI | https://www.camel-ai.org/blogs/brainwash-your-agent-how-we-keep-the-memory-clean |
| Manus Context Engineering | Manus | https://manus.im/zh-cn/blog/Context-Engineering-for-AI-Agents-Lessons-from-Building-Manus |
| Prompt Injection | Simon Willison | https://simonwillison.net/2022/Sep/12/prompt-injection/ |

#### GitHub Repositories

| Repository Name | Stars | Link |
|----------------|-------|------|
| davidkimai/Context-Engineering | 4.1K+ | https://github.com/davidkimai/Context-Engineering |
| Meirtz/Awesome-Context-Engineering | - | https://github.com/Meirtz/Awesome-Context-Engineering |
| phodal/build-agent-context-engineering | - | https://github.com/phodal/build-agent-context-engineering |
| humanlayer/12-factor-agents | - | https://github.com/humanlayer/12-factor-agents |
| langchain-ai/how_to_fix_your_context | - | https://github.com/langchain-ai/how_to_fix_your_context |
| stanfordnlp/dspy | - | https://github.com/stanfordnlp/dspy |
| WakeUp-Jin/Practical-Guide-to-Context-Engineering | - | https://github.com/WakeUp-Jin/Practical-Guide-to-Context-Engineering |
| ginobefun/agentic-design-patterns-cn | - | https://github.com/ginobefun/agentic-design-patterns-cn |
| GAIR-NLP/Context-Engineering-2.0 | - | https://github.com/GAIR-NLP/Context-Engineering-2.0 |
| aurelio-labs/semantic-router | - | https://github.com/aurelio-labs/semantic-router |

#### Intent Recognition and Routing Resources

| Resource Name | Type | Link |
|--------------|------|------|
| Semantic Router | GitHub | https://github.com/aurelio-labs/semantic-router |
| LangChain Router Chains | Documentation | https://python.langchain.com/docs/how_to/routing/ |
| Rasa NLU Intent Recognition | Open Source Framework | https://rasa.com/docs/rasa/nlu-training-data/ |
| DialogFlow Intent Detection | Cloud Service | https://cloud.google.com/dialogflow/docs |
#### Chinese Resources

| Resource Name | Link |
|---------------|------|
| AWS China - Agentic AI Context Engineering | https://aws.amazon.com/cn/blogs/china/agentic-ai-infrastructure-practice-series-nine-context-engineering/ |
| Zhihu - Context Engineering: Introducing Engineering Standards to Prompts | https://zhuanlan.zhihu.com/p/1928378624261731252 |
| CSDN - Context Engineering is the Core Competitiveness | https://blog.csdn.net/Baihai_IDP/article/details/149437955 |
| WeChat Article | https://mp.weixin.qq.com/s/KbviOJ6q-K4ik_wzsUs2dw |

#### E-books and Videos

| Resource Name | Type | Link |
|---------------|------|------|
| Weaviate - The Context Engineering Guide | E-book | https://weaviate.io/ebooks/the-context-engineering-guide |
| Context Engineering: The Outer Loop | Video | YouTube - Hammad Bashir (Chroma CTO) |
| 12-Factor Agents Talk | Video | https://www.youtube.com/watch?v=8kMaTybvDUw |
| DSPy Tutorial | Video | https://towardsdatascience.com/context-engineering-a-comprehensive-hands-on-tutorial-with-dspy/ |

---

### B. Recommended Learning Paths

#### Beginner Path (1-2 weeks)

```
1. Phil Schmid Concept Article → Establish Framework
2. Drew Breunig Failure Modes → Avoid Pitfalls
3. LangChain Four Strategies → Build Methodology
```

#### Intermediate Path (2-4 weeks)

```
4. phodal Chinese Practical Repository → Systematic Practice
5. 12-Factor Agents → Engineering Principles
6. Manus/Anthropic Corporate Case Studies → Production Experience
```

#### Expert Path (1-3 months)

```
7. 1400+ Paper Review → Comprehensive Perspective
8. davidkimai Complete Learning Path → Deep Optimization
9. Contribute to Open Source Projects → Community Involvement
```

---

### C. Quick Reference for Key Technical Points

#### Four Pillars of Context Engineering

1. **Intent Understanding**: Intent classification, slot filling, multi-intent disambiguation, intent routing
2. **Information Retrieval**: RAG, hybrid retrieval, Agentic retrieval
3. **Memory Management**: Short-term/long-term memory, reflection mechanism
4. **Tool Orchestration**: MCP protocol, tool routing, parallel invocation

#### Best Practices for Production Environment

- ✅ Task Atomization (10-15 minute granularity)
- ✅ Use KV Cache (append-only, no modifications)
- ✅ Establish Verification System (clear success/failure at each step)
- ✅ Single Responsibility for Tools (atomic + semantically clear)
- ✅ Context Compression and Isolation (summarization + pruning + sandboxing)
- ❌ Avoid Context Poisoning and Conflicts
- ❌ Prevent Over-Reliance on Long Context

#### Key Metrics for Cost Optimization

- Multi-turn Agent costs grow **quadratically** (50 turns=$2.5, 100 turns=$100)
- KV cache hits can reduce costs by **90%**
- Context summarization can reduce token usage by **60-80%**

---

### D. Resource Value Matrix

| Resource | Theoretical Depth | Practicality | Code Quality | Suitable Audience |
|----------|------------------|--------------|-------------|------------------|
| Phil Schmid Article | ⭐⭐⭐ | ⭐⭐⭐⭐ | - | Everyone |
| LangChain Blog | ⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | Developers |
| 12-Factor Agents | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ | Engineers |
| phodal Repository | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ | Chinese Developers |
| Drew Breunig Article | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | - | Debuggers |
| 1400+ Paper Review | ⭐⭐⭐⭐⭐ | ⭐⭐ | - | Researchers |
| davidkimai Repository | ⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐⭐ | Deep Learners |
| Manus Case Study | ⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐ | Corporate Teams |

---

**Document Version**: v1.1  
**Last Updated**: December 2025  
**Resource Statistics**: 13 papers + 5 official documents + 9 blog posts + 10 GitHub repositories + 4 Chinese resources + 4 e-books/videos + 4 intent recognition resources = **49 resources**

---

> 📌 **Usage Suggestions**: This outline can serve as the skeleton for a tutorial, with each chapter expanded based on the target audience's level. It is recommended to accompany code examples and practical projects, allowing readers to gain hands-on experience while learning theory.