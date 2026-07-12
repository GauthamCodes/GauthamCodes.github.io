---
index: "03"
title: "Multi-Robot Pathfinding Simulator"
metaLine: "Planning / ISRO-URSC"
year: "2025"
hook: "One robot takes the shortest path. Three robots have to negotiate it."
subtitle: "Multi-robot grid path-planning simulator"
status: "SIMULATED"
myScope:
  - "Three planners — A*, Dijkstra, BFS — with swappable Euclidean/Octile heuristics"
  - "8-directional cost model with turn penalties"
  - "Reservation-table multi-robot coordination layer"
  - "Dynamic obstacle handling"
  - "Heatmap visualization + CSV performance instrumentation"
connected:
  - label: "ISRO–URSC INTERNSHIP"
    href: "/experience/#isro"
  - label: "NOTE — THE INTERNSHIP ON LINKEDIN"
    href: "/notes/#note-isro"
  - label: "ALL SYSTEMS + EARLIER BUILDS"
    href: "/systems/"
treatment: "full"
draft: false
media:
  - type: "video"
    src: "/media/isro/sim-loop.webm"
    poster: "/media/isro/sim-loop-poster.jpg"
    width: 660
    height: 720
    alt: "Screen recording of the Pygame simulator: three robots crossing a 30 by 30 grid, negotiating a wall gap and dynamic obstacles under A-star, ending on the explored-cells view"
    caption: "SIMULATOR RUN — 3 ROBOTS NEGOTIATING 17 STATIC + 3 DYNAMIC OBSTACLES (A*). SIMULATOR OUTPUT ONLY; NO PROPRIETARY SYSTEMS OR DATA SHOWN."
  - src: "/media/isro/planner-view.jpeg"
    width: 720
    height: 770
    alt: "The Pygame planning simulator: a 30 by 30 grid with three robot sprites, goal cells, crate obstacles, and a status bar reading Mode ROBOT, Robots 3, Goals 3, Algorithm A-star"
    caption: "PLANNER VIEW — 3 ROBOTS, A*, STATIC + DYNAMIC OBSTACLES. SIMULATOR OUTPUT ONLY; NO PROPRIETARY SYSTEMS OR DATA SHOWN."
  - src: "/media/isro/heatmap-view.jpg"
    width: 880
    height: 960
    alt: "Heatmap mode in the simulator: yellow cells marking path-frequency corridors along the robots' approach routes during a BFS run"
    caption: "PATH-FREQUENCY HEATMAP — BFS RUN, CONTESTED CORRIDORS IN YELLOW. SIMULATOR OUTPUT ONLY; NO PROPRIETARY SYSTEMS OR DATA SHOWN."
problem:
  - "A* hands one robot its shortest path. Put three robots on the same grid and every path becomes a constraint on every other — a plan is now a promise about where you will be, and when."
  - "Built during my internship at U R Rao Satellite Centre (Mission Planning & Operations, under Mr. M. Srikanth): a simulator to compare planners and coordination strategies under multi-agent constraints."
system:
  - "Python + Pygame, a 30×30 grid world with static and moving obstacles. Three planners run side by side — A*, Dijkstra, and BFS — over 8-directional movement with Euclidean or Octile heuristics and turn-penalty costs, so path quality reflects how a real base actually turns."
  - "Coordination uses reservation tables: each robot's path claims space-time cells, and later planners treat those claims as constraints. Every run logs to CSV; a heatmap view shows where the grid gets contested."
built:
  - "Three planners (A*, Dijkstra, BFS) with swappable heuristics (Euclidean / Octile)"
  - "8-directional cost model with turn penalties"
  - "Multi-robot coordination via space-time reservation tables"
  - "Dynamic obstacle handling"
  - "Instrumentation: heatmap visualization + CSV performance logging"
broke:
  - marker: "[GAUTHAM: WHAT BROKE — one to three honest failure paragraphs from the simulator build; nothing is published here until they're yours]"
result:
  - "A* ran ~5× faster than Dijkstra at ~4% longer paths — measured across CSV-logged runs"
  - "Three robots reach three goals with zero cell conflicts under reservation-table coordination"
---

<!-- R4 enforced: simulator only — no repo link, no facility photos, and the
     media caption carries the no-proprietary-content line. -->
