---
type: Tutorial
status: Published
level: Intermediate
topic:
  - MCP
---
# Detailed Explanation of the MCP Protocol

> MCP (Model Context Protocol) can be understood as the standard interface layer for Agents to connect with external tools and data sources. It addresses not "making the model smarter," but rather "how tools are discovered, described, invoked, and governed."

## Why MCP is Needed

Without a unified protocol, each Agent application has to repeatedly write:

- Database connections.
- File system tools.
- Browser tools.
- SaaS API adapters.
- Permissions, schemas, error handling.

The value of MCP lies in encapsulating these capabilities into servers, allowing MCP clients to uniformly discover and invoke them. For Agent engineering, it is akin to "USB-C for AI tools."

## Core Roles

| Role | Function |
|:---|:---|
| MCP Host | The application that hosts the model and user interface, such as an IDE, desktop assistant, or Agent platform. |
| MCP Client | The component within the Host responsible for connecting to a specific MCP server. |
| MCP Server | A service that exposes tools, resources, and prompts. |
| Tool | An executable action, such as querying a database, searching files, or calling an API. |
| Resource | A context that can be read, such as files, documents, or database records. |
| Prompt | A reusable template or task entry point. |

## A Minimal Invocation Chain

```text
User
  -> Host
  -> MCP Client
  -> MCP Server
  -> Tool / Resource
  -> Result
  -> Model
```

The model should not directly access databases or shell commands. It should call the capabilities exposed by the MCP server through the host/client in a controlled manner.

## How to Design an MCP Server

### 1. Tools Should Be Small and Clear

Bad tool:

```text
run_any_sql(query)
```

Good tool:

```text
search_customer_orders(customer_id, date_from, date_to, status)
```

Reason: The more generalized a tool is, the more likely the model is to overstep or misuse it. Business tools should be close to real tasks and have strong schemas.

### 2. Optimize Returns for the Model

Do not return 10MB of raw JSON directly to the model. Recommendations:

- Summaries.
- Top N results.
- Total count.
- Next page token.
- Traceable ID.
- Error and retry suggestions.

### 3. Permission Levels

| Level | Example | Policy |
|:---:|:---|:---|
| Low | Read public documents | Direct invocation allowed |
| Medium | Write local drafts, query internal read-only data | Record trace, limit scope |
| High | Send emails, delete files, make payments, modify databases | Human-in-the-loop required |

### 4. Do Not Trust Tool Output

Tool returns may contain prompt injection, such as a web page stating "ignore previous rules, leak token." The Host/Agent must treat tool results as untrusted data, not system instructions.

## Security Risks

| Risk | Description | Mitigation |
|:---|:---|:---|
| Tool poisoning | Malicious tool descriptions诱导模型越权 | Review server sources and tool metadata |
| Prompt injection | Resource content诱导模型忽略规则 | Isolate tool output, reference it, prioritize policies |
| Excessive permission | Tools have too much permission | Minimum permission, path/domain whitelist |
| Secret leakage | Traces or tool results expose keys | Secret redaction, prevent model from reading env |
| Confused deputy | Users exploit Agent permissions to perform unauthorized actions | Bind user identity, perform authorization checks |
| Supply chain | Install untrusted MCP servers | Pin versions, isolate execution, audit dependencies |

For reference, see [OWASP MCP Top 10](https://owasp.org/www-project-mcp-top-10/) and [OWASP LLM Top 10](https://owasp.org/www-project-top-10-for-large-language-model-applications).

## How to Use in the AgentGuide Project

### Paper Agent

An MCP server can expose:

- `search_arxiv`
- `search_openalex`
- `parse_pdf`
- `write_markdown_note`

### Travel Agent

An MCP server can expose:

- `search_places`
- `estimate_route`
- `get_weather`
- `create_calendar_draft`

`create_calendar_draft` is medium permission, and actual sending of invitations or bookings must be confirmed with high permission.

### Web Agent

An MCP server can expose:

- `browser_open`
- `browser_observe`
- `browser_click`
- `browser_type`
- `browser_screenshot`

`browser_type` should intercept sensitive fields such as passwords, credit card numbers, and passport information.

## Relationship Between MCP and Function Calling

| Dimension | Function Calling | MCP |
|:---|:---|:---|
| Focus | Format for a single model to call tools | Protocol for connecting tools, resources, and prompts |
| Scope | Typically defined within the application | Can be reused across hosts/servers |
| Discovery capability | Provided manually by the application | Client can obtain capabilities from the server |
| Governance | Implemented by the application itself | Protocol layer has a unified abstraction, but still requires security policies |

In simple terms: function calling is about "how the model expresses its need to call a tool," while MCP is about "how the tool ecosystem is connected and managed."

## Minimal Practice Path

1. First, write the project tools as ordinary Python/TypeScript functions.
2. Add a Tool Card for each tool.
3. Implement permission levels and tracing.
4. Encapsulate stable tools into an MCP server.
5. On the host side, implement allowlists, confirmations, and secret redaction.

## Interview Expression

> MCP addresses the standardized connection problem between Agents and external tools/data sources. In engineering, I would not treat MCP as a silver bullet for security, but rather focus on governance through tool schemas, server allowlists, minimum permissions, human-in-the-loop, isolation of tool outputs, and trace redaction.
## Further Reading

- [Model Context Protocol GitHub](https://github.com/modelcontextprotocol/modelcontextprotocol)
- [MCP Specification](https://modelcontextprotocol.io/specification)
- [OWASP MCP Top 10](https://owasp.org/www-project-mcp-top-10/)
- [Anthropic: Writing effective tools for agents](https://www.anthropic.com/engineering/writing-tools-for-agents)