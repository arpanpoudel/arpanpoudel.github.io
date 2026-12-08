---
title: "Semantic Question Matching on Quora Question Pairs"
short_title: "Semantic Question Matching"
summary: "Deep learning and gradient-boosting models that detect duplicate questions among more than 400K Quora question pairs. Published at IEEE ICCCS 2018."
period: "2018"
role: "Co-author · IEEE ICCCS 2018"
status: "Published · ICCCS 2018"
order: 8
icon: "fa-solid fa-comments"
hue: 265
tags: ["NLP", "Deep Learning"]
stack: ["Python", "Deep learning", "XGBoost", "Word embeddings"]
links:
  - { label: "Paper", icon: "fa-solid fa-file-lines", url: "https://doi.org/10.1109/CCCS.2018.8586832" }
  - { label: "Deep learning code", icon: "fa-brands fa-github", url: "https://github.com/arpanpoudel/Deep-learning-for-Quora-Question-pair-duplication" }
  - { label: "XGBoost & visualizations", icon: "fa-brands fa-github", url: "https://github.com/arpanpoudel/Visualization-and-XGBoost-for-question-duplication" }
  - { label: "300-d vector ANN", icon: "fa-brands fa-github", url: "https://github.com/arpanpoudel/working-with-300-Dimension-Vectors" }
---

## Problem

Community Q&A sites such as Quora receive the same question in many phrasings. Detecting **semantic duplicates** lets a site merge answers and direct users to existing threads.

## Approach

- **Data:** the Quora Question Pairs dataset (400K+ labeled pairs)
- **Preprocessing:** tokenization, normalization, stemming, and stop-word removal
- **Features and models:**
  - hand-crafted and fuzzy-matching features with **XGBoost**, plus extensive feature visualization
  - 300-dimensional word-vector representations fed to a feed-forward **ANN** (about 86% accuracy)
  - **deep sequence models** that learn question representations end to end

## Publication

A. Dhakal, **A. Poudel**, S. Pandey, S. Gaire, H. P. Baral, "Exploring Deep Learning in Semantic Question Matching," *IEEE ICCCS*, 2018.
