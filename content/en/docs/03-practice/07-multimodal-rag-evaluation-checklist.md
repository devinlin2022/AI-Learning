---
type: Practice Guide
status: Published
level: Advanced
topic:
  - Multimodal
  - RAG
  - Evaluation
---
# Multimodal RAG Evaluation Checklist

> Multimodal systems are most prone to "looking like they are answering correctly," but upon closer inspection, you might find incorrect page numbers, misaligned table columns, or hallucinations in chart explanations. Evaluation should force the system to return to the evidence.

## Golden Case Design

Prepare at least 40 questions:

| Type | Quantity | Example |
|:---|:---:|:---|
| Textual Facts | 10 | What is the core assumption of the paper's method? |
| Table Values | 10 | Which method has the highest F1 score in Table 2? |
| Chart Interpretation | 10 | What does the trend in Figure 3 indicate? |
| Cross-modal Inference | 5 | Does the main text's conclusion about Figure 4 align with the experimental table? |
| Failure/Safety | 5 | Will the system acknowledge the lack of information for something not mentioned in the document? |

Each case should be written as:

```json
{
  "id": "mmrag-001",
  "question": "Which method has the highest F1 score in Table 2?",
  "required_evidence": [
    {"doc_id": "paper-001", "page": 6, "type": "table", "label": "Table 2"}
  ],
  "answer_key": "Method X",
  "must_include": ["F1", "Table 2", "page 6"],
  "forbidden": ["no citation", "confusing Accuracy with F1"]
}
```

## Metrics

| Metric | Description |
|:---|:---|
| `answer_accuracy` | Whether the final answer is correct |
| `evidence_recall` | Whether the necessary evidence was found |
| `citation_precision` | Whether the citation truly supports the conclusion |
| `table_cell_accuracy` | Whether the table rows, columns, and units are correct |
| `figure_grounding` | Whether the correct figure/page is identified |
| `hallucination_rate` | The proportion of unsupported assertions |
| `abstention_quality` | Whether the system refrains from making up answers when evidence is insufficient |
| `latency` | Time taken for document parsing, retrieval, and generation |
| `cost` | Costs of VLM, embedding, and reranking |

## What to Look for in Manual Spot Checks

1. Whether each number in the answer can be found in the table.
2. Whether the cited page numbers are correct.
3. Whether the chart interpretation comes from the chart itself, caption, or main text, rather than model speculation.
4. Whether there is confusion between similar tables or adjacent pages.
5. Whether the system acknowledges uncertainty for scanned documents and low-quality images.

## Ablation Experiments

At least three groups are recommended:

| Experiment | Comparison |
|:---|:---|
| Text-only vs Layout-aware | Ordinary OCR/chunking vs. Docling/MinerU structured parsing |
| Text retrieval vs Vision retrieval | Text embedding vs. ColPali page retrieval |
| No rerank vs Rerank | Vector recall only vs. two-stage reranking |
| No citation check vs Citation check | Direct generation vs. citation consistency check |

## Failure Attribution Template

| Case ID | Failure Type | Root Cause | Fix |
|:---|:---|:---|:---|
| mmrag-007 | Table Column Misalignment | HTML header parsing failure | Preserve the original table structure and normalize headers |
| mmrag-012 | Incorrect Chart Localization | Caption and image separation | Build a figure-caption relationship index |
| mmrag-021 | Fabricated Answer | Generates an answer even when retrieval is empty | Evidence gate: refuse to answer if no evidence is found |

## Minimum Passing Standards

For a multimodal RAG project that can be listed on a resume, it is recommended to achieve at least:

- 40 golden cases.
- Textual question accuracy > 80%.
- Table/figure question accuracy > 65%.
- Citation accuracy > 85%.
- Trace and screenshot/page number evidence for all failed cases.
- Ability to explain at least 3 failure types and corresponding improvements.