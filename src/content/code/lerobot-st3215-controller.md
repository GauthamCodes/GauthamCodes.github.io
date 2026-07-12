---
order: 3
repo: "GauthamCodes/LeRobot-ST3215-Controller"
url: "https://github.com/GauthamCodes/LeRobot-ST3215-Controller"
langLine: "PYTHON · SERIAL-BUS SERVO SDK + SCRIPTS · 31 TRACKED FILES"
tree: |
  LeRobot-ST3215-Controller/
  ├── scripts/              teach_mode, teach_replay, realtime_feedback,
  │                         ping / scan_ids / set_id bus utilities
  ├── scservo_sdk/          ST3215 protocol: packet handler, sync read/write
  ├── docs/                 WIRING.md, SERVO_IDS.md, TROUBLESHOOTING.md
  └── requirements.txt
connected:
  - label: "SYSTEM — LEROBOT 6-DOF ARM"
    href: "/systems/lerobot/"
---

The teach-and-replay stack for six daisy-chained ST3215 servos. The `docs/`
folder is the honest part: WIRING, SERVO_IDS, and TROUBLESHOOTING exist
because the bus faults documented in the case study actually happened.
