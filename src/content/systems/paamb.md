---
index: "01"
title: "PAAMB — Bioinspired Robotic Snake"
metaLine: "Hardware / Firmware / Vision"
year: "2025–26"
hook: "Seven joints. Three gaits. A pipeline it has to inspect from the inside."
subtitle: "Bioinspired pipeline-inspection snake robot"
status: "PHYSICAL"
myScope:
  - "Joint mechanism designed in Fusion 360, FEA-validated, 3D-printed"
  - "ESP32 + PCA9685 gait firmware — three serpenoid gaits, written from scratch"
  - "Sensor-node firmware: MQ135 + BMP280 telemetry on a second ESP32"
  - "Flask control dashboard: MJPEG stream, ML overlay, gait + e-stop controls"
  - "FOMO / MobileNetV2 TFLite defect model deployed on-device (YOLOv8 evaluated)"
connected:
  - label: "NOTE — PAAMB BUILD STORY ON LINKEDIN"
    href: "/notes/#note-paamb"
  - label: "REPOSITORY, EXPLAINED"
    href: "/code/#paamb-bioinspired-robotic-snake-for-pipeline-surveillance"
  - label: "ALL SYSTEMS + EARLIER BUILDS"
    href: "/systems/"
treatment: "full"
repo: "https://github.com/GauthamCodes/PAAMB-Bioinspired-Robotic-Snake-for-Pipeline-Surveillance"
draft: false
media:
  - type: "video"
    src: "/media/paamb/gait-serpentine.webm"
    poster: "/media/paamb/gait-serpentine-poster.jpg"
    width: 848
    height: 478
    alt: "The seven-joint PAAMB snake robot performing its serpentine gait on the floor — real hardware, real time"
    caption: "SERPENTINE GAIT — REAL HARDWARE, REAL TIME"
  - src: "/media/paamb/final-assembly.jpeg"
    width: 1600
    height: 1200
    alt: "The assembled seven-joint PAAMB snake robot on a table — red 3D-printed links, servos at each joint, wiring to a driver board"
    caption: "ASSEMBLED 7-JOINT CHAIN"
  - src: "/media/paamb/dashboard-defect.jpeg"
    width: 1600
    height: 748
    alt: "PAAMB Flask control dashboard: raw MJPEG feed beside the ML overlay showing a green detection grid and a DEFECT DETECTED banner, with sensor telemetry and gait controls"
    caption: "FLASK DASHBOARD — FOMO · TFLITE OVERLAY, 12×12 GRID, DEFECT DETECTED (4)"
  - src: "/media/paamb/fea-analysis.jpeg"
    width: 1600
    height: 702
    alt: "Fusion 360 static stress study of a snake joint bracket with the safety-factor scale visible"
    caption: "FUSION 360 STATIC STRESS — MIN FoS 4.061"
  - type: "video"
    src: "/media/paamb/gait-demo.webm"
    poster: "/media/paamb/gait-demo-poster.jpg"
    width: 848
    height: 478
    alt: "Gait demonstration of the PAAMB snake robot switching movement patterns"
    caption: "GAIT DEMONSTRATION — PRESS PLAY"
  - type: "video"
    src: "/media/paamb/gait-rectilinear.webm"
    poster: "/media/paamb/gait-rectilinear-poster.jpg"
    width: 848
    height: 478
    alt: "The PAAMB snake robot moving in a straight line using its rectilinear gait"
    caption: "RECTILINEAR GAIT — PRESS PLAY"
problem:
  - "Pipelines get inspected from the inside, where people and wheeled rigs don't fit well. A snake robot's cross-section is its entire footprint — if seven joints can be made to move like one body, hold a camera steady, and carry its own sensing."
  - "The question this project had to answer: can one student build cover the whole loop — mechanism, firmware, gaits, telemetry, video, and on-device defect detection — and have it work outside a simulator?"
system:
  - "Seven 3D-printed joint modules designed in Fusion 360 and validated with static-stress FEA before printing. An ESP32 drives seven MG996R servos through a PCA9685; the gait engine plays serpenoid curves — lateral undulation, sidewinding, and concertina — as phase-shifted joint angles."
  - "A second ESP32 carries the sensing: MQ135 gas readings and BMP280 pressure/temperature streamed as telemetry. An ESP32-CAM at the head streams MJPEG to a Flask dashboard, which overlays live defect inference and exposes gait and e-stop controls."
built:
  - "Joint mechanism in Fusion 360 — printed, assembled, FEA-checked (min FoS 4.06)"
  - "ESP32 + PCA9685 firmware: serpenoid gait engine with three switchable gaits"
  - "Sensor node: second ESP32 with MQ135 + BMP280 telemetry"
  - "ESP32-CAM MJPEG video pipeline"
  - "Flask control dashboard: live stream, ML overlay, telemetry, gait + e-stop controls"
  - "On-device defect inference: FOMO / MobileNetV2 TFLite, grayscale 96×96 INT8"
broke:
  - text: "The model ran. It detected nothing. The dashboard's TFLite inference was silently wrong until I matched the model's real input contract — grayscale, [1,96,96,1], INT8, softmax head. No error, no crash; just confident silence until the tensor shape and quantization matched what the model was actually trained on."
    marker: "[GAUTHAM: expand — what finally exposed the contract mismatch, and how long did it cost?]"
  - text: "A repo audit found WiFi credentials hardcoded in the firmware source. They moved to a gitignored secrets.h, and the lesson stuck: hardware projects leak secrets through convenience."
  - marker: "[GAUTHAM: optional — add the servo calibration story]"
result:
  - "Three working gaits, switchable live from the dashboard"
  - "Structure validated before printing: minimum factor of safety 4.06 in static-stress FEA"
  - "Evaluated YOLOv8 during development, but deployed a FOMO / MobileNetV2 TFLite model — grayscale 96×96 INT8 — for real-time defect inference on-device"
  - "End-to-end system: gait firmware, telemetry, live video, and detection running together off two ESP32s and a camera module"
---

<!-- Full case study renders from frontmatter above. R1 enforced: FOMO is the
     deployed model; YOLOv8 appears only in the evaluated-then-deployed
     sentence (verbatim, approved). FoS figure is 4.06 (screenshot-verified);
     2.66 is deleted everywhere. -->
