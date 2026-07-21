---
title: "Why `ros2 topic list` returning nothing wasn't a ROS problem"
date: "2026-06"
summary: "Porting Coco from Gazebo Classic to Harmonic left ros2 topic list empty — not a discovery failure, a bridge I forgot to build."
system: "coco"
draft: true
---

<!-- DRAFT for review — prose drafted from the approved Coco case study
     (WHAT BROKE). Keep draft:true until Gautham approves; edit freely. -->

## The setup

Coco started life on ROS 2 Humble and Gazebo Classic — the exact stack the IEEE
paper validated. When Gazebo Classic reached end-of-life in January 2025, I
ported the whole platform to ROS 2 Jazzy and Gazebo Harmonic. I expected a rough
afternoon of renamed packages and a few deprecation warnings. `colcon` built
clean, the sim launched, the robot spawned, and everything looked normal.

## What broke

Then I ran `ros2 topic list` and got nothing back. Not an error — an empty list.
No `/cmd_vel`, no `/clock`, none of the wheel or joint topics that had been there
for months on the old stack. My first instinct was that DDS discovery had died:
wrong `ROS_DOMAIN_ID`, a firewall eating multicast, a mismatched RMW. I checked
all of them. They were fine. The robot was fine. What was broken was my mental
model of how the simulator talks to ROS.

## The actual problem

On Gazebo Classic the ROS integration I'd relied on was implicit — plugins
bridged the topics in a way I'd long since stopped thinking about. Harmonic
doesn't work that way. Gazebo and ROS 2 are now separate transport worlds, and
nothing crosses between them unless you bridge it on purpose. There were no
topics to list because I hadn't stood up the bridge. The fix wasn't a flag or an
environment variable; it was structural — launching the sim through `ros_gz_sim`
and declaring every topic I needed on `ros_gz_bridge`, mapping each Gazebo
message type to its ROS 2 equivalent one line at a time. Once the bridge was up,
the topics came back.

## Takeaway

An empty `ros2 topic list` reads like a discovery failure, so that's where I
spent the first hour. The real lesson: a version bump can quietly change a
*contract*, not just an API. Harmonic didn't hide my topics — it stopped assuming
I wanted them bridged at all. Now the first thing I check after any sim upgrade
is whether the thing I'm querying is even supposed to exist yet.
