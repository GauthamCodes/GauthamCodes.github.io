---
index: "01"
title: "PAAMB — Bioinspired Robotic Snake"
metaLine: "Hardware / Firmware / Vision"
year: "2025–26"
hook: "Seven joints. Three gaits. A pipeline it has to inspect from the inside."
subtitle: "Bioinspired pipeline-inspection snake robot"
status: "PHYSICAL"
myScope:
  - "Mechanical design of the 7-joint serpenoid mechanism"
  - "Electronics — the three-ESP32 architecture (motors, sensors, head camera) + PCA9685 servo driver"
  - "Gait firmware — three serpenoid gaits (lateral undulation, sidewinding, concertina), written from scratch"
  - "Sensor system — MQ135 gas + BMP280 telemetry on a second ESP32"
  - "FEA structural validation — re-run until every component cleared FoS > 2.6 in ABS"
collab:
  - "Three-person team. My scope: mechanical design, electronics, firmware, sensor system, and FEA validation."
  - "Akshay Rajagopalan Nambiar — motor assembly, CoppeliaSim, physical build."
  - "Gopikrishna K P — Fusion 360 modelling, ML / FOMO, simulation."
  - "Guide: Arjun R Nair."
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
    caption: "LATERAL UNDULATION (SERPENTINE) — REAL HARDWARE, REAL TIME"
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
    caption: "STATIC-STRESS FEA — RE-RUN WITH HONEST BOUNDARY CONDITIONS UNTIL EVERY COMPONENT CLEARED FoS > 2.6 (ABS)"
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
    caption: "GAIT TEST — PRESS PLAY"
problem:
  - "Pipelines get inspected from the inside, where people and wheeled rigs don't fit well. A snake robot's cross-section is its entire footprint — if seven joints can be made to move like one body, hold a camera steady, and carry its own sensing, then a pipe no person can safely enter becomes inspectable from within."
  - "The question this project had to answer: could a three-person team build the whole loop — mechanism, firmware, gaits, telemetry, video, and on-device defect detection — and have it work outside a simulator?"
system:
  - "Seven 3D-printed joint modules, modelled in Fusion 360 and validated with static-stress FEA before printing. An ESP32 drives seven MG996R servos through a PCA9685; the gait engine plays serpenoid curves — lateral undulation, sidewinding, and concertina — as phase-shifted joint angles."
  - "A second ESP32 carries the sensing: MQ135 gas readings and BMP280 pressure/temperature streamed as telemetry. A third, an ESP32-CAM at the head, streams MJPEG to a Flask dashboard, which overlays live defect inference and exposes gait and e-stop controls."
built:
  - "Mechanical design of the 7-joint mechanism — validated with static-stress FEA (every component cleared FoS > 2.6 in ABS)"
  - "ESP32 + PCA9685 firmware: serpenoid gait engine with three switchable gaits"
  - "Sensor node: second ESP32 with MQ135 + BMP280 telemetry"
  - "ESP32-CAM MJPEG video pipeline"
  - "Flask control dashboard: live stream, ML overlay, telemetry, gait + e-stop controls"
  - "Wired the team's FOMO / TFLite defect model into the dashboard — matched its grayscale 96×96 INT8 input contract"
broke:
  - text: "Early in CoppeliaSim the robot did exactly one thing: it rolled onto its side and stopped. Seven iterations chased it. The fix was less control, not more — instead of forcing every joint to stay upright, we corrected orientation only at the root link and let the rest of the body follow the serpenoid curve. Once the head stayed the right way up, the tail sorted itself out."
  - text: "The model ran. It detected nothing. The dashboard's TFLite inference was silently wrong until the model's real input contract was matched — grayscale, [1,96,96,1], INT8, softmax head. No error, no crash; just confident silence until the tensor shape and quantization matched what the model was actually trained on."
  - text: "The first FEA was wrong and we knew it: wrong material assigned, force pointing the wrong way. Rather than trust a number that looked fine, the whole study was thrown out and re-run with honest boundary conditions — component by component — until every structural part cleared a factor of safety above 2.6 in ABS."
  - text: "A repo audit found WiFi credentials hardcoded in the firmware source. They moved to a gitignored secrets.h, and the lesson stuck: hardware projects leak secrets through convenience."
result:
  - "Three working gaits, switchable live from the dashboard"
  - "Structure validated before printing: every component cleared a factor of safety above 2.6 in static-stress FEA (ABS)"
  - "Defect detection ran on-device in real time on a FOMO / MobileNetV2 TFLite model — grayscale 96×96 INT8; YOLOv8 was evaluated during development and dropped"
  - "End-to-end system: gait firmware, telemetry, live video, and detection running together off three ESP32s: one for the motors, one for the sensors and one camera board at the head"
---

<!-- Full case study renders from frontmatter above. R3b: 3-person team —
     Gautham owns mechanical design, electronics, firmware, sensor system, FEA
     validation; Fusion 360 modelling (Gopikrishna) and ML/FOMO training (team)
     are NOT claimed as his. R1: FOMO is the deployed model; YOLOv8 only
     evaluated-then-dropped. FoS is worst-case > 2.6 in ABS (the old single-part
     figure is removed). Roll story is CoppeliaSim, not Gazebo.
     Gait vocabulary: canonical trio = lateral undulation (serpentine),
     sidewinding, concertina. gait-rectilinear.webm is captioned neutrally as
     "GAIT TEST" because rectilinear is not in the trio —
     [GAUTHAM: confirm which gait gait-rectilinear.webm shows; if concertina, relabel]. -->
