---
title: "Real-Time Poultry Counting on FPGA with Xilinx DPU"
short_title: "Poultry Counting on FPGA"
summary: "Quantizing and compiling a VGG16-based counting network with Vitis AI to run on a Xilinx Zynq UltraScale+ DPU, so birds can be counted on the edge from barn cameras."
role: "Developer"
status: "Completed"
order: 6
featured: true
icon: "fa-solid fa-microchip"
hue: 45
image: /images/projects/poultry-counting.jpg
image_alt: "Barn camera frame with a red dot on every detected chick"
image_fit: cover
tags: ["Edge AI", "FPGA", "Computer Vision"]
stack: ["PyTorch", "Vitis AI (pytorch_nndct)", "Xilinx DPU", "ZCU102 / ZCU104", "Docker"]
links:
  - { label: "Code", icon: "fa-brands fa-github", url: "https://github.com/arpanpoudel/DPU" }
---

## Problem

Poultry farms monitor flock density with overhead cameras, but streaming video to the cloud for analysis is expensive and slow. Running the vision model **on an FPGA next to the camera** gives real-time counts at low power.

## Approach

1. **Point-based counting model.** A VGG16-BN backbone predicts a point for every bird (the red dots in the figure), so the count is the number of predicted points.
2. **Quantization.** The float PyTorch model is calibrated and quantized to INT8 with Vitis AI's `pytorch_nndct` quantizer, and exported as an `xmodel`.
3. **Compilation for the DPU.** The quantized model is compiled for the **DPUCZDX8G** deep-learning processor on Xilinx **ZCU102 / ZCU104** boards, inside the Vitis AI Docker toolchain.
4. **On-device inference** on frames from the barn cameras.

## Related research

This work grew out of my FPGA research on runtime-programmable neural network accelerators. See *A Runtime Programmable Accelerator for Convolutional and Multilayer Perceptron Neural Networks on FPGA* (ARC 2022) on the [publications page](/publications/).
