---
title: "FedRoute: Selective Federated Learning via Routing over Client Experts"
short_title: "FedRoute"
summary: "A routing framework that lets each federated client selectively reuse pretrained experts trained by other clients, instead of forcing every client onto one averaged global model."
period: "2025 – Present"
role: "Lead author · University of Arkansas"
status: "Preprint"
order: 1
featured: true
icon: "fa-solid fa-route"
hue: 252
tags: ["Federated Learning", "Mixture of Experts", "Privacy"]
stack: ["PyTorch", "Flower", "Hugging Face", "Weights & Biases"]
links:
  - { label: "Publications", icon: "fa-solid fa-file-lines", url: "/publications/" }
---

## Overview

Standard federated learning (FedAvg and its variants) averages every client's update into one global model. When client data is **heterogeneous**, as it usually is across hospitals, devices, or institutions, that single averaged model can be worse for many clients than a model they could have trained alone.

**FedRoute** treats the models that clients have already trained as a pool of **experts**. Instead of merging them blindly, each client learns a lightweight **router** that decides *which* experts are useful for *its* data and how much to rely on each one.

## Approach

- **Client experts.** Each participating client contributes a pretrained expert (for example, a backbone or adapter fine-tuned on its local data).
- **Learned routing.** A small router, trained locally, scores the experts for each input and selects a sparse subset, so a client only pays for the experts it actually needs.
- **Selective reuse.** Knowledge is shared through expert *selection* rather than parameter *averaging*, which avoids the negative transfer that hurts heterogeneous clients.
- **Privacy by design.** Raw data never leaves a client. Only model artifacts are exchanged, so the framework fits standard federated deployment constraints.

## Why it matters

Selective routing gives each client a personalized model that still benefits from the whole federation. It is also efficient: activating a few experts per input keeps inference cost close to a single model.

## My role

I proposed the routing formulation, implemented the federated training and evaluation pipeline, and led the experiments and the write-up together with M. Acharya, S. Panta, B. Bhusal, and my advisor, Dr. Qinghua Li.

<p class="note"><i class="fa-solid fa-lock"></i> The paper is currently a preprint, and code will be released with publication.</p>
