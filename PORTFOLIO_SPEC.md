# PORTFOLIO_SPEC.md — gauthamcodes.github.io redesign

> **How to use this file:** Drop it in the repo root and tell Claude Code:
> "Read PORTFOLIO_SPEC.md fully. Execute Phase 0 only. Commit when the phase's acceptance criteria pass, then stop and wait for my review."
> Work strictly one phase at a time. Never skip ahead. Never invent content not listed here — placeholders are marked `[GAUTHAM: ...]` and must stay visible until replaced by real content.

---

## 1. Mission

Rebuild the personal portfolio of **Gautham Anil** — robotics software engineer, B.Tech Automation & Robotics (Amrita Vishwa Vidyapeetham, 2022–2026), ISRO-URSC intern, IEEE ICRM 2025 published author.

The site must pass two tests:

1. **The 20-second test.** A robotics hiring manager who opens the site understands within 20 seconds: this person builds full robot systems — mechanism, firmware, middleware, perception — and debugs them on real hardware.
2. **The 5-minute test.** An engineer who digs in finds real engineering stories: architecture decisions, failures, fixes, and honest metrics. Not marketing copy.

Identity target: **"This person clearly spends a lot of time building and debugging robot systems"** — not "robotics student with a nice portfolio."

The old site (React/Vite SPA, dark #05080b + cyan, fake terminal boot animation, stat counters, skill chips) is being replaced entirely. Its content data lives in the old bundle; reusable facts are reproduced in this spec.

---

## 2. Hard rules (non-negotiable, apply to every phase)

### Accuracy
- **R1 — PAAMB model claim.** The deployed defect-detection model in the PAAMB repo is **FOMO / MobileNetV2 TFLite** (grayscale `[1,96,96,1]` INT8 input, softmax head). Do NOT describe YOLOv8 as the deployed model. YOLOv8 may be mentioned only as `[GAUTHAM: confirm exact honest framing — e.g. "evaluated YOLOv8; deployed FOMO for on-device latency"]`. Never print "YOLOv8 defect model loaded — mAP@50 0.83" anywhere.
- **R2 — Gazebo generations.** Be precise per project. Coco Robot: *built on ROS 2 Humble + Gazebo Classic; ported to ROS 2 Jazzy + Gazebo Harmonic after Classic EOL (Jan 2025)*. The migration is a feature — tell it. Never retroactively rename which generation a project originally used.
- **R3 — No fabricated projects or anecdotes.** Only projects and failures listed in this spec. (The gesture-controlled bionic hand, previously flagged as unverified, is now CONFIRMED real — see §5.9. The "operator adaptation ramp study" remains unverified; do not use it.)
- **R3b — Honest attribution.** Group work is labelled as such, with Gautham's actual role stated. joyRobot: Gautham owned the **electronics subsystem** of a group build — never present it as a solo project. The Arduino workshop: he was **team lead of a 6-person team** — say that, not more.
- **R4 — ISRO confidentiality.** The ISRO section shows only the Python/Pygame simulator Gautham built. Any conceptual graphic must carry the caption: *"Conceptual visualisation. No proprietary systems or data shown."*

### Privacy & security
- **R5 — No phone number anywhere** in source, content files, or resume link text. Contact = email + LinkedIn + GitHub + IEEE only.
- **R6 — No secrets** in the repo. No API keys, no analytics tokens committed if the provider treats them as private.

### Anti-cliché guardrails (things this site must NOT contain)
- **R7:** No fake terminal boot sequence, no `INITIALIZING...` loader, no typing animation, no fake system log tray.
- **R8:** No animated stat counters ("6 robots shipped").
- **R9:** No skill percentage bars, no logo/icon grid of technologies, no marquee ticker.
- **R10:** No particle backgrounds, no Three.js floating robot, no glassmorphism cards, no custom cursor, no magnetic buttons, no glitch/scramble text effects, no sound effects.
- **R11:** No dark-navy + cyan/purple gradient palette. No warm-cream + terracotta-serif "AI editorial" default either. Use the design system in §4 exactly.
- **R12:** Copy bans: "passionate," "innovative," "cutting-edge," "let's build the future," rocket emojis, waving-hand emoji. No resume-bullet voice on the site ("Developed X using Y") — see copy voice in §5.
- **R13:** Exactly **two** custom interactions site-wide (defined in §6). Do not add more.

### Engineering
- **R14:** Static HTML output. Every word of content must be present in the built `.html` files (view-source test). This is why we use Astro, not a SPA.
- **R15:** Videos: WebM/VP9, muted, no audio track, ≤3 MB each, `autoplay loop muted playsinline`, lazy-loaded below the fold, poster images provided. Any file >8 MB is a build failure.
- **R16:** Performance budget: Lighthouse ≥90 all four categories on mobile; total JS shipped ≤50 KB gzipped; LCP <2.5s on simulated 4G.
- **R17:** Accessibility floor: visible keyboard focus, `prefers-reduced-motion` respected (all animation off), alt text on every image, color contrast AA, semantic landmarks.
- **R18:** Git checkpoint at the end of every phase with message `phase-N: <summary>`. Never force-push.

---

## 3. Tech stack & repo structure

- **Framework:** Astro (latest stable). Zero-JS by default; use one small vanilla-JS/`<script>` island only where §6 requires it. No React unless an interaction genuinely needs state (it won't).
- **Styling:** Plain CSS with custom properties (design tokens in one file). Tailwind is allowed if preferred, but tokens must still live as CSS variables. No shadcn/ui.
- **Content:** Astro Content Collections. All copy lives in `src/content/` as Markdown/MDX with frontmatter — never hardcoded in components. This lets Gautham edit copy without touching layout.
- **Fonts:** self-hosted via `@fontsource` (no Google Fonts request at runtime).
- **Deploy:** GitHub Actions → GitHub Pages (`withastro/action`). Site repo stays `GauthamCodes/gauthamcodes.github.io`.
- **Domain:** custom domain via GitHub Student Pack (Namecheap `.me` or Name.com `.dev`) — Phase 7. `CNAME` file + `site` config in `astro.config.mjs`.

```
/
├── PORTFOLIO_SPEC.md
├── astro.config.mjs
├── src/
│   ├── styles/tokens.css          # entire design system as CSS vars
│   ├── layouts/Base.astro         # head, OG tags, fonts, nav, footer
│   ├── components/                # small, single-purpose
│   ├── content/
│   │   ├── systems/               # one .mdx per case study (PRJ-01…)
│   │   ├── log/                   # one .md per log entry
│   │   ├── archive/               # old screenshot-only projects
│   │   └── site.json              # name, links, availability line
│   └── pages/
│       ├── index.astro            # single long page (all sections)
│       ├── systems/[slug].astro   # case study pages
│       └── log/[slug].astro
├── public/
│   ├── media/<project>/           # compressed webm + posters + images
│   ├── og.png                     # 1200×630
│   └── resume.pdf
└── .github/workflows/deploy.yml
```

---

## 4. Design system — "Engineering Notebook / Instrument Panel"

Aesthetic thesis: the personal interface of a robotics engineer. Editorial, technical, restrained. Graph-paper and instrument-panel vernacular — **not** cyberpunk, **not** warm-cream editorial.

### Color tokens (`tokens.css`)
```css
:root {
  --paper:        #EDEFEA;  /* cool grey-green engineering paper, NOT warm cream */
  --paper-raised: #F4F5F2;
  --ink:          #16181A;
  --ink-soft:     #5C625E;
  --rule:         #C9CDC5;  /* hairlines, graph grid */
  --signal:       #E8490F;  /* industrial safety orange — use on ≤3% of any viewport */
  --panel:        #101312;  /* dark sections (ISRO) */
  --panel-ink:    #E6E8E3;
  --panel-rule:   #2A2F2C;
}
```
Signal orange is reserved for: active-status dot, section index numbers, links on hover, one accent per diagram. Nothing else.

**Signature texture:** a barely-visible 8px graph-paper grid on `--paper` sections (CSS background-image, opacity ≤4%). This is the one ambient decoration allowed.

### Typography
- **Display:** `Schibsted Grotesk` (700) — headings, project titles. `clamp(2.2rem, 5vw, 5rem)` for section heads; hero `clamp(2.8rem, 6.5vw, 6.5rem)`.
- **Body:** `Inter` (400/500), 18px, line-height 1.65, max-width 68ch.
- **Metadata/technical:** `IBM Plex Mono` (400/500), 11–12.5px, uppercase, letter-spacing 0.08em. Used ONLY for: dates, section indices, topic names (`/cmd_vel`), status labels, tags, figure captions. Body copy is never mono.
- Explicitly banned: Space Grotesk (old site), Poppins, Montserrat, JetBrains Mono as body text.

### Layout & spacing
- 12-col grid, max-width 1200px, generous gutters. Section vertical padding ≥ 140px desktop / 80px mobile.
- Hairline rules (`1px var(--rule)`) separate sections and index rows — the site's structural language.
- Section indices (`01 — SYSTEMS`) in mono are allowed **because the page genuinely is a sequential document** (field-log framing).
- Corners: 2px radius max. No pill shapes, no drop shadows heavier than `0 1px 2px rgb(0 0 0 / 6%)`.

### Motion (respecting R17)
Allowed, and nothing else:
- Text/figure entrance: `translateY(16px)→0` + fade, 500ms, `cubic-bezier(.2,.7,.2,1)`, once per element via IntersectionObserver.
- Status dot: 3s slow opacity pulse (0.4↔1). Boring on purpose.
- The two §6 interactions.

---

## 5. Content spec — section by section

Copy voice everywhere: engineer's field notes. Short declarative sentences. Specific nouns. Failures stated plainly. First person. The portfolio creates curiosity; the resume compresses — they must not share sentences.

### 5.0 Nav (sticky, 60px, hairline bottom border)
```
GA — 2026          SYSTEMS   FIELD NOTE   LOG   ARCHIVE   INFO        [RESUME ↗]
```
Mono, 12px. Active section underlined in `--signal`. Mobile: same items, horizontal scroll — no hamburger.

### 5.1 Hero
Left column (7/12):
```
GAUTHAM ANIL                                    ● OPEN TO WORK   ROBOTICS SOFTWARE ENGINEER

I build, break, and fix robots
from the ground up.

Mechanism → firmware → ROS 2 → perception. I'm most at home where
a URDF meets a real motor and simulation survives contact with hardware.

ROS 2 · Gazebo · Embedded C/C++ · Python · Computer Vision

Kerala, India — open to relocation, including internationally.
```
Right column (5/12): **one** clean simulation loop (coco-robot in Gazebo Harmonic preferred; PAAMB gait video as fallback). `[GAUTHAM: provide media/hero.webm ≤3MB + poster]`. Beneath it, a mono spec block (static text, no animation):
```
SYSTEM   4WD diff drive + 3-DOF arm
SIM      Gazebo Harmonic
ROS      ROS 2 Jazzy
STATUS   ● sim recording, real project
```
No photo of Gautham in the hero. No CTA buttons beyond a quiet `[ SELECTED SYSTEMS ↓ ]` text link.

### 5.2 Selected Systems — the project index (NOT cards)
Section head: `01 — SELECTED SYSTEMS` + one line: *"Real hardware, real simulation. Every system links to its source."*

An editorial index table (hairline rows). Hovering a row swaps the media in a **fixed preview panel** on the right (Interaction A, §6). Clicking opens `/systems/<slug>`.

| # | Title | Meta line | Year |
|---|---|---|---|
| 01 | PAAMB — Bioinspired Robotic Snake | Hardware / Firmware / Vision | 2025–26 |
| 02 | Coco Robot — ROS 2 Simulation Platform | ROS 2 / Gazebo / IEEE ICRM 2025 | 2025–26 |
| 03 | Multi-Robot Pathfinding Simulator | Planning / ISRO-URSC | 2025 |
| 04 | LeRobot 6-DOF Arm — Teach & Replay | Hardware / Serial bus / Python | 2025 |
| 05 | UAV Strategic Deconfliction | Continuous-time CPA / FastAPI | 2025 |
| 06 | TurtleBot3 Red Ball Tracker | Visual servoing / Nav2 | 2025 |
| 07 | AI Accounts Payable Agent | LangGraph / Multi-agent | 2026 |

One-line hooks (shown in preview panel, and as case-study openers):
- PAAMB: *"Seven joints. Three gaits. A pipeline it has to inspect from the inside."*
- Coco: *"Built on Humble and Gazebo Classic. Then Classic died, and the port became the project."*
- ISRO sim: *"One robot takes the shortest path. Three robots have to negotiate it."*
- LeRobot: *"No microcontroller. Six servos on one serial bus, and a bus that sometimes lied."*
- UAV: *"'Is this mission safe to fly?' — answered in continuous time, no sampling, no missed near-miss."*
- TurtleBot: *"Find the red ball. Then actually drive to it."*
- AP Agent: *"Six agents, three safety gates, seven passing tests."*

### 5.3 Case studies (`/systems/<slug>`) — top 3 get full treatment
Full case studies for **PAAMB, Coco, ISRO sim**. The other four get a compact single-screen version (hero media + system sheet + repo link).

Case study skeleton (every full one follows it):
```
NN / SYSTEM          <title, display type>          <year, mono>
[full-width hero media]

THE PROBLEM          2–4 sentences. A real engineering question, not a mission statement.
THE SYSTEM           architecture diagram (see §6 Interaction B for Coco) + prose
WHAT I BUILT         plain list, concrete nouns
WHAT BROKE           1–3 honest failure paragraphs (this is mandatory, not optional)
RESULT               metrics that are defensible in an interview
[ SOURCE ↗ ]  [ PAPER ↗ if applicable ]
```

**PAAMB content facts (verified):** 7-joint snake robot for pipeline inspection. Fusion 360 design, 3D-printed, FEA validated (min FoS 2.66). ESP32 + PCA9685 firmware, 7× MG996R servos. Three serpenoid gaits: lateral undulation, sidewinding, concertina. Sensor ESP32 (MQ135 gas, BMP280), ESP32-CAM MJPEG stream, Flask dashboard with on-device FOMO/MobileNetV2 TFLite defect detection (R1 applies). WHAT BROKE seeds: FOMO model silently failing until input fixed to grayscale `[1,96,96,1]` INT8 with softmax head; hardcoded WiFi credentials found in repo audit → moved to `secrets.h` + `.gitignore`. `[GAUTHAM: confirm/expand both, add servo calibration story if desired]`

**Coco content facts (verified):** 4-wheel diff drive + 3-DOF arm + gripper. Full URDF authored from CAD-derived meshes, ros2_control end-to-end. Basis of IEEE ICRM 2025 paper. Ported Humble/Classic → Jazzy/Harmonic. WHAT BROKE seeds: DDS discovery dead after the OS/ROS upgrade — `ros2 topic list` returned nothing; resolved via the `ros_gz_bridge` / `ros2 launch ros_gz_sim` integration pattern. Passive rear wheels; arm oscillation at spawn; mixed wheel joint axes. `[GAUTHAM: confirm current fix status of each before publishing]`

**ISRO sim content facts (verified):** Python/Pygame, 30×30 grid, A* vs Dijkstra vs BFS, 8-directional movement, Euclidean/Octile heuristics, turn-penalty costs, reservation tables for collision avoidance, heatmap visualization, CSV logging. Result: A* ~5× faster than Dijkstra at ~4% longer paths. Built at URSC, Mission Planning & Operations, under Mr. M. Srikanth. R4 applies — simulator only.

### 5.4 Field Note — ISRO (dark section on the index page)
Background flips to `--panel`. Mono eyebrow:
```
FIELD NOTE / 2025
U R RAO SATELLITE CENTRE — ISRO
MULTI-ROBOT SYSTEMS
```
Pull-quote in display type: *"Planning movement for one robot is a navigation problem. Add more robots and every path becomes a constraint on every other."*
Static SVG of three grid paths with one conflict cell marked in `--signal` and its resolved alternative (no scroll animation — keep R13). Caption per R4. Link → full case study.

### 5.5 Things That Didn't Work
Section head: `03 — THINGS THAT DIDN'T WORK` + line: *"Every one of these taught me more than the demos did."*
Four entries, mono headline + 2-sentence body + arrow-link to the relevant system. They deliberately span 2023→2026 — early hardware to current ROS — showing the habit is old:
1. **THE TOPICS DISAPPEARED.** After migrating to ROS 2 Jazzy and Gazebo Harmonic, `ros2 topic list` returned nothing. The robot was fine; my mental model of the sim–ROS bridge wasn't. → Coco Robot
2. **THE MODEL RAN. IT DETECTED NOTHING.** The dashboard's TFLite inference was silently wrong until I matched the model's real contract: grayscale, 96×96, INT8, softmax. → PAAMB
3. **THE BUS LIED.** Six daisy-chained serial-bus servos, intermittent faults, no microcontroller to blame. Debugging happened at the protocol level. → LeRobot arm
4. **ONE ARDUINO WASN'T ENOUGH FOR ONE HAND.** The bionic hand's first power architecture browned out under the full actuator load. The fix wasn't code: the servo class changed (MG998-class → SG-series) and the system split across two Arduino boards. → Bionic Hand (Archive)
`[GAUTHAM: verify wording matches what actually happened; adjust freely]`

### 5.6 Publication
Presented as a citation object, not a card:
```
PUBLICATION / 01                                        IEEE ICRM 2025 · Xplore · Scopus

Design and Implementation of the Platform for Testing a
Differential Drive Robot Using ROS2

Gautham Anil et al. — Amrita Vishwa Vidyapeetham          DOC 11349105

[ READ ON IEEE XPLORE ↗ ]        [ RELATED SYSTEM: COCO ROBOT → ]
```
One closing line beneath: `[GAUTHAM: one sentence stating the paper's core finding in plain words]`.

### 5.7 Systems I Work With (replaces skills)
A specification-sheet table (hairline rows, mono left column, sans right). No chips, no logos.
```
ROBOT MIDDLEWARE     ROS 2 (Humble, Jazzy) — nodes, launch, TF2, ros2_control, Nav2, SLAM Toolbox
SIMULATION           Gazebo (Classic → Harmonic migration), URDF/xacro from CAD meshes, ros_gz_bridge
PERCEPTION           OpenCV, TFLite / Edge Impulse (FOMO, MobileNetV2), YOLOv8 (training/eval)
EMBEDDED             ESP32, Arduino, PIC16F877A — I2C, SPI, UART, serial-bus servos, PCA9685
LANGUAGES            Python (primary), Embedded C/C++, MATLAB
MECHANICAL           Fusion 360, SolidWorks, FEA, FDM 3D printing
BACKEND & AI         Flask, FastAPI, LangGraph, local inference (Ollama)
ENVIRONMENT          Ubuntu 24.04, Git, dual-boot workflow, GitHub Actions
```

### 5.8 Engineering Log (`/log/`)
Index-page section shows the 5 most recent titles (mono date + sans title); full entries on their own pages. 300–700 words each, one image or diagram, one mistake, one takeaway. Seed entries (Gautham writes/approves the bodies; Claude Code scaffolds files with frontmatter + outline only):
1. `2026-06` — Why `ros2 topic list` returning nothing wasn't a ROS problem
2. `2026-05` — Porting a robot from Gazebo Classic to Harmonic: what actually changes
3. `2026-04` — The input contract nobody documents: making a FOMO TFLite model detect anything
4. `2026-02` — Teaching an arm by grabbing it: 3 threads at 50 Hz
5. `2025-08` — What multi-robot planning looks like from inside a satellite centre
6. `2025-xx` — `[GAUTHAM: SimCLR backbone-contamination bug story — optional]`

### 5.9 Archive — earlier builds (real content, chronological)
Section head: `05 — ARCHIVE` + intro line: *"Earlier builds, 2023–2025. Screenshots are what survive. The trajectory: sensors on an Arduino → Python on a Pi → ROS 2 → a published platform."*

Layout: dense single-column chronological list (ascending — it reads as a career log). Each entry: mono semester/year eyebrow, title in display type (smaller scale), 1–3 sentence body, tech line in mono, one screenshot (max-height 180px; unify mixed photo quality with a consistent CSS treatment: slight desaturation + `--rule` border + mono caption). No repo links required. The **bionic hand is the featured entry** — give it double vertical room and its media can be up to 2 images.

Entries (copy is final unless marked; screenshots pending — build with `draft: true` per entry until its image lands):

1. **`SEM 3 · 2023` — Sound-Sensing Line-Following Rover.** *"My first robot that reacted to more than a line."* Arduino rover combining line following with ultrasonic ranging, PIR presence detection, and sound-triggered behaviour. Shown at a college exhibition. `ARDUINO · ULTRASONIC · PIR · SOUND`
2. **`SEM 4 · 2024` — joyRobot (group build — electronics subsystem).** *"A robot that moved, emoted, and talked. I owned the electronics."* Designed the electronic architecture: Arduino Uno + ESP8266-01 for smartphone-linked wireless control, L298N-driven DC locomotion, a 16-channel controller coordinating SG90 servos off the Arduino's back, MAX7219 LED matrices for the face. `ARDUINO · ESP8266 · L298N · 16-CH SERVO CTRL · MAX7219` (R3b applies)
3. **`SEM 4 · 2024` — Raspberry Pi Four-Wheel Rover.** *"The first robot I programmed in Python instead of C — the fork in the road that led to ROS."* Pi as the main computer, laptop/remote driving, four-wheel drive. `RASPBERRY PI · PYTHON · DC MOTOR CONTROL`
4. **`SEM 5 · 2024` — Solar Panel Cleaning Robot (Design Thinking).** *"Dust costs solar panels real output; cleaning them costs people real time."* Rover-plus-brush cleaning concept taken through the full Design Thinking cycle: problem framing, market study, existing-solution analysis, design brief, report. `[GAUTHAM: confirm — physical prototype built, or concept/report only? Copy must match.]` `DESIGN THINKING · MECHANICAL CONCEPT · MARKET STUDY`
5. **`SEM 5–6 · 2024–25` — Gesture-Controlled Bionic Hand — FEATURED.** *"Bend a finger; the printed hand bends with you."* Flex sensors on a glove mapped to servos driving a 3D-printed (ABS) hand, Arduino in the middle. The real lesson was electrical: the first single-Arduino, MG998-class build browned out under full actuator load — final architecture used SG-series servos split across **two Arduino boards**. Cross-links to TTDW entry 4. `[GAUTHAM: confirm semester/year]` `ARDUINO ×2 · FLEX SENSORS · SERVOS · 3D PRINT (ABS)`
6. **`SEM 5 · 2024` — Arduino Hands-On Workshop (outreach).** *"Led a 6-person team teaching ~50 school students their first microcontroller."* Sree Narayana Public School, Kappil Mekku — planning, content prep, live demos, school coordination. Grades 8–9. `LEADERSHIP · TEACHING · ARDUINO` — this entry gets no screenshot-treatment filter if the photo includes students; `[GAUTHAM: only use a photo you have permission to publish — minors involved; a photo of the setup/boards is safer than faces]`

**Explicitly excluded from the site:** Vidyut fest decorations team and the Brizzlet bracelet stall (80 units, ₹10k revenue). Verdict: genuine initiative, wrong venue — it dilutes a robotics field log and invites off-topic interview tangents. It belongs on LinkedIn (Activities) and in conversation. *Optional, default OFF:* a single wry mono footnote in §5.10 INFO — `ALSO: once ran a bracelet stall at the college fest. 80 sold. Learned pricing.` — include only if Gautham explicitly asks.

### 5.10 About (short, human)
```
02 — INFO

I got into robotics through things that didn't behave the way I expected.
A simulated rover became a published test platform. A final-year project
became a snake robot with seven joints and three gaits. An internship at
ISRO turned "shortest path" into a negotiation between robots.

Most of my work sits in the messy middle — where a URDF meets a real
motor, where a control loop meets a serial-bus fault. I like getting a
system running. I like even more finding out why it wasn't.

B.Tech Automation & Robotics, Amrita Vishwa Vidyapeetham, 2026.
```
Optional small photo here (not hero). Facts line in mono: `BASE Kerala, IN · RELOCATION open, incl. international`.
Add a second mono facts line: `TRAJECTORY line follower ('23) → Pi + Python ('24) → ROS 2 ('25) → IEEE ('25) · OUTREACH led Arduino workshop for ~50 school students`.

### 5.11 Contact / footer
```
06 — CONTACT

Have a robot problem worth thinking about?

gauthamanil888@gmail.com            [ COPY ]  → "COPIED"

GITHUB    LINKEDIN    IEEE XPLORE    RESUME (PDF)

GAUTHAM ANIL — 2026 · Built with Astro · No trackers beyond page counts
```
Copy-to-clipboard is the only JS here. No form. No phone (R5).

---

## 6. The two interactions (R13 — exactly these, nothing more)

**Interaction A — index preview panel (index page).**
Desktop: the Selected Systems list occupies the left 7 columns; a sticky preview panel (right 5 cols, 16:10) shows the hovered/focused row's media (poster image; video only for rows that have one) with a 180ms crossfade, plus its mono hook line. Keyboard: focusing a row updates the panel. Mobile: no panel; each row shows a small inline thumbnail. Implementation: one vanilla `<script>` island, ≤80 lines.

**Interaction B — Coco ROS graph (Coco case study only).**
An inline SVG of the actual node graph:
`/teleop_twist_keyboard → /cmd_vel → diff_drive_controller → wheel joints → Gazebo physics`, with the arm chain branching off. One small `--signal` dot travels the `/cmd_vel` edge on a 4s loop, CSS `offset-path` animation, paused under `prefers-reduced-motion`. Labels in mono. No libraries.

Everything else on the site is static or uses the §4 entrance transition only.

---

## 7. SEO / sharing / metadata (Phase 1, verified every phase after)

- Astro static output: run `curl` against the built page and confirm hero copy, all project titles, and publication title appear in raw HTML. This is an acceptance test.
- `<title>`: `Gautham Anil — Robotics Software Engineer`. Meta description ≤155 chars, mentions ROS 2, embedded firmware, ISRO, IEEE.
- **og.png (1200×630):** paper background, graph grid, name in display type, one clean robot render/screenshot, mono strap `ROS 2 · EMBEDDED · COMPUTER VISION · REAL HARDWARE`. Also used as `twitter:image` with `summary_large_image`.
- Per-page OG tags for case studies and log posts (Astro layout prop).
- `sitemap.xml` + `robots.txt` (Astro sitemap integration). Canonical URLs. JSON-LD `Person` schema on index (name, jobTitle, sameAs: GitHub/LinkedIn/IEEE).
- Favicon: keep the existing robot-head SVG mark but recolor to `--ink` on `--paper`.

---

## 8. Build phases for Claude Code

Each phase = one session-sized unit. End of phase: run acceptance checks, `git commit -m "phase-N: ..."`, stop for review.

**Phase 0 — Scaffold.** New branch `redesign`. Init Astro project per §3 structure, tokens.css from §4, fonts self-hosted, Base layout with nav/footer, deploy workflow building the branch to a Pages *preview* (or `npm run preview` locally). Acceptance: builds clean, Lighthouse ≥90 on the empty shell, tokens render, fonts load locally, view-source shows real HTML.

**Phase 1 — Content collections + index page statics.** Define collections/schemas. Build hero (poster image placeholder if webm not yet supplied), Selected Systems index (static, no interaction yet), Systems-I-Work-With table, About, Contact, Publication, ISRO field note (static SVG), Things That Didn't Work. All `[GAUTHAM: ...]` placeholders rendered in an obvious `--signal` outline style so nothing fake ships silently. Acceptance: R7–R12 audit passes (grep for banned words/patterns), curl test per §7, mobile layout sound at 380px.

**Phase 2 — Case studies.** `/systems/[slug]` template + full PAAMB, Coco, ISRO write-ups from §5.3 (placeholders where marked), compact pages for the other four. Interaction B (Coco SVG graph). Acceptance: reduced-motion disables the dot; each page has correct per-page OG tags; WHAT BROKE section present on all three full studies.

**Phase 3 — Interaction A + media pipeline.** Implement the preview panel. Add `scripts/compress-media.sh` (ffmpeg: `-c:v libvpx-vp9 -crf 34 -b:v 0 -an`, scale to 1280w, poster frame extraction) and process everything Gautham drops in `raw-media/`. Acceptance: R15/R16 budgets hold with real media; keyboard operation of the index works; total JS ≤50 KB gz.

**Phase 4 — Log + Archive.** Log collection, index section, entry template; scaffold the six log seed entries as drafts (frontmatter + outline, `draft: true`). Archive section built with the **six real entries and final copy from §5.9** — each entry `draft: true` only until its screenshot lands, then flipped individually. Acceptance: drafts excluded from build; every published archive entry has an image, a year, and a tech line; joyRobot and the workshop carry their attribution wording verbatim (R3b).

**Phase 5 — SEO & polish.** og.png generation, JSON-LD, sitemap, robots, 404 page (mono: `404 — NODE NOT FOUND. The topic you subscribed to has no publisher. [ / ]`), print stylesheet for case studies (nice-to-have), full a11y pass (axe or manual checklist), analytics: GoatCounter script tag (free, no cookie banner needed) `[GAUTHAM: create GoatCounter account, supply site code]`. Acceptance: Lighthouse ≥90×4 mobile, axe clean, link check passes.

**Phase 6 — Cutover.** Merge `redesign` → main, confirm Pages deploy, verify og preview via opengraph.xyz-style check, submit sitemap to Google Search Console `[GAUTHAM: do GSC verification manually]`. Tag `v2.0.0`. Keep old site on a `v1-archive` branch.

**Phase 7 — Custom domain (Student Pack).** Gautham claims domain (Namecheap `.me` — note it can be region/school-email fussy; Name.com `.dev` as fallback; `.tech` third option). Then Claude Code: add `CNAME`, set `site` in config, document the four DNS A records + CNAME for GitHub Pages, enforce HTTPS. Update resume/LinkedIn links.

---

## 9. Content Gautham must supply (blocking checklist)

Media (drop in `raw-media/`, script compresses):
- [ ] Hero loop: coco-robot driving in Gazebo Harmonic, 6–10s, full-window capture, GUI panels hidden — or PAAMB gait video as fallback
- [ ] PAAMB: gait video (have: serpentine-motion.mp4 — re-crop), assembly photo, dashboard screenshot showing a real detection, FEA screenshot
- [ ] Coco: Harmonic screenshot/video post-port, one Classic-era screenshot for the migration story, rqt_graph screenshot (reference for the SVG)
- [ ] ISRO sim: screen recording of the Pygame simulator + heatmap screenshot
- [ ] LeRobot: teach-and-replay video if it exists, else the existing photo
- [ ] UAV: Streamlit 3D dashboard capture
- [ ] TurtleBot: detection + nav clip or screenshot
- [ ] Archive screenshots (copy is already written in §5.9 — only images + fact-checks needed):
  - [ ] Line-following rover — one photo, ideally the exhibition demo
  - [ ] joyRobot — one photo showing the electronics/robot (group photo OK if teammates consent)
  - [ ] RPi rover — one photo
  - [ ] Solar panel robot — one image + **answer: prototype or concept-only?**
  - [ ] Bionic hand — up to two images (glove + printed hand is the ideal pair) + **confirm semester/year**
  - [ ] Workshop — setup/boards photo preferred over student faces (minors — permission required otherwise)
- [ ] Optional: one photo of Gautham for About

Text (replace `[GAUTHAM: ...]` markers):
- [ ] Honest YOLOv8/FOMO framing (R1)
- [ ] Verify all three "Things That Didn't Work" wordings + Coco broke-list status
- [ ] Publication one-line finding
- [ ] Log entry bodies (write over the scaffolds, ~400 words each)
- [ ] Updated resume.pdf that matches the site's claims exactly

Accounts:
- [ ] GoatCounter site code · [ ] Student Pack domain claimed · [ ] Google Search Console verified

---

## 10. Definition of done

The redesign ships when: every `[GAUTHAM: ...]` marker is resolved or its section is draft-hidden; all R-rules pass a final audit; curl of the deployed URL contains the hero line and all seven system titles; Lighthouse mobile ≥90×4; the OG preview renders correctly in a link-preview checker; and a stranger reading only the index page can answer "what has this person actually built and debugged?" in one breath.
