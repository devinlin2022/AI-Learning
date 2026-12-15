---
type: Tutorial
status: Published
level: Intermediate
topic:
  - Frameworks & Tools
---
✴️ The Most Comprehensive and High-Quality Context Engineering Resource Collection

> **Context Engineering (Context Engineering)**: The art and science of carefully selecting and placing the most relevant content from the ever-changing information universe into a limited context window. Essentially, it is a process of "entropy reduction" — converting high-entropy raw context into a low-entropy representation that machines can understand.

---

## 🎯 **I. Core Concepts Introduction (Building the Framework)**

### 1. **The New Skill in AI is Not Prompting, It's Context Engineering**

- **Author**: Philipp Schmid (Senior AI Engineer at Google DeepMind)
- **Link**: https://www.philschmid.de/context-engineering
- **Core Value**: ★★★★★ (Must-read for beginners)
- **Key Points**:
    - **First Systematic Definition**: Context Engineering ≠ Prompt Engineering; it is a dynamic system rather than a static string
    - **Six-Layer Context Model**: Instructions/Prompts, Short-term Memory, Long-term Memory, RAG Retrieval, Tool Definitions, Structured Output
    - **Classic Case Comparison**: The difference between a simple Demo and a Magic Agent lies in the quality of the context
    - **Core Formula**: Correct Information + Correct Tools + Correct Timing + Correct Format = Effective Agent
- **Target Audience**: All developers, quickly establish a terminology system and framework understanding

### 2. **Summary of Context Engineering Techniques (Chinese Narrative Version)**

- **Included Resources**:
    - Paper: https://arxiv.org/pdf/2510.26493
    - Repository: https://github.com/GAIR-NLP/Context-Engineering-2.0
    - WeChat Article: https://mp.weixin.qq.com/s/KbviOJ6q-K4ik_wzsUs2dw
- **Core Value**: ★★★★★ (Theoretical depth)
- **Key Points**:
    - **Historical Perspective**: Context Engineering can be traced back over 20 years, not a new creation of the LLM era
    - **Entropy Reduction Theory**: RAG (Documents → Fragments), CoT (Fuzzy Reasoning → Logical Chain), Multimodal (High-Entropy Data → Shared Vector Space)
    - **2.0 Core Strategies**:
        - Text Processing: Timestamp Marking, Function/Semantic Labels, QA Pair Compression, Hierarchical Notes
        - Selection Strategies: Semantic Relevance, Logical Dependency, Timeliness, Information Deduplication, User Preferences
- **Target Audience**: Researchers, requiring theoretical depth and evolutionary context

---

## 🛠️ **II. Practical Methodologies (Implementable Processes)**

### 3. **Context Engineering for Agents (Official LangChain)**

- **Author**: Harrison Chase (Co-founder and CEO of LangChain)
- **Link**: https://blog.langchain.com/context-engineering-for-agents/
- **Companion Repository**: https://github.com/langchain-ai/how_to_fix_your_context
- **Core Value**: ★★★★★ (Practical framework)
- **Four Major Strategy Frameworks**:
    1. **Write Context (Writing)**: Scratchpads, Short-term/Long-term Memory, LangMem
    2. **Select Context (Selection)**: Dynamic Retrieval, Tool Filtering (BigTool), RAG Optimization
    3. **Compress Context (Compression)**: Summarization (Recursive/Hierarchical), Pruning (Time/Token)
    4. **Isolate Context (Isolation)**: Multi-Agent, Sandbox Environments, State Objects
- **Technical Stack Support**: LangGraph + LangSmith closed-loop testing
- **Target Audience**: Developers using the LangChain ecosystem, with complete code examples

### 4. **12-Factor Agents (Engineering Principles)**

- **Author**: Dex Horthy (Founder of HumanLayer)
- **Link**: https://github.com/humanlayer/12-factor-agents
- **Core Value**: ★★★★★ (Production-level methodology)
- **12 Core Principles** (Analogous to 12-Factor App):
    - Factor 1: Natural Language → Tool Invocation
    - Factor 2: Own Your Prompts
    - **Factor 3: Own Your Context Window** (Most critical)
    - Factor 4: Tools as Structured Output
    - Factor 5-12: State Management, Pause/Resume, Human-Machine Collaboration, Control Flow, Error Handling, Small and Focused, Multi-Channel, Stateless Reducer
- **Core Viewpoints**:
    - 80% of the Agent is deterministic code + 20% LLM invocation
    - Do not blindly trust frameworks; own the core components
    - Costs grow quadratically; optimization is essential
- **Target Audience**: Engineers who need to build production-level Agents

### 5. **phodal/build-agent-context-engineering (Most Comprehensive Chinese Practical Guide)**

- **Author**: phodal (Senior Architect at ThoughtWorks)
- **Link**: https://github.com/phodal/build-agent-context-engineering
- **Core Value**: ★★★★★ (Most systematic in Chinese)
- **Four Major Learning Paths**:
    1. **Structured Prompt Engineering**: Input/Output Structuring, Chain Design, Routing and Distribution
    2. **Context Engineering and RAG**: Keywords + Semantics + Graph Retrieval, Query Rewriting, HyDE, Reordering
    3. **Tool System Design**: Clear Semantics, Stateless, Atomic, Minimum Privilege, MCP Protocol
    4. **Agent Planning and Multi-Agent**: Pre-Decomposition vs. Interleaved Decomposition, Memory System, Self-Improvement
- **Classic Cases**: GitHub Copilot context priority sorting, Cursor Rule design
- **Target Audience**: Chinese developers, building a complete Agent system from scratch

---

## 🔬 **III. Problem Diagnosis and Repair (Pitfall Avoidance Guide)**

### 6. **How Contexts Fail—and How to Fix Them**

- **Author**: Drew Breunig (Independent Researcher)
- **Link**: https://www.dbreunig.com/2025/06/22/how-contexts-fail-and-how-to-fix-them.html
- **Core Value**: ★★★★★ (Negative examples + countermeasures)
- **Four Context Failure Modes**:
    1. **Context Poisoning (Poisoning)**: Hallucination errors are repeatedly referenced
        - Case: Gemini playing Pokémon with a polluted target, falling into a loop
    2. **Context Distraction (Distraction)**: Overlong context leads to repeated historical actions
        - Data: Llama 3.1 405B's accuracy begins to decline at 32K
    3. **Context Confusion (Confusion)**: Irrelevant tools/information interfere with responses
        - Case: Berkeley tests show all models' accuracy decreases in multi-tool scenarios
    4. **Context Clash (Clash)**: Information conflicts in multi-turn dialogues
        - Data: Sharded prompts cause o3 performance to drop from 98.1% to 64.1%
- **Repair Strategies**: Dynamic tool loading, context isolation, summarization and compression
- **Target Audience**: Developers debugging Agent systems
### 7. **Practical Tips on Building LLM Agents**

- **Author**: Paras Chopra (Founder of Lossfunk)
- **Link**: https://letters.lossfunk.com/p/practical-tips-on-building-llm-agents
- **Core Value**: ★★★★☆ (Frontline experience + cost considerations)
- **6 Practical Insights**:
    1. **Task Splitting**: Each atomic task ≤ 10-15 minutes (METR data: success rate ~90%)
    2. **Single LLM + Long Context**: Avoid RAG fragmentation, input entire files into the context
    3. **Verification System**: Clearly define success/failure criteria at each step to prevent error accumulation
    4. **Repeat Key Information**: Regularly repeat to-do lists to combat "forgetfulness"
    5. **Tool Read/Write**: Allow the LLM to build its own context rather than pre-filling
    6. **Caching Strategy**: Costs grow quadratically (50 rounds = $2.5, 100 rounds = $100), must hit KV cache to reduce costs to 1/10
- **Real Metrics**: Cline error rate reduced from 20% to <5% (using LLM-generated diff instead of fast-diff model)
- **Target Audience**: Product managers, entrepreneurs, developers needing cost optimization

---

## 🏢 **Four, Enterprise Practical Cases (Production Environment Experience)**

### 8. **Context Engineering for AI Agents: Lessons from Building Manus**

- **Author**: Yichao Ji (Co-founder of Manus)
- **Link**: https://manus.im/zh-cn/blog/Context-Engineering-for-AI-Agents-Lessons-from-Building-Manus
- **Core Value**: ★★★★★ (Enterprise-level pitfalls)
- **Core Experiences**:
    - **KV Cache Optimization**: Only append, do not modify, improve hit rate by 10 times, reduce costs to 1/10
    - **Tool Masking**: Dynamically display/hide tools to avoid context confusion
    - **File System as Context**: Allow the Agent to read/write Memory files for persistent information
    - **Repetition to Control Attention**: Repeat key information at the end of the context to enhance model focus
    - **Retain Error Information**: Do not rush to clean up errors, LLM needs error context for self-correction
    - **Avoid Few-shot Traps**: Too many few-shot examples can deviate from the current task
- **Target Audience**: Developers optimizing long-task Agents, teams needing to control latency and costs

### 9. **Effective Context Engineering for AI Agents (Anthropic Official)**

- **Link**: https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents
- **Core Value**: ★★★★★ (Claude team practices)
- **Official Definition**: "Context engineering is the art and science of carefully selecting the most relevant content from the ever-changing universe of information and placing it into the limited context window"
- **Three Dimensions**:
    - **Effective Context**: Prompts, tool definitions, few-shot examples
    - **Real-time Retrieval**: Dynamic tool invocation, RAG enhancement
    - **Long Task Management**: Context compression, note-taking system, sub-Agent isolation
- **Best Practices**: Managing limited attention budget, avoiding context decay, managing hundreds of rounds of dialogue
- **Target Audience**: Developers using Claude series models

### 10. **Brainwash Your Agent: How We Keep the Memory Clean**

- **Author**: CAMEL-AI Team
- **Link**: https://www.camel-ai.org/blogs/brainwash-your-agent-how-we-keep-the-memory-clean
- **Core Value**: ★★★★☆ (Memory management techniques)
- **Core Concept**: "Brainwashing" the Agent = actively cleaning memory, discarding noise
- **Three Techniques**:
    1. **Context Summarization**: Extract key components, automatically trigger compression
    2. **Workflow Memory**: Record past strategies for reuse
    3. **Tool Output Caching**: Store large outputs externally to avoid context bloat
- **Benefits**: Maintain focus in long-term tasks, reduce token consumption, avoid side-task interference
- **Challenges**: Risk of information loss (requires balancing)
- **Target Audience**: Developers of long workflows Agents, open-source contributors

---

## 📚 **Five, Academic Reviews and Cutting-edge Research**

### 11. **A Survey of Context Engineering for Large Language Models**

- **Paper**: https://arxiv.org/pdf/2507.13334
- **Repository**: https://github.com/Meirtz/Awesome-Context-Engineering
- **Core Value**: ★★★★★ (Most comprehensive review)
- **Research Scale**: Analyze 1400+ papers, 160+ pages
- **Content Framework**:
    - **Core Mechanisms**: Retrieval-augmented generation, context processing, memory management
    - **Advantage Analysis**: Performance improvement, resource optimization, reduction of hallucinations
    - **Improvement Directions**: Efficiency optimization, evaluation standards, long context challenges
- **Classification System**: Basic concepts, memory systems, RAG, long context, structured data, self-generated context, Agent communication, evaluation
- **Target Audience**: Researchers, architects needing a panoramic view

### 12. **Context Engineering 2.0: The Context of Context Engineering**

- **Paper**: https://arxiv.org/pdf/2510.26493
- **Repository**: https://github.com/GAIR-NLP/Context-Engineering-2.0
- **Core Value**: ★★★★☆ (Concept evolution)
- **Core Contributions**:
    - Propose the concept of **Context Engineering 2.0** (Agent-centric intelligence)
    - Position CE as a **entropy reduction process** theoretical framework
    - Strategy Classification: Text processing (timestamps/labels/QA/hierarchical) + selection strategies (semantic/logical/timeliness/deduplication/preferences)
- **Citation Network**: Connect numerous related works, establish a knowledge graph
- **Target Audience**: Theoretical researchers, academic personnel needing citation context

---

## 💻 **Six, Open-source Tools and Code Repositories**

### 13. **davidkimai/Context-Engineering**

- **Link**: https://github.com/davidkimai/Context-Engineering
- **Stars**: 4.1K+ (Widely recognized by the community)
- **Core Value**: ★★★★★ (Best learning path)
- **Content Modules**:
    - Basic learning path: From atomic concepts to meta-recursion
    - Operational templates: Mathematical models, RAG architecture, memory design
    - Advanced examples: Tool integration, context pruning, cognitive tools
    - Context protocol: Standardized specifications
    - Agent system: Complete architectural reference
- **Cited Research**: ICML, NeurIPS cutting-edge results
- **Target Audience**: Developers needing to delve into symbolic mechanisms and optimization
### 14. **WakeUp-Jin/Practical-Guide-to-Context-Engineering**

- **Link**: https://github.com/WakeUp-Jin/Practical-Guide-to-Context-Engineering
- **Core Value**: ★★★★☆ (Practical Guide)
- **Seven Types of Context Decomposition**: System Prompt, User Input, Short-term Memory, Long-term Memory, RAG, Tool Output, Structured Output
- **Content Coverage**: Basic Techniques, Management Strategies, Agent Architecture, Evaluation Methods
- **Features**: Encourages Community Contributions, Project Practice Cases
- **Target Audience**: Developers Needing Structured Navigation

### 15. **ginobefun/agentic-design-patterns-cn**

- **Link**: https://github.com/ginobefun/agentic-design-patterns-cn/tree/main
- **Core Value**: ★★★★☆ (Design Patterns)
- **Content**: Bilingual Translation of *Agentic Design Patterns*
- **Pattern Library**: Prompt Chain, Reflection, Tool Usage, Multi-Agent, Memory Management, Protocol Design, Exception Handling, RAG Integration, Production Patterns
- **Context Engineering Relevance**: Supports Continuity and Context Management through Patterns
- **Target Audience**: AI Engineers, Architects, Product Managers

---

## 🎥 **Seven, Video and Multimedia Resources**

### 16. **Context Engineering: The Outer Loop**

- **Author**: Hammad Bashir (Chroma CTO)
- **Platform**: YouTube
- **Duration**: 30 minutes
- **Core Value**: ★★★★☆ (Visual Demonstration)
- **Content**: How to Build an Outer Loop Dynamic Context with a Vector Database
- **Technology Stack**: Chroma + Vector Retrieval + Dynamic Context Construction
- **Target Audience**: Visual Learners, Developers Needing Practical Demonstrations

### 17. **AI Engineer World's Fair Talk: 12-Factor Agents**

- **Link**: https://www.youtube.com/watch?v=8kMaTybvDUw
- **Speaker**: Dex Horthy
- **Core Value**: ★★★★☆ (Live Presentation)
- **Content**: On-site Explanation of the 12-Factor Agents Methodology
- **Target Audience**: Attendees, Learners Needing Systematic Understanding

---

## 📖 **Eight, E-books and Comprehensive Guides**

### 18. **The Context Engineering Guide**

- **Publisher**: Weaviate
- **Link**: https://weaviate.io/ebooks/the-context-engineering-guide
- **Core Value**: ★★★★☆ (Complete eBook)
- **Chapter Coverage**:
    - Agent Architecture Design
    - Query Augmentation Techniques
    - Retrieval Strategy Optimization
    - Memory System Construction
    - Tool Integration Solutions
    - Production-grade Patterns
- **Features**: Practical Architectural Patterns, Reliability Assurance
- **Target Audience**: Developers Needing Systematic Learning

---

## 🎯 **Recommended Learning Paths**

### **Beginner Path (1-2 Weeks)**

1. Read Philipp Schmid's Concept Articles (Build Framework)
2. Learn Drew Breunig's Failure Patterns (Avoid Pitfalls)
3. Browse LangChain's Four Strategies (Establish Methodology)

### **Intermediate Path (2-4 Weeks)**

4. Dive into phodal's Chinese Practical Repository (Systematic Practice)
5. Study 12-Factor Agents (Engineering Principles)
6. Learn from Manus/Anthropic's Enterprise Cases (Production Experience)

### **Expert Path (1-3 Months)**

7. Read 1400+ Paper Reviews (Holistic Perspective)
8. Practice davidkimai's Complete Learning Path (Deep Optimization)
9. Contribute to Open Source Projects (Community Participation)

---

## 📊 **Key Technical Points Quick Reference**

### **Three Pillars of Context Engineering**

1. **Information Retrieval**: RAG, Hybrid Retrieval, Agentic Retrieval
2. **Memory Management**: Short-term/Long-term Memory, Reflection Mechanism
3. **Tool Orchestration**: MCP Protocol, Tool Routing, Parallel Invocation

### **Best Practices for Production Environment**

- ✅ Task Atomization (10-15 minute granularity)
- ✅ Use KV Cache (Append-only, no modifications)
- ✅ Establish Verification System (Clear success/failure at each step)
- ✅ Tool Single Responsibility (Atomic + Semantically Clear)
- ✅ Context Compression and Isolation (Summarization + Pruning + Sandboxing)
- ❌ Avoid Context Poisoning and Conflicts
- ❌ Prevent Over-reliance on Long Context

### **Key Metrics for Cost Optimization**

- Multi-turn Agent Costs Show **Quadratic Growth** (50 turns = $2.5, 100 turns = $100)
- KV Cache Hits Can Reduce **90% Cost**
- Context Summarization Can Reduce **60-80% Tokens**

---

## 🌟 **Resource Value Matrix**

| Resource | Theoretical Depth | Practicality | Code Quality | Suitable Audience |
| --- | --- | --- | --- | --- |
| Philipp Schmid Articles | ⭐⭐⭐ | ⭐⭐⭐⭐ | - | Everyone |
| LangChain Blog | ⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | Developers |
| 12-Factor Agents | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ | Engineers |
| phodal Repository | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ | Chinese Developers |
| Drew Breunig Articles | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | - | Debuggers |
| 1400+ Paper Reviews | ⭐⭐⭐⭐⭐ | ⭐⭐ | - | Researchers |
| davidkimai Repository | ⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐⭐ | Deep Learners |
| Manus Case | ⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐ | Enterprise Teams |

---

**This Collection Represents the Latest Developments in the Field of Context Engineering (as of 2025), Covering a Complete Knowledge System from Theoretical Foundations to Production Practices!** 🚀