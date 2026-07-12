---
order: 2
repo: "GauthamCodes/PAAMB-Bioinspired-Robotic-Snake-for-Pipeline-Surveillance"
url: "https://github.com/GauthamCodes/PAAMB-Bioinspired-Robotic-Snake-for-Pipeline-Surveillance"
langLine: "C++ FIRMWARE + PYTHON DASHBOARD · TFLITE MODEL IN-REPO · 52 TRACKED FILES"
tree: |
  PAAMB-…-Pipeline-Surveillance/
  ├── paamb_motor/          gait firmware (ESP32 + PCA9685)
  ├── paamb_sensor/         MQ135 + BMP280 telemetry node
  ├── paamb_cam/            ESP32-CAM streaming sketch
  ├── dashboard_app.py      Flask dashboard + FOMO/TFLite overlay
  ├── model.tflite          the deployed detector
  ├── design/               printable STLs (nose cap, cam holders)
  └── secrets.h.example     the WiFi-credentials lesson, formalized
connected:
  - label: "CASE STUDY — PAAMB"
    href: "/systems/paamb/"
---

The whole snake in one repository: three firmware sketches (motor, sensor,
camera), the Flask dashboard with its on-device FOMO/TFLite detector, the
printable STLs — and `secrets.h.example`, the artifact of the hardcoded-WiFi
lesson from WHAT BROKE.
