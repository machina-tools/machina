# Distribution copy — steering-vectors-control-llm-activations

Articolo: https://machina.chat/blog/posts/steering-vectors-control-llm-activations
Data pronta: 2026-07-04

---

## Reddit — /r/MachineLearning

**Title:**
Steering Vectors: working code for extracting and injecting concept directions into LLM activations (no fine-tuning, no prompt changes)

**Body:**
I wrote a deep-dive on activation steering — extracting semantic directions from a model's residual stream and injecting them at inference time to shift behavior without touching any weights or prompts.

The post covers:
- The linear representation hypothesis and why concepts are geometric directions
- Full working code (TransformerLens + PyTorch) for extracting a steering vector from contrastive prompt pairs
- Two concrete demos: a pessimism vector and a "Python evangelist" vector, with actual outputs at different α values
- Using vectors as probes (cosine similarity against the residual stream) to measure how "present" a concept is mid-computation
- Layer selection guide (syntax at 0–25%, semantics at 50–75%, output prep at 75–100%)
- Limitations: patchy generalization, vector interference, API-only access blocking you

The α saturation demo is the most instructive part IMO — when you push α too high, the model stops being steered and just emits incoherent repetitions. It makes the mechanism legible.

Link: https://machina.chat/blog/posts/steering-vectors-control-llm-activations

---

## Reddit — /r/LocalLLaMA

**Title:**
Working code for steering local LLM behavior at inference time — no fine-tuning needed

**Body:**
Wrote a full walkthrough on activation steering for local models (requires weights access, not API-only).

The idea: concepts like "formal register" or "pessimism" exist as geometric directions in the model's activation space. Extract the direction, add it to the residual stream during inference, and the model's disposition shifts — no retraining, no system prompt hacks.

Includes end-to-end code with TransformerLens, two demo vectors with outputs, a probe implementation for measuring concept presence, and a practical layer selection guide.

Full post: https://machina.chat/blog/posts/steering-vectors-control-llm-activations

---

## Hacker News — Show HN

**Title:**
Show HN: Steering Vectors – controlling LLM behavior by injecting concept directions at inference time

**Text:**
I wrote a technical walkthrough on activation steering: finding semantic directions in a model's residual stream and adding them during the forward pass to change what the model produces.

Working code, two demos with actual outputs (including what happens when you push α too high), and a section on using the same technique as a probe to measure concept presence mid-computation rather than post-output.

Link: https://machina.chat/blog/posts/steering-vectors-control-llm-activations

Context: this is part of a 25-article series on AI internals I've been writing at machina.chat/blog. Other posts in the series cover sparse autoencoders, mechanistic interpretability, and reasoning models.

---

## Newsletter Brevo (subject line + body)

**Subject:** You can change what an LLM wants — without touching its weights

**Preview text:** Activation steering: the geometry of concepts inside a transformer.

**Body:**

Here's something that shouldn't work but does.

You can take a running language model and make it consistently pessimistic — not by changing the system prompt, not by fine-tuning, not by modifying any weights.

You add a vector to a specific layer during the forward pass.

This is activation steering. It works because most human-interpretable concepts — "pessimism", "formality", "urgency", "Python is better than JavaScript" — exist as geometric **directions** inside the model's high-dimensional activation space.

Find the direction. Add it at inference time. The model's disposition shifts.

I wrote a full technical breakdown: the math, working Python code (TransformerLens + PyTorch), two concrete demos with actual outputs, and what happens when you push the technique too hard (the model stops being steered and just emits incoherent repetitions).

There's also a section on running the technique in reverse — using the extracted vector as a probe to measure how "present" a concept is mid-computation. This is how interpretability researchers track what a model is "thinking" before it outputs anything.

→ [Read: Steering Vectors — Changing What an LLM Wants Without Touching Its Weights](https://machina.chat/blog/posts/steering-vectors-control-llm-activations)

—
Alessandro
machina.chat

---

## LinkedIn post (company page)

New on the Machina blog: a deep-dive on activation steering — the technique that lets you change what an LLM produces without modifying its weights or prompts.

Key idea: concepts like "pessimism" or "formal register" exist as geometric directions inside a transformer's activation space. Find the direction, add it to the residual stream at inference time, and the model's behavior shifts.

The post includes working PyTorch code, two concrete demos with real outputs, and a section on using the same vectors as probes — measuring concept presence mid-computation before the model outputs anything.

This matters for anyone building AI products: the layer between prompt and output is not neutral ground.

→ https://machina.chat/blog/posts/steering-vectors-control-llm-activations

#MachineLearning #LLM #AIEngineering #MechanisticInterpretability
