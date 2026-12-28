---
title: "Autonomous Adversarial Robustness for Power Grid AI"
short_title: "Power Grid AI · DOE Genesis Mission"
summary: "An AI workflow that detects, classifies, localizes, and responds to power grid faults, paired with reinforcement learning agents that find adversarial weaknesses in the grid's AI models and coordinate their defense."
period: "2026 – Present"
role: "Researcher · U.S. Department of Energy Genesis Mission, Phase I"
status: "Ongoing · DOE"
order: 0
featured: true
icon: "fa-solid fa-bolt"
hue: 48
tags: ["Power Systems", "Reinforcement Learning", "Adversarial Robustness", "Deep Learning"]
stack: ["PyTorch", "Reinforcement learning", "Power system simulation", "IEEE 39-bus", "IEEE 118-bus", "HPC"]
---

## Overview

Power grids are adopting AI models to monitor the system and support operators' decisions. Those models need to be accurate when a fault occurs, and they need to stay reliable when someone tries to fool them. This project, part of the **U.S. Department of Energy (DOE) Genesis Mission (Phase I)**, builds both pieces: an AI-enabled fault diagnosis and response workflow, and autonomous agents that stress-test and harden it.

## The FDCLR workflow

I designed a multi-stage **Fault Detection, Classification, Localization, and Response (FDCLR)** workflow for grid monitoring and decision support:

1. **Detection:** decide whether a fault is happening from grid measurements.
2. **Classification:** identify what kind of fault it is.
3. **Localization:** pinpoint where in the network the fault occurred.
4. **Response:** support operators in choosing a corrective action.

Each stage is a deep learning model, and the stages pass their outputs along as one end-to-end pipeline.

## Large-scale simulated data

Real fault data is rare and sensitive, so the models are trained on **large-scale simulated datasets** that I generated for the standard **IEEE 39-bus** and **IEEE 118-bus** test systems. The simulations cover many fault scenarios across the network, enough to train and evaluate every stage of the workflow.

## Autonomous adversarial agents

When several AI models are chained together, a weakness in one stage can spread to the next. I designed **reinforcement learning agents** that:

- **discover vulnerabilities automatically**, by learning adversarial inputs that make the interconnected models fail, and
- **coordinate the defense**, by hardening the models against the attacks they find.

The goal is a grid AI stack that can assess and improve its own robustness instead of relying only on manual red-teaming.

## My role

I generate the simulation datasets, design the FDCLR workflow and its deep learning models, and develop the reinforcement learning agents for adversarial robustness assessment and model hardening.

<p class="note"><i class="fa-solid fa-building-columns"></i> This is ongoing DOE-sponsored research, so its code and results are not public yet.</p>
