---
order: 1
repo: "GauthamCodes/coco-robot-ros2"
url: "https://github.com/GauthamCodes/coco-robot-ros2"
langLine: "Two ROS 2 packages behind the IEEE ICRM 2025 paper."
meta: "PYTHON · 2 ROS 2 PACKAGES · 67 FILES"
tree:
  - { d: 0, name: "coco-robot-ros2/", kind: "dir" }
  - { d: 1, name: "gazebo_models/", kind: "dir", hl: true, note: "robot description + worlds" }
  - { d: 2, name: "urdf/", kind: "dir", hl: true, note: "authored from CAD meshes" }
  - { d: 2, name: "meshes/", kind: "dir" }
  - { d: 2, name: "launch/", kind: "dir" }
  - { d: 2, name: "package.xml", kind: "file" }
  - { d: 1, name: "custom_teleop/", kind: "dir", hl: true, note: "base + arm keyboard teleop" }
  - { d: 2, name: "launch/", kind: "dir" }
  - { d: 2, name: "setup.py", kind: "file" }
  - { d: 1, name: "docs/images/", kind: "dir" }
  - { d: 1, name: "README.md", kind: "file", hl: true }
connected:
  - label: "CASE STUDY — COCO ROBOT"
    href: "/systems/coco/"
---

The simulation platform behind the IEEE ICRM 2025 paper. `gazebo_models` holds
the URDF authored from CAD meshes plus the worlds and launch files;
`custom_teleop` drives the base and the manipulator from a keyboard.
