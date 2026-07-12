---
index: "04"
title: "LeRobot 6-DOF Arm — Teach & Replay"
metaLine: "Hardware / Serial bus / Python"
year: "2025"
hook: "No microcontroller. Six servos on one serial bus, and a bus that sometimes lied."
subtitle: "6-DOF teach-and-replay arm on serial-bus servos"
status: "PHYSICAL"
myScope:
  - "Adapted the open LeRobot arm design — printed and assembled the hardware"
  - "Wrote the ST3215 serial-bus control stack: 3 threads at 50 Hz"
  - "Kinesthetic teach-and-replay recorder"
  - "Protocol-level debugging of intermittent bus faults"
connected:
  - label: "NOTE — TEACH & REPLAY ON LINKEDIN"
    href: "/notes/#note-lerobot"
  - label: "REPOSITORY, EXPLAINED"
    href: "/code/#lerobot-st3215-controller"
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
