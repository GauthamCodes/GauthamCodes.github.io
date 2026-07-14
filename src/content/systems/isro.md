---
index: "03"
title: "Multi-Robot Pathfinding Simulator"
metaLine: "Planning / ISRO-URSC"
year: "2025"
hook: "One robot takes the shortest path. Three robots have to negotiate it."
subtitle: "Multi-robot grid path-planning simulator"
status: "SIMULATED"
myScope:
  - "Unified A* / Dijkstra search core — heapq priority queue, came_from / g_score dicts"
  - "A BFS variant of the same search, for the comparison"
  - "Octile heuristic + turn-penalty cost model (turn penalty 0.1)"
  - "Sequential multi-goal round-robin assignment across robots"
  - "Dynamic-obstacle replanning (bounded to 3 attempts)"
  - "Space-time reservation table for multi-robot coordination"
  - "Line-of-sight path smoothing"
  - "Real-time Pygame visualization — open/closed sets + concurrent robot animation"
  - "Per-algorithm heatmap / exploration overlay"
  - "CSV metrics logging; JSON save/load + replay; startup-file autorun"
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
    caption: "PLANNER VIEW — 3 ROBOTS, 3 GOALS, A*. SIMULATOR OUTPUT ONLY; NO PROPRIETARY SYSTEMS OR DATA SHOWN."
  - src: "/media/isro/astar-explore.jpg"
    width: 880
    height: 960
    alt: "An A-star run in the simulator: purple cells marking every grid cell the search expanded, with three robots, their goals, and static and dynamic obstacles; the status bar reads Algorithm A-star"
    caption: "A* EXPLORATION OVERLAY — EVERY CELL THE A* SEARCH EXPANDED (PURPLE), HUD: ALGORITHM A*. SIMULATOR OUTPUT ONLY; NO PROPRIETARY SYSTEMS OR DATA SHOWN."
problem:
  - "A* hands one robot its shortest path. Put three robots on the same grid and every path becomes a constraint on every other — a plan is now a promise about where you will be, and when."
  - "Built during my internship at U R Rao Satellite Centre (Mission Planning & Operations, under Mr. M. Srikanth; Group Director Mr. K. Subbarao). The interim report's formal title names the real target: *Autonomous Robot Navigation in a Factory Environment Using Comparative Pathfinding Algorithms* — Industry 4.0 \"dark factory\" floors, where robots and not people move the goods."
system:
  - "Python + Pygame, a 30×30 grid world with static and moving obstacles. One search core serves both A* and Dijkstra (a heapq priority queue over came_from / g_score dictionaries); a BFS variant runs the same maps for the comparison. Movement is 8-directional with an octile heuristic and a turn-penalty cost (0.1) folded into g, so path quality reflects how a real base actually turns."
  - "Multiple robots take goals round-robin and coordinate through a space-time reservation table: each path claims cells in time, and later planners treat those claims as constraints. Line-of-sight smoothing straightens the result. Every run logs to CSV; the sim renders open/closed sets live and an exploration overlay of where the grid got searched."
built:
  - "Unified A* / Dijkstra core + a BFS variant"
  - "Octile heuristic, 8-directional moves, turn penalty (0.1) in g"
  - "Round-robin multi-goal assignment + space-time reservation table"
  - "Dynamic-obstacle replanning, bounded to 3 attempts"
  - "Line-of-sight path smoothing"
  - "Real-time Pygame view, exploration overlay, CSV logging, JSON save/replay"
broke:
  - text: "Adding 8-directional movement quietly broke the heuristic's honesty. With orthogonal moves costing 1 and diagonals √2, a naive Manhattan heuristic stops being admissible on that grid — A* can over- or under-estimate and lose its guarantees. The fix was an octile / Euclidean-consistent heuristic (dx + dy + (√2 − 2)·min(dx, dy)) and moving the turn cost into g rather than h, so the heuristic stayed admissible while paths still straightened."
  - text: "With moving 'worker' obstacles, a robot has to stop mid-path and re-plan — and the first version leaked. Residual open/closed-set and g-score state carried between successive A* calls and corrupted the next path. The fix was a full per-call reset of g / f / parent / direction across the grid before each search, plus a main-loop check that only triggers a replan when a future path cell becomes occupied — bounded to three attempts."
  - text: "Running pathfinding and Pygame rendering in one blocking loop made the GUI hang and hid what the search was doing. I restructured robot motion as per-frame generators — yield-per-frame — stepped from the main loop, so several robots animate concurrently without freezing the event loop, and the open/closed sets stay visible during the search."
result:
  - "The three-way comparison, averaged over two-robot runs — A*: 2.64 steps · 1.59 turns · 1.2 ms · Dijkstra: 2.55 steps · 1.73 turns · 6.0 ms · BFS: 2.80 steps · 0 turns · 2.4 ms."
  - "A* reached goals ~5× faster than Dijkstra (1.2 ms vs 6.0 ms) by exploring far fewer nodes. The win was search efficiency, not path length: all three found near-identical short paths on these maps — the difference was compute time and nodes explored."
  - "Three robots reach three goals with zero cell conflicts under reservation-table coordination — the piece that matters for a dark-factory floor."
---

<!-- R4 enforced: simulator only — no repo link, no facility photos, and the
     media captions carry the no-proprietary-content line.
     Phase 5.8: filled from the primary interim report + its source code.
     Metrics verified: 30×30 grid, turn penalty 0.1, A* 2.64/1.59/1.2ms,
     Dijkstra 2.55/1.73/6.0ms, BFS 2.80/0/2.4ms. Framed as search efficiency
     (A* 5× faster by fewer nodes), NOT A* shorter paths than Dijkstra. -->
