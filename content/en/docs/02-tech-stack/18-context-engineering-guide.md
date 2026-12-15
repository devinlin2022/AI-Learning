---
type: Tutorial
status: Published
level: Intermediate
topic:
  - Context Engineering
  - Hands-on Projects
  - Foundation Models
---
# Complete Guide to Context Engineering: Designing Systems to Control Information Flow to LLMs

> **Core Concept**: Context engineering is the discipline of designing architectures to provide the right information to LLMs at the right time. This is not about changing the model itself, but building bridges that connect the model to the external world.

## Table of Contents

- [What is Context Engineering?](#什么是上下文工程)
- [Core Components](#核心组件)
  - [1. Agents - The Decision-Making Brain](#1-agents---决策大脑)
  - [2. Query Augmentation - Query Enhancement](#2-query-augmentation---查询增强)
  - [3. Retrieval - Retrieval System](#3-retrieval---检索系统)
  - [4. Prompting Techniques - Prompting Techniques](#4-prompting-techniques---提示技巧)
  - [5. Memory - Memory System](#5-memory---记忆系统)
  - [6. Tools - Tool Integration](#6-tools---工具集成)
- [Summary](#总结)

---

## What is Context Engineering?

Every developer who builds applications using large language models (LLMs) encounters the same bottleneck. You start with a powerful model that can write, summarize, and reason, demonstrating impressive capabilities. But when you try to apply it to real-world problems, cracks begin to appear:

- Unable to answer questions about your private documents
- Unaware of events that happened yesterday
- Confidently fabricates answers when it doesn't know them

**The problem lies not in the model's intelligence, but in its fundamental disconnection.**

This isolation is a direct result of a core architectural limitation: the **context window**. The context window is the model's active working memory—limited space that stores current task instructions and information. Every character, number, and punctuation mark consumes space in this window. Like a whiteboard, once it's full, old information is erased to make room for new instructions, potentially losing important details.

![Context Engineering System Architecture](../../figures/context-engineering-system.png)

This flowchart illustrates the **workflow of an intelligent Agent system**, including user interaction, memory management, Agent decision-making, tool invocation, and other steps, as follows:

### 1. Core Modules

- **User (用户)**: The entity that initiates the request.
- **Input (输入)**: The entry point for receiving user requests.
- **Agent (智能代理)**: The core decision-making unit of the system.
- **Short-Term Memory (短期记忆)**: Stores conversation context (chat history).
- **Long-Term Memory (长期记忆)**: Contains the MCP (possibly a memory management component) and database for long-term information storage.
- **RAG (检索增强生成)**: Retrieves information from long-term memory via vector search.
- **Action Tools (行动工具)**: Functional tools that the Agent can invoke (such as code, scheduling, etc.).
- **Prompt (提示词)**: The instruction carrier that carries the request and context.
- **Answer (回答)**: The final result fed back to the user.

### 2. Workflow (By Numbered Steps)

1. **User Initiates Request**: The user sends their request to the Input module.
2. **Input Passed to Agent**: The Input module forwards the request to the Agent.
3. **Agent Decision-Making**:
    - If external information is needed, triggers RAG to perform vector retrieval from the long-term memory database.
    - If an operation needs to be executed, invokes Action Tools.
4. **Tools Return Results**: Action Tools send the operation results back to the Agent.
5. **Update Prompt**: The Agent integrates the results into the Prompt, enriching the context.
6. **Generate Answer**: The Agent generates the Answer based on the integrated information.
7. **Store Short-Term Memory**: The conversation context is stored in Short-Term Memory for subsequent interactions.
8. **Update Long-Term Memory**: The final answer is added to Long-Term Memory, accumulating as long-term knowledge.

This process embodies the complete logic of an intelligent Agent: **receive request → decision to call resources → integrate information → generate feedback → consolidate memory**. It combines short-term context and long-term knowledge bases, enhancing the coherence and richness of interactions.

You cannot fix this fundamental limitation by simply writing better prompts. **You must build a system around the model. This is context engineering.**

---

## Core Components

Context engineering consists of 6 core components, each addressing specific challenges in LLM applications:

### 1. Agents - The Decision-Making Brain

**Definition**: A decision-making system that orchestrates how and when information is used.

#### What is an Agent?

In the context of large language models, an AI Agent is one that can:

1. **Dynamically Decide Information Flow**: Decide the next steps based on what it has learned, rather than following a predetermined path.
2. **Maintain State Across Multiple Interactions**: Remember what has been done and use historical information to guide future decisions.
3. **Adaptively Use Tools**: Select and combine available tools in ways not explicitly programmed.
4. **Modify Methods Based on Results**: Try different approaches when a strategy fails.

#### Types of Agent Architectures

**Single-Agent Architecture**:
- Attempts to handle all tasks on its own.
- Suitable for workflows of moderate complexity.

**Multi-Agent Architecture**:
- Distributes work among specialized Agents.
- Allows for complex workflows but introduces coordination challenges.

#### Challenges of the Context Window

LLMs have limited information capacity because the context window can only hold so much information at once. Each time an Agent processes information, it needs to decide:

- Which information should remain active in the context window.
- Which should be externally stored and retrieved when needed.
- Which can be summarized or compressed to save space.
- How much space to reserve for inference and planning.

#### Common Types of Context Errors

**Context Poisoning**:
- Incorrect or hallucinatory information enters the context.
- These errors persist and compound because the Agent reuses and builds upon this context.

**Context Distraction**:
- The Agent is burdened by too much past information (history, tool outputs, summaries).
- Over-reliance on past behaviors rather than fresh reasoning.

**Context Confusion**:
- Irrelevant tools or documents clutter the context.
- Distracts the model and leads to the use of incorrect tools or instructions.

**Context Clash**:
- Contradictory information in the context misleads the Agent.
- Traps the Agent between conflicting assumptions.

#### Core Strategies and Tasks of Agents

Agents can effectively orchestrate context systems because they can reason and make decisions dynamically:

1. **Context Summarization**: Regularly compress accumulated history into summaries to reduce the burden while retaining key knowledge.
2. **Quality Verification**: Check if the retrieved information is consistent and useful.
3. **Context Pruning**: Proactively remove irrelevant or outdated context.
4. **Adaptive Retrieval Strategies**: Reformulate queries, switch knowledge bases, or change chunking strategies when initial attempts fail.
5. **Context Offloading**: Store details externally and retrieve them only when needed.
6. **Dynamic Tool Selection**: Filter and load only tools relevant to the task.
7. **Multi-Source Integration**: Combine information from multiple sources, resolve conflicts, and produce coherent answers.

1. **Supervisor Coordination**:
    
    - User requests first reach the `Planning` module of the supervisor layer, which plans the task and then assigns it to specialized Agents through `Route to Specialized`.
2. **Specialized Agent Execution**:
- `Query Rewriter`: Optimize the user's original query (to make the request more precise);
- `Data Collection Selector`: Choose the method of data collection;
- `Retriever`: Initiate retrieval requests, fetching information from external knowledge sources;
- `Tool Router`: Invoke tools / APIs to perform operations;
- `Answer Synthesizer`: Integrate all information to generate an initial response.
3. **Memory Layer Support**:
    
    - Short-term memory: `Compressor` compresses the conversation context and stores it in `Working Memory` (working memory), providing an interactive context for responses;
    - Long-term memory: `Vector DB Episodic and Factual Store` stores long-term knowledge, while synchronizing the information from working memory, solidifying it into persistent content.
4. **Knowledge Sources and Tool Invocation**:
    
    - External knowledge sources (`Vector DB Knowledge Base`, `Web Search API`) provide retrieval information;
    - `Tools and APIs` provide functional operations, with results being fed back to the system.
5. **Generate Final Response**: The professional Agent will synthesize the response + memory context, ultimately providing feedback to the user.
    

The core of this process is “**Hierarchical Collaboration + Resource Integration**” — the supervisor is responsible for global scheduling, the professional Agent handles细分 tasks, the memory layer ensures context coherence, external resources provide information / tool support, and ultimately, precise responses are generated efficiently.

---

### 2. Query Augmentation - Query Enhancement

**Definition**: The art of converting messy, ambiguous user requests into precise, machine-readable intentions.


One of the most important steps in context engineering is how to prepare and present the user's query. Two main issues need to be considered:

1. **Users typically do not interact with chatbots in an ideal manner**
   - Real-world user interactions can be unclear, messy, and incomplete
   - Solutions need to be implemented to handle all types of interactions

2. **Different parts of the pipeline need to process the query in different ways**
   - A well-understood question by an LLM may not be the best format for searching a vector database
   - A query enhancement method suitable for different tools and steps is required

#### 2.1 Query Rewriting

Convert the original user query into a more effective retrieval version.


**How it works**:
- **Reformulate unclear questions**: Convert ambiguous or poorly structured user input into precise, information-rich terms
- **Context removal**: Eliminate irrelevant information that may confuse the retrieval process
- **Keyword enhancement**: Introduce common terms to increase the likelihood of matching relevant documents

#### 2.2 Query Expansion

Generate multiple related queries from a single user input to enhance retrieval.


**Challenges to note**:
- **Query drift**: Expanded queries may deviate from the user's original intent
- **Over-expansion**: Adding too many terms may reduce precision
- **Computational overhead**: Processing multiple queries can increase system latency

#### 2.3 Query Decomposition

Break down complex, multi-faceted questions into simpler, focused sub-queries.


The **process** involves two main stages:
1. **Decomposition stage**: The LLM analyzes the original complex query and breaks it down into smaller, focused sub-queries
2. **Processing stage**: Each sub-query is independently processed through the retrieval pipeline

#### 2.4 Query Agents

Query Agents represent the most advanced form of query enhancement, using AI Agents to intelligently handle the entire query processing pipeline.

This flowchart illustrates the **complete process of an intelligent Agent handling user queries**, with the core being a closed-loop logic of “dynamic analysis → precise retrieval → evaluation and optimization → generation of feedback,” broken down as follows:

### Core Process Steps

1. **Analysis (Analysis)**
    
    - Use generative models such as large language models to parse user queries, clarify task requirements, and determine the specific query directions to be executed.
2. **Construct query (Construct query)**
    
    - Adopt **dynamic query construction**: Instead of relying on preset query templates, generate queries on-the-fly based on user intent and data structure—automatically add filtering conditions, adjust search terms, and simultaneously select “search (Search)” and “aggregation (Aggregation)” operations to ensure the most relevant results are found.
3. **Execution (Execution)**
    
    - Send the constructed queries to the target data collections;
    - Support **multi-collection routing**: The Agent can understand the structure of all data collections and intelligently select the collections to query (e.g., Vector database Collection A/B) based on the user's question.
4. **Evaluate retrieval results**
    
    - Check if the retrieved information is relevant to the user's query:
        - If not relevant: Return to adjust the query / switch knowledge source;
        - If relevant: Proceed to the next step.
5. **Finish (Finish)**
    
    - Optional step: Use a generative model to convert database results into natural language responses (Response);
    - Record the conversation context (Finalize context) to support the coherence of subsequent interactions.

### Key Capabilities

- **Dynamic adaptation**: Queries are not fixed templates but are flexibly adjusted based on needs;
- **Multi-source routing**: Smartly select data collections to avoid ineffective retrieval;
- **Closed-loop optimization**: Retrieval results are evaluated, and if insufficient, the process iterates;
- **Context awareness**: Can associate with historical conversations to ensure interaction coherence.

The core of this process is to make the Agent “**think about queries like a human**” — from understanding requirements, to flexibly finding data, to verifying results and optimizing feedback, ultimately providing precise answers efficiently.

---

### 3. Retrieval - Retrieval System

**Definition**: The bridge connecting LLMs to your specific documents and knowledge bases.

The capabilities of LLMs depend on the information they can access. Although LLMs are trained on massive datasets, they lack knowledge of your specific private documents and any information created after their training.

**Challenges**: The original document dataset is almost always too large to fit into the limited context window of an LLM. We must find the perfect segment—a single paragraph or section that contains the answer to the user's query.

To make our large knowledge base searchable, we must first break down documents into smaller, manageable parts. This foundational process is called **chunking (Chunking)**.

#### Chunking Technique Guide

Chunking is the most important decision you make for retrieval system performance.


When designing a chunking strategy, you must balance two competing priorities:

- **Retrieval accuracy**: Chunks need to be small and focused on a single idea
- **Context richness**: Chunks must be large enough and self-contained to be understood

The goal is to find the “optimal chunking point”—creating chunks that are small enough for precise retrieval but complete enough to provide the necessary full context for the LLM.

#### Simple Chunking Techniques

**Fixed-size chunking (Fixed-Size Chunking)**:

**Recursive chunking (Recursive Chunking)**:
- Split text using a list of priority delimiters
- Respect the natural structure of the document

**Document-based chunking (Document-Based Chunking)**:
- Use the inherent structure of the document

#### Advanced Chunking Techniques

**Semantic chunking (Semantic Chunking)**:
- Split text based on meaning rather than delimiters

**LLM-based chunking (LLM-Based Chunking)**:

**Agentic chunking**:
**Hierarchical Chunking**:

**Late Chunking**:

#### Pre-Chunking vs Post-Chunking

**Pre-Chunking**:

**Post-Chunking**:
This diagram illustrates the **core workflow of a RAG (Retrieval-Augmented Generation) system**, divided into three stages: "Pre-Processing → Semantic Retrieval → Augmented Generation," as follows:

1. **Pre-Processing**: The original documents are first cleaned by removing headers, footers, special characters, and other redundant content to prepare for subsequent processing.
    
2. **Retrieval by Semantic Similarity**:
    
    - Both the user query and the pre-processed documents are converted into vectors through an **Embedding Model**.
    - The document vectors are stored in a **Vector Database**.
    - The system retrieves the most relevant content from the vector database based on "semantic similarity" to the user query.
3. **Post-Chunking**: The retrieved full documents are **chunked (Chunks) + reordered** and then stored in the context window — this approach not only adapts to the context length limitations of large language models (LLM) but also prioritizes the retention of key information.
    
4. **Augmented + Generation**:
    
    - The chunked retrieval content is filled into a **Prompt Template**.
    - The **Large Language Model** generates the final response (Output) based on "user query + retrieved context" and feeds it back to the user.
---

### 4. Prompting Techniques - Prompting Skills

**Definition**: The skill of providing clear and effective instructions to guide model inference.

Prompt engineering is the practice of designing, refining, and optimizing the input (prompt) given to a large language model to achieve the desired output.

#### Classic Prompting Techniques

**Chain of Thought (CoT)**:

**Few-Shot Prompting**:

**Combining CoT and Few-Shot**:

Combining CoT and few-shot examples is a powerful approach that can guide both the model's reasoning process and output format to achieve optimal efficiency.

**Advanced Technique #1**:
Make the model's reasoning in the chain of thought very specific to your use case. For example, you can ask the model to:
- Evaluate the environment
- Repeat any relevant information
- Explain the importance of this information to the current request

**Advanced Technique #2**:
Maximize efficiency and reduce the number of tokens by asking the model to reason in "draft" form, with each sentence not exceeding 5 words.

This ensures that the model's reasoning process is visible while reducing the number of output tokens.
#### Advanced Prompting Strategies

**Tree of Thoughts (ToT)**:

**ReAct Prompting**:

---

### 5. Memory - Memory Systems

**Definition**: A system that gives your application a sense of history and the ability to learn from interactions.

This diagram illustrates the **architecture of a "smart computing system" centered around a large language model (LLM)**, analogizing the LLM to a "new generation computer" that replaces the core role of a traditional CPU, broken down as follows:

1. **Core Module: LLM (Large Language Model)**

The LLM serves as the "brain" of the system, handling **computation (similar to CPU), temporary storage (similar to RAM), and context management (Context Window)**, and is the central hub for all interactions.

2. **Peripheral Interaction Modules**

The system connects to four types of resources around the LLM to achieve a closed loop of "input - processing - output":

1. **Traditional Software Tools (Software 1.0)**:
    - Functions similar to "classic computers," such as calculators, Python interpreters, and terminals, which the LLM can call to perform calculations, code execution, and other tasks.
2. **Storage System (Disk)**:
    - File system (including embedded vectors), which the LLM can read from and write to, and retrieve stored knowledge (e.g., through vector retrieval to obtain information).
3. **Peripheral I/O (Peripheral devices)**:
    - Video and audio devices, which the LLM can process for audio/video input/output (e.g., generating videos, parsing audio content).
4. **Network and External Resources**:
    - Connecting to the internet via Ethernet to access browsers (for web information) and other LLMs (for multi-model collaboration).

3. **Core Logic**

The essence of this architecture is the **"LLM-centric intelligent computing paradigm"** — the traditional "CPU + RAM + peripherals" model is integrated into a unified intelligent processing core by the LLM, which connects to various tools, storage, and network resources to handle more flexible intelligent tasks.

#### Architecture of Agent Memory

When building a powerful Agent, we need to think about memory in layers, typically combining different types of memory to achieve the best results.

**Short-Term Memory**:

Short-term memory is the Agent's immediate workspace. This is the "now," which is fed into the context window to drive immediate decision-making and reasoning. This is achieved through **context learning**, where recent conversations, actions, or data are directly packaged into the prompt.

Example conversation:
- User: "What's the weather like?"
- AI: "Sunny, 24°C"
- User: "Do I need a jacket?"
- AI: "No, it's warm!"

The main challenge, constrained by the model's token limit, is efficiency. The trick is to keep this concise to reduce costs and latency while not omitting any details that might be important for the next step of processing.

**Long-Term Memory**:

Long-term memory goes beyond the immediate context window, storing information externally for quick retrieval when needed. This allows the Agent to build a persistent understanding of its world and users over time. It is typically driven by **retrieval-augmented generation (RAG)**, where the Agent queries an external knowledge base (such as a vector database) to extract relevant information.

This memory can store different types of information, such as:
- **Episodic Memory**: Stores specific events or past interactions.
- **Semantic Memory**: Saves general knowledge and facts (which can be information from company documents, product manuals, or curated domain knowledge bases, enabling the Agent to accurately answer questions).

**Hybrid Memory Setup**:

In practice, most modern systems use a hybrid approach, combining the speed of short-term memory with the depth of long-term memory. Some advanced architectures even introduce additional layers:

- **Working Memory**: A temporary storage area for information related to specific multi-step tasks. For example, if the Agent is booking a trip, its working memory might store the destination, dates, and budget until the task is completed, without cluttering the long-term storage.
- **Procedural Memory**: This helps the Agent learn and master routines. By observing successful workflows, the Agent can internalize the sequence of steps for repetitive tasks, making it faster and more reliable over time.

#### Key Principles of Effective Memory Management

**Pruning and Refinement**:

**Selective Storage**:

**Mastering the Art of Retrieval**:

---

### 6. Tools - Tool Integration

If memory gives the Agent self-awareness, then tools are what give it superpowers.

#### Evolution from Prompts to Actions

The journey to enable LLMs to use tools has undergone rapid evolution. Initially, developers tried to induce actions from LLMs through traditional prompt engineering, by prompting the model to generate text that looks like commands. This was clever but prone to errors.

The real breakthrough was **function calling (Function Calling)**, also known as **tool calling (Tool Calling)**. This capability is now a native feature of most models, allowing LLMs to output structured JSON that includes the name of the function to call and the parameters to use.
With this capability, there are many possibilities:

**Simple Tools**:
A travel Agent bot can use the `search_flights` tool. When a user asks, "Help me find a flight to Tokyo next Tuesday," the LLM won't guess the answer. Instead, it generates a call to the function you provided, which then queries real airline APIs.

**Toolchains**:
For complex requests like "Help me plan a weekend trip to San Francisco," the Agent may need to chain multiple tools together: `find_flights`, `search_hotels`, and `get_local_events`. This requires the Agent to reason, plan, and execute a multi-step workflow.

The work of context engineering here is how to present these tools. A well-written tool description acts as a small prompt, guiding the model and clearly explaining the tool's function, what input it needs, and what it returns.

#### Orchestration Challenges

Giving an Agent a tool is easy (most of the time). Making it use the tool reliably, safely, and effectively is where the real work begins. The core task of context engineering is **orchestration**, which involves managing the flow of information and decision-making when the Agent reasons about which tool to use.

This involves several key steps that occur within the context window. Let's use Glowe (a skincare knowledge application supported by our Elysia orchestration framework) as a running example to break down these key orchestration steps:

**1. Tool Discovery**:
The Agent needs to know what tools it has. This is typically done by providing a list of available tools and their descriptions in the system prompt. The quality of these descriptions is crucial. They are the only guide the Agent has for understanding each tool's function, enabling the model to know when to use a tool and, more importantly, when to avoid using it.

In Glowe, we configure a set of specialized tools (Step 5) and provide precise descriptions when initializing each new chat tree.

**2. Tool Selection and Planning (Thinking)**:
When faced with a user request, the Agent must reason whether a tool is needed. If so, which one? For complex tasks, it might even need to chain multiple tools together to form a plan (e.g., "First, search the web for the weather; then, use the email tool to send a summary").

In this case, the decision Agent correctly analyzed the incoming request and selected the product_agent tool.

**3. Parameter Formulation (Action)**:
Once a tool is selected, the Agent must figure out what parameters to pass to it. If the tool is `get_weather(city, date)`, the Agent needs to extract "San Francisco" and "tomorrow" from the user's query and format them correctly. This can also involve a structured request or API call with the necessary information to use the tool.

In this scenario, product_agent needs a text query to search the product collection. Notice how the Agent self-corrects (self-healing) after initially generating a format error in the parameters (another key part of orchestration).

**4. Reflection (Observation)**:
After executing the tool, the output ("observation") is fed back into the context window. The Agent then reflects on this output to decide the next step. Did the tool succeed? Did it produce the information needed to answer the user's query? Or did it return an error that requires a different approach?

As you can see, orchestration occurs through this powerful feedback loop, often referred to as the **Thought-Action-Observation Cycle**.

#### Thought-Action-Observation Cycle

This cycle forms the basic reasoning loop in modern Agent frameworks like Elysia. The Agent observes the results of its actions and uses this new information to drive its next "thought," deciding whether the task is complete, whether another tool is needed, or whether it should seek clarification from the user.

#### The Next Frontier in Tool Usage

**Traditional Integration vs MCP Method**:

---

## Summary

Context engineering is not just about prompting large language models, building retrieval systems, or designing AI architectures. It is about building interconnected, dynamic systems that work reliably across various uses and users.

Context engineering consists of the following components:

- **Agents** - The decision-making brains of the system
- **Query Augmentation** - Converting messy human requests into actionable intentions
- **Retrieval** - Connecting the model to factual and knowledge bases
- **Memory** - Giving your system a sense of history and learning ability
- **Tools** - Enabling your application to interact with real-time data and APIs

We are transitioning from being prompters who converse with models to architects who build the world in which models live. **The best AI systems do not come from larger models but from better engineering.**

---

## Reference Resources

- Weaviate Chunking Strategies Blog: https://weaviate.io/blog/chunking-strategies-for-rag
- Elysia Agentic RAG Framework: https://weaviate.io/blog/elysia-agentic-rag
- Anthropic Effective Context Engineering Guide
- Andrej Karpathy: Software Is Changing (Again)
- Introduction to Model Context Protocol: https://humanloop.com/blog/mcp