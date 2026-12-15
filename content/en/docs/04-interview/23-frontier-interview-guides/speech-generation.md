---
type: Career Guide
status: Published
level: Advanced
topic:
  - Interview & Job Search
  - Multimodal
---
# Speech Synthesis Interview Guide

> Speech synthesis systems must handle "what to say, how to say it, who to sound like, and when to finish," balancing between audio quality, similarity, prosody, real-time performance, and safety.

---

## 📌 Section Objectives

- Establish a complete pipeline from text normalization to acoustic generation, vocoder, and streaming playback.
- Differentiate between autoregressive, non-autoregressive, diffusion / flow models, and audio language model approaches.
- Be able to design multi-speaker, cross-lingual, emotional, long-text, and streaming TTS.
- Be able to discuss data, evaluation, latency, voice cloning, and abuse prevention.

## 💡 Core Concepts

### System Layering

```text
Text → Normalization / Tokenization / Phonemes / Prosodic Hints
    → Text and Speaker / Style Representations
    → Duration, Pitch, Energy, or Discrete Audio Tokens
    → Acoustic Generation
    → Vocoder / Codec Decoding
    → Post-processing, Watermarking, and Safety Detection
```

End-to-end systems may combine multiple modules, but the issues still exist: pronunciation, duration, prosody, timbre, acoustic details, and waveform generation, just implicitly solved by a single model.

### Representation Choices

| Representation | Advantages | Challenges |
|:---|:---|:---|
| Mel Spectrogram | Stable, Interpretable, Mature Ecosystem | Depends on vocoder, Some Details Lost |
| Waveform | Direct Optimization of Final Signal | Extremely Long Sequences, High Training / Generation Cost |
| Neural Codec Tokens | Sequential, Can Be Combined with Language Models | Codec Limitations, Codebook Utilization, and Quantization Artifacts |
| Continuous Latent | Suitable for Diffusion / Flow Generation | Complex Alignment, Decoding, and Stability Design |

## 🔍 In-depth Understanding

### 1. Model Selection

| Approach | Characteristics | Typical Trade-offs |
|:---|:---|:---|
| Autoregressive | Sequential Generation, Strong Conditional Dependencies | Natural but Slow, Prone to Stuttering or Omissions |
| Non-autoregressive | Parallel Generation, Often Explicitly Predicts Duration | Fast, but Alignment and Prosody May Be More Challenging |
| Diffusion / Flow | Step-by-step or Continuous Generation of Acoustic Representations | High Quality, High Sampling Cost and Complex Streaming Design |
| Audio Language Model | Generates Codec Tokens, Can Unify Speech Tasks | Long Sequences, Latency and Codec Quality Constraints |

Model selection depends on the scenario: audiobooks focus on long-text stability and prosody; customer service focuses on first packet, interruptibility, and number pronunciation; dubbing focuses on timbre, emotion, and controllable editing; edge devices focus on model size and power consumption.

### 2. Alignment and Prosody

- Text normalization determines how numbers, dates, symbols, and abbreviations are read.
- Grapheme-to-phoneme processes polyphones, foreign words, and mixed code reading.
- Duration / alignment determines omissions, repetitions, and rhythm.
- F0, energy, style / emotion control prosody and expression.
- Long texts require cross-sentence state, paragraph rhythm, and speaker stability.

### 3. Streaming TTS

Key metrics are not just total RTF:

- First packet audio latency.
- Steady-state chunk intervals and jitter.
- Interruptibility and stop latency.
- Continuity at chunk boundaries.
- Lookahead and pronunciation correctness when the text is not fully received.

Streaming systems often balance between smaller lookahead and more natural prosody. Premature generation can lead to errors in numbers, proper nouns, or sentence-ending intonation.

### 4. Evaluation and Safety

| Dimension | Common Methods | Risks |
|:---|:---|:---|
| Intelligibility | ASR WER / CER, Human Transcription | ASR bias does not equal human intelligibility |
| Naturalness | MOS / CMOS, Blind Testing | High cost, large annotation variance |
| Timbre Similarity | Speaker Embedding + Human Evaluation | Metrics may ignore perceptual details |
| Prosody / Emotion | F0, Duration, Style Classification + Human Evaluation | Subjective labels, cross-cultural differences |
| Stability | Omissions, Repetitions, Abnormal Pauses, Popping Sounds | Must cover long texts and difficult cases |
| Performance | First Packet, RTF, P95, Memory | Hardware, concurrency, and text length must be fixed |
| Safety | Authorization, Liveness / Anti-fraud, Watermarking, Traceability | Identity and fraud risks associated with voice cloning |

## 🎯 How to Test in Interviews

### High-frequency Must-answers

1. **What are the modules in a modern TTS pipeline?**
   - Answer Axis: Text Frontend, Alignment / Duration, Acoustic Representation, Generation Model, Vocoder / Codec, Safety.

2. **Why are text normalization and phonemes necessary?**
   - Answer Axis: Numbers, Abbreviations, Polyphones, Cross-lingual, and Pronunciation Generalization.

3. **How to choose between autoregressive and non-autoregressive TTS?**
   - Answer Axis: Naturalness, Latency, Alignment Stability, Parallelism, and Target Scenario.

4. **What are the differences between the Mel + vocoder and codec token approaches?**
   - Answer Axis: Representation, Sequence Length, Generation Paradigm, Decoding Quality, and Unified Modeling.

5. **What does zero-shot voice cloning rely on?**
   - Answer Axis: Speaker Representation, Content / Timbre Decoupling, Reference Quality, Cross-lingual, and Safety Authorization.

6. **Why do TTS systems sometimes omit, repeat, or fail to stop?**
   - Answer Axis: Alignment, Duration, Termination Prediction, Training Data, and Long Text Distribution.

7. **How to reduce the first packet latency?**
   - Answer Axis: Streaming Text Frontend, Incremental Encoding, Small Lookahead, Caching, Parallel Decoding, and Lightweight Vocoder.

8. **How to evaluate TTS?**
   - Answer Axis: Intelligibility, Naturalness, Similarity, Prosody, Stability, Performance, and Safety.

### Deep Dive and Design Questions

9. ASR WER decreases but MOS also decreases, what might have happened?
10. How to handle mixed Chinese, English, numbers, and code reading?
11. When the reference audio is noisy or highly emotional, how to avoid contaminating the target timbre?
12. How to maintain character timbre and paragraph prosody consistency in long audiobooks?
13. How to diagnose and fix popping sounds at chunk boundaries in streaming generation?
14. How to allow user-controlled speech rate, pauses, emphasis, and emotions without compromising content?
15. When there is very little data for a low-resource language, how to leverage multilingual transfer and synthetic data?
16. The codec's reconstruction metrics are excellent, but the generated speech still has a metallic feel, why?
17. How to detect and prevent unauthorized voice cloning?
18. Design a speech output system for a voice Agent that supports real-time interruptible conversations.

## 💻 Streaming System Design Tips

```mermaid
flowchart LR
    A[Incremental Text] --> B[Normalization and Submittable Boundaries]
    B --> C[Streaming Text Encoding]
    C --> D[Acoustic / Codec Token Generation]
    D --> E[Vocoder / Codec Decoding]
    E --> F[Audio Buffering and Playback]
    F --> G{User Interruption?}
    G -- Yes --> H[Cancel Generation / Clear Buffer]
    G -- No --> A
```

During interviews, proactively explain: text rollback, network jitter, too short chunks, proper noun dictionaries, sentence-ending intonation, cross-chunk timbre state, and resource cleanup after interruption.

## ✅ Project Evidence and Self-check

- [ ] I can draw the complete pipeline from text to waveform.
- [ ] I know how the system's representation, alignment, and termination are implemented.
- [ ] I report slices of short sentences, long texts, numbers, proper nouns, and cross-lingual content.
- [ ] I measure intelligibility, naturalness, similarity, stability, and latency simultaneously.
- [ ] Streaming project reports first packet and P95, not just average RTF.
- [ ] Voice cloning has authorization, auditing, watermarking, or other abuse prevention measures.
## 📚 Further Reading

- [LLM / VLM / RLHF Theory Questions](../01-theory-questions.md)
- [Model Evaluation Question Bank](../13-model-evaluation.md)
- [Data and Evaluation Interview Guide](./data-and-evaluation.md)
- [Multimodal Resource Navigation](../../../resources/multimodal/README.md)