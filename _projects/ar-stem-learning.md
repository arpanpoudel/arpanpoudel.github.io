---
title: "AR STEM Learning: Augmented-Reality Science Lab for High Schools"
short_title: "AR STEM Learning"
summary: "An Android AR app where students place interactive 3D experiments on their desk, from launching projectiles and mapping electric fields to dragging the Moon to trigger a solar eclipse."
period: "2026"
role: "Developer"
status: "Completed"
order: 5
featured: true
icon: "fa-solid fa-vr-cardboard"
hue: 150
tags: ["Augmented Reality", "EdTech", "Mobile"]
stack: ["Unity 2022.3 LTS", "AR Foundation 5", "ARCore", "C#", "TextMeshPro"]
links:
  - { label: "Code", icon: "fa-brands fa-github", url: "https://github.com/arpanpoudel/ar-stem-learning" }
---

## Idea

Many STEM concepts, such as fields, orbits, and mechanical advantage, are hard to picture from a textbook. **AR STEM Learning** turns a phone into a portable lab: students point the camera at a table or the floor, tap to place an experiment, and manipulate it in 3D.

## Modules and experiments

| Module | Experiments |
|---|---|
| **Physics** | Projectile motion simulator (with air resistance and trajectory prediction), electric field visualiser, gravity well and orbits |
| **Biology** | Human heart and circulation |
| **Astronomy** | Seasons, axial tilt, and solar eclipse |
| **Engineering** | Gear train and mechanical advantage |
| **Chemistry, Mathematics** | Planned |

## Interaction design

- Tap a detected plane to place an experiment
- One-finger drag to move, two-finger twist to rotate
- Experiment-specific swipe gestures, such as setting a launch angle or moving the Moon
- Tap any object to open an educational info panel

## Engineering notes

- Built on **Unity 2022.3 LTS** with **AR Foundation** and **ARCore** for plane detection, targeting Android 7.0 and later.
- A modular scene architecture (a home scene, one menu per module, and one scene per experiment) with reusable prefabs, so adding a new experiment means adding a scene, a card, and a manager script.
- An editor test helper simulates AR taps with the mouse, which speeds up iteration without a device.
