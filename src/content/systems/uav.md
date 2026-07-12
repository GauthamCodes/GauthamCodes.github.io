---
index: "05"
title: "UAV Strategic Deconfliction"
metaLine: "Continuous-time CPA / FastAPI"
year: "2025"
hook: "'Is this mission safe to fly?' — answered in continuous time, no sampling, no missed near-miss."
subtitle: "Continuous-time UAV conflict detection"
status: "SIMULATED"
myScope:
  - "Closed-form CPA math engine — exact 4-D conflict detection, no sampling"
  - "Conflict resolver: minimal departure-delay search"
  - "Streamlit 3D dashboard, FastAPI REST API, and CLI"
connected:
  - label: "ALL SYSTEMS + EARLIER BUILDS"
    href: "/systems/"
  - label: "SOURCE REPOSITORY"
    href: "https://github.com/GauthamCodes/UAV-Strategic-Deconfliction-in-Shared-Airspace-"
treatment: "compact"
repo: "https://github.com/GauthamCodes/UAV-Strategic-Deconfliction-in-Shared-Airspace-"
draft: false
media:
  - src: "/media/uav/dashboard-3d.png"
    width: 1919
    height: 885
    alt: "Streamlit dashboard in advanced mode: rotatable 3D airspace view with a red collision marker, a conflict resolver panel suggesting a departure delay, and a resolved mission preview map"
    caption: "STREAMLIT 3D AIRSPACE — CONFLICT MARKER + RESOLVER SUGGESTING A 1 s DEPARTURE DELAY"
sheet:
  - ["QUESTION", "Will planned trajectories violate minimum separation in x, y, z, and time?"]
  - ["MATH", "Closed-form CPA — the collision geometry solved as a quadratic, not sampled in time steps"]
  - ["WHY EXACT", "A 1 s time-step simulator can miss a 0.5 s near-miss entirely; the quadratic can't"]
  - ["INTERFACES", "Streamlit 3D dashboard · FastAPI REST API · CLI"]
  - ["RESOLVER", "Searches minimal departure delays until the mission clears all conflicts"]
---

<!-- Compact page (§5.3). -->
