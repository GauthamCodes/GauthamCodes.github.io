---
index: "04"
title: "LeRobot 6-DOF Arm — Teach & Replay"
metaLine: "Hardware / Serial bus / Python"
year: "2025"
hook: "No microcontroller. Six servos on one serial bus, and a bus that sometimes lied."
treatment: "compact"
repo: "https://github.com/GauthamCodes/LeRobot-ST3215-Controller"
draft: false
media:
  - src: "/media/lerobot/teach-replay.jpeg"
    width: 1600
    height: 1200
    alt: "A hand physically guiding the 3D-printed 6-DOF arm while a laptop shows live per-servo position, angle, and status feedback"
    caption: "KINESTHETIC TEACH — LIVE SERVO FEEDBACK ON SCREEN"
sheet:
  - ["SYSTEM", "6-DOF 3D-printed arm, no microcontroller — host PC talks straight to the bus"]
  - ["SERVOS", "6× Feetech ST3215 serial-bus servos, daisy-chained on a Waveshare driver board"]
  - ["CONTROL", "Python, 3 threads at 50 Hz — read, control, record"]
  - ["MODE", "Kinesthetic teach & replay: grab the arm, move it, play it back"]
  - ["DEBUGGING", "Intermittent bus faults chased at the protocol level — no firmware to blame"]
---

<!-- Compact page (§5.3): hero media + system sheet + repo link. -->
