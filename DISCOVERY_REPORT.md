# DISCOVERY_REPORT.md — media inventory + spec mapping

> Session: discovery & planning only (no application code written). Per PORTFOLIO_SPEC.md §8 preamble.
> Date: 2026-07-12 · Prepared for Gautham's review before Phase 0.

**Executive summary.** 173 media files (167 MB) found across `media/` (raw originals, gitignored) and `public/media/` (9 curated copies used by the old site). Every project and archive entry in the spec has at least one usable real image — **no section is media-blocked except the preferred Gazebo-Harmonic hero loop and a Coco post-port capture**. All 16 videos are MP4 with audio tracks (R15 requires WebM/VP9, muted); one exceeds the 8 MB build-failure line. The media **directly confirms R1** (dashboard shows `FOMO · TFLITE`) and **confirms Coco's Classic era** (EOL banner visible). The solar-robot `[GAUTHAM]` marker is **resolved: a physical prototype exists**. Three new fact-check flags surfaced (PLA-vs-ABS on the bionic hand, "Heatmap: None" on the ISRO screenshot, workshop photos contain minors' faces). ffmpeg/ImageMagick are not installed yet — required before Phase 3.

---

## 1. Media inventory
**Totals:** 173 files · 167.2 MB · 157 images · 16 videos. Tools: Pillow (image dims), OpenCV (video dims/duration), byte-scan heuristic (audio track). `identify`/`ffprobe` are not installed on this machine — see §5.


### `media/` (2 files)

| File | Type | Dimensions | Size | Duration | Flags |
|---|---|---|---|---|---|
| Amritapuri Campus Logo Full png 2023.png | image/PNG | 3190x1464 | 219 KB | — | — |
| Gautham.jpg | image/JPEG | 463x609 | 39 KB | — | LOW-RES (long edge 609px < 1000) |

### `media/A joyRobot — Interactive Moving and Talking Robot/` (7 files)

| File | Type | Dimensions | Size | Duration | Flags |
|---|---|---|---|---|---|
| pic 2.jpeg | image/JPEG | 1200x1600 | 152 KB | — | — |
| pic 3.jpeg | image/JPEG | 1200x1600 | 172 KB | — | — |
| pic 4.jpeg | image/JPEG | 1200x1600 | 159 KB | — | — |
| pic 5.jpeg | image/JPEG | 1200x1600 | 164 KB | — | — |
| pic 6.jpeg | image/JPEG | 1600x1200 | 176 KB | — | — |
| pic 7.jpeg | image/JPEG | 1600x1200 | 161 KB | — | — |
| pic q.jpeg | image/JPEG | 1600x900 | 93 KB | — | — |

### `media/Arduino Hands-On Workshop/` (54 files)

| File | Type | Dimensions | Size | Duration | Flags |
|---|---|---|---|---|---|
| WhatsApp Image 2024-12-03 at 17.42.38_d785b9fd.jpg | image/JPEG | 4160x3120 | 981 KB | — | — |
| WhatsApp Image 2024-12-03 at 17.42.39_2adee838.jpg | image/JPEG | 3024x4032 | 692 KB | — | — |
| WhatsApp Image 2024-12-03 at 17.42.40_2a373388.jpg | image/JPEG | 4032x3024 | 856 KB | — | — |
| WhatsApp Image 2024-12-03 at 17.42.40_d15b4200.jpg | image/JPEG | 3024x4032 | 769 KB | — | — |
| WhatsApp Image 2024-12-03 at 17.42.41_4250b1f6.jpg | image/JPEG | 4160x3120 | 943 KB | — | — |
| WhatsApp Image 2024-12-03 at 17.42.42_15ba085d.jpg | image/JPEG | 3520x1980 | 529 KB | — | — |
| WhatsApp Image 2024-12-03 at 17.42.42_a48d7bc8.jpg | image/JPEG | 4160x3120 | 1.04 MB | — | — |
| WhatsApp Image 2024-12-04 at 22.49.56_7b7f8c5f.jpg | image/JPEG | 4160x3120 | 1.01 MB | — | — |
| WhatsApp Image 2024-12-04 at 23.58.11_22bd53cf.jpg | image/JPEG | 4032x3024 | 981 KB | — | — |
| WhatsApp Image 2024-12-05 at 12.09.25_e8bbae76.jpg | image/JPEG | 4032x3024 | 1.44 MB | — | — |
| WhatsApp Image 2024-12-06 at 00.35.47_6dcca366.jpg | image/JPEG | 4032x3024 | 1.68 MB | — | — |
| WhatsApp Image 2024-12-06 at 00.37.18_25394a73.jpg | image/JPEG | 3120x4160 | 960 KB | — | — |
| WhatsApp Image 2024-12-06 at 00.37.21_0e996c3b.jpg | image/JPEG | 3120x4160 | 971 KB | — | — |
| WhatsApp Image 2024-12-06 at 00.38.17_5e43ea5a.jpg | image/JPEG | 4160x3120 | 979 KB | — | — |
| poster 2.png | image/PNG | 2000x1414 | 1.90 MB | — | — |
| poster.jpg | image/JPEG | 904x1280 | 202 KB | — | — |
| vlcsnap-2024-12-04-07h27m38s958.png | image/PNG | 1920x1080 | 1.87 MB | — | — |
| vlcsnap-2024-12-04-07h30m31s062.png | image/PNG | 848x474 | 543 KB | — | LOW-RES (long edge 848px < 1000) |
| vlcsnap-2024-12-04-15h21m52s649.png | image/PNG | 1920x1080 | 2.48 MB | — | — |
| vlcsnap-2024-12-04-15h28m17s774.png | image/PNG | 1920x1080 | 1.76 MB | — | — |
| vlcsnap-2024-12-04-15h29m06s505.png | image/PNG | 1080x1920 | 2.16 MB | — | — |
| vlcsnap-2024-12-04-15h36m42s557.png | image/PNG | 1920x1080 | 2.14 MB | — | — |
| vlcsnap-2024-12-04-15h37m09s408.png | image/PNG | 1080x1920 | 1.49 MB | — | — |
| vlcsnap-2024-12-04-15h37m43s054.png | image/PNG | 1920x1080 | 1.69 MB | — | — |
| vlcsnap-2024-12-04-15h40m36s486.png | image/PNG | 1920x1080 | 1.77 MB | — | — |
| vlcsnap-2024-12-04-15h42m19s883.png | image/PNG | 1920x1080 | 1.59 MB | — | — |
| vlcsnap-2024-12-04-15h43m31s702.png | image/PNG | 1920x1080 | 2.02 MB | — | — |
| vlcsnap-2024-12-04-15h44m00s133.png | image/PNG | 1920x1080 | 1.72 MB | — | — |
| vlcsnap-2024-12-04-15h44m25s041.png | image/PNG | 1080x1920 | 1.48 MB | — | — |
| vlcsnap-2024-12-04-15h45m53s867.png | image/PNG | 1920x1080 | 1.66 MB | — | — |
| vlcsnap-2024-12-04-15h46m39s318.png | image/PNG | 1080x1920 | 2.06 MB | — | — |
| vlcsnap-2024-12-04-15h47m43s057.png | image/PNG | 1080x1920 | 1.62 MB | — | — |
| vlcsnap-2024-12-04-15h47m59s702.png | image/PNG | 1920x1080 | 1.99 MB | — | — |
| vlcsnap-2024-12-04-15h50m51s962.png | image/PNG | 1920x1080 | 2.15 MB | — | — |
| vlcsnap-2024-12-04-15h52m17s706.png | image/PNG | 1920x1080 | 1.89 MB | — | — |
| vlcsnap-2024-12-04-15h52m35s034.png | image/PNG | 1920x1080 | 1.89 MB | — | — |
| vlcsnap-2024-12-04-15h59m04s865.png | image/PNG | 1080x1920 | 2.38 MB | — | — |
| vlcsnap-2024-12-04-15h59m11s692.png | image/PNG | 1080x1920 | 1.86 MB | — | — |
| vlcsnap-2024-12-04-15h59m29s913.png | image/PNG | 1920x1080 | 1.89 MB | — | — |
| vlcsnap-2024-12-04-16h01m11s881.png | image/PNG | 1920x1080 | 2.35 MB | — | — |
| vlcsnap-2024-12-04-16h34m10s752.png | image/PNG | 1920x1080 | 2.42 MB | — | — |
| vlcsnap-2024-12-04-16h34m59s894.png | image/PNG | 1920x1080 | 2.06 MB | — | — |
| vlcsnap-2024-12-04-16h35m24s369.png | image/PNG | 1920x1080 | 1.93 MB | — | — |
| vlcsnap-2024-12-04-16h36m07s927.png | image/PNG | 1920x1080 | 2.00 MB | — | — |
| vlcsnap-2024-12-04-16h36m29s561.png | image/PNG | 1920x1080 | 2.34 MB | — | — |
| vlcsnap-2024-12-04-16h39m33s430.png | image/PNG | 1920x1080 | 2.32 MB | — | — |
| vlcsnap-2024-12-04-16h43m02s775.png | image/PNG | 1920x1080 | 2.29 MB | — | — |
| vlcsnap-2024-12-04-16h44m22s727.png | image/PNG | 1920x1080 | 1.50 MB | — | — |
| vlcsnap-2024-12-04-16h45m01s620.png | image/PNG | 1920x1080 | 2.25 MB | — | — |
| vlcsnap-2024-12-04-16h45m14s336.png | image/PNG | 1920x1080 | 2.27 MB | — | — |
| vlcsnap-2024-12-04-16h45m44s938.png | image/PNG | 1920x1080 | 2.31 MB | — | — |
| vlcsnap-2024-12-04-16h46m53s420.png | image/PNG | 1920x1080 | 1.99 MB | — | — |
| vlcsnap-2024-12-04-16h47m29s982.png | image/PNG | 1920x1080 | 1.94 MB | — | — |
| vlcsnap-2024-12-04-16h49m24s536.png | image/PNG | 1920x1080 | 2.26 MB | — | — |

### `media/coco robot/` (4 files)

| File | Type | Dimensions | Size | Duration | Flags |
|---|---|---|---|---|---|
| ramp.png | image/PNG | 1920x1080 | 197 KB | — | — |
| ramp_with_robot.png | image/PNG | 1920x1080 | 168 KB | — | — |
| robot_arm_control.png | image/PNG | 1846x1056 | 214 KB | — | — |
| robot_control.png | image/PNG | 1853x1034 | 148 KB | — | — |

### `media/college fest/` (10 files)

| File | Type | Dimensions | Size | Duration | Flags |
|---|---|---|---|---|---|
| 1.jpeg | image/JPEG | 900x1600 | 69 KB | — | — |
| 2.jpeg | image/JPEG | 1600x900 | 220 KB | — | — |
| 4.jpeg | image/JPEG | 900x1600 | 172 KB | — | — |
| 5.jpeg | image/JPEG | 1200x1600 | 203 KB | — | — |
| bracelet buisness 1.jpeg | image/JPEG | 1600x1200 | 383 KB | — | — |
| bracelet buisness 4.jpeg | image/JPEG | 1280x960 | 156 KB | — | — |
| brizzlet bracelet buisness 2.jpeg | image/JPEG | 1600x1200 | 258 KB | — | — |
| buisness 3.jpeg | image/JPEG | 1600x1200 | 221 KB | — | — |
| fest vid.mp4 | video/mp4 | 848x478 | 4.41 MB | 17.5s | HAS AUDIO TRACK (R15: must strip); OVER 3MB (R15: must compress); MP4 (R15: must convert to WebM/VP9) |
| vidyut logo.png | image/PNG | 415x481 | 15 KB | — | LOW-RES (long edge 481px < 1000) |

### `media/evolve robotics internship/` (13 files)

| File | Type | Dimensions | Size | Duration | Flags |
|---|---|---|---|---|---|
| WhatsApp Image 2025-02-13 at 23.17.39_67323b6f.jpg | image/JPEG | 960x1280 | 116 KB | — | — |
| WhatsApp Image 2025-03-22 at 10.50.58_e56712b4.jpg | image/JPEG | 1280x960 | 124 KB | — | — |
| WhatsApp Image 2025-03-22 at 10.51.28_e4fd53bf.jpg | image/JPEG | 1280x960 | 117 KB | — | — |
| WhatsApp Image 2025-03-22 at 10.51.30_4c896a04.jpg | image/JPEG | 1280x960 | 132 KB | — | — |
| WhatsApp Image 2025-03-22 at 10.51.49_6ab1dee3.jpg | image/JPEG | 1280x960 | 152 KB | — | — |
| WhatsApp Image 2025-03-22 at 10.51.49_ab80a9c2.jpg | image/JPEG | 960x1280 | 116 KB | — | — |
| WhatsApp Image 2025-03-22 at 10.51.51_96511e4f.jpg | image/JPEG | 1280x889 | 305 KB | — | — |
| WhatsApp Image 2025-03-22 at 10.52.01_2740528a.jpg | image/JPEG | 680x493 | 117 KB | — | LOW-RES (long edge 680px < 1000) |
| WhatsApp Image 2025-03-22 at 10.52.04_2106dfcb.jpg | image/JPEG | 1280x960 | 90 KB | — | — |
| WhatsApp Image 2025-03-22 at 10.52.11_20de9f85.jpg | image/JPEG | 960x1280 | 133 KB | — | — |
| WhatsApp Image 2025-03-22 at 10.52.26_2537d5f3.jpg | image/JPEG | 960x1280 | 183 KB | — | — |
| WhatsApp Image 2025-03-22 at 10.52.26_5edb0659.jpg | image/JPEG | 1280x960 | 243 KB | — | — |
| kozhikode-district-map.jpg | image/JPEG | 800x867 | 345 KB | — | LOW-RES (long edge 867px < 1000) |

### `media/Gesture-Controlled Bionic Hand  Bionic Arm/` (12 files)

| File | Type | Dimensions | Size | Duration | Flags |
|---|---|---|---|---|---|
| completed pic 1.jpeg | image/JPEG | 900x1600 | 76 KB | — | — |
| completed pic 2.jpeg | image/JPEG | 900x1600 | 86 KB | — | — |
| design pic 1.jpeg | image/JPEG | 1280x795 | 118 KB | — | — |
| design pic 2.jpeg | image/JPEG | 1280x781 | 129 KB | — | — |
| design pic 3.jpeg | image/JPEG | 465x270 | 20 KB | — | LOW-RES (long edge 465px < 1000) |
| pic 1.jpeg | image/JPEG | 720x1280 | 84 KB | — | — |
| pic 3.jpeg | image/JPEG | 739x1600 | 104 KB | — | — |
| pic 4.jpeg | image/JPEG | 899x1599 | 76 KB | — | — |
| pic 5.jpeg | image/JPEG | 899x1599 | 100 KB | — | — |
| pic2.jpeg | image/JPEG | 720x1280 | 87 KB | — | — |
| testing video 1.mp4 | video/mp4 | 478x850 | 4.49 MB | 21.1s | HAS AUDIO TRACK (R15: must strip); OVER 3MB (R15: must compress); MP4 (R15: must convert to WebM/VP9) |
| video 1.mp4 | video/mp4 | 478x850 | 3.16 MB | 19.3s | HAS AUDIO TRACK (R15: must strip); OVER 3MB (R15: must compress); MP4 (R15: must convert to WebM/VP9) |

### `media/ISRO project/` (4 files)

| File | Type | Dimensions | Size | Duration | Flags |
|---|---|---|---|---|---|
| heatmap pic output.jpeg | image/JPEG | 720x770 | 178 KB | — | LOW-RES (long edge 770px < 1000) |
| isro pic 1.jpeg | image/JPEG | 1280x722 | 213 KB | — | — |
| isro pic 2.jpeg | image/JPEG | 1600x900 | 183 KB | — | — |
| output vid.mp4 | video/mp4 | 880x960 | 5.29 MB | 48.9s | HAS AUDIO TRACK (R15: must strip); OVER 3MB (R15: must compress); MP4 (R15: must convert to WebM/VP9) |

### `media/LErobot/` (6 files)

| File | Type | Dimensions | Size | Duration | Flags |
|---|---|---|---|---|---|
| Daisy_chained_manipulator_with_STM3215_SERVO.jpeg | image/JPEG | 1280x960 | 91 KB | — | — |
| Leroy_robot_arm.jpeg | image/JPEG | 1600x1200 | 140 KB | — | — |
| Waveshare_Serial_Bus_Servo_Driver_Board.jpeg | image/JPEG | 1280x960 | 87 KB | — | — |
| circuit connection for servos.jpg | image/JPEG | 992x1403 | 249 KB | — | — |
| circuit connection for servos.png | image/PNG | 992x1403 | 563 KB | — | — |
| connected_and_controlled_by_python.jpeg | image/JPEG | 1600x1200 | 140 KB | — | — |

### `media/miscellaneous college activities/` (7 files)

| File | Type | Dimensions | Size | Duration | Flags |
|---|---|---|---|---|---|
| iot basic project.jpeg | image/UNREADABLE | — | 0 KB | — | unreadable: cannot identify image file 'media\\miscellaneous college activities\\iot basic project.jpeg' |
| iot basic.jpeg | image/JPEG | 720x1280 | 101 KB | — | — |
| manufacturing lab .jpeg | image/JPEG | 864x1152 | 122 KB | — | — |
| plc 2.jpeg | image/JPEG | 1600x1200 | 184 KB | — | — |
| plc 3.jpeg | image/JPEG | 1600x1200 | 214 KB | — | — |
| plc 4.jpeg | image/JPEG | 1600x1200 | 186 KB | — | — |
| plc.jpeg | image/JPEG | 1600x1200 | 184 KB | — | — |

### `media/Raspberry Pi Four-Wheel Rover/` (4 files)

| File | Type | Dimensions | Size | Duration | Flags |
|---|---|---|---|---|---|
| pic 1.jpeg | image/JPEG | 1600x1200 | 274 KB | — | — |
| pic 2.jpeg | image/JPEG | 1600x1200 | 209 KB | — | — |
| pic 3.jpeg | image/JPEG | 1600x1200 | 229 KB | — | — |
| video.mp4 | video/mp4 | 848x478 | 13.20 MB | 71.0s | HAS AUDIO TRACK (R15: must strip); OVER 8MB (R15: build failure); MP4 (R15: must convert to WebM/VP9) |

### `media/snake robot/` (31 files)

| File | Type | Dimensions | Size | Duration | Flags |
|---|---|---|---|---|---|
| 01-robot-assembly.jpeg | image/JPEG | 1600x1200 | 228 KB | — | — |
| 01-robot-demo.mp4 | video/mp4 | 848x478 | 1023 KB | 5.2s | HAS AUDIO TRACK (R15: must strip); MP4 (R15: must convert to WebM/VP9) |
| 02-dashboard-no-defects.jpeg | image/JPEG | 1599x899 | 122 KB | — | — |
| 02-gait-demonstration.mp4 | video/mp4 | 848x478 | 1.61 MB | 8.3s | HAS AUDIO TRACK (R15: must strip); MP4 (R15: must convert to WebM/VP9) |
| 03-dashboard-defect-detected.jpeg | image/JPEG | 1600x748 | 175 KB | — | — |
| 03-snake-gait-motion.mp4 | video/mp4 | 848x478 | 5.37 MB | 33.0s | HAS AUDIO TRACK (R15: must strip); OVER 3MB (R15: must compress); MP4 (R15: must convert to WebM/VP9) |
| 04-serpentine-motion.mp4 | video/mp4 | 848x478 | 951 KB | 4.6s | HAS AUDIO TRACK (R15: must strip); MP4 (R15: must convert to WebM/VP9) |
| 04-servo-assembly-horizontal.jpeg | image/JPEG | 1600x823 | 336 KB | — | — |
| 05-rectilinear-gait.mp4 | video/mp4 | 848x478 | 2.03 MB | 8.9s | HAS AUDIO TRACK (R15: must strip); MP4 (R15: must convert to WebM/VP9) |
| 05-structural-fea-analysis.jpeg | image/JPEG | 1600x702 | 221 KB | — | — |
| 06-servo-assembly-detail.jpeg | image/JPEG | 1600x715 | 353 KB | — | — |
| 08-dashboard-edge-defect.jpeg | image/JPEG | 1600x744 | 111 KB | — | — |
| 08-motion-control.mp4 | video/mp4 | 474x850 | 2.26 MB | 11.3s | HAS AUDIO TRACK (R15: must strip); MP4 (R15: must convert to WebM/VP9) |
| 09-robot-assembled.jpeg | image/JPEG | 1600x733 | 118 KB | — | — |
| 10-live-stream-capture.mp4 | video/mp4 | 848x478 | 1.76 MB | 7.7s | HAS AUDIO TRACK (R15: must strip); MP4 (R15: must convert to WebM/VP9) |
| 11-dashboard-mobile-control.jpeg | image/JPEG | 1600x717 | 48 KB | — | — |
| 11-forward-movement.mp4 | video/mp4 | 478x850 | 5.90 MB | 24.3s | HAS AUDIO TRACK (R15: must strip); OVER 3MB (R15: must compress); MP4 (R15: must convert to WebM/VP9) |
| 12-robot-assembly-lab.jpeg | image/JPEG | 1600x900 | 177 KB | — | — |
| 12-turn-sequence.mp4 | video/mp4 | 478x850 | 2.23 MB | 9.1s | HAS AUDIO TRACK (R15: must strip); MP4 (R15: must convert to WebM/VP9) |
| 14-dashboard-sensor-data[DUPLICATE].jpeg | image/JPEG | 1056x592 | 73 KB | — | — |
| 15-robot-with-servos.jpeg | image/JPEG | 1600x1200 | 172 KB | — | — |
| 16-dashboard-active-control.jpeg | image/JPEG | 1600x701 | 277 KB | — | — |
| 17-robot-testing-environment.jpeg | image/JPEG | 1600x711 | 194 KB | — | — |
| 19-motor-control-interface.jpeg | image/JPEG | 1600x750 | 135 KB | — | — |
| 20-robot-in-lab.jpeg | image/JPEG | 1600x765 | 108 KB | — | — |
| 22-robot-chassis-assembly.jpeg | image/JPEG | 1600x900 | 125 KB | — | — |
| 23-robot-joint-detail.jpeg | image/JPEG | 1600x1198 | 188 KB | — | — |
| 25-lab-setup-complete.jpeg | image/JPEG | 1600x900 | 141 KB | — | — |
| 27-assembly-progress.jpeg | image/JPEG | 1600x900 | 127 KB | — | — |
| 28-final-assembly.jpeg | image/JPEG | 1600x1200 | 210 KB | — | — |
| prototype concept - added wheels.mp4 | video/mp4 | 724x470 | 5.81 MB | 52.4s | HAS AUDIO TRACK (R15: must strip); OVER 3MB (R15: must compress); MP4 (R15: must convert to WebM/VP9) |

### `media/Solar Panel Cleaning Robot/` (6 files)

| File | Type | Dimensions | Size | Duration | Flags |
|---|---|---|---|---|---|
| original concept design 1.jpeg | image/JPEG | 408x303 | 23 KB | — | LOW-RES (long edge 408px < 1000) |
| original concept design 2.jpeg | image/JPEG | 583x380 | 29 KB | — | LOW-RES (long edge 583px < 1000) |
| pic 2.jpeg | image/JPEG | 720x1280 | 98 KB | — | — |
| pic 3.jpeg | image/JPEG | 720x1280 | 119 KB | — | — |
| pic 4.jpeg | image/JPEG | 784x1280 | 124 KB | — | — |
| prototype pic 1.jpeg | image/JPEG | 1280x720 | 102 KB | — | — |

### `media/Sound-Sensing Line-Following Rover/` (3 files)

| File | Type | Dimensions | Size | Duration | Flags |
|---|---|---|---|---|---|
| 3.jpeg | image/JPEG | 1600x1200 | 214 KB | — | — |
| WhatsApp Image 2026-07-12 at 1.07.49 AM.jpeg | image/JPEG | 1600x1200 | 215 KB | — | — |
| WhatsApp Image 2026-07-12 at 1.07.50 AM.jpeg | image/JPEG | 1600x1200 | 201 KB | — | — |

### `media/turtlebot open cv/` (1 files)

| File | Type | Dimensions | Size | Duration | Flags |
|---|---|---|---|---|---|
| gazebo_world.png | image/PNG | 1920x1080 | 366 KB | — | — |

### `public/media/coco/` (2 files)

| File | Type | Dimensions | Size | Duration | Flags |
|---|---|---|---|---|---|
| gazebo-ramp.png | image/PNG | 1920x1080 | 168 KB | — | — |
| teleop-terminal.png | image/PNG | 1846x1056 | 214 KB | — | — |

### `public/media/lerobot/` (1 files)

| File | Type | Dimensions | Size | Duration | Flags |
|---|---|---|---|---|---|
| teach-replay.jpeg | image/JPEG | 1600x1200 | 140 KB | — | — |

### `public/media/paamb/` (4 files)

| File | Type | Dimensions | Size | Duration | Flags |
|---|---|---|---|---|---|
| dashboard-defect.jpeg | image/JPEG | 1600x748 | 175 KB | — | — |
| fea-analysis.jpeg | image/JPEG | 1600x702 | 221 KB | — | — |
| final-assembly.jpeg | image/JPEG | 1600x1200 | 210 KB | — | — |
| serpentine-motion.mp4 | video/mp4 | 848x478 | 951 KB | 4.6s | HAS AUDIO TRACK (R15: must strip); MP4 (R15: must convert to WebM/VP9) |

### `public/media/turtlebot/` (1 files)

| File | Type | Dimensions | Size | Duration | Flags |
|---|---|---|---|---|---|
| red-ball-nav.png | image/PNG | 1920x1080 | 366 KB | — | — |

### `public/media/uav/` (1 files)

| File | Type | Dimensions | Size | Duration | Flags |
|---|---|---|---|---|---|
| dashboard-3d.png | image/PNG | 1919x885 | 194 KB | — | — |
### 1b. Budget violations summary (R15/R16)

| Violation | Files | Action |
|---|---|---|
| **>8 MB — build failure** | `media/Raspberry Pi Four-Wheel Rover/video.mp4` (13.2 MB, 71 s) | Trim to a 6–10 s highlight + VP9 → will land well under 3 MB |
| **>3 MB — must compress** | `ISRO project/output vid.mp4` (5.3 MB, 49 s) · `snake robot/11-forward-movement.mp4` (5.9 MB) · `snake robot/03-snake-gait-motion.mp4` (5.4 MB) · `snake robot/prototype concept - added wheels.mp4` (5.8 MB) · `Gesture-Controlled Bionic Hand/testing video 1.mp4` (4.5 MB) · `Gesture-Controlled Bionic Hand/video 1.mp4` (3.2 MB) · `college fest/fest vid.mp4` (4.4 MB, excluded content anyway) | Trim + VP9 re-encode (§4 commands) |
| **Audio track present** | **All 16 MP4s** | `-an` strips audio during VP9 re-encode |
| **MP4 container** | All 16 videos | R15 requires WebM/VP9 — full re-encode pass |
| **Low-res images (<1000 px long edge)** | `Gautham.jpg` (463×609) · `ISRO project/heatmap pic output.jpeg` (720×770) · `Solar .../original concept design 1.jpeg` (408×303) · `original concept design 2.jpeg` (583×380) · `Bionic .../design pic 3.jpeg` (465×270) · `evolve .../10.52.01.jpg` (680×493) · `college fest/vidyut logo.png` (481px) · one workshop vlcsnap (848×474) | Acceptable at archive thumbnail size (max-height 180px per §5.9); flag only. `Gautham.jpg` is fine at About-photo scale; higher-res original preferred if it exists |
| **Corrupt/empty file** | `media/miscellaneous college activities/iot basic project.jpeg` (0 KB, unreadable) | Likely an un-synced OneDrive stub — right-click → "Always keep on this device", or re-copy the original |
| **Non-web formats** | None found (no HEIC/RAW) | — |

Videos already within the 3 MB raw budget (still need WebM conversion + audio strip): `04-serpentine-motion.mp4` (0.95 MB), `01-robot-demo.mp4` (1.0 MB), `02-gait-demonstration.mp4` (1.6 MB), `10-live-stream-capture.mp4` (1.8 MB), `05-rectilinear-gait.mp4` (2.0 MB), `12-turn-sequence.mp4` (2.2 MB), `08-motion-control.mp4` (2.3 MB).

---

## 2. Media → spec mapping

### 2a. MATCHED (spec slot → real file)

| Spec slot | File(s) | Notes |
|---|---|---|
| §5.1 hero loop — **fallback** (PAAMB gait) | `snake robot/04-serpentine-motion.mp4` | 4.6 s, 848×478, cleanest loop; re-encode to `hero.webm` + poster |
| §5.2/§5.3 PAAMB gait video | `snake robot/04-serpentine-motion.mp4` (primary), `02-gait-demonstration.mp4`, `05-rectilinear-gait.mp4` (alt gaits) | Spec §9 says "re-crop" serpentine |
| §5.3 PAAMB assembly photo | `snake robot/28-final-assembly.jpeg` | Clean tabletop shot of full 7-joint chain |
| §5.3 PAAMB dashboard **with real detection** | `snake robot/03-dashboard-defect-detected.jpeg` | Shows `DEFECT DETECTED (4)`, boxes w/ scores 0.54–0.70, **`FOMO · TFLITE` badge** |
| §5.3 PAAMB FEA screenshot | `snake robot/05-structural-fea-analysis.jpeg` | Fusion 360 static stress, min FoS 4.061 shown (spec copy says min FoS 2.66 — see §3 cross-check) |
| §5.2/§5.3 Coco — Classic-era screenshot (migration story) | `coco robot/ramp_with_robot.png` (world + robot), `robot_arm_control.png` (teleop + colcon terminals) | Both show the Gazebo **Classic EOL banner** — perfect for the "then Classic died" beat |
| §5.3 ISRO sim — simulator screenshot | `ISRO project/heatmap pic output.jpeg` | 30×30 Pygame grid, 3 robots, A*, dynamic obstacles — HUD matches spec facts. Caveat: HUD reads `Heatmap: None` (§3) |
| §5.3 ISRO sim — screen recording | `ISRO project/output vid.mp4` | 49 s → trim to 8–10 s loop |
| §5.2 LeRobot photo | `LErobot/Leroy_robot_arm.jpeg` | Hand-guided teach + live servo-feedback terminal in frame — the exact story |
| §5.2 UAV dashboard | `public/media/uav/dashboard-3d.png` (pulled from repo docs) | Static only; live Streamlit capture still preferred (§2b) |
| §5.2 TurtleBot detection/nav | `turtlebot open cv/gazebo_world.png` | Lidar fan + terminal showing `Red ball DETECTED` → `Navigation SUCCEEDED` |
| §5.9 archive 1 — line rover | `Sound-Sensing Line-Following Rover/3.jpeg` | Rover + ultrasonic pan mount, work-in-progress framing |
| §5.9 archive 2 — joyRobot | `A joyRobot .../pic q.jpeg` (primary) | Finished robot, MAX7219 eyes lit, phone-screen chest; `pic 2.jpeg` shows CAD-on-laptop context |
| §5.9 archive 3 — RPi rover | `Raspberry Pi Four-Wheel Rover/pic 1.jpeg` | Pi 4 + L298N + terminal output ("Turning Right / Moving Forward") visible on laptop — Python control evidenced in-frame |
| §5.9 archive 4 — solar robot | `Solar Panel Cleaning Robot/prototype pic 1.jpeg` | **Physical prototype confirmed** (see §3) |
| §5.9 archive 5 — bionic hand (FEATURED, 2 images) | `Gesture-Controlled Bionic Hand/completed pic 2.jpeg` + `design pic 1.jpeg` | Printed hand w/ servo rigging + Fusion 360 `Right_Hand v1` model. Spec's ideal pair is *glove + hand* — **no standalone glove still exists**; extract a frame from `testing video 1.mp4` (glove likely in frame) or substitute design pic |
| §5.9 archive 6 — workshop | `Arduino Hands-On Workshop/vlcsnap-2024-12-04-15h21m52s649.png` | 6-person **college team selfie at the school — no schoolchildren in frame**; safest option per the minors note. Teammates' consent still needed |
| §5.10 About photo (optional) | `Gautham.jpg` | Formal headshot, 463×609 |
| §9 PAAMB extra dashboards | `02-dashboard-no-defects.jpeg` (laptop photo, FOMO badge), `08-dashboard-edge-defect.jpeg`, `16-dashboard-active-control.jpeg`, `11-dashboard-mobile-control.jpeg` | Alternates/log-entry material |

### 2b. MISSING (spec slots with no corresponding file)

| Spec slot | What's needed | Blocking? |
|---|---|---|
| §5.1 hero — **preferred** coco-in-Harmonic loop, 6–10 s, GUI hidden | Gautham records post-port capture | No — PAAMB fallback is explicitly allowed |
| §9 Coco — Harmonic screenshot/video **post-port** | Same recording session as above | Phase 2 wants it for the migration story; Classic-era side exists |
| §9 Coco — rqt_graph screenshot (reference for Interaction B SVG) | `rqt_graph` export from the running system | Low — SVG can be drawn from the topic list in the repo, but the reference keeps it honest |
| §9 LeRobot — teach-and-replay **video** | "If it exists" per spec | No — photo suffices |
| §9 UAV — live Streamlit 3D capture | Screen recording of dashboard interaction | No — repo docs PNG works meanwhile |
| §9 TurtleBot — detection + nav **clip** | Screen recording | No — screenshot works |
| §5.2 AP Agent preview media | Nothing exists (no UI to photograph) | Compact page can use a small architecture diagram (allowed: "one accent per diagram") — needs nothing from Gautham if we draw it |
| §7 og.png 1200×630 | Generated in Phase 5 from tokens + one robot render | No |
| §5.9 workshop — setup/boards-only photo | None exists among 44 files (all show people; the LED/board close-up in the set is from **Evolve**, not the workshop) | Team selfie is the working alternative |

### 2c. ORPHANED (present, unreferenced by spec) — nothing discarded

| Folder / file | What it is | Proposed fit |
|---|---|---|
| `evolve robotics internship/` (13 files) | Firmware training shots: Arduino-clone + breadboard LED, sensor rigs, Kozhikode map | Spec has no Evolve section. Best fit: a future log entry ("first firmware internship") or nothing. **Do not add a section** — R3 says only spec-listed content |
| `miscellaneous college activities/` (7 files: PLC trainer, pneumatics bench, IoT exercise, manufacturing lab) | Coursework lab photos (Janatics pneumatics board is genuinely good) | Could illustrate the `PLC Programming / Control Systems` coursework line or a log entry; propose holding for log posts |
| `college fest/` (10 files incl. bracelet stall + fest video) | Vidyut fest + Brizzlet stall | **Spec explicitly excludes** (§5.9 exclusion note). Keep in raw archive only; the optional wry footnote stays OFF unless Gautham asks |
| `ISRO project/isro pic 1.jpeg` (URSC gate) + `isro pic 2.jpeg` (U R Rao memorial bust) | Facility-visit photos, no proprietary content visible | R4 letter says ISRO section shows *only the simulator* — recommend keeping both **off** the site; if Gautham wants one, the gate photo + R4 caption is the safer of the two, pending his call |
| `snake robot/` unpicked shots (~20 files: assembly series, chassis, servo details, lab shots) | Build-process record | PAAMB case-study body/log entries; `01-robot-assembly.jpeg` and `23-robot-joint-detail.jpeg` are the strongest spares |
| `snake robot/prototype concept - added wheels.mp4` | Early wheeled-prototype experiment (5.8 MB) | Genuine WHAT-BROKE material for the PAAMB case study ("first prototype had wheels") — worth asking Gautham for the story |
| `LErobot/` unpicked (5 files: driver board, daisy-chain, circuit diagrams ×2) | Wiring documentation | LeRobot compact page secondary image or log entry 4 |
| `coco robot/ramp.png`, `robot_control.png` | Empty world; drive-teleop variant | Case-study body spares |
| `Bionic Hand/` unpicked (design pics 2–3, pic 1 Cura slice, pic2, pic 3/4/5 print shots, `video 1.mp4`) | Print/build process | Featured archive entry gets 2 images max — spares feed a log entry if ever written |
| `A joyRobot .../` pics 3–7 | Build variants (santa-hat demo shot, etc.) | Spares |
| `Amritapuri Campus Logo ... .png`, `media/Gautham.jpg` | Logo asset; headshot | Logo: unused (don't ship third-party logo without need). Headshot: About §5.10 |
| `Portfolio.lnk` (repo root) | Windows shortcut file | Not media — should never be committed; add `*.lnk` to `.gitignore` |
| `public/media/*` (9 files) | Old site's curated copies | Superseded by the Phase 3 pipeline output; keep until cutover |

### 2d. Recommended hero/preview frame per system (§5.2 Interaction A panel)

| # | System | Recommended file | Why |
|---|---|---|---|
| 01 | PAAMB | `04-serpentine-motion.mp4` → webm (poster: `28-final-assembly.jpeg`) | Only system with true motion; the gait *is* the pitch. Poster doubles as static fallback |
| 02 | Coco | `ramp_with_robot.png` | Robot in context; EOL banner in-frame quietly sets up the migration hook. Replace with Harmonic capture when recorded |
| 03 | ISRO sim | trimmed `output vid.mp4` → webm (poster: heatmap screenshot) | Motion shows multi-robot negotiation better than a still; R4-safe (pure simulator) |
| 04 | LeRobot | `Leroy_robot_arm.jpeg` | Hand physically guiding the arm + live servo table on screen = teach-and-replay in one frame |
| 05 | UAV | `public/media/uav/dashboard-3d.png` | 3D conflict view with the red collision marker reads instantly |
| 06 | TurtleBot | `gazebo_world.png` | Lidar fan + success log line — detection and nav in one image |
| 07 | AP Agent | none (draw small pipeline diagram) | No visual exists; a 6-node supervisor/worker diagram in `--rule` gray + one `--signal` accent fits the design system |

---

## 3. Accuracy cross-check (media vs. spec facts)

**R1 — PAAMB model claim: CONFIRMED by media.**
`03-dashboard-defect-detected.jpeg` and `02-dashboard-no-defects.jpeg` both show the ML overlay badged **`FOMO · TFLITE`** with `runtime: tensorflow, grid: 12x12, cell: 8x8, threshold: 0.50` — that grid-cell output is FOMO's architecture, exactly as R1 states. Nothing in any screenshot says YOLOv8. The old site's "YOLOv8 defect model loaded — mAP@50 0.83" line (still live in the deployed v1 hero terminal) is precisely what R1 bans — it dies with the old site at cutover.
*Bonus detail:* the dashboard's gait buttons read `Snake Gait (forward) / Serpentine (sidewinding) / Rectilinear (concertina)` — slightly different labels than the spec's "lateral undulation, sidewinding, concertina." Worth one line from Gautham on which naming the case study should use. `[GAUTHAM: R1 framing]` still needs his wording for the "evaluated YOLOv8" sentence.

**R2 — Gazebo generations: Classic era CONFIRMED; Harmonic media MISSING.**
All four Coco screenshots show the banner *"This version of Gazebo reaches end-of-life in January 2025"* — that is Gazebo Classic, matching the spec's origin story. No Harmonic-era capture exists anywhere in the media. The migration story currently has a "before" but no "after" — Gautham must record the Harmonic side (also the preferred site hero).

**FEA number mismatch (new flag).** Spec §5.3 says "FEA validated (min FoS 2.66)". The FEA screenshot (`05-structural-fea-analysis.jpeg`) shows **Minimum Safety Factor = 4.061** for the analyzed load case. Possibly different parts/load cases (old site claimed "FoS > 2.6", consistent with a *worst-case across parts* of 2.66). `[GAUTHAM: confirm which number is the honest claim — 2.66 worst-case or 4.06 shown-part — and that the screenshot matches the claim used]`.

**Archive item 4 — solar robot: RESOLVED — physical prototype.**
`prototype pic 1.jpeg` / `pic 2.jpeg` show a real built machine: acrylic chassis, tracked rear drive + wheeled front axle, Arduino Uno, dual battery packs, water reservoir with silicone tube feed, and a bristle brush head. §5.9's copy should say prototype-built (honest framing: rough bench prototype, masking-tape stage). The `original concept design` images (low-res CAD-ish renders) can serve as a second visual if wanted, though archive entries get one image (bionic hand alone gets two).

**Bionic hand material: NEW FLAG — PLA vs ABS.**
Spec copy says `3D PRINT (ABS)`. The Cura screenshot (`pic 1.jpeg`) shows a forearm part sliced with a **Generic PLA** profile on an Ender-3 V2. Prints in the photos have PLA-typical finish. `[GAUTHAM: confirm ABS or PLA — the tech line must match reality]`. Semester/year confirmation for this entry also still open.

**ISRO media: R4 review.**
- The simulator screenshot and `output vid.mp4` are pure Pygame captures — R4-compliant, no proprietary content.
- **Flag:** the file named `heatmap pic output.jpeg` shows HUD text **`Heatmap: None`** — it's a path/exploration view, not the heatmap mode. If the site captions it "heatmap," that's a fact error. Either re-capture with heatmap toggled on, or caption it as the planner view. `[GAUTHAM: can you re-run the sim and capture heatmap mode?]`
- `isro pic 1.jpeg` (URSC gate) and `isro pic 2.jpeg` (U R Rao bust) are facility photos. R4's letter restricts the ISRO section to the simulator; recommend both stay off-site (they'd also read as tourist proof rather than engineering). Gautham's call if he wants the gate shot with the R4 caption.

**Workshop photos — minors present in nearly all.**
Of 44 files, the group/certificate photos and most vlcsnaps show identifiable schoolchildren. Publishing requires school/parent permission per the spec's own note. The **team selfie** (`vlcsnap-...15h21m52s649.png`, 6 college teammates, no students) is the safe recommendation and also evidences the "led a 6-person team" claim (R3b). No boards-only setup photo exists in the folder.

**`[GAUTHAM: ...]` marker status after this discovery:**

| Marker | Status |
|---|---|
| §5.9 solar robot — prototype or concept? | ✅ **RESOLVED: physical prototype** (media) |
| §5.1 hero.webm | ◐ Fallback available (PAAMB gait); preferred Harmonic loop still on Gautham |
| §5.9 workshop photo permission | ◐ Team-selfie route avoids minors; teammates' consent to confirm |
| §2 R1 honest YOLOv8/FOMO framing (one sentence) | ⬜ needs Gautham's wording (media settles the facts) |
| §5.3 PAAMB WHAT-BROKE confirm/expand (FOMO input contract, WiFi secrets) | ⬜ needs confirmation (dashboard corroborates the FOMO story) |
| §5.3 Coco broke-list current fix status | ⬜ needs input |
| §5.5 TTDW wording verification (4 entries) | ⬜ needs input |
| §5.6 publication one-line finding | ⬜ needs input |
| §5.8 log seed 6 (SimCLR story, optional) | ⬜ needs input |
| §5.9 bionic hand semester/year | ⬜ needs input · **new:** ABS-vs-PLA (Cura shows PLA) |
| **New:** FEA claim 2.66 vs 4.06 screenshot | ⬜ needs input |
| **New:** ISRO heatmap re-capture (HUD says "Heatmap: None") | ⬜ needs input |
| Phase 5 GoatCounter site code | ⬜ account action |
| Phase 7 Student Pack domain | ⬜ account action |

---

## 4. Media pipeline plan (Phase 3 — commands only, NOT run yet)

**Prerequisite (not installed on this machine):**
```powershell
winget install --id Gyan.FFmpeg -e          # provides ffmpeg + ffprobe
winget install --id ImageMagick.ImageMagick -e
```

**Directory contract:** raw originals stay in `media/` (gitignored; spec calls it `raw-media/` — recommend `git mv`-style rename of the folder on disk to `raw-media/` for spec parity). Pipeline writes web-ready output to `public/media/<project>/`.

**A. Video → WebM/VP9, muted, 1280w, ≤3 MB (R15).** Template:
```bash
ffmpeg -y -i "IN.mp4" -ss <start> -t <len> \
  -c:v libvpx-vp9 -crf 34 -b:v 0 -an \
  -vf "scale=1280:-2:flags=lanczos" \
  -row-mt 1 -deadline good -cpu-used 2 \
  "public/media/<proj>/<name>.webm"
```
Planned invocations (trim points to eyeball at run time):

| Source | Trim | Output |
|---|---|---|
| `snake robot/04-serpentine-motion.mp4` (4.6 s) | none (re-crop per §9: add `crop=` after eyeballing) | `paamb/gait-serpentine.webm` + copy as `hero.webm` (fallback hero) |
| `snake robot/02-gait-demonstration.mp4` (8.3 s) | none | `paamb/gait-demo.webm` |
| `snake robot/05-rectilinear-gait.mp4` (8.9 s) | none | `paamb/gait-rectilinear.webm` |
| `ISRO project/output vid.mp4` (49 s) | best 8–10 s multi-robot negotiation segment | `isro/sim-loop.webm` |
| `Raspberry Pi .../video.mp4` (71 s, 13.2 MB) | best 6–8 s driving segment | `archive/rpi-rover.webm` *(only if the archive entry uses video; spec §5.9 says screenshots — likely skip and use `pic 1.jpeg`)* |
| `Bionic .../testing video 1.mp4` (21 s) | frame-extract only (see C) unless Gautham wants motion | — |

Vertical phone videos (478×850): use `scale=-2:720` instead, and only if actually placed.

**B. Poster extraction (one per shipped video):**
```bash
ffmpeg -y -i "public/media/<proj>/<name>.webm" -vf "select=eq(n\,0)" -frames:v 1 \
  "public/media/<proj>/<name>-poster.jpg"
# or pick a better frame: -ss 00:00:01.5 before -i on the source mp4
```

**C. Glove frame for bionic-hand pair (if Gautham approves):**
```bash
ffmpeg -y -ss <t> -i "media/Gesture-Controlled Bionic Hand  Bionic Arm/testing video 1.mp4" \
  -frames:v 1 -q:v 2 "public/media/archive/bionic-glove.jpg"
```

**D. Images → resized, stripped, recompressed (target ≤300 KB each, 1600w max for case-study heroes, 800w for archive thumbs):**
```bash
magick "IN.jpeg" -auto-orient -strip -resize "1600x1600>" -quality 82 "OUT.jpg"      # case-study/full-width
magick "IN.jpeg" -auto-orient -strip -resize "800x800>"  -quality 80 "OUT.jpg"       # archive thumbnails
magick "IN.png"  -strip -resize "1600x1600>" "OUT.png"                                # UI screenshots stay PNG only if text sharpness demands; else -quality 85 JPG
```
Screenshot-type sources (dashboards, Gazebo, Fusion, Pygame, Cura) → keep as PNG/high-q JPG for text legibility; photo-type sources → JPG q80–82. The §5.9 "consistent CSS treatment" (desaturation + border) happens in CSS, not in the pipeline — originals stay uncooked.

**E. `scripts/compress-media.sh`** (Phase 3 deliverable) wraps A–D: reads a small manifest (source → slot → trim), so re-running is idempotent and new drops in `raw-media/` are one-line additions. Build step asserts: no output >3 MB, no `.mp4` in `public/`, every `.webm` has a sibling poster — enforcing R15 mechanically.

---

## 5. Phase 0 readiness

**Repo state (branch `main`, clean except untracked `PORTFOLIO_SPEC.md` + `Portfolio.lnk`):**
- Current framework: React 18 + Vite 6 + Tailwind v4 SPA (the old site the spec replaces). Live at gauthamcodes.github.io via `.github/workflows/deploy.yml` (Actions → Pages, `withastro/action` NOT yet — currently generic node build).
- Last commit: `5b3d189` ("Portfolio: dark technical single-page site..."). Old site remains deployable until Phase 6 cutover; spec says keep it on a `v1-archive` branch at that point.
- `media/` and `.claude/` are gitignored; `public/resume.pdf` exists (**contains phone? — R5 says no phone in link text/site; the PDF itself is Gautham's call, but the current v1 SITE prints the phone number — dies at cutover**).
- Node v24.18 ✅ (Astro needs ≥18.17). npm at `C:\Program Files\nodejs` (not on PATH in this shell — prefix `$env:Path` per session).
- git identity configured locally ✅. Remote: `GauthamCodes/GauthamCodes.github.io` ✅ (spec §3 says repo stays — matches).

**Blockers / actions before or during Phase 0:**
1. **None hard for scaffolding.** `npm create astro@latest` can proceed on a new `redesign` branch immediately.
2. ffmpeg + ImageMagick not installed — needed by Phase 3, not Phase 0. Install via winget (§4).
3. `Portfolio.lnk` in repo root — add `*.lnk` to `.gitignore` (Phase 0 housekeeping).
4. Folder naming: spec expects `raw-media/`; disk has `media/`. Rename on disk during Phase 0 housekeeping (it's gitignored either way — update `.gitignore` to `/raw-media/`).
5. Corrupt `iot basic project.jpeg` (0 KB) — OneDrive sync stub; Gautham should re-sync/replace (cosmetic, orphaned file anyway).
6. Fonts: `@fontsource/schibsted-grotesk`, `@fontsource/inter`, `@fontsource/ibm-plex-mono` all exist on npm ✅ (self-host requirement satisfiable).
7. Deploy workflow must switch to `withastro/action` and build only the `redesign` branch to a preview (or use `npm run preview` locally) until Phase 6 — current workflow builds `main` with Vite; leave it untouched so the live v1 site stays up.
8. OneDrive path caveat: the repo lives inside OneDrive; `node_modules` churn from Astro install will sync-thrash. Consider `.astro/` + existing ignores are enough — no action unless sync pain appears.

**Ready to start Phase 0 on your go.**
