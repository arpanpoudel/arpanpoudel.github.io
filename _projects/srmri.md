---
title: "SRMRI: Diffusion-Based Blind MRI Super-Resolution & Open Dataset"
short_title: "SRMRI"
summary: "An unsupervised diffusion framework that turns low-resolution MRI into high-resolution images about 5× faster than prior state-of-the-art methods, released with an open dataset of real scanner-acquired LR/HR pairs."
period: "Jan 2024 – Dec 2024"
role: "Lead author · MIDL 2025"
status: "Published · MIDL 2025"
order: 3
featured: true
icon: "fa-solid fa-brain"
hue: 330
tags: ["Medical Imaging", "Generative Models", "Diffusion Models", "Dataset"]
stack: ["PyTorch", "Score-based SDEs", "pytorch_wavelets", "nibabel", "Hugging Face Datasets", "Multi-node multi-GPU"]
links:
  - { label: "Paper", icon: "fa-solid fa-file-lines", url: "https://openreview.net/forum?id=25wvW3T7AR" }
  - { label: "Code", icon: "fa-brands fa-github", url: "https://github.com/arpanpoudel/SRMRI" }
  - { label: "Dataset", icon: "fa-solid fa-database", url: "https://huggingface.co/datasets/arpanpoudel/SRMRI" }
  - { label: "Poster", icon: "fa-solid fa-image", url: "https://drive.google.com/file/d/1OAbAhUHS7panUvCIYNWtVh97D0LmhQRX/view?usp=sharing" }
---

## Motivation

High-resolution MRI is essential for studying fine brain microstructure, for example in Alzheimer's disease research, but it means long scan times. Super-resolution can recover detail from faster, low-resolution scans. However, most methods are trained on *synthetically* downsampled data and break down on real low-resolution acquisitions, where the degradation is unknown (the "blind" setting).

## Contributions

1. **An unsupervised diffusion framework.** A score-based generative model learns the distribution of *high-resolution* MRI only. At inference, low-resolution scans are super-resolved by guided sampling, with no paired training data required.
2. **Wavelet-domain data consistency.** A novel sampling algorithm enforces consistency with the measured low-resolution image in the **wavelet domain**, keeping the low-frequency content faithful while the prior fills in plausible high-frequency detail.
3. **Faster sampling.** A skip-step schedule (parameter *K*) makes inference roughly **5× faster** than state-of-the-art diffusion baselines.
4. **An open benchmark.** The **SRMRI dataset** contains low- and high-resolution 2D MRI obtained *directly from the scanner*, a realistic benchmark for blind super-resolution. It is available as raw NIfTI volumes and as a ready-to-use Hugging Face dataset with unsupervised, supervised, and evaluation splits.

## Results

- Reduced effective MRI scan time by about **30%** while preserving structural detail.
- Trained across **multi-node, multi-GPU** clusters (8 × RTX 3090 per node).

## Use the dataset

```python
from datasets import load_dataset

ds = load_dataset("arpanpoudel/SRMRI")
sample = ds["train_supervised"][0]
print(sample["lr"].shape, sample["hr"].shape)   # (360, 256) (720, 512)
```

## Supporting code

- [FusionNet](https://github.com/arpanpoudel/FusionNet): a U-Net that fuses adjacent high-resolution slices into a realistic low-resolution image, used to study the MRI degradation process.
- [Distributed PyTorch](https://github.com/arpanpoudel/Distributed_pytorch): the multi-node DDP / `torchrun` setup used to train these models.
