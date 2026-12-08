---
title: "DeepLIR: Attention-Based Mask-Based Lensless Image Reconstruction"
short_title: "DeepLIR · Lensless Imaging"
summary: "Recovering sharp photographs from a lensless camera's blurry sensor measurements by combining an unrolled physics model (ADMM) with an attention-based U-Net denoiser."
period: "2023 – 2024"
role: "Lead author · WACV 2024 Workshops"
status: "Published · WACV-W 2024"
order: 4
featured: true
icon: "fa-solid fa-camera"
hue: 28
image: /images/projects/deeplir-pipeline.png
image_alt: "DeepLIR pipeline: sensor measurement, unrolled classical model with five layers, U-Net denoiser, and the reconstructed butterfly image"
image_fit: contain
tags: ["Computer Vision", "Generative Models", "Inverse Problems", "Computational Imaging"]
stack: ["PyTorch", "ADMM unrolling", "U-Net + Transformer attention", "Score-based diffusion"]
links:
  - { label: "Paper", icon: "fa-solid fa-file-lines", url: "https://openaccess.thecvf.com/content/WACV2024W/VAQ/papers/Poudel_DeepLIR_Attention-Based_Approach_for_Mask-Based_Lensless_Image_Reconstruction_WACVW_2024_paper.pdf" }
  - { label: "Code", icon: "fa-brands fa-github", url: "https://github.com/arpanpoudel/lenslessimaging" }
---

## Background

A **mask-based lensless camera** replaces the lens with a thin optical mask placed just above the sensor. The result is very small and cheap, but every scene point spreads across the whole sensor, so the raw measurement looks like a colored blur. Recovering the image is an ill-posed **inverse problem**.

## Approach

DeepLIR combines physics with learning:

1. **Unrolled classical model.** Five iterations of the Alternating Direction Method of Multipliers (ADMM) are unrolled into network layers with learnable parameters. This keeps the camera's known forward model (its point-spread function) in the loop and produces a physically consistent first estimate.
2. **Attention-based denoiser.** A modified U-Net refines that estimate. It uses **transformer attention** to capture the long-range dependencies that a global blur creates, and **anti-aliased down- and up-sampling** to avoid artifacts.
3. **End-to-end training** on the Lensless Learning dataset, then testing on "in-the-wild" captures taken without a monitor.

## Follow-up: generative priors

I extended this work with a **score-based generative model** trained on natural images as a prior. A new sampling algorithm alternates diffusion steps with unrolled-ADMM data consistency, enabling controllable generation for lensless cameras. This improved reconstruction accuracy about **1.2×** over the baseline.

## Repository

- `models/`: the ADMM model and the modified U-Net (attention, anti-aliasing)
- `train.py` and `result_test.py`: training and evaluation
- `Reconstruction_demo.ipynb`: an end-to-end reconstruction demo with pretrained weights
