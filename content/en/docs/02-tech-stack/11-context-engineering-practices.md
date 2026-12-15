---
type: Tutorial
status: Published
level: Intermediate
topic:
  - Context Engineering
  - Hands-on Projects
---
# Context Engineering: The Essence of Industry Best Practices

> **Key Insight**: Context engineering is the essence of Agent development. The success of an Agent system does not lie in what model it calls, but in how the system is designed to control the flow of information to the LLM.

---

## 📖 Table of Contents

- [Introduction](#introduction)
- [I. Core Concepts](#i-core-concepts)
  - [What is Context Engineering](#what-is-context-engineering)
  - [Components of Context Engineering](#components-of-context-engineering)
  - [Prompt Engineering vs Context Engineering](#prompt-engineering-vs-context-engineering)
  - [Why Context Engineering is Needed](#why-context-engineering-is-needed)
- [II. Long Context Issues and Solutions](#ii-long-context-issues-and-solutions)
  - [Context-Rot Problem](#context-rot-problem)
  - [Four Categories of Methods in LangChain](#four-categories-of-methods-in-langchain)
- [III. Industry Engineering Practices](#iii-industry-engineering-practices)
  - [Claude Code Engineering Practice](#claude-code-engineering-practice)
  - [Manus Optimization Practice](#manus-optimization-practice)
  - [Spec-Driven Development](#spec-driven-development)
- [IV. Future Outlook](#iv-future-outlook)
- [Conclusion](#conclusion)

---

## Introduction

With the rapid development of AI Agents, a new term "Context Engineering" has entered the public eye. Many people may wonder what the difference is between it and "Prompt Engineering," and whether it is just another new concept.

This article will focus on three core themes:

1. **Concept Definition**: Introduce the basic concepts and core components of context engineering.
2. **Industry Engineering Practices**: In-depth analysis of specific practices in context engineering by well-known industry products.
3. **Future Outlook**: Explore potential directions for the evolution of context engineering.

### Core Questions

- Why is context engineering needed?
- Why is Claude Code so effective?
- What optimizations has Manus made to improve Agents?
- Why will Spec Driven + Context Engineering replace Vibe Coding + Prompt Engineering?

---

## I. Core Concepts

### What is Context Engineering

**Context engineering refers to building dynamic systems to provide the correct information and tools to large language models (LLM) in an appropriate format, enabling the LLM to reasonably complete tasks.**

Context is not just the single prompt you send to the LLM; it should be considered as all the information the model sees before generating a response. Context engineering is the **art and science** of how to fill the limited context with appropriate information.

#### Core Features

- ✅ **Dynamic System Construction**
- ✅ **Providing Correct Information and Tools**
- ✅ **Appropriate Formatting**
- ✅ **Enabling LLM to Reasonably Complete Tasks**

![Concept Diagram of Context Engineering](https://mmbiz.qpic.cn/mmbiz_png/Z6bicxIx5naIYUbHzZuplVicOIQMq1erpbW8rWuY2KZnILQPQT4VpDeUNs1vu4SzSGvm6NFl7oHtMxiaaiaibCmG4Aw/640?wx_fmt=png&tp=webp&wxfrom=5&wx_lazy=1#imgIndex=1)

<sub>Image sourced from the internet</sub>

---

### Components of Context Engineering

A complete context engineering system includes the following **7 core components**:

| No. | Component | Description |
|:---:|:---|:---|
| 1 | **Instruction/System Prompt** | Initial instructions that define the overall behavior of the model, which can (and should) include examples, rules, etc. |
| 2 | **User Prompt** | Immediate tasks or questions posed by the user |
| 3 | **Short-Term Memory** | Previous conversation content between the user and the model, providing context for the current interaction |
| 4 | **Long-Term Memory** | Persistent knowledge base accumulated over multiple conversations, such as user preferences, historical project summaries, and specific facts remembered |
| 5 | **Retrieved Information (RAG)** | External, up-to-date information, including relevant content obtained from documents, databases, or APIs |
| 6 | **Available Tools** | All functions or built-in tool definitions that the model can call (such as checking inventory, sending emails, etc.) |
| 7 | **Structured Output** | Clearly defined format for the model's output, such as a JSON object |

---

### Prompt Engineering vs Context Engineering

![Comparison of Prompt Engineering and Context Engineering](https://mmbiz.qpic.cn/mmbiz_png/Z6bicxIx5naJZu6aVojlqCkAIbPXxdIhFYEmag4Uq8yhkvWHKX7CdPAKKAicCdweL2lQtaethibqp7DMuibW38X7Hw/640?wx_fmt=png&tp=webp&wxfrom=5&wx_lazy=1#imgIndex=2)

Context Engineering represents a shift from traditional Prompt Engineering to a new paradigm.

![Paradigm Shift](https://mmbiz.qpic.cn/mmbiz_jpg/Z6bicxIx5naIYUbHzZuplVicOIQMq1erpbHHZGHEPHtFjvcZBjEeicic2S8rLicqZTma81fIaf46o9UXEic0BrDVUQGA/640?wx_fmt=jpeg&tp=webp&wxfrom=5&wx_lazy=1#imgIndex=3)

#### Comparison Table

| Comparison Dimension | Prompt Engineering | Context Engineering |
|:---|:---|:---|
| **Focus** | Word and phrase techniques and expression methods | Providing comprehensive context |
| **Scope of Influence** | Limited to the expression of task descriptions | Includes documents, examples, rules, patterns, and validation |
| **Analogy** | Like sticking a post-it note | Like writing a detailed script |

---

### Why Context Engineering is Needed

#### Simple Demonstration Comparison

Let's understand the value of context engineering through a simple demonstration:

**❌ Context-Poor Situation:**

> **User**: "Hey, just checking if you're around for a quick sync tomorrow. 嘿，想问一问明天方不方便，我们快速碰个头？"
>
> **AI**: "Thank you for your message. Tomorrow works for me. May I ask what time you had in mind? 感谢来信！明天我有空。你想约在几点？"

**✅ Context-Rich "Magical" Product:**

> **Context**: Your calendar information (showing your schedule is full), past emails with this person (to determine the appropriate informal tone), your contact list (to identify them as a key partner), and tools like `send_invite` or `send_email`.
>
> **AI**: "Hey Jim! Tomorrow's packed on my end, back-to-back all day. Thursday AM free if that works for you? Sent an invite, lmk if it works. 嗨 Jim！明天我这边日程全排满了，从早到晚连轴转。周四上午有空，你看行不？邀请已发，确认下是否合适~"
#### The Value of Context Engineering

Context engineering can bring the following important values:

1. **Reduce AI Failure Rate**: Most Agent failures are not due to model issues, but rather incomplete context.
2. **Ensure Consistency**: AI can adhere to your project patterns and standards.
3. **Support Complex Features**: With complete context, AI can handle multi-step implementations.
4. **Self-Correction**: Verification loops allow AI to automatically correct errors.

---

## 2. Long Context Issues and Solutions

### Context-Rot Problem

As the context length increases, the model's attention mechanism may exhibit a "**corrosion**" phenomenon, leading to a decrease in focus on key information.

![Diagram of Context-Rot Problem](https://mmbiz.qpic.cn/mmbiz_png/Z6bicxIx5naIYUbHzZuplVicOIQMq1erpbaDfZiaOfEnyvux33dlc4900pUPXDcZOCPcib3UrYWFcAVKlKYvhUdduw/640?wx_fmt=png&tp=webp&wxfrom=5&wx_lazy=1#imgIndex=4)

<sub>Image sourced from the internet</sub>

#### Problem Manifestations

- ❌ After generating hallucinations, the model continues to be misled.
- ❌ Ambiguity leads to information conflicts, making the model's behavior unpredictable.
- ❌ Key information is diluted, and as the context grows, the model's attention is分散 (diverted).
- ❌ Large amounts of repetitive text lead to "action paralysis."

#### Influencing Factors

- Context length exceeds the common length during training.
- Limitations of model capabilities.
- Uneven distribution of information density.
- Ambiguity in natural language.

#### Solutions

To address the issues brought by long contexts, the industry has proposed systematic context engineering methodologies:

- **Offload**: Reduce context length through referencing.
- **Retrieve**: Use RAG technology to dynamically retrieve relevant information.
- **Reduce**: Compress and trim redundant information.
- **Isolate**: Divide and conquer by using SubAgents to handle subtasks.

---

### Four Methods of LangChain

In the field of context engineering, three products represent different practical directions:

1. **LangChain**: Represents an Agent framework and toolset, an early Agent framework that provides various infrastructures for Agent development and proposes a set of context management methodologies.
2. **Claude Code**: Represents the upper limit of Code Agent capabilities, setting a benchmark for coding Agents, with unique practices in long and short memory, hierarchical multi-Agent collaboration, etc.
3. **Manus**: Reintroduces Agent capabilities to the public, driving the development of MCP, with unique practices in tool usage, cache design, etc.

LangChain proposes four basic methods for context management:

![Four Methods of LangChain](https://mmbiz.qpic.cn/mmbiz_png/Z6bicxIx5naIYUbHzZuplVicOIQMq1erpbicI4b1ibkhjyorpfcw7LcMI07sMibazVZAbAibSTsuU3qAPCvEjYdfWia5g/640?wx_fmt=png&tp=webp&wxfrom=5&wx_lazy=1#imgIndex=5)

<sub>Image sourced from the internet</sub>

---

#### 1. Offload Context

![Offload Diagram 1](https://mmbiz.qpic.cn/mmbiz_png/Z6bicxIx5naIYUbHzZuplVicOIQMq1erpbOUbiaBMH7icEic06wREx5NNYD6nng2BKyRR5QBQHuB5HgO122feyMjictQ/640?wx_fmt=png&tp=webp&wxfrom=5&wx_lazy=1#imgIndex=6)

![Offload Diagram 2](https://mmbiz.qpic.cn/mmbiz_png/Z6bicxIx5naIYUbHzZuplVicOIQMq1erpb0ib4GYLcE1icRNPVWbWxiaDRUkQHCmQY9kDcLvy4SOtuyyGiaNOIQg7g7w/640?wx_fmt=png&tp=webp&wxfrom=5&wx_lazy=1#imgIndex=7)

<sub>Image sourced from the internet</sub>

**Core Idea**: Save information outside the context window to help the Agent complete tasks. Do not feed all the raw information returned by tools directly to the LLM. Instead, "offload" it to external storage (such as a file system, database, or a dedicated Agent state object), and then only return a lightweight "pointer" to the model.

**Core Components**:
- File System - File system
- Memories - Long-term memory systems (zep, mem0)
- DataBase - Database storage

**Application Scenarios**:
- Long-term memory construction (Claude)
- Task plan storage (Manus)
- User preference recording
- Knowledge base management

---

#### 2. Retrieve Context

**Core Idea**: Simply put, this is the familiar RAG, which controls the quantity and quality of information entering the Context through retrieval and filtering of relevant information.

**Core Components**:
- **Advanced Retrieval (Agentic Search)**: Starting from vector retrieval, gradually evolving into more complex search systems. For example, hybrid recall, GraphRAG combined with graphs, Rerank, etc.
- **Simplified Text Retrieval**: Using tools like llms.txt + grep/find, and obtaining relevant information through multiple rounds of tool calls by the Agent. This is also the implementation method of Claude Code.

**Application Scenarios**:
- Code indexing (DeepWiki)
- TodoList recall
- Recall of too many tools (LangGraph-BigTool, not recommended by Manus, may lead to cache invalidation)
- Knowledge base

---

#### 3. Compress Context

Various methods are used to trim the content of the context, retaining only the tokens needed to complete the task.

![Compress Diagram](https://mmbiz.qpic.cn/mmbiz_png/Z6bicxIx5naJZu6aVojlqCkAIbPXxdIhFj2tN9eKqG3BibYwyaQ8n5mhEHfyarKOLMgNFtqYy0l3oicicd9hUicoGdw/640?wx_fmt=png&tp=webp&wxfrom=5&wx_lazy=1#imgIndex=8)

<sub>Image sourced from the internet</sub>

**Core Components**:
- **Summary Generation**: Extract core information.
- **Rerank**: Remove less relevant information, commonly used in RAG scenarios.
- **Semantic Summarization and Compression**: Maintain concise expression while preserving meaning. If summarization is poor, key information may be lost, or even introduce hallucinations.

**Application Scenarios**:
- Web search
- RAG systems
- Extensive tool usage
- Multi-round chat

---

#### 4. Isolate Context

Very similar to the "divide and conquer" idea of the Workflow era. If the Context pressure of a task is too great, we can break it down and assign subtasks to different SubAgents. This way, the Context content of each Agent is independent, making it clearer and more focused.
![Isolate 示意图](https://mmbiz.qpic.cn/mmbiz_png/Z6bicxIx5naIYUbHzZuplVicOIQMq1erpbGOfmXibgygA23myJtb8CgyZChqO9fmia3tgTBcFMBULLrFN4KpsYIRIg/640?wx_fmt=png&tp=webp&wxfrom=5&wx_lazy=1#imgIndex=9)

<sub>Image source: Internet</sub>

**Core Components**:
- **Environment Isolation**: Environment/sandbox isolation, allowing some content to run outside the LLM environment, similar to "offloading"
- **Multi-Agent Separation**: Independent contexts for different roles, especially important for tasks that are prone to conflicts. "Read-only" tasks are the most suitable

**Application Scenarios**:
- Code execution or data analysis within agents
- Tool invocation by agents
- Complex multi-agent systems (such as Manus)

---

## Three: Industry Engineering Practices

### Engineering Practices of Claude Code

As a benchmark for coding agents, Claude Code has many unique practices in context engineering:

- ✅ **Three-Layer Memory Architecture**: Achieves complete coverage from real-time access to persistent storage
- ✅ **Real-Time Steering Mechanism**: Provides continuous interactive feedback through streaming output
- ✅ **Hierarchical Multi-Agent Collaboration**: A layered architecture with a main agent coordinating and sub-agents executing
- ✅ **Dynamic Context Injection**: Automatically identifies and injects relevant file content

---

#### 1. Three-Layer Memory Architecture

**Challenges**: In long conversations, context management faces challenges such as token limits leading to information loss, traditional compression methods disrupting context continuity, and the inability to support complex multi-round collaboration tasks.

**Solution**: Claude Code has built a three-layer memory system:

- **Short-Term Memory** (current conversation)
- **Mid-Term Memory** (smart compression)
- **Long-Term Memory** (CLAUDE.md project knowledge base)

Achieving complete coverage from real-time access to persistent storage.

**Key Points**:
- 92% threshold automatically triggers smart compression
- 8-segment structured saving of core information
- Cross-session recovery of project background and user preferences

![Three-Layer Memory Architecture](https://mmbiz.qpic.cn/mmbiz_png/Z6bicxIx5naIYUbHzZuplVicOIQMq1erpbkeUc6N2z2woPEo7nsJQVB60RIJvkPm1Vd0vETibH63eC1z9WicVickHNg/640?wx_fmt=png&tp=webp&wxfrom=5&wx_lazy=1#imgIndex=10)

---

#### 2. Real-Time Steering Mechanism

**Challenges**: Traditional agents cannot be interrupted, forcing users to wait for the complete execution to end before making adjustments, leading to resource wastage and poor user experience, and making it difficult to adapt to dynamically changing requirements.

**Solution**: Claude Code uses a dual-engine design with asynchronous message queues + main loop, supporting real-time interruption and resumption. Users can adjust the task direction at any time, and the system automatically saves the state and seamlessly switches.

**Key Points**:
- Asynchronous message queues support real-time interruption
- Main loop for adaptive process control
- Streaming output provides continuous interactive feedback

![Real-Time Steering Mechanism](https://mmbiz.qpic.cn/mmbiz_png/Z6bicxIx5naIYUbHzZuplVicOIQMq1erpb5uM5uucQv57iaxc3tNlauvK4F2UibkzJp53AsAocIvMYyLY2U4vH4jCA/640?wx_fmt=png&tp=webp&wxfrom=5&wx_lazy=1#imgIndex=11)

---

#### 3. Hierarchical Multi-Agent Collaboration

**Challenges**: Complex tasks require concurrent handling of multiple sub-tasks. The single-agent model is prone to context pollution, resource contention, and error propagation, affecting overall execution efficiency and stability.

**Solution**: Claude Code uses a main agent for task coordination and sub-agents for specialized task execution, achieving isolated execution environments. The scheduler controls up to 10 tools running concurrently, ensuring task isolation and resource optimization.

**Key Points**:
- Hierarchical architecture with main agent coordination and sub-agent execution
- Independent execution environments prevent context pollution
- Intelligent scheduler for 10-tool concurrent control

![Hierarchical Multi-Agent Collaboration](https://mmbiz.qpic.cn/mmbiz_png/Z6bicxIx5naIYUbHzZuplVicOIQMq1erpbMibQIJd6X3uPPnWlPBd6GqqFB7qBV4EGF8CxcoRQCsic7rabrsYOQD4g/640?wx_fmt=png&tp=webp&wxfrom=5&wx_lazy=1#imgIndex=12)

---

#### 4. Dynamic Context Injection

**Challenges**: When users mention files or concepts in a conversation, the system cannot automatically associate relevant information, leading to a lack of necessary context, which affects the quality and accuracy of the response.

**Solution**: Claude Code intelligently detects file references in user intentions, automatically reads and injects relevant content into the context, recommends related files based on dependency analysis, and provides syntax highlighting and formatted display, with a maximum limit of 20 files and 8K tokens.

**Key Points**:
- Automatic identification and injection of relevant file content
- Intelligent recommendation based on dependency analysis
- Capacity control and format optimization to enhance user experience

![Dynamic Context Injection](https://mmbiz.qpic.cn/mmbiz_png/Z6bicxIx5naIYUbHzZuplVicOIQMq1erpbsCqH4XEHYbHcKqmoRhDFRgA1WGBWquW5GXIttjiblEpB2ThSsq8v9cw/640?wx_fmt=png&tp=webp&wxfrom=5&wx_lazy=1#imgIndex=13)

---

### Optimization Practices of Manus

Manus has many unique optimization practices in context engineering:

- ✅ **KV Cache Optimization**: Designed around KV caching to significantly reduce costs and latency
- ✅ **Tool Masking**: Masking rather than removing tools to maintain context stability
- ✅ **File System Memory**: Using the file system as the ultimate context
- ✅ **Attention Manipulation**: Manipulating attention through repetition to maintain consistency of goals
- ✅ **Error Retention**: Retaining error content to allow the model to learn from failures
- ✅ **Diversity Enhancement**: Avoiding the trap of few-shot examples and increasing structured variations

---

#### 1. Designing Around KV Caching

**Background**: As each step progresses, the context continuously grows while the output remains relatively short. This makes the pre-filling and decoding ratio of agents highly skewed compared to chatbots. In Manus, the average input to output token ratio is approximately **100:1**.

**Value**: Contexts with the same prefix can leverage KV caching, significantly reducing the time and inference cost for generating the first token. When using Claude Sonnet:
- Cached input tokens: **$0.30 per million tokens**
- Uncached: **$3.00 per million tokens**
- **Tenfold cost difference!**

**Key Points**:
- Maintain a stable prefix, as timestamps can invalidate KV caching
- Ensure context is only appended to, making JSON serialization deterministic; unstable key order can disrupt caching
- Explicitly mark cache breakpoints when necessary
![KV 缓存设计](https://mmbiz.qpic.cn/mmbiz_png/Z6bicxIx5naJZu6aVojlqCkAIbPXxdIhFLyC6sncrs9ibnCLD060CbiaeWrfflmQOjzPIAQxTU8JvldaIxicy7IvaA/640?wx_fmt=png&tp=webp&wxfrom=5&wx_lazy=1#imgIndex=14)

---

#### 2. Masking, Not Removing Tools

**Challenge**: The explosive growth in the number of tools makes it more likely for the model to choose incorrect actions or take inefficient paths, but it is important to avoid dynamically adding or removing tools during iterations:
- Dynamic changes can cause the KV cache to become invalid
- The model may become confused by tools that are no longer defined

**Solution**: Manus uses a context-aware state machine to manage tool availability, masking the logits of tokens during decoding to prevent or enforce the selection of certain tools based on the current context.

**Key Points**:
- In practice, most model providers and inference frameworks support some form of response prefill (Response Prefill), which allows you to constrain the action space without modifying the tool definitions

![Tool Masking](https://mmbiz.qpic.cn/mmbiz_png/Z6bicxIx5naJZu6aVojlqCkAIbPXxdIhFW9jQa2k1MCT21hb8oictdibWzZxCFOlZoZZnH1yiaGFx1ibHE17picazYYA/640?wx_fmt=png&tp=webp&wxfrom=5&wx_lazy=1#imgIndex=15)

---

#### 3. Using the File System as Context

**Pain Points**: The current context window limitation brings three common pain points:
- Observations can be very large, easily exceeding the context limit
- Model performance often degrades beyond a certain context length
- Even with KV caching, the cost of long inputs remains high

**Solution**: Manus treats the file system as the **ultimate context**: unlimited in size, naturally persistent, and directly manipulable by the Agent. The model learns to write to and read from files as needed—not only using the file system as storage but also as a structured external memory.

**Key Points**:
- As long as the URL is retained, web content can be removed from the context
- If the document path is still retained in the sandbox, the document content can be omitted
- This allows Manus to shorten the context length without permanently losing information

![File System as Context](https://mmbiz.qpic.cn/mmbiz_png/Z6bicxIx5naJZu6aVojlqCkAIbPXxdIhFNMgyibbAxFyUBmZkfw7U5Hoia4Fzro2xVdA6erNRZcuaJbUgjk5L934A/640?wx_fmt=png&tp=webp&wxfrom=5&wx_lazy=1#imgIndex=16)

---

#### 4. Manipulating Attention through Repetition

**Challenge**: A typical task in Manus requires about **50 tool calls**. This is a long loop—since Manus relies on LLMs for decision-making, it is easy to drift off-topic or forget early goals, especially in long contexts or complex tasks.

**Solution**: Manus continuously rewrites the to-do list, restating the goals at the end of the context. This pushes the global plan into the model's recent attention span, avoiding the "lost in the middle" issue.

**Key Points**:
- Avoid the "lost in the middle" issue
- Maintain goal consistency
- Enhance long task execution capability
- No architectural changes required

![Repetition to Manipulate Attention](https://mmbiz.qpic.cn/mmbiz_png/Z6bicxIx5naJZu6aVojlqCkAIbPXxdIhFTd2bISe7YRbPdnmplhfIyHl9cgAichBUBnspQ1A6cFfpsGxTW4XXH8Q/640?wx_fmt=png&tp=webp&wxfrom=5&wx_lazy=1#imgIndex=17)

---

#### 5. Retaining Error Content

**Issue**: In multi-step tasks, failure is not an exception; it is part of the loop. However, a common impulse is to hide these errors, which comes at a cost: **erasing failures removes evidence. Without evidence, the model cannot adapt.**

**Solution**: Manus retains failed attempts in the context. When the model sees a failed action—along with the resulting observations or stack traces—it implicitly updates its internal beliefs. This changes its prior, reducing the likelihood of repeating the same errors.

**Key Points**:
- The model learns from errors
- Reduces the probability of repeating errors
- Provides negative training samples
- Enhances adaptability

![Retaining Error Content](https://mmbiz.qpic.cn/mmbiz_png/Z6bicxIx5naIYUbHzZuplVicOIQMq1erpbxaXLQdqMvQlmcTcLMXnFOuzEb9KUdgUz1LazWq3xXGlNUxLPXdqeJg/640?wx_fmt=png&tp=webp&wxfrom=5&wx_lazy=1#imgIndex=18)

---

#### 6. Avoid Being Trapped by Few-Shot Examples

**Issue**: Few-Shot is a common technique to improve LLM output. However, in Agent systems, it can subtly backfire. LLMs tend to mimic behavior patterns in the context, leading to drift, overgeneralization, or hallucinations.

**Solution**: Increase diversity. Manus introduces a small amount of structured variation in actions and observations—different serialization templates, alternative phrasing, minor noise in sequence or format.

**Key Points**:
- Different serialization templates
- Alternative phrasing
- Minor variations in sequence
- Controlled noise in format

![Avoiding Few-Shot Traps](https://mmbiz.qpic.cn/mmbiz_png/Z6bicxIx5naIYUbHzZuplVicOIQMq1erpbxaXLQdqMvQlmcTcLMXnFOuzEb9KUdgUz1LazWq3xXGlNUxLPXdqeJg/640?wx_fmt=png&tp=webp&wxfrom=5&wx_lazy=1#imgIndex=19)

---

### Spec-Driven Development

Transitioning from prompt-based to spec-driven development paradigms.

#### Limitations of Vibe Coding

The traditional Vibe Coding model (Prompt → Code) has notable limitations:

1. **Unrealistic Expectations**: Expecting users to write high-quality prompts is unrealistic
2. **Technical Debt**: Rapidly iterated generated code often lacks adequate documentation, unit tests, or architectural constraints, making it prone to technical debt
3. **Maintenance Difficulty**: Developers may not fully understand the generated code, leading to significant difficulties when debugging, modifying, or extending functionality

---

#### The Concept of Spec-Driven

**Solution**: Adopt Spec-Driven Development

- ❌ **Vibe Coding**: `Prompt → Code`
- ✅ **Spec-Driven Development**: `Prompt → Requirements → Design → Tasks → Code`

**Key Advantages**:
- Prioritize defining requirement documents, system designs, and task lists to ensure clear logic and alignment with business goals
- Standardization facilitates targeted training and fine-tuning of LLM responses
- Standardization helps build comprehensive contexts, including data, entities, and interactions
- More helpful for maintaining large projects and collaborating in teams
---

#### Implementation of Kiro

In its specific implementation, the Kiro project adopted a specification-driven development approach:

![Kiro Implementation](https://mmbiz.qpic.cn/mmbiz_png/Z6bicxIx5naIYUbHzZuplVicOIQMq1erpb6s2ztG492JaAMIdM42d4MZuBicwpfU9ZyVb5ibBXUTno1hsG6ydgqVtQ/640?wx_fmt=png&tp=webp&wxfrom=5&wx_lazy=1#imgIndex=20)

**1. requirement.md**

Defines the Stories for software usage, which follow a format called EARS (Easy Approach to Requirements Syntax):

```
WHEN [condition/event] THE SYSTEM SHALL [expected behavior]
```

Generated by the LLM based on requirements, and can be reviewed and modified.

**2. design.md**

Lists various technical details in detail:
- Architecture design and module decomposition
- Interfaces and processes
- Database table structure
- Front-end implementation

**3. tasks.md**

- Breaks down the development process into tasks
- Each task is defined as a TODO List
- A button can be clicked to start the development process of a Task
- Real-time updates and status traceability

---

## 4. Future Prospects

### From Context Engineering to Environment Engineering

> LLMs are currently like being in a closed room, where we communicate with them via text messages. In the future, they will need more complete senses.
>
> **Context engineering is still an intermediate state, while environment engineering is the ultimate goal.**

#### Comparison of Three Stages

| Stage | Main Content | Features and Limitations |
|:---|:---|:---|
| **Prompt Engineering** | Designing high-quality single prompts to guide model output | Static, one-time, dependent on human writing, lacks dynamic adaptability |
| **Context Engineering** | Dynamically collecting, organizing, and injecting multi-modal, multi-dimensional context information | Focuses on "model input," improves agent performance, but remains model-centric |
| **Environment Engineering** | Building a continuously evolving, perceptible, and interactive intelligent environment | Focuses on "the world the model is in," AI not only perceives the environment but can also actively shape it |

---

### Why is Environment Engineering the Ultimate Goal?

1. **Broader Scope**: The environment not only includes context but also encompasses the dynamically changing world state, rules, interaction history, feedback mechanisms, etc.

2. **Proactivity**: AI Agents no longer just "passively" receive context but "actively" perceive, explore, and influence the environment.

3. **Bidirectional Interaction**: Environment engineering emphasizes the bidirectional interaction between AI and the environment, supporting more complex intelligent behaviors such as continuous learning, self-adaptation, and collaboration.

4. **Real-World Interaction**: In environment engineering, AI inputs and outputs are not limited to text or structured data but include real-world perception, actions, and long-term impacts.

---

## Summary

Through the analysis of products such as **Claude Code, Manus, and Kiro**, we can see the critical role of context engineering in modern AI systems. It not only addresses the limitations of traditional prompt engineering but also provides a systematic methodology for building smarter and more reliable AI Agents.

### Key Points

✅ **Four Categories of LangChain Methods**: Offload, Retrieve, Reduce, Isolate, forming the basic framework for context management

✅ **Claude Code Practices**: Three-layer memory architecture, real-time steering mechanism, hierarchical multi-agent collaboration, dynamic context injection

✅ **Manus Optimizations**: KV cache optimization, tool masking, file system memory, attention manipulation, error retention

✅ **Kiro Paradigm**: From Vibe Coding to Spec-Driven Development, a specification-driven development model

### Future Directions

In the future, as the concept of **environment engineering** matures, we will see AI systems evolve from passively receiving context to actively perceiving and shaping the environment, achieving more advanced levels of intelligent interaction.

---

## 📚 Related Resources

- [Complete Guide to Context Engineering](./18-context-engineering-guide.md) - Detailed explanation of 7 core components
- [Long Context Traps and Repair Techniques](./14-context-engineering.md) - 6 repair methods
- [Complete Tutorial on Agent Memory](./15-agent-memory.md) - Memory system design
- [12-Factor Agent Architecture](./12-factor-agent-architecture.md) - Engineering practices
- [Best Practices for Claude Code](./17-claude-code-best-practices.md) - Top product experiences

---

<div align="center">
<sub>This article summarizes the best practices in context engineering in the industry, hoping to help you build your Agent system.</sub>
</div>
