---
order: 4
repo: "GauthamCodes/red_ball_nav"
url: "https://github.com/GauthamCodes/red_ball_nav"
langLine: "One node that finds a red ball and drives to it."
meta: "PYTHON · 1 ROS 2 PACKAGE · 17 FILES"
tree:
  - { d: 0, name: "red_ball_nav/", kind: "dir" }
  - { d: 1, name: "red_ball_nav/", kind: "dir", hl: true }
  - { d: 2, name: "color_search_node.py", kind: "file", hl: true, note: "HSV detect → Nav2 goal" }
  - { d: 2, name: "red_ball.sdf", kind: "file", note: "the ball" }
  - { d: 1, name: "launch/", kind: "dir", note: "node_only + full" }
  - { d: 1, name: "media/", kind: "dir" }
  - { d: 1, name: "package.xml", kind: "file" }
  - { d: 1, name: "setup.py", kind: "file" }
connected:
  - label: "SYSTEM — TURTLEBOT3 RED BALL TRACKER"
    href: "/systems/turtlebot/"
---

A deliberately small package: one node that finds a red ball with OpenCV and
then actually drives to it through Nav2. Good first read for how the
search → detect → navigate behavior is structured.
