/* ═══════════════════════════════════════════════════════════════════════════
   ✦  SINGLE SOURCE OF TRUTH  ✦
   Everything the site renders comes from this file. Edit here — layout,
   animations and styling update automatically. No component code changes.
   ═══════════════════════════════════════════════════════════════════════════ */

export const profile = {
  name: "Gautham Anil",
  initials: "GA",
  title: "Robotics Software Engineer",
  taglines: [
    "I build, break, and fix robots from the ground up.",
    "Bringing robots from simulation to reality.",
  ],
  location: "Thiruvananthapuram, Kerala, India",
  availability: "Open to relocation — including internationally",
  email: "gauthamanil888@gmail.com",
  phone: "+91 97455 85449",
  phoneHref: "tel:+919745585449",
  github: "https://github.com/GauthamCodes",
  linkedin: "https://www.linkedin.com/in/gautham-anil-452ab6334",
  ieee: "https://ieeexplore.ieee.org/document/11349105",
  // Drop your resume PDF at public/resume.pdf and this button just works.
  resumeUrl: "./resume.pdf",
}

export const socials = [
  { label: "GitHub", handle: "GauthamCodes", url: profile.github },
  { label: "LinkedIn", handle: "gautham-anil", url: profile.linkedin },
  { label: "Email", handle: profile.email, url: `mailto:${profile.email}` },
  { label: "IEEE Xplore", handle: "doc/11349105", url: profile.ieee },
]

/* The fake ROS 2 launch typed out in the hero terminal. */
export const bootSequence = [
  { text: "$ ros2 launch gautham_bringup portfolio.launch.py", kind: "cmd" },
  { text: "[INFO] [launch]: All log files can be found below ~/.ros/log", kind: "dim" },
  { text: "[INFO] [robot_state_publisher-1]: process started [pid 2026]", kind: "info" },
  { text: "[INFO] [controller_manager]: Loaded diff_drive_controller", kind: "info" },
  { text: "[INFO] [nav2_lifecycle]: planner_server → ACTIVE", kind: "info" },
  { text: "[INFO] [vision_node]: YOLOv8 defect model loaded — mAP@50 0.83", kind: "info" },
  { text: "[INFO] [firmware]: ESP32 heartbeat OK · serial bus @ 1 Mbps", kind: "info" },
  { text: "[ OK ] all systems nominal. robot is online.", kind: "ok" },
  { text: "$ whoami — gautham · robotics software engineer", kind: "accent" },
]

/* System-status ticker between hero and about. Short mono tokens. */
export const ticker = [
  "ROS 2 HUMBLE", "GAZEBO", "URDF", "ros2_control", "NAV2", "OPENCV",
  "YOLOv8", "TFLITE", "ESP32", "EMBEDDED C/C++", "PYTHON", "FUSION 360",
  "FEA", "I2C · UART · SPI", "SERIAL BUS SERVOS", "MATLAB",
]

export const about = {
  heading: "I live where software meets hardware — and something finally works at 2am.",
  paragraphs: [
    "I'm a recent B.Tech graduate in Automation & Robotics Engineering from Amrita Vishwa Vidyapeetham (2022–2026). I work across the full robotics stack — ROS 2, embedded firmware, computer vision, mechanical design, and real hardware.",
    "I've interned at ISRO, published IEEE research, and built everything from autonomous navigation systems to physical robotic arms. I'm most at home in the messy middle: where a URDF meets a real motor, where a control loop meets a serial-bus fault, where simulation finally survives contact with the physical world.",
    "I don't just write nodes. I design the mechanism, print it, wire the microcontroller, flash the firmware, and close the loop with vision — full stack, from silicon to behavior.",
  ],
  facts: [
    { k: "degree", v: "B.Tech Automation & Robotics" },
    { k: "cgpa", v: "7.25 / 10" },
    { k: "base", v: "Thiruvananthapuram, IN" },
    { k: "status", v: "Open to relocate · worldwide" },
  ],
}

export const stats = [
  { value: 3, suffix: "", label: "Internships — incl. ISRO" },
  { value: 6, suffix: "", label: "Robots & systems shipped" },
  { value: 1, suffix: "", label: "IEEE publication" },
  { value: 7, suffix: "", label: "Joints on my snake robot" },
]

export const skills = [
  { group: "Robotics & ROS", items: ["ROS 2 (Humble)", "Gazebo", "URDF", "ros2_control", "Nav2"] },
  { group: "Programming", items: ["Python", "Embedded C / C++", "MATLAB"] },
  { group: "Computer Vision & AI", items: ["OpenCV", "TFLite", "YOLOv8", "Edge Impulse"] },
  { group: "Embedded & Hardware", items: ["ESP32", "Arduino", "PIC16F877A", "Raspberry Pi", "Serial bus servos", "Sensor integration"] },
  { group: "Communication", items: ["I2C", "UART", "SPI", "Serial bus", "TCP/IP"] },
  { group: "CAD & Simulation", items: ["Fusion 360", "SolidWorks", "FEA"] },
  { group: "Tools", items: ["Git & GitHub", "Linux / Ubuntu", "VS Code", "Proteus"] },
  { group: "Coursework", items: ["PLC Programming", "Control Systems", "Kinematics"] },
]

/* Featured projects. `featured: true` → large card with media gallery.
   `media` entries: { type: "img" | "video", src, label }. First is default. */
export const projects = [
  {
    id: "PRJ-01",
    title: "PAAMB — Bioinspired Robotic Snake",
    subtitle: "Pipeline surveillance · Final year project",
    blurb:
      "A 7-joint snake robot for pipeline inspection, built end-to-end: Fusion 360 mechanical design, PETG 3D printing, FEA validation (FoS > 2.6), ESP32 firmware with serpenoid-curve gaits — lateral undulation, sidewinding, concertina — sensor telemetry, ESP32-CAM streaming, and a Flask dashboard running live TFLite/YOLOv8 defect detection.",
    stack: ["ESP32", "Fusion 360", "FEA", "YOLOv8", "TFLite", "Flask", "PETG"],
    metric: "mAP@50 83% · FoS > 2.6 · 3 gaits",
    featured: true,
    code: "https://github.com/GauthamCodes/PAAMB-Bioinspired-Robotic-Snake-for-Pipeline-Surveillance",
    media: [
      { type: "video", src: "./media/paamb/serpentine-motion.mp4", poster: "./media/paamb/final-assembly.jpeg", label: "gait demo" },
      { type: "img", src: "./media/paamb/final-assembly.jpeg", label: "hardware" },
      { type: "img", src: "./media/paamb/dashboard-defect.jpeg", label: "dashboard" },
      { type: "img", src: "./media/paamb/fea-analysis.jpeg", label: "fea" },
    ],
  },
  {
    id: "PRJ-02",
    title: "Coco Robot — Full ROS 2 Simulation",
    subtitle: "Basis of my IEEE paper",
    blurb:
      "4-wheel differential drive + 3-DOF arm with gripper, built from scratch in ROS 2 Humble + Gazebo Classic. Authored the complete URDF from CAD-derived meshes and integrated ros2_control end-to-end — the platform my IEEE ICRM 2025 paper is built on.",
    stack: ["ROS 2 Humble", "Gazebo", "URDF", "ros2_control"],
    metric: "Published · IEEE ICRM 2025",
    featured: true,
    code: "https://github.com/GauthamCodes/coco-robot-ros2",
    media: [
      { type: "img", src: "./media/coco/gazebo-ramp.png", label: "gazebo world" },
      { type: "img", src: "./media/coco/teleop-terminal.png", label: "teleop" },
    ],
  },
  {
    id: "PRJ-03",
    title: "LeRobot 6-DOF Arm — Teach & Replay",
    subtitle: "Physical hardware",
    blurb:
      "3D-printed arm driven by Feetech ST3215 serial-bus servos. Multithreaded Python control — 3 threads at 50 Hz — for kinesthetic teach-and-replay. Diagnosed and fixed low-level serial-bus communication faults.",
    stack: ["Python", "ST3215 servos", "Multithreading", "Serial bus"],
    metric: "3 threads · 50 Hz",
    featured: false,
    code: "https://github.com/GauthamCodes/LeRobot-ST3215-Controller",
    media: [{ type: "img", src: "./media/lerobot/teach-replay.jpeg", label: "teach mode" }],
  },
  {
    id: "PRJ-04",
    title: "UAV Strategic Deconfliction",
    subtitle: "Shared-airspace safety",
    blurb:
      "Answers “is my drone mission safe to fly?” in continuous time with exact closed-form CPA math — no time-step sampling, no missed near-misses. Streamlit 3D dashboard, FastAPI REST API, and CLI, plus a conflict resolver that suggests minimal departure delays.",
    stack: ["Python", "CPA math", "Streamlit", "FastAPI"],
    metric: "Exact 4-D conflict detection",
    featured: false,
    code: "https://github.com/GauthamCodes/UAV-Strategic-Deconfliction-in-Shared-Airspace-",
    media: [{ type: "img", src: "./media/uav/dashboard-3d.png", label: "3d airspace" }],
  },
  {
    id: "PRJ-05",
    title: "TurtleBot3 Red Ball Tracker",
    subtitle: "Visual servoing",
    blurb:
      "ROS 2 vision node using OpenCV HSV masking for real-time detection and closed-loop visual servoing — search, detect, and Nav2-navigate to the target in Gazebo.",
    stack: ["ROS 2", "OpenCV", "Nav2", "Gazebo"],
    metric: "Closed-loop servoing",
    featured: false,
    code: "https://github.com/GauthamCodes/red_ball_nav",
    media: [{ type: "img", src: "./media/turtlebot/red-ball-nav.png", label: "detection" }],
  },
  {
    id: "PRJ-06",
    title: "AI Accounts Payable Agent",
    subtitle: "Multi-agent systems",
    blurb:
      "Autonomous multi-agent pipeline — LangGraph + GPT-4o, supervisor/worker pattern, 6 agents, a 3-gate safety system, and a FastAPI REST endpoint. 7/7 pytest passing.",
    stack: ["LangGraph", "GPT-4o", "FastAPI", "pytest"],
    metric: "6 agents · 7/7 tests green",
    featured: false,
    code: "https://github.com/GauthamCodes/ai-ap-employee",
    media: [],
  },
]

/* Vertical timeline. Newest first. */
export const timeline = [
  {
    when: "JUL–AUG 2025",
    role: "Summer Intern — Mission Planning & Operations",
    org: "ISRO · U R Rao Satellite Centre (URSC)",
    detail:
      "Built a multi-robot A* pathfinding simulator in Python with BFS, Dijkstra, dynamic obstacle avoidance, multi-agent coordination, and CSV performance logging.",
    tags: ["Python", "A*", "Dijkstra", "Multi-agent"],
    kind: "work",
  },
  {
    when: "APR–MAY 2025",
    role: "Robotics Simulation Intern",
    org: "Hut Labs",
    detail:
      "Built a full ROS 2 + Gazebo simulation platform for a differential-drive robot with a 2-link manipulator — published as an IEEE conference paper.",
    tags: ["ROS 2", "Gazebo", "URDF", "IEEE"],
    kind: "work",
  },
  {
    when: "JAN–FEB 2025",
    role: "Embedded Systems Intern",
    org: "Evolve Robotics LLP · Kozhikode",
    detail:
      "Developed firmware for Arduino and PIC microcontrollers; interfaced ultrasonic, IR, IMU, and Bluetooth sensors; debugged circuits in Proteus.",
    tags: ["Arduino", "PIC", "Sensors", "Proteus"],
    kind: "work",
  },
  {
    when: "2022–2026",
    role: "B.Tech, Automation & Robotics Engineering",
    org: "Amrita Vishwa Vidyapeetham",
    detail:
      "CGPA 7.25/10. Coursework across control systems, kinematics, and PLC programming.",
    tags: ["Control Systems", "Kinematics", "PLC"],
    kind: "education",
  },
]

export const publication = {
  title:
    "Design and Implementation of the Platform for Testing a Differential Drive Robot Using ROS2",
  venue: "IEEE ICRM 2025",
  affiliation: "Amrita Vishwa Vidyapeetham",
  indexed: ["IEEE Xplore", "Scopus"],
  summary:
    "A complete ROS 2 + Gazebo test platform for a differential-drive robot with a 2-link manipulator — full URDF authored from CAD-derived meshes, ros2_control integration, and validated navigation and manipulation in simulation.",
  docId: "11349105",
  url: profile.ieee,
}
