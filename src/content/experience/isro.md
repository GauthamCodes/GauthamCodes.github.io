---
order: 1
org: "ISRO — U R Rao Satellite Centre (URSC)"
role: "Summer Intern — Mission Planning & Operations"
dates: "JUL–AUG 2025"
location: "Bengaluru, India"
mapsUrl: "https://www.google.com/maps/search/?api=1&query=U+R+Rao+Satellite+Centre+Bengaluru"
focus: ["Multi-robot planning", "A* / Dijkstra / BFS", "Python", "Simulation"]
logo: "/media/logos/isro.png"
logo2: "/media/logos/ursc.jpg"
image:
  src: "/media/experience/ursc-gate.jpg"
  alt: "The main gate of U R Rao Satellite Centre — red architectural arch with the ISRO and URSC marks"
  caption: "U R RAO SATELLITE CENTRE — MAIN GATE. NO PROPRIETARY SYSTEMS OR DATA SHOWN."
  width: 808
  height: 247
map:
  src: "/media/maps/ursc.png"
  alt: "Map of the U R Rao Satellite Centre area on Old Airport Road, Bengaluru, with the location marked"
  place: "OLD AIRPORT ROAD · BENGALURU"
oneLiner: "Multi-robot path-planning simulator for mission planning & operations"
linkedinPost: "https://www.linkedin.com/posts/gautham-anil-452ab6334_isro-ursc-internshipexperience-ugcPost-7368323474819399680-xlzI/"
connected:
  - label: "CASE STUDY — MULTI-ROBOT PATHFINDING SIMULATOR"
    href: "/systems/isro/"
  - label: "NOTE — THE INTERNSHIP ON LINKEDIN"
    href: "/notes/#note-isro"
---

At Mission Planning & Operations, under Mr. M. Srikanth, I built a Python/Pygame
simulator for comparing path planners under multi-agent constraints: a 30×30
grid, three robots, static and moving obstacles.

The planner suite ran A*, Dijkstra, and BFS over 8-directional movement with
Euclidean/Octile heuristics and turn-penalty costs; coordination used
space-time reservation tables. Every run logged to CSV — across those runs,
A* came in ~5× faster than Dijkstra at ~4% longer paths.

Everything shown from this internship is the simulator I wrote. No proprietary
systems or data appear anywhere on this site.
