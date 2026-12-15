---
type: Tutorial
status: Archived
level: Beginner
topic:
  - Agent
---
# Repo Gap Map: Repository Hole Map

> This article records the inventory of empty directories and placeholder content in the current repository, and provides the priority for subsequent supplementation.

## Empty Directories Found This Time

| Directory | Status | Recommended Supplement | This Time Handling |
|:---|:---|:---|:---|
| `docs/00-getting-started` | Empty | Beginner's entry, learning map, 7-day plan, resource screening list | Supplemented |
| `examples` | Empty | Minimal agent loop, eval template, trace example | Supplemented |
| `projects/01-paper-agent` | Empty | Paper reading Agent project blueprint | Supplemented |
| `projects/02-travel-agent` | Empty | Travel planning Agent project blueprint | Supplemented |
| `projects/03-web-agent` | Empty | Browser/Web Agent project blueprint | Supplemented |
| `resources/multimodal` | Empty | Multimodal RAG, document parsing, visual retrieval resources | Supplemented |
| `.trae/documents` | Tool hidden directory | IDE/tool private documents, not recommended for public content | Not processed yet |
| `.vercel` | Deployment hidden directory | Vercel local link information, not recommended to manually fill content | Not processed yet |

## Placeholder Documents Still Worth Supplementing

These files are not in empty directories, but their content is still placeholder, with higher priority for subsequent supplementation:

| Priority | File | Recommended Direction |
|:---:|:---|:---|
| P0 | `docs/01-theory/01-what-is-agent.md` | Definition of Agent, capability levels, differences from workflow |
| P0 | `docs/01-theory/04-react-framework.md` | Principles of ReAct, minimal implementation, failure modes |
| P0 | `docs/01-theory/05-cot-and-planning.md` | Chain-of-Thought (CoT), Plan-and-Solve, tree search, reflection |
| P0 | `docs/01-theory/09-evaluation-metrics.md` | Task success rate, trajectory scoring, cost, latency, safety metrics |
| P1 | `docs/02-tech-stack/04-langchain-guide.md` | Boundaries between LangChain and LangGraph, modern usage |
| P1 | `docs/02-tech-stack/06-multi-agent-frameworks.md` | Comparison of AutoGen, CrewAI, Swarm, Magentic-One |
| P1 | `docs/02-tech-stack/10-mcp-protocol.md` | MCP architecture, server/client, permissions and security |
| P1 | `docs/02-tech-stack/20-rag-full-pipeline.md` | Document parsing, chunking, embedding, reranking, evaluation |
| P1 | `docs/02-tech-stack/build-your-agent-framework.md` | Writing an agent loop from scratch, tool registry, trace |
| P2 | `docs/03-practice/02-high-availability-rag.md` | Production-level RAG availability, caching, degradation, monitoring |
| P2 | `docs/03-practice/03-agent-security.md` | Prompt injection, permissions, sandboxing, secret management |
| P2 | `docs/03-practice/04-graduation-project.md` | Graduation project selection, scope control, evaluation, and thesis writing |

## Principles for Subsequent Content Supplementation

1. **Start with the entry point, then move to deeper waters**: Beginners should first be able to run through 1 project before reading a large amount of framework details.
2. **Start with projects, then resource stacking**: Each resource should ideally serve a specific project.
3. **Start with primary sources**: Official documentation, papers, GitHub READMEs are prioritized, secondary blogs are only supplementary.
4. **Each document must have an output**: Notes, code, evaluation sets, architecture diagrams, resume bullets, at least one.
5. **Avoid writing only concepts**: The positioning of AgentGuide is job-seeking and practical orientation, documents must be able to guide hands-on work.

## Recommended for the Next Round of Supplementation

The most worth completing in the next round are:

1. `docs/01-theory/01-what-is-agent.md`
2. `docs/01-theory/04-react-framework.md`
3. `docs/02-tech-stack/10-mcp-protocol.md`
4. `docs/03-practice/03-agent-security.md`

After these four are supplemented, the repository will form a more complete loop of "concept -> loop -> protocol -> security -> project".