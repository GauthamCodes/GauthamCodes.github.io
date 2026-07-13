---
order: 2
repo: "GauthamCodes/PAAMB-Bioinspired-Robotic-Snake-for-Pipeline-Surveillance"
url: "https://github.com/GauthamCodes/PAAMB-Bioinspired-Robotic-Snake-for-Pipeline-Surveillance"
langLine: "The whole snake in one repo — firmware, dashboard, model, STLs."
meta: "C++ FIRMWARE + PYTHON · TFLITE MODEL IN-REPO · 52 FILES"
tree:
  - { d: 0, name: "PAAMB-…-Surveillance/", kind: "dir" }
  - { d: 1, name: "paamb_motor/", kind: "dir", hl: true, note: "ESP32 + PCA9685 gait firmware" }
  - { d: 1, name: "paamb_sensor/", kind: "dir", note: "MQ135 + BMP280 telemetry" }
  - { d: 1, name: "paamb_cam/", kind: "dir", note: "ESP32-CAM stream" }
  - { d: 1, name: "dashboard_app.py", kind: "file", hl: true, note: "Flask + FOMO/TFLite overlay" }
  - { d: 1, name: "model.tflite", kind: "file", hl: true, note: "the deployed detector" }
  - { d: 1, name: "design/", kind: "dir", note: "printable STLs" }
  - { d: 1, name: "secrets.h.example", kind: "file", hl: true, note: "the hardcoded-WiFi lesson" }
  - { d: 1, name: "README.md", kind: "file" }
connected:
  - label: "CASE STUDY — PAAMB"
    href: "/systems/paamb/"
---

Three firmware sketches (motor, sensor, camera), the Flask dashboard with its
on-device FOMO/TFLite detector, the printable STLs — and `secrets.h.example`,
the artifact of the hardcoded-WiFi lesson from WHAT BROKE.
