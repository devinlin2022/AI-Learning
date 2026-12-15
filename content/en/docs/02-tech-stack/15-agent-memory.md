---
type: Tutorial
status: Published
level: Intermediate
topic:
  - Agent
  - Memory
---
# Agent Memory - From Principles to Practice

> **A Comprehensive Guide to Developing an Agent Memory System**

---

## 📌 Objectives of This Section

After completing this chapter, you will be able to:
- ✅ Understand the core concepts and design principles of Agent Memory
- ✅ Master the use of mainstream Memory tools (Mem0, MemGPT, Zep)
- ✅ Design and implement your own Memory system
- ✅ Answer interview questions related to Memory

---

## 💡 Why Do Agents Need Memory?

### Problem Scenarios

**Agent Without Memory**:
```
User (Round 1): "My name is Zhang San, I like red"
Agent: "Got it, noted"

User (Round 2): "What color do I like?"
Agent: "Sorry, I don't know" ❌

User (Round 3): "What is my name?"
Agent: "I don't know your name" ❌
```

**Agent With Memory**:
```
User (Round 1): "My name is Zhang San, I like red"
Agent: "Got it, noted: Your name is Zhang San, you like red"
      [Stored in Memory: name=Zhang San, favorite_color=red]

User (Round 2): "What color do I like?"
Agent: "You like red" ✅
      [Retrieved from Memory: favorite_color=red]

User (Round 3): "What is my name?"
Agent: "Your name is Zhang San" ✅
      [Retrieved from Memory: name=Zhang San]
```

### Core Value

- ✅ **Persistent Conversation**: Remember user information across sessions
- ✅ **Personalized Experience**: Customize services based on user preferences
- ✅ **Task Continuity**: Manage the state of long-term tasks
- ✅ **Knowledge Accumulation**: Learn and evolve

---

## 🏗️ Memory System Architecture

### Three-Layer Memory Architecture (Recommended)

```
┌─────────────────────────────────────┐
│   Layer 1: Working Memory            │
│   • Conversation history of the current session │
│   • Storage: RAM (fastest)            │
│   • Capacity: Limited (recent 10-20 rounds) │
└─────────────────────────────────────┘
            ↓ (important information extraction)
┌─────────────────────────────────────┐
│   Layer 2: Episodic Memory          │
│   • Key information of the current session │
│   • Storage: Vector database         │
│   • Capacity: Moderate (session level)│
└─────────────────────────────────────┘
            ↓ (knowledge refinement)
┌─────────────────────────────────────┐
│   Layer 3: Semantic Memory          │
│   • User's long-term preferences and historical knowledge │
│   • Storage: Knowledge graph + vector database │
│   • Capacity: Unlimited (persistent across sessions) │
└─────────────────────────────────────┘
```

---

## 🛠️ Practical Implementation: 3 Memory Solutions

### Solution 1: Mem0 (Simplest, 10 lines of code)⭐⭐⭐⭐⭐

**Suitable for**: Rapid prototyping, conversational agents, personalized applications

**Quick Start**:

```python
from mem0 import Memory

# 1. Initialize Memory
memory = Memory()

# 2. Add memory
memory.add(
    "The user is named Zhang San, likes red, and is an engineer",
    user_id="user_001"
)

# 3. Retrieve memory
results = memory.search(
    "What color does the user like?",
    user_id="user_001"
)

print(results)
# Output: The user likes red
```

**Configure Backend**:

```python
# Use Qdrant as the vector store
config = {
    "vector_store": {
        "provider": "qdrant",
        "config": {
            "host": "localhost",
            "port": 6333
        }
    }
}

memory = Memory.from_config(config)
```

**Advantages**:
- ✅ Automatic entity extraction
- ✅ Automatic deduplication
- ✅ Supports multiple backends

**⚠️ Note**:
- Stability testing is required in production environments
- Be mindful of token consumption (automatic extraction calls the LLM)

---

### Solution 2: MemGPT (Virtual Memory Mechanism)⭐⭐⭐⭐

**Suitable for**: Long-term conversations, complex tasks, research assistants

**Core Concepts**:

```python
from memgpt import MemGPT

# 1. Create an Agent (with virtual memory)
agent = MemGPT.create_agent(
    persona="You are a research assistant",
    human="The user is a researcher"
)

# 2. Send a message
response = agent.send_message(
    "Help me research the latest developments in quantum computing"
)

# 3. Memory is automatically managed
# MemGPT will automatically:
# - Store important information in external storage
# - Load relevant memories from external storage
# - Clean up unimportant history
```

**Virtual Memory Workflow**:

```
1. User input
   ↓
2. Retrieve relevant Memory (from external storage)
   ↓
3. Load into main context (Swap in)
   ↓
4. LLM processing
   ↓
5. Extract new information
   ↓
6. Store important information (Swap out old information)
```

**Advantages**:
- ✅ Breaks the context window limitation
- ✅ Automatic memory management
- ✅ Supports infinitely long conversations

---

### Solution 3: Implement Simple Memory Yourself (LangChain)⭐⭐⭐

**Suitable for**: Learning and understanding, customized requirements, lightweight applications

**Complete Implementation** (50 lines of code):

```python
from langchain.memory import ConversationBufferMemory
from langchain_openai import ChatOpenAI
from langchain.chains import ConversationChain
from langchain_chroma import Chroma
from langchain_openai import OpenAIEmbeddings

class CustomAgentMemory:
    def __init__(self):
        # Short-term memory (conversation history)
        self.buffer_memory = ConversationBufferMemory()
        
        # Long-term memory (vector storage)
        self.vector_store = Chroma(
            embedding_function=OpenAIEmbeddings()
        )
        
        self.llm = ChatOpenAI(model="gpt-4")
    
    def add_to_long_term(self, text: str, metadata: dict):
        """Store in long-term memory"""
        self.vector_store.add_texts([text], metadatas=[metadata])
    
    def retrieve_from_long_term(self, query: str, k: int = 3):
        """Retrieve from long-term memory"""
        docs = self.vector_store.similarity_search(query, k=k)
        return "\n".join([doc.page_content for doc in docs])
    
    def chat(self, user_input: str):
        """Chat interface"""
        # 1. Retrieve relevant information from long-term memory
        relevant_memory = self.retrieve_from_long_term(user_input)
        
        # 2. Build complete context
        context = f"Relevant historical information:\n{relevant_memory}\n\nCurrent conversation:"
        
        # 3. LLM processing
        chain = ConversationChain(
            llm=self.llm,
            memory=self.buffer_memory
        )
        
        response = chain.run(input=context + user_input)
        
        # 4. Determine if it needs to be stored in long-term memory
        if self.is_important(user_input):
            self.add_to_long_term(
                user_input + " -> " + response,
                metadata={"timestamp": "..."}
            )
        
        return response
    
    def is_important(self, text: str) -> bool:
        """Determine if it is important (simplified version)"""
        # In practice, this should be determined by the LLM
        keywords = ["like", "name", "occupation", "preference"]
        return any(kw in text for kw in keywords)

# Example usage
memory_agent = CustomAgentMemory()

# Conversation 1
memory_agent.chat("My name is Zhang San, I am an engineer")
# Conversation 2
memory_agent.chat("What do I like?")
```
---

## 🎯 5 Core Issues in Memory Design

### Issue 1: When to Store?

**Strategy Options**:
- **Store All**: Simple, but causes memory explosion
- **Store Key Information**: Requires judging "importance"
- **Periodic Storage**: Summarize every N rounds of conversation

**Recommended Solution** (Importance Score):

```python
def calculate_importance(text: str) -> float:
    """Calculate information importance (0-1)"""
    score = 0.0
    
    # 1. Semantic Relevance (related to user profile)
    score += semantic_relevance(text) * 0.4
    
    # 2. Entity Density (number of key entities included)
    score += entity_density(text) * 0.3
    
    # 3. Recency (whether it is the latest information)
    score += recency(text) * 0.2
    
    # 4. User explicitly requests to remember
    if "记住" in text or "别忘了" in text:
        score += 0.5
    
    return min(score, 1.0)

# Only store information with importance > 0.6
if calculate_importance(text) > 0.6:
    memory.store(text)
```

---

### Issue 2: How to Store?

**Storage Format Options**:

| Format | Advantages | Disadvantages | Suitable Scenarios |
|:---|:---|:---|:---|
| **Original Text** | Complete information | Redundant, takes up space | Important conversations |
| **Summary** | Saves space | May lose information | General conversations |
| **Structured** (Entities + Relationships) | Easy to retrieve, infer | High extraction cost | Knowledge-based conversations |

**Recommended: Hybrid Storage**

```python
class HybridMemoryStorage:
    def store(self, conversation: str):
        # 1. Original text storage (for vector retrieval)
        self.vector_store.add(conversation)
        
        # 2. Structured extraction (for knowledge graph)
        entities = extract_entities(conversation)
        relations = extract_relations(conversation)
        self.knowledge_graph.add(entities, relations)
        
        # 3. Summary storage (for compression)
        summary = summarize(conversation)
        self.summary_store.add(summary)
```

---

### Issue 3: How to Retrieve?

**Retrieval Strategy**:

```python
def retrieve_memory(query: str, user_id: str):
    """Hybrid retrieval strategy"""
    results = []
    
    # 1. Vector retrieval (semantic similarity)
    vector_results = vector_db.search(query, top_k=5)
    results.extend(vector_results)
    
    # 2. Graph retrieval (relational inference)
    entities = extract_entities(query)
    graph_results = knowledge_graph.query(entities)
    results.extend(graph_results)
    
    # 3. Time filtering (prioritize recent)
    results = filter_by_recency(results, days=30)
    
    # 4. Re-ranking (composite scoring)
    results = rerank(results, query)
    
    return results[:5]
```

---

### Issue 4: When to Forget?

**Forgetting Strategy**:

```python
def should_forget(memory_item) -> bool:
    """Determine whether to forget"""
    
    # 1. Time decay
    age_days = (now - memory_item.timestamp).days
    if age_days > 90 and memory_item.importance < 0.5:
        return True
    
    # 2. Access frequency
    if memory_item.access_count == 0 and age_days > 30:
        return True
    
    # 3. Space constraints
    if memory_store.size() > MAX_SIZE:
        # Remove the least important
        return memory_item.importance < threshold
    
    # 4. Information redundancy
    if has_duplicate(memory_item):
        return True
    
    return False
```

---

### Issue 5: How to Update?

**Update Strategy**:

```python
def update_memory(new_info: str, user_id: str):
    """Update memory"""
    
    # 1. Check for conflicts with existing information
    existing = memory.search(new_info, user_id)
    
    for mem in existing:
        # 2. If conflict, determine which to update
        if is_conflict(mem, new_info):
            if is_newer(new_info):
                # Update to new information
                memory.update(mem.id, new_info)
            else:
                # Keep old information
                pass
        
        # 3. If complementary, merge
        elif is_complementary(mem, new_info):
            merged = merge(mem, new_info)
            memory.update(mem.id, merged)
    
    # 4. If completely new information, add directly
    if not existing:
        memory.add(new_info, user_id)
```
---

## 💻 Complete Practical: Conversational Agent + Memory

### Requirements

Build a customer service Agent that needs to:
- Remember the user's basic information (name, preferences)
- Remember past questions and solutions
- Provide personalized recommendations

### Implementation (Based on LangChain + Mem0)

```python
from langchain_openai import ChatOpenAI
from langchain.agents import create_react_agent, Tool
from mem0 import Memory

class CustomerServiceAgent:
    def __init__(self):
        self.llm = ChatOpenAI(model="gpt-4")
        self.memory = Memory()
        
        # Define tools
        self.tools = [
            Tool(
                name="search_memory",
                func=self.search_memory,
                description="Search user's historical information and preferences"
            ),
            Tool(
                name="save_to_memory",
                func=self.save_to_memory,
                description="Save important user information"
            )
        ]
        
        # Create Agent
        self.agent = create_react_agent(self.llm, self.tools)
    
    def search_memory(self, query: str, user_id: str) -> str:
        """Search memory"""
        results = self.memory.search(query, user_id=user_id)
        if results:
            return "\n".join([r['text'] for r in results])
        return "No related memory found"
    
    def save_to_memory(self, content: str, user_id: str) -> str:
        """Save memory"""
        self.memory.add(content, user_id=user_id)
        return f"Saved: {content}"
    
    def chat(self, user_input: str, user_id: str) -> str:
        """Chat interface"""
        # 1. Automatically retrieve relevant memory
        relevant_memory = self.search_memory(
            user_input, 
            user_id=user_id
        )
        
        # 2. Build the prompt
        prompt = f"""You are a customer service Agent.

Relevant user information:
{relevant_memory}

User's current question:
{user_input}

If you discover important information (such as the user's name or preferences), use the save_to_memory tool to save it.
"""
        
        # 3. Agent processing
        response = self.agent.invoke({
            "input": prompt
        })
        
        return response

# Usage
agent = CustomerServiceAgent()

# First round of conversation
agent.chat("Hello, my name is Zhang San", user_id="user_001")
# The Agent will call save_to_memory("The user's name is Zhang San")

# Second round of conversation
agent.chat("What did I buy last time?", user_id="user_001")
# The Agent will call search_memory, finding "The user's name is Zhang San"
# Then respond: Hello Zhang San, let me check your past orders...
```

---

## 🎯 Memory Optimization Techniques

### Technique 1: Tiered Storage (Cost Saving)

```python
class TieredMemory:
    def store(self, text: str, importance: float):
        if importance > 0.8:
            # High importance: original text + vector + graph
            self.vector_store.add(text)
            self.graph.add(extract_entities(text))
        elif importance > 0.5:
            # Medium importance: summary + vector
            summary = summarize(text)
            self.vector_store.add(summary)
        else:
            # Low importance: summary only (optional)
            pass
```

### Technique 2: Time Decay (Prevent Overload)

```python
def search_with_decay(query: str, decay_factor=0.9):
    """Consider time decay during retrieval"""
    results = vector_db.search(query)
    
    for r in results:
        age_days = (now - r.timestamp).days
        decay = decay_factor ** (age_days / 30)
        r.score = r.similarity * decay
    
    return sorted(results, key=lambda x: x.score, reverse=True)
```

### Technique 3: Knowledge Graph Enhancement (Complex Inference)

```python
# Combine graph and vector retrieval
def graph_enhanced_search(query: str):
    # 1. Vector retrieval to find candidate entities
    entities = vector_search_entities(query)
    
    # 2. Graph expansion (find related nodes)
    expanded = knowledge_graph.expand(entities, hops=2)
    
    # 3. Re-ranking
    return rerank(expanded, query)
```
---

## 🎤 Common Interview Questions

### Q1: How to Design a Long-term Memory Mechanism for an Agent?

**Standard Answer** (Development Position):
```
I would adopt a three-layer memory architecture:

1. 【Working Memory】
   - Current conversation (last 10 turns)
   - Storage: RAM
   - Retrieval: O(1) direct access

2. 【Episodic Memory】
   - Key information from this session
   - Storage: Vector database (Chroma)
   - Retrieval: Vector similarity

3. 【Semantic Memory】
   - User long-term preferences
   - Storage: Knowledge graph (Neo4j) + vector database
   - Retrieval: Hybrid retrieval (graph + vector)

Using Mem0 as the implementation framework, it can be integrated with just 10 lines of code.
```

**Standard Answer** (Algorithm Position):
```
I would refer to MemGPT's virtual memory mechanism:

1. 【Core Algorithm】
   - Importance scoring function: f(semantic relevance, entity density, timeliness)
   - Swap strategy: LRU + importance weighting
   - Compression algorithm: Summarization + entity extraction

2. 【Optimization Solutions】
   - Introduce reinforcement learning to optimize the swap strategy
   - Design adaptive window sizes
   - Experimental validation: Memory usage reduced by 60%, no performance degradation

3. 【Evaluation System】
   - Memory retention rate (whether important information is retained)
   - Retrieval accuracy (ability to find relevant memories)
   - System overhead (time and space complexity)
```

---

### Q2: Where are the Performance Bottlenecks in a Memory System?

**Key Points**:

**Bottleneck 1: Retrieval Latency**
- Vector retrieval: 50-200ms
- Graph query: 100-500ms
- Solution: Cache hot queries

**Bottleneck 2: Storage Cost**
- LLM calls (entity extraction): $$$
- Vector storage: space cost
- Solution: Tiered storage, batch processing

**Bottleneck 3: Information Bloat**
- Memory explosion after long conversations
- Solution: Periodic compression, forgetting mechanism

---

## 📚 Recommended Learning Path

### Development Position (2-3 Days to Master)

```
Day 1: Understanding Concepts + Quick Start with Mem0
  - Read this document
  - Run through Mem0 examples
  
Day 2: Implement Your Own Memory
  - Implement based on LangChain
  - Integrate into your Agent project
  
Day 3: Optimization and Debugging
  - Performance optimization
  - Test stability
```

### Algorithm Position (1-2 Weeks to Master)

```
Week 1: Paper Reading
  - Agent Memory Survey (must-read)
  - MemGPT + Mem0 (application-driven)
  - Memorizing Transformers (model-driven)
  
Week 2: Algorithm Design and Experimentation
  - Design your own Memory optimization solution
  - Experimental validation (compare with baseline)
  - Prepare for publication/open-source
```

---

## 🔗 Related Resources

- [Memory Tool Comparison](../../resources/agent/memory.md) - Tool selection
- [Selected Memory Papers](../../resources/agent/papers/agent_memory/Agent%20Memory%20核心论文汇总.md) - 10 must-read papers
- [Context Engineering](./14-context-engineering.md) - Context offloading techniques

---

**👉 Return to Main Document**: [README.md](../../README.md)