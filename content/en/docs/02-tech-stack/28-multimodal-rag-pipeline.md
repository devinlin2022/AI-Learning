---
type: Tutorial
status: Published
level: Intermediate
topic:
  - Multimodal
  - RAG
---
# Multimodal RAG Pipeline

> The key to multimodal RAG is not "feeding images to the model," but ensuring that every piece of evidence has structure, position, references, and evaluation.

## 1. Ingestion: Input and File Governance

Input may include:

- PDF, DOCX, PPTX, XLSX
- Scanned documents and images
- HTML web pages
- Research papers, financial reports, product manuals, contracts, teaching materials

When ingesting, save first:

```json
{
  "doc_id": "annual-report-2025",
  "source_path": "data/raw/report.pdf",
  "source_url": "https://...",
  "sha256": "...",
  "mime_type": "application/pdf",
  "created_at": "2026-05-29T00:00:00Z"
}
```

Do not save only the extracted text. The original file, hash, page numbers, and parsed versions should all be retained; otherwise, subsequent steps cannot be reproduced.

## 2. Parsing: Structured Parsing

The parsing layer is responsible for breaking down complex documents into manageable units:

| Element | Information to Retain |
|:---|:---|
| Body paragraphs | page, section, reading_order, text |
| Tables | page, bbox, header, rows, caption, footnote |
| Images/charts | page, bbox, caption, surrounding_text, image_path |
| Formulas | LaTeX, page, context |
| Heading levels | h1/h2/h3, page number, parent-child relationship |

Recommended tools:

- Docling: Suitable for parsing multiple formats, PDF layout understanding, tables, OCR, and Markdown/JSON export.
- MinerU: Suitable for complex PDFs, Office documents, OCR, multilingual support, and Agent/RAG workflows.

## 3. Enrichment: Multimodal Supplementary Understanding

Images, charts, and tables typically require secondary processing:

- Image captions: Generate brief descriptions using VLM.
- Chart to table: Extract categories, values, and trends from bar charts and line charts.
- Table summaries: Retain column names, units, key rows, and outliers.
- Formula explanations: Align formula variables with context paragraphs.
- Cross-modal relationships: Link Figure 3, caption, and the relevant text paragraphs.

Note: VLM-generated captions are not original facts and should be labeled with `generated=true`, along with the model and timestamp.

## 4. Indexing: Multiple Indices Coexistence

Do not force all content into a single vector index. A more stable design is to use multiple indices:

| Index | What to Store | Purpose |
|:---|:---|:---|
| Text index | Paragraphs, headings, captions, table summaries | General semantic retrieval |
| Layout index | page, bbox, section, reading_order | Precise location and referencing |
| Table index | Structured tables and column information | Numerical Q&A |
| Image/page index | Page screenshots or image embeddings | Visual retrieval |
| Graph index | Document, section, chart, entity relationships | Cross-modal association |

The value of approaches like ColPali lies in: for visually rich documents, pages can be directly used as retrieval objects without relying entirely on fragile OCR/layout extraction.

## 5. Retrieval: Retrieval and Routing

A simple but practical routing:

```text
User question
  -> Determine question type
     -> Pure text fact: text index
     -> Table/numerical: table index + text context
     -> Image/layout/screenshot: image/page index + caption
     -> Cross-section overview: text index + graph expansion
  -> Rerank
  -> Evidence pack
```

Suggested format for evidence pack:

```json
{
  "question": "What does Figure 3 illustrate?",
  "evidence": [
    {
      "doc_id": "paper-001",
      "page": 5,
      "type": "figure",
      "label": "Figure 3",
      "caption": "...",
      "surrounding_text": "...",
      "bbox": [72, 120, 520, 430],
      "image_path": "artifacts/paper-001/page-5-figure-3.png"
    }
  ]
}
```

## 6. Generation: Evidence-Augmented Generation

The generation layer must adhere to:

- Each key conclusion has an evidence number.
- Numerical values retain units and sources.
- Chart explanations distinguish between "original caption" and "model inference."
- Clearly state when evidence is not found; do not hallucinate.
- Output can link back to the page/figure/table.

## 7. Evaluation: Evaluation

Multimodal RAG should at least test four types of questions:

- Text facts: Whether the answer is supported by the body text.
- Table numerical: Whether columns, rows, units, and calculations are correct.
- Images/charts: Whether the chart is correctly located and explained.
- Cross-modal: Whether the body text references, captions, charts, and formulas are linked correctly.

Do not rely solely on "LLM judge scoring." It is recommended to manually inspect a small batch of golden cases, especially for numerical and chart questions.

## Common Failure Modes

| Failure | Cause | Fix |
|:---|:---|:---|
| Table answer wrong column | Table to text conversion loses structure | Retain HTML/CSV and column schema |
| Incorrect page reference | Chunk to page mapping lost | Each chunk should include page/bbox |
| Chart explanation hallucination | Caption is model-generated and unverified | Retain original image, caption, surrounding text, and perform cross-validation |
| Unable to retrieve image | Only text index is built | Add page image embeddings or chart caption index |
| Complex PDF order confusion | Reading order parsing fails | Manually inspect layout results from Docling/MinerU |

## Minimum Project Slice

1. Select 10 research papers or 10 financial reports.
2. Parse them into Markdown/JSON using Docling or MinerU.
3. Retain metadata for page, section, table, and figure.
4. Build a text index and a table index.
5. Write 20 eval cases, 8 of which must depend on tables/charts.
6. Output `eval_report.md`, and calculate the pass rates for text questions, table questions, and chart questions.