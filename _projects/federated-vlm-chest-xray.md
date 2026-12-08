---
title: "Federated Vision-Language Models for Chest X-ray Analysis"
short_title: "Federated VLMs for Chest X-rays"
summary: "Fine-tuning a multimodal LLM (Qwen2.5-VL) across decentralized hospitals with LoRA adapters, for radiology report generation and zero-shot classification without sharing patient data."
period: "Jan 2025 – Present"
role: "Lead researcher · University of Arkansas"
status: "Ongoing"
order: 2
featured: true
icon: "fa-solid fa-lungs"
hue: 190
tags: ["Vision-Language Models", "Federated Learning", "Medical Imaging", "LLMs"]
stack: ["Qwen2.5-VL", "Hugging Face Transformers", "PEFT / QLoRA", "TRL", "Flower", "Weights & Biases", "Gradio"]
links:
  - { label: "Code", icon: "fa-brands fa-github", url: "https://github.com/arpanpoudel/VLM_Finetune" }
---

## The problem

Vision-language models can draft radiology reports from chest X-rays, but the data needed to adapt them lives inside hospitals and cannot be pooled because of patient-privacy rules. Each site also has its own patient mix, scanners, and reporting style.

## What I built

A **federated fine-tuning pipeline** that adapts a vision-language model to chest radiographs while the images stay on each client.

- **Data.** MIMIC-CXR-JPG frontal radiographs paired with their free-text reports, partitioned across simulated clients to mimic separate hospitals. Reports were cleaned and restructured into *Findings* and *Impression* sections, which gives a consistent target and reduces hallucination.
- **Model.** `Qwen2.5-VL`, loaded in 4-bit NF4 with double quantization (QLoRA), so a multi-billion-parameter VLM fits on a single GPU per client.
- **Parameter-efficient adapters.** LoRA adapters on every attention projection (`q/k/v/o`), the MLP (`gate/up/down`), and the vision tower's attention. Only adapters are trained and communicated, which is a tiny fraction of the full model.
- **Federation.** Clients train locally with Hugging Face `TRL`'s `SFTTrainer` (gradient checkpointing, gradient accumulation), and Flower orchestrates the rounds and aggregates the adapters.
- **Routing across clients.** Ongoing work explores gating methods that choose *which* client adapters to apply for a given image, connecting to [FedRoute](/projects/fedroute/).
- **Evaluation.** Cross-client metrics are logged in a decentralized way with Weights & Biases, covering report generation and zero-shot classification.

## Prompting for clinical style

The model is instructed to behave like an expert radiologist: describe only what is visible in a stand-alone frontal X-ray, use professional radiological language and a neutral, factual tone, and avoid references to prior studies or paging physicians. This keeps outputs suitable for a patient record.

## Demo

A small **Gradio** app loads the base model with the trained LoRA weights, so a user can upload a chest X-ray and read the generated report.

## Outcomes

- A privacy-preserving training recipe for VLMs that sends adapters, not data, across institutions.
- Structured reports with fewer hallucinated findings than free-form generation.
- A foundation for my ongoing research on routing between client-specific adapters.
