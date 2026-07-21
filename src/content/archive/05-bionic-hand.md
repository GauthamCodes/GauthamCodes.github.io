---
order: 6
eyebrow: "SEM 6 · JUN 2025"
title: "Gesture-Controlled Bionic Hand"
tech: "ARDUINO ×2 · FLEX SENSORS · SERVOS · 3D PRINT (PLA)"
status: "PHYSICAL PROTOTYPE"
featured: true
image:
  src: "/media/archive/bionic-hand.jpg"
  width: 900
  height: 1600
  alt: "The 3D-printed PLA hand and forearm standing upright, fingers articulated with tendon strings and servo horns visible at the knuckles"
  caption: "PRINTED HAND + FOREARM — TENDON-DRIVEN FINGERS"
image2:
  src: "/media/archive/bionic-design.jpg"
  width: 1280
  height: 795
  alt: "Fusion 360 model of the right-hand palm shell, mesh view, named Right_Hand v1"
  caption: "FUSION 360 — RIGHT_HAND V1"
draft: false
---

*"Bend a finger; the printed hand bends with you."* Flex sensors on a glove
mapped to servos driving a 3D-printed (PLA) hand, Arduino in the middle. The
real lesson was electrical: the first single-Arduino build — on high-torque
MG-series metal-gear servos — browned out under full actuator load, so the
final architecture swapped to SG-series servos split across **two Arduino
boards**.
