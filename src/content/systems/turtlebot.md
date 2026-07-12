---
index: "06"
title: "TurtleBot3 Red Ball Tracker"
metaLine: "Visual servoing / Nav2"
year: "2025"
hook: "Find the red ball. Then actually drive to it."
treatment: "compact"
repo: "https://github.com/GauthamCodes/red_ball_nav"
draft: false
media:
  - src: "/media/turtlebot/red-ball-nav.png"
    width: 1920
    height: 1080
    alt: "Gazebo world with a TurtleBot3 casting a lidar fan toward a red ball, beside a terminal logging Red ball DETECTED, bearing and distance, then Navigation SUCCEEDED"
    caption: "DETECTION → NAV2 GOAL → 'NAVIGATION SUCCEEDED' — ONE FRAME, WHOLE PIPELINE"
sheet:
  - ["STACK", "ROS 2 vision node — OpenCV in, Nav2 out, TurtleBot3 in Gazebo"]
  - ["DETECTION", "HSV masking, centroid + area → bearing and distance estimate"]
  - ["BEHAVIOR", "SEARCHING → DETECTED → Nav2 goal accepted → drive to the ball"]
  - ["LOOP", "Closed-loop visual servoing: detection updates steer the goal, not just log it"]
---

<!-- Compact page (§5.3). -->
