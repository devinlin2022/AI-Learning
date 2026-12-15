---
type: Tutorial
status: Published
level: Intermediate
topic:
  - Context Engineering
  - RAG
---
# In-Depth Analysis of Long Texts: The "Context Trap" of Large Models and 6 Repair Techniques

## Introduction

With the release of large models like GPT-4.5, Claude 4.5, and Gemini 2.5, which support context windows of up to a million tokens, the entire AI community is buzzing. Many people believe that as long as the context window is large enough, all tools, documents, and historical records can be stuffed into it, allowing the model to handle everything on its own—wouldn't this be the super intelligent assistant we've been dreaming of?

But reality is far more brutal.

**A longer context does not necessarily mean a better response.** In fact, when the context is overloaded, your AI application may break in various unexpected ways: generating hallucinations, repeating past mistakes, invoking irrelevant tools, or even contradicting itself.

Recently, the LangChain team, based on Drew Breunig's in-depth analysis article "How to Fix Your Context," open-sourced a comprehensive practice guide for context engineering. As a large model algorithm engineer, I have delved deeply into this guide and will now break it down for you in detail:

- **Why does context fail?**
- **What are the 6 repair techniques?**
- **How can they be applied in real projects?**

This is a long article, so I recommend bookmarking it and reading it at your own pace. Let's dive in! 🚀

---

## 1. What is Context Engineering?

As Andrej Karpathy said, **context engineering is a subtle art and science—filling the context window with just the right amount of information to support the next inference.**

It sounds simple, but in practice, as the context accumulates (tool invocations, document retrievals, multi-turn conversations), the context can become:
- **Toxic** (poisoned): incorrect information is repeatedly referenced
- **Distracting**: the model overfocuses on history and ignores training knowledge
- **Confusing**: irrelevant information interferes with decision-making
- **Conflicting**: internal information contradicts itself

The following image perfectly summarizes the core techniques of context engineering:

![1762235489139.png](https://youke1.picui.cn/s1/2025/11/04/6909943b0f6a9.png)

---

## 2. Four Common Modes of Context Failure

Before introducing solutions, we need to understand the nature of the problem. Drew Breunig summarized four typical modes of context failure:

### 2.1 Context Poisoning

**Definition**: When hallucinations or errors enter the context, they are repeatedly referenced and reinforced by the model.

**Case Study**: The DeepMind team mentioned in the Gemini 2.5 technical report that when they had Gemini play Pokémon, the model occasionally generated hallucinations. Once the "goal" section was poisoned (e.g., believing it needed to complete a non-existent task), the agent would formulate absurd strategies and repeatedly perform ineffective actions.

**Harm**: The model becomes fixated on achieving impossible goals, leading to a dead loop.

### 2.2 Context Distraction

**Definition**: When the context is too long, the model overfocuses on historical records and ignores the knowledge it learned during training.

**Data Support**:
- Although Gemini 2.5 Pro supports a context of over 1 million tokens, when the context exceeds 100,000 tokens, it starts to prefer repeating historical actions over generating new strategies.
- Databricks research found that the accuracy of Llama 3.1 405B begins to decline around 32,000 tokens, and smaller models decline even earlier.

**Insight**: Even if the model supports an extremely long context, it doesn't mean you should fill it up entirely.

### 2.3 Context Confusion

**Definition**: Redundant content in the context is misused by the model, leading to low-quality responses.

**Typical Scenario**: Overloading of MCP (Model Context Protocol) tools.

**Experimental Evidence**:
- The Berkeley Function-Calling Leaderboard shows that **all models perform worse when provided with multiple tools**.
- A study found that the quantized version of Llama 3.1 8B failed when given 46 tools but succeeded with only 19 tools—despite having ample context window capacity.

**Core Issue**: The model tries to use all the information in the context, even if it is irrelevant to the task.

![gemma_irrelevance](https://www.dbreunig.com/img/gemma_irrelevance.png)

### 2.4 Context Conflict

**Definition**: Contradictory information accumulates in the context.

**Major Study**: A joint team from Microsoft and Salesforce conducted an experiment:
- They split a complete prompt into multiple rounds of conversation
- All information was the same, just provided in stages
- Result: **average performance dropped by 39%**
- Even OpenAI's o3 model score plummeted from 98.1 to 64.1

![sharded_prompt](https://www.dbreunig.com/img/sharded_prompt.png)

**Reason**: Early incorrect responses remain in the context, affecting subsequent inferences. The research team concluded:
> "When LLMs take a wrong turn in a conversation, they get lost and cannot recover."

**Impact on Agents**: Agents need to gather context from documents, tool invocations, and subtasks. Information from different sources is more likely to conflict.

---

## 3. Six Major Context Repair Techniques

Now that we understand the problems, let's look at the solutions. These six techniques are interconnected and can be used individually or in combination.

### Technique 1: RAG (Retrieval-Augmented Generation)

![RAG](https://www.dbreunig.com/img/rag.png)

**Core Idea**: Add relevant information selectively rather than dumping everything in.

**Current Situation**: Every time the model's context window expands, some people proclaim "RAG is dead." This was especially loud when Llama 4 Scout introduced a 10 million token window.

**Fact**: RAG is not only alive but more important than ever!

- If the context is treated as a "junk drawer," the clutter will affect the model's response.
- Even with a very large window, precise retrieval remains key to improving quality.
- The essence of RAG is **information management**, not a window size issue.

**Implementation Points** (based on LangGraph):
- Document chunking: use `RecursiveCharacterTextSplitter`
- Vector storage: use OpenAI Embeddings
- Intelligent retrieval: first define the scope of research, then execute the retrieval
- Performance: complex queries consume about 25,000 tokens (including tool invocations)

**Code Example**:

```python
from langchain_community.document_loaders import WebBaseLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_openai import OpenAIEmbeddings
from langchain_chroma import Chroma
from langchain.tools.retriever import create_retriever_tool

# 1. Load and split documents
loader = WebBaseLoader("https://lilianweng.github.io/posts/2023-06-23-agent/")
docs = loader.load()
text_splitter = RecursiveCharacterTextSplitter(chunk_size=1000, chunk_overlap=200)
documents = text_splitter.split_documents(docs)

# 2. Create vector storage
embeddings = OpenAIEmbeddings()
vectorstore = Chroma.from_documents(documents, embeddings)
retriever = vectorstore.as_retriever(search_kwargs={"k": 5})

# 3. Wrap as a tool
retriever_tool = create_retriever_tool(
    retriever,
    "retrieve_blog_posts",
    "Search and return fragments of Lilian Weng's blog posts about AI Agents"
)

# 4. Use in LangGraph
from langgraph.prebuilt import create_react_agent
from langchain_anthropic import ChatAnthropic

llm = ChatAnthropic(model="claude-sonnet-4-20250514")
agent = create_react_agent(llm, [retriever_tool])

# Execute query
result = agent.invoke({
    "messages": [("user", "What is reward hacking? Give me a detailed explanation")]
})
```
**Key Point**: The model will first call the retrieval tool to obtain relevant document snippets, and then generate answers based on these snippets, rather than stuffing all documents into the context.

---

### Technique 2: Tool Loadout

![Tool Loadout](https://www.dbreunig.com/img/tool_loadout.png)

**Core Idea**: Load only the tool definitions relevant to the task.

**Term Origin**: "Loadout" is a gaming term, referring to the combination of skills, weapons, and equipment selected before the start of a game—customized according to the level, teammates, and personal abilities.

**Key Research**:
- **RAG MCP Paper**: Store tool descriptions in a vector database and retrieve relevant tools based on the prompt.
- **Test Findings**: For DeepSeek-v3, when the number of tools exceeds 30, descriptions start to overlap and cause confusion; when it exceeds 100, failure is almost certain.
- **Effect**: Dynamically selecting fewer than 30 tools improves tool selection accuracy by **3 times**.

**"Less is More" Study**:
- Use an LLM-driven tool recommender to let the model first infer "which tools are needed."
- Then determine the final tool set through semantic search.
- Llama 3.1 8B performance improved by **44%**.
- Even if the accuracy remains unchanged, power consumption is reduced by 18%, and speed is increased by 77% (in edge computing scenarios).

**Practical Suggestions**:
- For small Agents, manually select a small number of tools.
- Large systems must implement dynamic tool selection.
- Pay special attention to the number of tools on edge devices (power consumption and speed).

**Code Example**:

```python
import math
from langchain_openai import OpenAIEmbeddings
from langchain_chroma import Chroma
from langchain.tools import tool

# 1. Define the tool pool (using the math library as an example)
@tool
def add(a: float, b: float) -> float:
    """计算两个数的和"""
    return math.add(a, b)

@tool
def multiply(a: float, b: float) -> float:
    """计算两个数的乘积"""
    return math.multiply(a, b)

# ... Define more tools

all_tools = [add, multiply, ...]  # Assume there are 50+ tools

# 2. Create descriptions and indexes for each tool
tool_descriptions = [
    f"名称: {tool.name}\n描述: {tool.description}" 
    for tool in all_tools
]

embeddings = OpenAIEmbeddings()
vectorstore = Chroma.from_texts(tool_descriptions, embeddings)

# 3. Dynamically select relevant tools based on user query
def select_relevant_tools(query: str, top_k: int = 5):
    # Semantic search for the most relevant tools
    docs = vectorstore.similarity_search(query, k=top_k)
    tool_indices = [int(doc.metadata['index']) for doc in docs]
    return [all_tools[i] for i in tool_indices]

# 4. Use the selected tools
user_query = "我需要计算一些数学运算"
selected_tools = select_relevant_tools(user_query, top_k=5)

# Bind only relevant tools to avoid context confusion
agent = create_react_agent(llm, selected_tools)
```

**Key Point**: The number of tools is reduced from 50+ to 5, making the context clearer, improving tool selection accuracy by 3 times, and significantly optimizing speed and power consumption.

---

### Technique 3: Context Quarantine

![Context Quarantine](https://www.dbreunig.com/img/context_quarantine.png)

**Core Idea**: Break down tasks into separate threads, each with its own context.

**Best Case**: Anthropic's multi-agent research system

The Anthropic team detailed their architecture in a blog post:
> "The essence of search is compression: distilling insights from a vast corpus. Sub-agents facilitate compression by running in parallel within their own context windows, while exploring different aspects of the problem."

**Core Advantages**:
- **Separation of Concerns**: Each sub-agent has dedicated tools, prompts, and exploration paths.
- **Reduced Path Dependency**: Independent investigations, no interference.
- **Significant Performance Improvement**: The multi-agent system of Claude Opus 4 (main agent) + Claude Sonnet 4 (sub-agents) outperforms the single-agent Opus 4 by **90.2%**.

**Typical Scenario**: Breadth-First Search

For example: "Find the board members of all companies in the S&P 500 Information Technology sector."
- Single Agent: Slow sequential search, prone to failure.
- Multi-Agent: Decompose the task for sub-agents, process in parallel, high success rate.

**Implementation Points**:
- Design different types of agents (research, computation, analysis, etc.).
- Each agent has its own toolset and prompts.
- The main agent is responsible for task allocation and result aggregation.
- Suitable for problems that can be parallelized.

**Limitations**: Not suitable for scenarios where frequent context sharing among multiple agents is required.

**Code Example**:

```python
from langgraph.graph import StateGraph, MessagesState, START, END
from langgraph.prebuilt import create_react_agent
from langchain_anthropic import ChatAnthropic
from langchain.tools import tool

# 1. Define the tools for expert agents
@tool
def multiply(a: float, b: float) -> float:
    """计算两个数的乘积"""
    return a * b

@tool
def add(a: float, b: float) -> float:
    """计算两个数的和"""
    return a + b

@tool
def web_search(query: str) -> str:
    """执行网页搜索"""
    # Actual implementation would call a search API
    return f"搜索结果: {query}"

# 2. Create expert agents (each with its own independent context)
math_agent = create_react_agent(
    ChatAnthropic(model="claude-sonnet-4-20250514"),
    tools=[add, multiply],
    state_modifier="你是数学专家，专注于计算任务。"
)

research_agent = create_react_agent(
    ChatAnthropic(model="claude-sonnet-4-20250514"),
    tools=[web_search],
    state_modifier="你是研究专家，专注于信息搜索和分析。"
)

# 3. Create the Supervisor node
def supervisor(state: MessagesState):
    """Main Agent: Route tasks to the appropriate expert"""
    llm = ChatAnthropic(model="claude-opus-4-20250514")
    
    system_prompt = """你是任务协调员。分析用户请求：
    - 如果涉及数学计算，调用 'math_expert'
    - 如果需要搜索信息，调用 'research_expert'
    - 如果任务完成，返回 'FINISH'
    """
    
    # Analyze and route
    response = llm.invoke([system_prompt] + state["messages"])
    return {"next": response.tool_calls[0]["name"] if response.tool_calls else "FINISH"}

# 4. Build the multi-agent graph
workflow = StateGraph(MessagesState)
workflow.add_node("supervisor", supervisor)
workflow.add_node("math_expert", math_agent)
workflow.add_node("research_expert", research_agent)

workflow.add_edge(START, "supervisor")
workflow.add_conditional_edges(
    "supervisor",
    lambda x: x["next"],
    {
        "math_expert": "math_expert",
        "research_expert": "research_expert",
        "FINISH": END
    }
)

app = workflow.compile()

# 5. Execute the task
result = app.invoke({
    "messages": [("user", "帮我搜索量子计算的最新进展，然后计算 123 * 456")]
})
```
**Key Points**: Each expert agent works in an independent context without interfering with each other. The Supervisor is responsible for task decomposition and result aggregation, achieving a performance improvement of 90.2%.

---

### Technique 4: Context Pruning

![Context Pruning](https://www.dbreunig.com/img/context_pruning.png)

**Core Idea**: Remove irrelevant or unnecessary information from the context.

**Application Scenarios**: As the agent calls tools and collects documents, the context continuously accumulates. Regular pruning can eliminate redundancy.

**Recommended Tool**: Provence

Provence is an efficient context pruner for question-answering systems:
- **Model Size**: Only 1.75 GB
- **Speed**: Fast
- **Accuracy**: High
- **Ease of Use**: Just a few lines of code

**Usage Example**:

```python
from transformers import AutoModel

provence = AutoModel.from_pretrained(
    "naver/provence-reranker-debertav3-v1", 
    trust_remote_code=True
)

# Read a Wikipedia entry
with open('alameda_wiki.md', 'r', encoding='utf-8') as f:
    alameda_wiki = f.read()

# Prune the article based on the question
question = 'What are my options for leaving Alameda?'
provence_output = provence.process(question, alameda_wiki)
```

**Effect**: It can reduce the content by **95%**, retaining only the relevant parts.

**Architecture Suggestions**:
- Use dictionaries or structured data to maintain context
- Assemble the context into a string before each LLM call
- Protect core instructions and objectives during pruning
- Optionally prune document or history sections

**Performance Improvement**:
- In one case, reduced from 25k tokens (RAG) to **11k tokens** (RAG + pruning)
- Answer quality remains unchanged

---

### Technique 5: Context Summarization

![Context Summarization](https://www.dbreunig.com/img/context_summarization.png)

**Core Idea**: Condense accumulated context into a concise summary.

**Historical Origin**: Initially developed to handle small context windows—when approaching the limit, generate a summary and start a new conversation. Users have manually operated this in ChatGPT/Claude.

**New Discovery**: Summarization is still valuable even when the window is large!

Reviewing the findings of the Gemini team:
> "When the context exceeds 100,000 tokens, the agent tends to repeat historical actions rather than generating new strategies."

This is a typical manifestation of **context interference**.

**Implementation Challenges**:
- **Easy to do, hard to do well**: The key is to determine which information should be retained.
- **Requires fine-tuning**: Customize summarization strategies for specific agents.
- **Suggestion**: Make the summarization function a separate, LLM-driven stage to facilitate data collection and optimization.

**Model Selection**:
- Use a more cost-effective model (such as GPT-4o-mini) for summarization.
- Goal: Compress the length by 50-70% while retaining all key information.

**Vs Pruning**:
- **Pruning**: Remove irrelevant content.
- **Summarization**: Compress all information (suitable for scenarios where all content is relevant but lengthy).

**Code Example**:

```python
from typing import TypedDict
from langgraph.graph import StateGraph, START, END
from langchain_openai import ChatOpenAI
from langchain_anthropic import ChatAnthropic

class AgentState(TypedDict):
    messages: list
    tool_results: str  # Raw results from tool calls
    summary: str       # Summarized results

def tool_call_node(state: AgentState):
    """Simulate tool calls, returning long text"""
    # Assume this is a long document retrieved
    long_document = """
    [This is the content of a 5000-word retrieved document...]
    Contains a large amount of details, cases, references, etc...
    """
    return {"tool_results": long_document}

def summarize_node(state: AgentState):
    """Summarization node: compress tool results"""
    summarizer = ChatOpenAI(model="gpt-4o-mini")
    
    prompt = f"""Please compress the following content into a concise summary, retaining all key information:

Requirements:
1. Compress to 30-50% of the original length
2. Retain core arguments, key data, and important conclusions
3. Remove redundant descriptions and repetitive content
4. Maintain information completeness

Original text:
{state['tool_results']}

Summary:"""
    
    response = summarizer.invoke(prompt)
    return {"summary": response.content}

def respond_node(state: AgentState):
    """Generate the final answer based on the summary"""
    llm = ChatAnthropic(model="claude-sonnet-4-20250514")
    
    # Use the summary instead of the original long document
    prompt = f"""Answer the user's question based on the following summary information:

Summary:
{state['summary']}

User question:
{state['messages'][-1]['content']}
"""
    
    response = llm.invoke(prompt)
    return {"messages": state["messages"] + [{"role": "assistant", "content": response.content}]}

# Build the workflow
workflow = StateGraph(AgentState)
workflow.add_node("tool_call", tool_call_node)
workflow.add_node("summarize", summarize_node)
workflow.add_node("respond", respond_node)

workflow.add_edge(START, "tool_call")
workflow.add_edge("tool_call", "summarize")
workflow.add_edge("summarize", "respond")
workflow.add_edge("respond", END)

app = workflow.compile()

# Execute
result = app.invoke({
    "messages": [{"role": "user", "content": "Explain reward hacking in reinforcement learning"}]
})
```
**Key Points**: Compress 5000 characters to 1500-2500 characters through summarization, maintaining clear context and answer quality, while reducing costs by 50-70%.

---

### Technique 6: Context Offloading

![Context Offload](https://www.dbreunig.com/img/context_offload.png)

**Core Idea**: Store information outside the LLM context, typically managed through tools.

**Personal Favorite**: This is my favorite technique because it is **so simple you can hardly believe it works**.

**Anthropic's "think" Tool**

Anthropic published a detailed technical blog post about their "think" tool (essentially a notepad):

> "We provided Claude with an additional thinking step—complete with dedicated space—as part of deriving the final answer…… This is particularly useful when executing long chains of tool calls or multi-step conversations."

**Minor Complaint**: This tool should be called `scratchpad` (notepad) for more intuitive understanding! The name immediately conveys its function—letting the model take notes, avoiding pollution of the main context, and facilitating subsequent reference. The name "think" can easily be confused with "expanded thinking" and unnecessarily anthropomorphizes the tool……

**Effect**:
- Performance improvement of up to **54%** when used with domain-specific prompts

**Three Major Use Cases**:

1. **Tool Output Analysis**: Requires careful handling of tool call results, which may need to be traced back.
2. **Policy-Dense Environments**: Requires adherence to detailed guidelines and verification of compliance.
3. **Sequential Decision Making**: Each action builds on the previous one, with high costs for errors (multi-step tasks).

**Two Storage Modes** (implemented in LangGraph):

**Mode 1: Session Scratchpad**
- Temporary storage, effective only within a single conversation
- Tools: `WriteToScratchpad`, `ReadFromScratchpad`
- Suitable for: Intermediate results of a single task

**Mode 2: Persistent Memory**
- Uses `InMemoryStore` for cross-thread storage
- Supports key-value pairs with namespaces
- Suitable for: Research findings and user preferences that need to be accessed across multiple sessions

**Analogy**: Similar to ChatGPT's "memory" feature and Anthropic's multi-agent research system's knowledge accumulation mechanism.

This core concept of "context offloading" is extremely easy to understand — **not burdening the LLM's "temporary memory" (context window) with intermediate information and key data, but storing them in a dedicated "notepad / database" and retrieving them when needed**. The essence is "reducing the load + precise information storage and retrieval."

1. **Understanding the Need for "Offloading"**

The LLM's context window is like your "short-term memory" — it has limited capacity (for example, it can only remember a few thousand or tens of thousands of characters). If all intermediate steps, tool outputs, and policy clauses are piled into it, two issues arise:

- **Information Overload**: Key content gets buried, and the LLM may mix up or miss important details.
- **Efficiency Drop**: The model spends a lot of effort filtering information, making it prone to errors in multi-step tasks.

    "Offloading" involves moving this non-core, non-immediate information to a dedicated "external storage," allowing the LLM to focus on the most relevant tasks at hand.

2. **Two Storage Modes: Catering to Different Needs**

- **Session Scratchpad**: Equivalent to the "scratch paper" you use when solving problems

    Only effective within the current conversation, cleared when the conversation ends.

    For example, after using a tool to look up data, you can write the raw results to the scratchpad. The LLM doesn't need to remember the complete data; it can read from the scratchpad when needed for analysis, without occupying the main context space.
- **Persistent Memory**: Equivalent to your "notebook"

    Accessible across conversations and threads, with data stored long-term.

    For example, if a user mentions "I am allergic to mangoes," you can store this preference in persistent memory. The next time you chat, regardless of how long it has been, the LLM can retrieve this information without the user having to repeat it.

3. **When is it Most Effective? (Corresponding to the Three Major Use Cases)**

- When processing tool outputs: For example, if you use code to retrieve a large amount of data, you don't need to paste all the data into the context; store only the key results in the scratchpad, allowing the LLM to focus on analysis.
- When following many rules: For example, if compliance policies have hundreds of clauses, you don't need to feed all of them to the LLM; store the core clauses and retrieve them when needed for verification, avoiding omissions.
- When handling multi-step tasks: For example, "look up information → analyze → generate a report." Store the results of each step in the scratchpad, allowing subsequent steps to trace back and correct errors specifically, without starting over.

4. **Core Value: Simple Yet Effective**

Why is it "so simple you can hardly believe it works"? Because it doesn't involve complex technology, just "separating the storage location," but it addresses the core pain point of LLMs — context overload. A 54% performance improvement when used with domain-specific prompts is due to the LLM being able to focus more on "thinking" rather than "remembering."

An analogy: Just like when you work, you don't pile all files and notes on your desktop (corresponding to the context window), but instead put temporarily unused items in a "scratch folder" (session scratchpad) and frequently used items in "My Documents" (persistent memory), leaving only the current files to be processed on the desktop — naturally doubling your efficiency.

**Code Example**:

```python
from typing import TypedDict
from langgraph.graph import StateGraph, START, END
from langgraph.store.memory import InMemoryStore
from langchain_anthropic import ChatAnthropic
from langchain.tools import tool

# 1. Define the state with a scratchpad
class AgentState(TypedDict):
    messages: list
    scratchpad: str  # Scratchpad for storing intermediate thoughts

# 2. Define the scratchpad tools
@tool
def write_to_scratchpad(content: str) -> str:
    """Write content to the scratchpad"""
    return f"Recorded: {content}"

@tool
def read_from_scratchpad() -> str:
    """Read content from the scratchpad"""
    return "Scratchpad content: [previously recorded information]"

# 3. Create the agent node
def agent_node(state: AgentState):
    llm = ChatAnthropic(model="claude-sonnet-4-20250514")
    
    system_prompt = """You have a scratchpad tool available:
    - write_to_scratchpad: Record intermediate thoughts, plans, and findings
    - read_from_scratchpad: Review previously recorded content
    
    For complex tasks:
    1. Break down the problem and write it to the scratchpad
    2. Record progress during execution
    3. Retrieve previous records when needed
    
    This keeps the main context clean and ensures important information is not lost."""
    
    tools = [write_to_scratchpad, read_from_scratchpad]
    agent = create_react_agent(llm, tools, state_modifier=system_prompt)
    
    return agent.invoke(state)

# 4. Persistent memory storage (across sessions)
store = InMemoryStore()

def save_to_memory(user_id: str, key: str, value: str):
    """Save to persistent memory"""
    namespace = ("users", user_id)
    store.put(namespace, key, {"content": value})

def load_from_memory(user_id: str, key: str) -> str:
    """Read from persistent memory"""
    namespace = ("users", user_id)
    item = store.get(namespace, key)
    return item.value["content"] if item else None

# 5. Usage Example
workflow = StateGraph(AgentState)
workflow.add_node("agent", agent_node)
workflow.add_edge(START, "agent")
workflow.add_edge("agent", END)

app = workflow.compile()

# Session 1: Research Task
result1 = app.invoke({
    "messages": [("user", "Help me research the latest developments in quantum computing. This is a multi-step task.")]
})

# The agent will use the scratchpad to record:
# - Research plan
# - Keywords already searched
# - Important findings
# - Directions for further exploration

# Session 2: Continue Research (cross-session memory)
save_to_memory("user123", "quantum_research", "Last time we researched quantum entanglement and quantum gates")

previous_work = load_from_memory("user123", "quantum_research")
result2 = app.invoke({
    "messages": [("user", f"Continue the research from last time. Last time's content: {previous_work}")]
})
```
**Key Points**:
- The draft book keeps the main context concise, improving performance by 54%
- Persistent memory supports knowledge accumulation across sessions
- Suitable for multi-step tasks and long-term research projects

---

## Chapter 4: Practical Implementation of LangGraph

LangGraph is a low-level orchestration framework that is very suitable for implementing the aforementioned techniques. Core concepts:

- **Nodes (Nodes)**: Processing steps that receive and return updated states
- **Edges (Edges)**: Connect nodes to create execution flows (linear, conditional, or loop)
- **State (State)**: The "draft book" shared between nodes

The official repository provides 6 Jupyter Notebooks, each corresponding to one technique:

### Notebook 1: RAG
- Build a retrieval tool using Lilian Weng's blog
- Claude Sonnet as the main model
- System prompts guide the model to first clarify the scope of research
- 25k tokens (complex queries)

### Notebook 2: Tool Loadout
- All functions from the Python math library as a tool pool
- Vector database indexes tool descriptions
- Dynamically bind the top 5 most relevant tools
- Avoid confusion caused by overlapping tool descriptions

### Notebook 3: Context Quarantine
- Supervisor multi-agent architecture
- Math expert agent (addition/multiplication tools)
- Research expert agent (web search tool)
- Intelligent routing based on task type

### Notebook 4: Context Pruning
- Extend the RAG Agent by adding a pruning step
- GPT-4o-mini as the pruning model (to reduce costs)
- Prune documents based on the user's original request
- From 25k tokens → **11k tokens**

### Notebook 5: Context Summarization
- Add a summarization step to the RAG Agent
- GPT-4o-mini performs summarization (cost optimization)
- Goal: Compress by 50-70%, retaining key information
- Suitable for scenarios where all content is relevant but lengthy

### Notebook 6: Context Offloading
- Two modes: session draft book + persistent memory
- `InMemoryStore` implements cross-session storage
- Namespace management for different types of memory
- Supports knowledge accumulation for research workflows

**Repository Address**: [langchain-ai/how_to_fix_your_context](https://github.com/langchain-ai/how_to_fix_your_context)

**Number of Stars**: 452 (as of the time of writing)

---

## Chapter 5: Key Insights and Practical Recommendations

### Core Understanding: Context is Not Free

This is the underlying logic of all the techniques:

> **Each token in the context affects the model's behavior, for better or worse.**

A million-token context window is indeed powerful, but it is by no means an excuse for sloppy information management.

### Programming LLM = Context Management

Karpathy's golden rule:
> "Context engineering is programming LLMs, making them 'pack the context window just right'."

Clever deployment of tools, information, and regular maintenance are the core tasks of an Agent designer.

### Choosing the Right Technique Combination

| Problem | Recommended Technique |
|------|---------|
| Too many documents | RAG + pruning/summarization |
| Tool overload | Tool loadout |
| Tasks can be parallelized | Context quarantine |
| Long-term conversation | Summarization + offloading |
| Conflicts from multiple sources | Quarantine + pruning |
| Expanding history | Offloading |

### Evaluation Checklist

When building or optimizing an Agent, ask yourself:

1. ✅ Is every piece of information in the context "worth its weight"?
2. ✅ Are there any irrelevant tool definitions?
3. ✅ Is the history too long?
4. ✅ Is there any internally contradictory information?
5. ✅ Can the task be broken down into independent subtasks?
6. ✅ Is cross-session memory needed?

---

## Chapter 6: Summary

A million-token context window brings endless possibilities, but it also introduces new failure modes. As large model engineers, we need to:

**Understand 4 Failure Modes**:
- 🧪 Context poisoning: hallucinations are repeatedly referenced
- 🎯 Context interference: over-reliance on history
- 🌀 Context confusion: irrelevant information interferes
- ⚔️ Context conflict: information contradicts itself

**Master 6 Major Repair Techniques**:
1. 📚 **RAG**: Precisely retrieve relevant information
2. 🎮 **Tool Loadout**: Dynamically select necessary tools
3. 🔒 **Context Quarantine**: Parallel processing in independent threads
4. ✂️ **Context Pruning**: Remove irrelevant content
5. 📝 **Context Summarization**: Compress lengthy information
6. 💾 **Context Offloading**: External storage management

**Establish Core Principles**:
> Context is not free. Context management is the core work of Agent design.

Now, go and check your Agent—does every token in the context "deserve" its place?

If not, you already know what to do. 🎯

---

## References

1. Drew Breunig - [How to Fix Your Context](https://www.dbreunig.com/2025/06/26/how-to-fix-your-context.html)
2. Drew Breunig - [How Contexts Fail and How to Fix Them](https://www.dbreunig.com/2025/06/22/how-contexts-fail-and-how-to-fix-them.html)
3. LangChain - [how_to_fix_your_context GitHub](https://github.com/langchain-ai/how_to_fix_your_context)
4. Chroma - [Context Rot Report](https://research.trychroma.com/context-rot)
5. Google DeepMind - [Gemini 2.5 Technical Report](https://storage.googleapis.com/deepmind-media/gemini/gemini_v2_5_report.pdf)
6. Berkeley - [Function-Calling Leaderboard](https://gorilla.cs.berkeley.edu/leaderboard.html)
7. Anthropic - [Multi-Agent Research System](https://www.anthropic.com/engineering/built-multi-agent-research-system)
8. Anthropic - [Claude Think Tool](https://www.anthropic.com/engineering/claude-think-tool)

---

**About the Author**

I am Adong, a large model algorithm engineer, focusing on the practical application and knowledge sharing of large models. If this article has been helpful to you, feel free to like, share, and forward it to reach more people!

If you have any questions or topics you'd like to discuss in depth, please leave a comment in the comments section.