---
type: Tutorial
status: Published
level: Intermediate
topic:
  - Agent
  - Context Engineering
  - Hands-on Projects
---
# 12-Factor Agent Architecture, Finally Explained Clearly!
## Introduction

> In the process of building production-grade AI Agents, many developers encounter the same issues: using existing frameworks can quickly achieve 70-80% quality standards, but breaking through this bottleneck and achieving true production readiness often requires deep customization or even rebuilding.

This article is based on the principles of "12-Factor Agents" and summarizes the core principles for building reliable LLM applications, helping developers avoid common pitfalls and build truly usable AI systems. Welcome to follow Ah Dong's AI.

Table of Contents:
![Table of Contents](https://files.mdnice.com/user/6237/e6760f57-5b16-49dd-8a17-1346be309723.png)

## Core Concept: From Loops to Engineering

### The Dilemma of Traditional Agents

![](https://ccn7vpu5l5y8.feishu.cn/space/api/box/stream/download/asynccode/?code=Mjc1ODcwZjIxYTA1NGJiMTBmNzZhMjJiMTMyNDI0ZjJfVUFBeHFCU0MzZVlqSDlTNnVwNWhuWXhlYXZXemp4NFFfVG9rZW46VXliQmJKeDh2b1ltRG14MDFVSmN2MlM2bjdmXzE3NTMwMjgxOTA6MTc1MzAzMTc5MF9WNA)

The implementation here is: you can reduce the amount of code you write by handing the "edges" of the graph to the LLM, letting it find the nodes on its own. You can recover from errors and reduce the amount of code you need to write.

Most Agent frameworks use a simple loop pattern:

```Python
initial_event = {"message": "..."}
context = [initial_event]
while True:
    next_step = await llm.determine_next_step(context)
    context.append(next_step)
    
    if (next_step.intent === "done"):
        return next_step.final_answer
    
    result = await execute_step(next_step)
    context.append(result)
```

The problems with this approach are:

- **Unpredictable Control Flow**: Completely dependent on LLM decisions
- **Difficult Error Handling**: Lack of structured exception handling
- **Messy State Management**: Mixing execution state with business state
- **Poor Observability**: Difficult to debug and monitor

### 12-Factor Methodology

A truly excellent Agent is not "giving the LLM a bunch of tools to play with," but rather **mostly composed of deterministic code, with LLM capabilities cleverly integrated at key decision points**.

We do not provide the Agent with a large number of tools or tasks. The main value of the LLM lies in parsing human plain text feedback and proposing updated action plans. We isolate tasks and context as much as possible to focus the LLM on a small 5-10 step workflow.

**So, What Exactly is an Agent?**

- **Prompt** - Instruct the LLM on how to operate and what "tools" are available. The output of the prompt is a JSON object that describes the next step in the workflow ("tool call" or "function call").
- **Switch Statement** - Based on the JSON returned by the LLM, decide how to handle it.
- **Accumulated Context** - A list storing the steps that have occurred and their results.
- **For Loop** - Until the LLM issues a certain "terminal" tool call (or plain text response), add the result of the switch statement to the context window and ask the LLM to choose the next step.

![](https://ccn7vpu5l5y8.feishu.cn/space/api/box/stream/download/asynccode/?code=NmNkNWY0OGM5MTA1NGFlYjY4OWZjZDY4Yjc1ZTNhZGFfcjZFQUtJREhoVDFtTUhyZEtGanE1ZHN3RFM0WWF5eWpfVG9rZW46S0s1MWJnMUxIb3I2SjJ4OHp6aGN2TnpRbjBYXzE3NTMwMjgxOTA6MTc1MzAzMTc5MF9WNA)

## 12 Core Principles

### 1. Natural Language to Tool Calls

**Principle**: Convert natural language input into structured tool calls, rather than direct text output.

![](https://ccn7vpu5l5y8.feishu.cn/space/api/box/stream/download/asynccode/?code=NDA1ZGJlNjc0MzEwNWZhY2NkMjI5YzM5NjdkYTFmMzhfd3luUTdMVUYyU3dRMmsxeEZwNDNvYkhjTTZHS2toWWxfVG9rZW46UmpzdGIzWWFxb1pCT2J4Y0VUaGN1ejNHbnNjXzE3NTMwMjgxOTA6MTc1MzAzMTc5MF9WNA)

```TypeScript
// ❌ Incorrect Approach - Relying on text parsing
const response = await llm.complete("Help me send an email to Zhang San")
// Needs parsing: "I will send the email for you..."

// ✅ Correct Approach - Structured output
const toolCall = await llm.generateToolCall(prompt, tools)
// Returns: { tool: "send_email", params: { to: "Zhang San", ... } }
```

### 2. Own Your Prompts

**Principle**: Manage prompts as code assets, rather than hiding them in the framework.

![](https://ccn7vpu5l5y8.feishu.cn/space/api/box/stream/download/asynccode/?code=NWMzOTNhYzgyYzQ1M2E5YTUzZjdmNDg1NjA5ZmQ2Y2RfdEVpY1JSTDVMenFkdTFNakNHM2o5ZUxvd1ozUUswMmRfVG9rZW46SkVYR2JUbVF4b0tTbUd4Zjdha2NVQlJMbkFiXzE3NTMwMjgxOTA6MTc1MzAzMTc5MF9WNA)

- Prompts should be version-controlled
- Support A/B testing and gradual rollouts
- Provide a clear prompt template system

### 3. Own Your Context Window

**Principle**: Actively manage context content, rather than passively accumulating it.

![](https://ccn7vpu5l5y8.feishu.cn/space/api/box/stream/download/asynccode/?code=ZDgyODk3ZjQwOGYxZmEyNWIzZDU1NjliYTk5MGMxYzZfcEdYdmYxZkJSMFJMVEFrc0tKUXFMOHdDTk4ydHMyak5fVG9rZW46UjlZaWJwYUhrb2JMMUZ4MUNhdGNUR0NibmxmXzE3NTMwMjgxOTA6MTc1MzAzMTc5MF9WNA)
You don't necessarily need to use a standard message-based format to convey context to an LLM.

> At any given moment, the input you provide to the LLM is “this is what has happened so far, what’s the next step?”

Everything revolves around context engineering. LLMs are stateless functions that convert input into output. To get the best output, you need to provide them with the best input.

Creating a good environment means:

- The prompts and instructions you give to the model
- Any documents or external data you retrieve (e.g., RAG)
- Any past state, tool calls, results, or other history
- Any past information or events from related but independent history/conversations (memory)
- Instructions on what type of structured data to output

![](https://ccn7vpu5l5y8.feishu.cn/space/api/box/stream/download/asynccode/?code=ZDM3ZjdlZWE0YjFhZTAwYmZmMDdmZmZmNzA1ODFmYjlfako5SUY1QjZVc2c2eU41dmwzUW9zclozMTFJVUJwbU9fVG9rZW46QkFBdWJCUE9Qb1JET2N4NWNWVWNsNTNJbkZjXzE3NTMwMjgxOTA6MTc1MzAzMTc5MF9WNA)

```TypeScript
class ContextBuilder {
    buildContext(userMessage: string, taskState: TaskState): Message[] {
        return [
            this.buildSystemPrompt(taskState),
            ...this.selectRelevantHistory(userMessage, taskState),
            this.buildCurrentTask(taskState),
            { role: "user", content: userMessage }
        ]
    }
    
    selectRelevantHistory(query: string, state: TaskState): Message[] {
        // Select historical messages based on similarity or importance
        return this.vectorSearch(query, state.messageHistory)
            .slice(0, this.maxHistoryTokens)
    }
}
```

The main benefits of having a context window:

1. Information density: Construct information in a way that maximizes the LLM's understanding
2. Error handling: Include error information in a format that helps the LLM recover. Consider hiding errors and failed calls from the context window after they are resolved.
3. Security: Control the information passed to the LLM, filtering out sensitive data
4. Flexibility: Adjust the format based on your use case
5. Token efficiency: Optimize the context format to improve token efficiency and LLM understanding

Context includes: Prompt, instructions, RAG documents, history, tool calls, memory

Remember: The context window is your primary interface with the LLM. Controlling how information is organized and presented can significantly enhance the agent's performance.

Example - Information density - The same message, fewer tokens:

![](https://ccn7vpu5l5y8.feishu.cn/space/api/box/stream/download/asynccode/?code=MGUwNzFiNzZiOTA3MDZhNjgzZjZjYTVkNzI1MDkxNTNfMDVoWVpBSWFKZmpINkxrV1QxV1pnaHRUUWszNVVuOE5fVG9rZW46RmViSmI0R3l3b1NrU1J4cG0yV2N4OU13bnplXzE3NTMwMjgxOTA6MTc1MzAzMTc5MF9WNA)

### 4. Tools as Structured Outputs

**Principle**: Treat tool calls as structured data generation, not function execution.

![](https://ccn7vpu5l5y8.feishu.cn/space/api/box/stream/download/asynccode/?code=NDk5NzljYWVlMjc5YTcwYTVkOTA0MWFmZmEyZjhiOTZfZm1OZ2RPdmNIb2ozRDNDRDVqQTB1VlBDa01uYTJieWFfVG9rZW46QXlReWJUbmR2b3JHOHB4M0pDSWNSNWNGbk5rXzE3NTMwMjgxOTA6MTc1MzAzMTc5MF9WNA)

Tool definitions should:

- Clearly define input and output schemas
- Provide detailed descriptions and examples
- Support parameter validation

For example, assume you have two tools `CreateIssue` and `SearchIssues`. Asking the LLM to “use one of several tools” is essentially asking it to output JSON, which we can parse into objects representing these tools.

```Python
class Issue:
  title: str
  description: str
  team_id: str
  assignee_id: str
class CreateIssue:
  intent: "create_issue"
  issue: Issue
 class SearchIssues:
  intent: "search_issues"
  query: str
  what_youre_looking_for: str
```

The pattern is simple:

- The LLM outputs structured JSON
- Deterministic code executes the appropriate actions (such as calling external APIs)
- Capture the results and feed them back into the context

This clearly separates the LLM's decision-making from the application's actions. The LLM decides what to do, while your code controls how it is executed. Referring to the LLM as a tool does not mean you must execute a specific corresponding function in the same way every time.

### 5. Unify Execution State and Business State

**Principle**: Unify the agent's execution state with business logic state.

![](https://ccn7vpu5l5y8.feishu.cn/space/api/box/stream/download/asynccode/?code=YTBiN2UyMjJkNWM4MDUyZWFmNDM0MWMwMTIwZDQ0OWZfSjBSNU5QNUhtdktHOEpkWFI5eG5YQmlvdlZlOER5QnNfVG9rZW46SU5RamJrSGIyb2Y0Uzd4T1VMaGN1eGNkbm5iXzE3NTMwMjgxOTA6MTc1MzAzMTc5MF9WNA)

```TypeScript
interface UnifiedState {
    // Business state
    user: User
    currentTask: Task
    businessData: any
    
    // Execution state
    step: number
    lastAction: string
    errors: Error[]
    
    // Context state
    messageHistory: Message[]
    availableTools: Tool[]
}
```
You may have some content that cannot be placed in the context window, such as session IDs, password contexts, etc., but your goal should be to minimize this content. By adopting this approach, you can control what actually enters the LLM.

This method has several benefits:

1. Simplicity: Single source of truth for all states
2. Serialization: Threads can be easily serialized/deserialized
3. Debugging: The entire history is visible in one place
4. Flexibility: New states can be easily added by introducing new event types
5. Recovery: Threads can be resumed from any point by simply loading the thread
6. Forking: Threads can be forked at any time by copying certain subsets of the thread to a new context/state ID
7. Human-Computer Interface and Observability: Threads can be converted to human-readable Markdown or a rich web application UI

### 6. Simple API for Launching/Pausing/Resuming (Launch/Pause/Resume)

**Principle**: Support the pausing and resuming of long-running tasks.

![](https://ccn7vpu5l5y8.feishu.cn/space/api/box/stream/download/asynccode/?code=ZDJkODNjMTA2OTRlNTVmYmM5NDRhOGQwNWU3Y2E4NGRfRFNqbkJGeUZmRU5CSmwxbTlTT3Rob1d3aWhqMFFPeG1fVG9rZW46T0VtbWJJZEpMb045aGt4T3ZDWmNDR2RMbnpiXzE3NTMwMjgxOTA6MTc1MzAzMTc5MF9WNA)

```TypeScript
interface AgentController {
    launch(initialState: State): Promise<AgentExecution>
    pause(executionId: string): Promise<void>
    resume(executionId: string, additionalInput?: any): Promise<void>
    getStatus(executionId: string): Promise<ExecutionStatus>
}
```

Users, applications, pipelines, and other agents should be able to easily launch agents using a simple API.

When long-running operations are required, the agent and its coordinating deterministic code should be able to pause the agent.

External triggers like webhooks should allow the agent to resume from where it left off without deep integration with the agent orchestrator.

### 7. Contact Humans with Tool Calls

**Principle**: Human-agent interactions should also be achieved through structured tool calls.

![](https://ccn7vpu5l5y8.feishu.cn/space/api/box/stream/download/asynccode/?code=OTI1NTkzNzk3ZWNiYTExN2Y5NjNmY2E5ZTI1OWY1MjZfaU5qSkE2QlY5UTZYejVyTHBXZE44NWFuNmFsRUt4Y0VfVG9rZW46TjB2b2JoSDBRb1dBd3J4bGlvdmMwRHEwbkEwXzE3NTMwMjgxOTA6MTc1MzAzMTc5MF9WNA)

```TypeScript
const tools = [
    {
        name: "request_human_approval",
        description: "Request human review and approval",
        parameters: {
            type: "object",
            properties: {
                request_type: { type: "string", enum: ["approval", "input", "clarification"] },
                message: { type: "string" },
                context: { type: "object" },
                urgency: { type: "string", enum: ["low", "medium", "high"] }
            }
        }
    }
]
```

Benefits:

1. Clear Indications: Tools for different types of human interactions allow the LLM to provide more specificity
2. Inner Loop vs Outer Loop: Enables agent workflows outside traditional ChatGPT-style interfaces, where control flow and context initialization may not be `Agent->Human` (consider `Human->Agent` workflows initiated by cron or events)
3. Multi-Person Access: Input from different people can be easily tracked and coordinated through structured events
4. Multi-Agent: Simple abstractions can be easily extended to support `Agent->Agent` requests and responses
5. Persistence: Combined with [Factor 6 (Using a simple API for launching/pausing/resuming)](https://github.com/humanlayer/12-factor-agents/blob/main/content/factor-06-launch-pause-resume.md), this creates persistent, reliable, and introspectable multi-person workflows

### 8. Own Your Control Flow

**Principle**: Do not let the LLM fully control the program flow, but rather make decisions within a predefined process.

![](https://ccn7vpu5l5y8.feishu.cn/space/api/box/stream/download/asynccode/?code=MDViNzNjYmUwYWQ2MDViMTUzODVmNDZhYjk5ZGMwYjRfWXlFdFlMR1lFVkgzQ1hQMmxzYkZ6SVpXMUlZdjZrNnBfVG9rZW46V3BVcWJzZkdRb3lLWUF4emhjSGNXN2p0blRoXzE3NTMwMjgxOTA6MTc1MzAzMTc5MF9WNA)

```TypeScript
class TaskOrchestrator {
    async executeTask(task: Task, state: State): Promise<State> {
        // Predefined sequence of steps
        const steps = [
            this.validateInput,
            this.gatherContext,
            this.makeDecision,  // Use LLM here
            this.executeAction,
            this.validateResult
        ]
        
        for (const step of steps) {
            state = await step(task, state)
            if (state.shouldPause) {
                return state
            }
        }
        
        return state
    }
}
```
Build control structures suitable for your specific use case. Specifically, certain types of tool calls may require breaking out of a loop to wait for responses from human or other long-running tasks (such as training pipelines). You may also want to include the following custom implementations:

- Aggregation or caching of tool call results
- Structured output LLM
- Context window compression or other [memory management](https://github.com/humanlayer/12-factor-agents/blob/main/content/factor-03-own-your-context-window.md)
- Logging, tracing, and metrics
- Client rate limiting
- Persistent sleep/pause/"wait for event"

### 9. Compact Errors into the Context Window

**Principle**: Error messages should be structured and suitable for the context window.

![](https://ccn7vpu5l5y8.feishu.cn/space/api/box/stream/download/asynccode/?code=YmMzNjY3NTdiNjI3ZTkzZTFlZWFhZWE0ZjljZjU4NDhfaVhKYUFZdGZ6VktoUzVvRWR2aG5EMW5KSG9SdFdYU1NfVG9rZW46SGtXeWJEWUZQb2YybVF4VEVyQ2NBMnF2blZnXzE3NTMwMjgxOTA6MTc1MzAzMTc5MF9WNA)

```TypeScript
class ErrorCompactor {
    compactError(error: Error, context: ExecutionContext): CompactError {
        return {
            type: error.constructor.name,
            summary: this.summarizeError(error),
            relevantStack: this.extractRelevantStack(error, context),
            suggestedActions: this.suggestRecoveryActions(error),
            timestamp: new Date().toISOString()
        }
    }
}
```

This point is relatively short but worth mentioning. One of the advantages of agents is "self-healing" — for short tasks, the LLM might call a failed tool. A good LLM can read error messages or stack traces well and determine what needs to be changed in subsequent tool calls.

Benefits:

1. Self-healing: The LLM can read error messages and figure out what needs to be changed in subsequent tool calls
2. Persistence: Even if a tool call fails, the agent can continue running

I am sure you will find that if you do this too many times, your agent will start to go out of control and may repeat the same errors over and over again. Hence, the need for step 10.

### 10. Small, Focused Agents

**Principle**: Build multiple specialized small Agents rather than one all-encompassing large Agent.

![](https://ccn7vpu5l5y8.feishu.cn/space/api/box/stream/download/asynccode/?code=MGQ3MzBhYThhNTFjNDgxYjdkNWRhMGRhMmU1NTcxNThfemtmRjlFVUs3Uk01R3lEbGNNZHl3YThrdTVkMXBpRkxfVG9rZW46UmR3Z2JuSUJqb0Z4Nlp4S2t0NmNuUEN1bnRkXzE3NTMwMjgxOTA6MTc1MzAzMTc5MF9WNA)

```TypeScript
// ❌ Avoid large, all-encompassing Agents
class MegaAgent {
    handleEmail() { /* Handle emails */ }
    handleCalendar() { /* Handle calendar */ }
    handleDocuments() { /* Handle documents */ }
    handleCustomers() { /* Handle customers */ }
}

// ✅ Recommended: Small, specialized Agents
class EmailAgent { /* Focus on email handling */ }
class CalendarAgent { /* Focus on calendar management */ }
class DocumentAgent { /* Focus on document handling */ }
```

Advantages of small, focused Agents:

1. Manageable context: The smaller the context window, the better the LLM performance
2. Clear responsibilities: Each agent has a clear scope and purpose
3. Higher reliability: Reduced chance of getting lost in complex workflows
4. Easier testing: Simpler to test and verify specific functionalities
5. Improved debugging: Easier to identify and fix issues

### 11. Trigger from Anywhere

**Principle**: Agents should be triggerable from multiple channels to meet user needs in different scenarios.

![](https://ccn7vpu5l5y8.feishu.cn/space/api/box/stream/download/asynccode/?code=MTBhODQ4ZTQ4NWMxMDIyMjYzYjA5MzU2ODM0NTY4YzZfcURLOWRucjBsRjlzOURHMnptSk1Cc2luTkp5eDJ3UVRfVG9rZW46SVV3SmJnTDlMb09Yc2F4ZnlURWNNNXE3bmliXzE3NTMwMjgxOTA6MTc1MzAzMTc5MF9WNA)

Supported triggering methods:

- API calls
- Webhooks
- Scheduled tasks
- Message queues
- User interfaces

### 12. Make Agents Stateless Reducers

**Principle**: The core logic of Agents should be pure functions, making them easy to test and horizontally scalable.

![](https://ccn7vpu5l5y8.feishu.cn/space/api/box/stream/download/asynccode/?code=YTE1YTJlMzQ4MjdiM2YwYTBjNjk4YWMwZTA5NTNkZWVfanBxNlY5MHdiRmlnUHNaRFBHbkFzZmNpWjhOanhTOXRfVG9rZW46QjV4RmJod2FZb1BWeEp4bnlsYWNrU2pnbmRkXzE3NTMwMjgxOTA6MTc1MzAzMTc5MF9WNA)

```TypeScript
type AgentReducer = (currentState: State, event: Event) => Promise<State>

const agentReducer: AgentReducer = async (state, event) => {
    // Pure function logic, not dependent on external state
    switch (event.type) {
        case 'USER_MESSAGE':
            return await handleUserMessage(state, event)
        case 'TOOL_RESULT':
            return await handleToolResult(state, event)
        default:
            return state
    }
}
```
## Practical Recommendations

### Progressive Adoption

Do not rewrite the entire system at once, but introduce these principles gradually:

1. **Start with Factor 1**: Implement structured output
2. **Manage Prompts**: Separate prompts from the code
3. **Optimize Context Management**: Implement intelligent context selection
4. **Add State Management**: Unify business and execution states
5. **Enhance Control Flow**: Predefine key process steps

### Tool Selection

Recommended technology stack:

- **Structured Output**: OpenAI Function Calling, Anthropic Tool Use
- **Prompt Management**: BAML, LangSmith
- **State Management**: Redux pattern, state machines
- **Monitoring and Observability**: LangSmith, Weights & Biases

### Quality Assurance

- **Unit Testing**: Test each Factor
- **Integration Testing**: Test the complete Agent workflow
- **A/B Testing**: Compare different implementation approaches
- **Monitoring and Alerts**: Real-time monitoring of Agent performance

## Summary

12-Factor Agents provide a set of proven principles to help developers build truly usable LLM applications. The key points are:

1. **Do Not Let LLMs Control Everything**: Use LLM capabilities within a structured framework
2. **Have Core Components**: Actively manage prompts, context, and control flow
3. **Progressive Optimization**: Start simple and gradually improve
4. **Emphasize Engineering Practices**: Do not neglect testing, monitoring, and version management

By following these principles, you can build powerful and reliable AI Agents that truly meet the demands of production environments.

> This article is based on Dex Horthy's "12-Factor Agents." For more technical details, please refer to the original document: https://github.com/humanlayer/12-factor-agents