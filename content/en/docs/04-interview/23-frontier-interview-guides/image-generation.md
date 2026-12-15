---
type: Career Guide
status: Published
level: Advanced
topic:
  - Interview & Job Search
  - Multimodal
---
# Image Generation Interview Guide

> Image generation interviews typically delve into questions layer by layer, following the sequence: "representation → training objective → sampling → conditional control → data evaluation → inference deployment." Simply memorizing diffusion formulas is not enough to answer questions about real-world system trade-offs.

---

## 📌 Objectives of This Section

- Connect VAE, diffusion, Flow Matching, Transformer, and conditional control.
- Understand the interplay between training parameterization, noise scheduling, samplers, and guidance.
- Be able to design data governance, quality / alignment evaluation, and inference optimization.
- Be able to discuss consistency, text generation, controllable editing, copyright, and safety boundaries.

## 💡 Key Concepts

### An End-to-End Pipeline

```text
Image / editing data → cleaning, deduplication, captioning, and aesthetic filtering
              → text encoding + image latent representation
              → training of generative models
              → conditional control and sampling
              → decoding, post-processing, and safety checks
              → human evaluation / automatic evaluation / online feedback
```

### Main Modeling Approaches

| Approach | Core Idea | Advantages | Main Challenges |
|:---|:---|:---|:---|
| Autoregressive | Discretize the image and generate tokens sequentially | Unified with LLM paradigms, natural conditional modeling | Long sequences, slow decoding, tokenizer limitations |
| Diffusion | Learn to gradually denoise or score | High quality, mature ecosystem, flexible control | Multi-step sampling, many details in training and sampling |
| Flow Matching | Learn a continuous velocity field connecting noise and data | More direct path, convenient for ODE sampling | Path / parameterization and efficient solving still require design |
| Hybrid | Combine discrete planning and continuous generation | Balances semantics and details | Complex system, high training and deployment costs |

Latent generation first compresses the image using an autoencoder, then models it in a lower-dimensional space, significantly reducing computation. The trade-off is that details, text, and high-frequency structures may be affected by the tokenizer / decoder limitations.

## 🔍 Deep Understanding

### 1. A Unified Perspective on Diffusion and Flow

Interview answers don't need to just derive formulas; it's more important to clarify:

- How the forward process moves from data to a simple distribution.
- Whether the network predicts noise, clean samples, velocity, or vector fields.
- How different parameterizations change the learning weights and stability across noise intervals.
- How samplers balance quality, steps, randomness, and reproducibility.
- What happens when the training path and inference numerical solvers do not match.

### 2. Conditional and Controllable Generation

- Text conditioning: cross-attention, joint sequences, or modulation layers.
- Guidance: balancing conditional adherence and image diversity.
- Structural control: edges, depth, pose, segmentation, layout, and reference images.
- Editing: mask / inpainting, instruction editing, feature injection, and inversion.
- Consistency: identity of characters, object relationships, style, and temporal / narrative continuity across multiple images.

Strong guidance can lead to oversaturation, reduced diversity, or abnormal details; strong control signals can disrupt text semantics. Good answers should provide priorities and evaluation methods when conflicts arise.

### 3. Data Often Determines the Upper Limit More Than "Model Swapping"

Focus on:

- Image quality, resolution, compression artifacts, and watermarks.
- Fine-grained, factual, OCR, and relationship descriptions in captions.
- Repetition / near-repetition, over-concentration of characters and styles.
- Permissions, portraits, privacy, minors, and sensitive content.
- Training / testing leaks and benchmark contamination.
- Data mixing ratios, curriculum, and difficulty distribution.

### 4. Evaluation Matrix

| Dimension | Method | Notes |
|:---|:---|:---|
| Visual Quality | Human evaluation, reference-free quality models, artifact statistics | Aesthetic bias and domain differences |
| Text Alignment | Image-text similarity, VQA / structured Q&A | High similarity does not equal correct relationships |
| Compositional Ability | Quantity, attribute binding, spatial relationships | Requires fine-grained prompt sets |
| Diversity | Distribution, repetition rate, variants of the same prompt | Conflicts with alignment / quality |
| Identity Consistency | Face / feature consistency + human evaluation | Privacy, fairness, and misuse risks |
| Text Generation | OCR accuracy, layout, and readability | Multilingual and font slicing |
| Safety | Red teaming, rule-breaking generation, and avoiding false positives | Input and output checks on both sides |
| Performance | Latency, steps, memory, and cost | Must fix resolution and sampling settings |

## 🎯 How to Prepare for the Interview

### High-Frequency Must-Answer Questions

1. **What do diffusion models do during training and sampling?**
   - Answer axis: forward noise addition, backward prediction, parameterization, sampling iteration.

2. **Why generate in the latent space?**
   - Answer axis: reduce spatial dimensions and computational power; the trade-off is the compression bottleneck and detail loss.

3. **What are the differences between ε, x0, and v parameterizations?**
   - Answer axis: prediction target, noise interval weight, numerical scale, and training stability.

4. **What is the relationship between Flow Matching and diffusion?**
   - Answer axis: probabilistic paths, velocity fields / scores, ODE / SDE perspectives, and sampling.

5. **Why is classifier-free guidance effective?**
   - Answer axis: combination of conditional and unconditional predictions; balancing alignment, diversity, and artifacts.

6. **How to choose between U-Net and DiT?**
   - Answer axis: inductive bias, scaling, number of tokens, resolution, and system efficiency.

7. **How to improve the accuracy of quantity and spatial relationships in prompts?**
   - Answer axis: caption / data, layout or structural conditions, training objectives, reranking, and fine-grained evaluation.

8. **How to reduce the number of sampling steps?**
   - Answer axis: higher-order solvers, distillation / consistency, path design; simultaneously check quality and diversity.

### Deep Dive and Design Questions

9. If the training loss continues to decrease but the human evaluation quality stagnates, how would you analyze this?
10. If the model frequently misspells generated text, what might be the bottleneck: tokenizer, data, or the main generation backbone?
11. How would you generate a multi-image story with consistent subjects?
12. Why does inpainting often result in inconsistent boundaries and lighting?
13. Can over-deduplication of data harm the learning of long-tail concepts?
14. How would you establish an offline-to-online evaluation for e-commerce images?
15. After distillation, the model is faster but less diverse. How would you prove and fix this?
16. How can the same model serve both high-quality offline creation and low-latency online previews?
17. How would you determine whether a concept comes from training data memorization or compositional generalization?
18. Where should safety filtering be placed in the image generation process: input, generation process, or output?

## 💻 Whiteboard Question

Please write a high-level training loop and specify which components are frozen, how time steps are sampled, and where conditional dropout occurs:

```python
image_latent = vae.encode(image).detach()
condition = text_encoder(caption)
t = sample_timestep(batch_size)
noise = sample_noise_like(image_latent)
noisy_latent, target = build_training_pair(image_latent, noise, t)
prediction = denoiser(noisy_latent, t, maybe_drop(condition))
loss = weighted_objective(prediction, target, t)
```
Interviewers are more concerned with your ability to explain `target`, `weighted_objective`, and the options for conditional dropout, rather than reciting function names verbatim.

## ✅ Project Evidence and Self-Check

- [ ] I can draw the chain of data, text encoder, VAE, denoiser, sampler, and safety.
- [ ] I can explain the relationship between parameterization and the sampler.
- [ ] I have automatic metrics and blind human evaluations, not just the best-looking images.
- [ ] I have sliced the data by prompt difficulty, language, character, text, and relationships.
- [ ] I report generation configurations, latency, VRAM usage, and cost per image.
- [ ] I have prepared strategies for handling copyright, privacy, and inappropriate content.

## 📚 Further Reading

- [LLM / VLM / RLHF Theory Questions](../01-theory-questions.md)
- [Model Evaluation Question Bank](../13-model-evaluation.md)
- [Multimodal Resource Navigation](../../../resources/multimodal/README.md)
- [World Models Interview Guide](./world-models.md)