---
order: 4
repo: "GauthamCodes/red_ball_nav"
url: "https://github.com/GauthamCodes/red_ball_nav"
langLine: "PYTHON · SINGLE ROS 2 PACKAGE · 17 TRACKED FILES"
tree: |
  red_ball_nav/
  ├── red_ball_nav/
  │   ├── color_search_node.py   HSV detect → bearing/distance → Nav2 goal
  │   └── red_ball.sdf           the ball
  ├── launch/                    node_only + full launch
  └── media/                     demo.webm, world screenshot
connected:
  - label: "SYSTEM — TURTLEBOT3 RED BALL TRACKER"
    href: "/systems/turtlebot/"
---

A deliberately small package: one node that finds a red ball with OpenCV and
then actually drives to it through Nav2. Good first-read for how the
search → detect → navigate behavior is structured.
