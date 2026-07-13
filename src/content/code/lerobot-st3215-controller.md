---
order: 3
repo: "GauthamCodes/LeRobot-ST3215-Controller"
url: "https://github.com/GauthamCodes/LeRobot-ST3215-Controller"
langLine: "Teach-and-replay over a serial-bus servo protocol."
meta: "PYTHON · SERIAL-BUS SDK + SCRIPTS · 31 FILES"
tree:
  - { d: 0, name: "LeRobot-ST3215-Controller/", kind: "dir" }
  - { d: 1, name: "scripts/", kind: "dir", hl: true }
  - { d: 2, name: "teach_replay.py", kind: "file", hl: true, note: "3 threads @ 50 Hz" }
  - { d: 2, name: "teach_mode.py", kind: "file" }
  - { d: 2, name: "realtime_feedback.py", kind: "file" }
  - { d: 2, name: "scan_ids.py", kind: "file", note: "bus utilities" }
  - { d: 1, name: "scservo_sdk/", kind: "dir", hl: true, note: "ST3215 protocol" }
  - { d: 2, name: "protocol_packet_handler.py", kind: "file" }
  - { d: 2, name: "group_sync_write.py", kind: "file" }
  - { d: 1, name: "docs/", kind: "dir" }
  - { d: 2, name: "WIRING.md", kind: "file" }
  - { d: 2, name: "TROUBLESHOOTING.md", kind: "file", hl: true, note: "the bus faults, documented" }
  - { d: 1, name: "requirements.txt", kind: "file" }
connected:
  - label: "SYSTEM — LEROBOT 6-DOF ARM"
    href: "/systems/lerobot/"
---

The teach-and-replay stack for six daisy-chained ST3215 servos. The `docs/`
folder is the honest part: WIRING, SERVO_IDS, and TROUBLESHOOTING exist
because the bus faults in the case study actually happened.
