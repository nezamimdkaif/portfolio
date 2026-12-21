// All site content lives here. Every claim matches the resume and real work.

export const profile = {
  name: "Md Kaif Nezami",
  tagline: "Drones · Robotics · Software",
  intro:
    "Third-year ECE student at BIT Sindri and Research Project Intern at the Drone Electronics Laboratory, IIT (ISM) Dhanbad. I build and fly multirotors and a fixed-wing VTOL, find crash causes in flight logs, and port and test flight-control firmware in C on STM32 boards.",
  location: "Dhanbad, India",
  email: "mdkaif.ece24@bitsindri.ac.in",
  github: "https://github.com/nezamimdkaif",
  githubUser: "nezamimdkaif",
  linkedin: "https://www.linkedin.com/in/md-kaif-nezami-029507313",
  resume: "/docs/Md_Kaif_Nezami_Resume.pdf",
};

export const availability = "Open to internships · Immediate start";

export const stats = [
  { value: "0.42 m", label: "mean SLAM error with loop closure on, vs 0.10 m off" },
  { value: "12", label: "UAV flight logs analysed" },
  { value: "50 Hz", label: "IMU streamed over MAVLink" },
];

export const news: { date: string; text: string; href?: string }[] = [
  { date: "Nov 2026", text: "Built a Drone SLAM Simulator to practise mapping before the real drone, with a 24-page manual.", href: "/docs/drone-slam-simulator-manual.pdf" },
  { date: "Nov 2026", text: "Found that loop closure made SLAM worse in a repetitive maze: 0.10 m vs 0.42 m mean error over 3 runs each." },
  { date: "Sep 2026", text: "Internship at the Drone Electronics Laboratory extended by six months." },
  { date: "Aug 2026", text: "Guided 50-55 participants from drone assembly to first flight at the Drone Workshop, Department of Electronics Engineering, IIT (ISM) Dhanbad (22 Aug)." },
  { date: "Jul 2026", text: "Submitted a 56-page internship report on UAV flight-log analysis and vision-based landing.", href: "/docs/internship-report-uav-flight-logs-vision-landing.pdf" },
  { date: "May 2026", text: "Joined the Drone Electronics Laboratory, IIT (ISM) Dhanbad, as a summer project intern." },
  { date: "2026", text: "ISRO IRoC-U 2026 with Team AADISHAKTI: reached the elimination round; secured INR 1,00,000 sponsorship from SAIL." },
];

export type Experience = {
  role: string;
  org: string;
  period: string;
  note?: string;
  points: string[];
  tags: string[];
  photo?: { src: string; alt: string; caption: string };
};

export const experience: Experience[] = [
  {
    role: "Research Project Intern",
    org: "Drone Electronics Laboratory, IIT (ISM) Dhanbad",
    period: "Sep 2026 - Present",
    note: "Continued after the summer internship (extended by six months)",
    points: [
      "Current project details will be added later.",
    ],
    tags: [],
  },
  {
    role: "Summer Project Intern",
    org: "Drone Electronics Laboratory, IIT (ISM) Dhanbad",
    period: "May 2026 - Jul 2026",
    note: "Guide: Prof. Ravi Kumar Gangwar | Project Leader: Dr. Mohd Aijaz Siddiqui. Extended by six months.",
    points: [
      "Reviewed 12 ArduCopter DataFlash logs in Mission Planner and MAVExplorer; GPS/compass inconsistency recurred across flights. Root-caused a payload-test crash (S500 quad, 950 g payload): true loss of control (roll 47°, pitch −38°), vibration up to ~42 m/s² vs ≤21 baseline; ruled out pilot input, throttle and altitude faults.",
      "Built an early-stage ArUco precision-landing prototype: nested OpenCV markers (designed for 0.2 - 15 m) on a Raspberry Pi 4, with Python ROS 2 nodes for a Cube Orange over MAVROS. Tested in Gazebo only.",
      "Built a fixed-wing VTOL prototype from scratch in a 3-member team through 3D-printing design-print-test cycles.",
    ],
    tags: ["MAVExplorer", "OpenCV", "ArUco", "MAVROS", "Gazebo"],
    photo: { src: "/img/iitism-team.jpg", alt: "Summer interns with the professor and guide in front of the IIT (ISM) Dhanbad sign", caption: "Summer internship team with our professor and guide, IIT (ISM) Dhanbad" },
  },
  {
    role: "ISRO IRoC-U 2026, reached the elimination round",
    org: "Team AADISHAKTI, BIT Sindri",
    period: "Dec 2025 - May 2026",
    points: [
      "Built the ground station; integrated a Raspberry Pi 5 with a Pixhawk 6C over UART MAVLink, with 5 V / 5 A power delivery and PX4 optical-flow setup for GPS-denied navigation.",
      "Validated navigation logic in Gazebo with PX4 SITL before field tests.",
      "Independently secured INR 1,00,000 sponsorship from Steel Authority of India Limited (SAIL) for the team.",
    ],
    tags: ["PX4", "Optical flow", "MAVLink", "Raspberry Pi 5"],
  },
];

export type Media =
  | { kind: "image"; src: string; alt: string; caption?: string; fit?: "contain" }
  | { kind: "video"; src: string; alt: string; caption?: string; poster?: string; fit?: "contain" };

export type Project = {
  id: string;
  title: string;
  kicker: string;
  summary: string;
  points: string[];
  tags: string[];
  media: Media[];
  links: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    id: "builds",
    title: "Multirotor builds and flight testing",
    kicker: "Hardware · 2026",
    summary:
      "Built and flown quadcopter, hexacopter, octacopter, 5-inch FPV and micro FPV drones at the Drone Electronics Laboratory: every part chosen from its datasheet, then integrated, set up and tested in the field.",
    points: [
      "Assembly, wiring and autopilot setup on Pixhawk (ArduPilot / PX4), with SBUS receivers, CAN GPS, I2C and UART sensors.",
      "Waypoint missions, geofence and RTL / battery failsafes set up in Mission Planner; PID tuning in SITL.",
      "Herelink air and ground unit (HD video + telemetry) and a SIYI A8 gimbal camera set up and run.",
      "DJI Tello programmed in Python: scripted flight missions, keyboard control and OpenCV face tracking with PD yaw control.",
    ],
    tags: ["ArduPilot", "PX4", "Pixhawk", "Mission Planner", "Herelink", "SIYI A8"],
    media: [
      { kind: "video", src: "/video/hero-takeoff-wide.mp4", poster: "/img/hero-takeoff-wide-poster.jpg", alt: "Quadcopter taking off on a field", caption: "Quadcopter take-off" },
      { kind: "video", src: "/video/flight-test-field.mp4", poster: "/img/flight-test-field-poster.jpg", alt: "Multirotor flights on an open field", caption: "Field flight tests" },
      { kind: "image", src: "/img/quad-build-wiring.jpg", alt: "Drone build in progress, seen from above", caption: "Build in progress" },
      { kind: "image", src: "/img/quad-build-parts.jpg", alt: "Parts before assembly", caption: "Parts before assembly" },
    ],
    links: [],
  },
  {
    id: "vtol",
    title: "Fixed-wing hybrid VTOL",
    kicker: "Hardware · Summer 2026",
    summary:
      "A hybrid VTOL prototype built from scratch in a 3-member team at the Drone Electronics Laboratory, IIT (ISM) Dhanbad.",
    points: [
      "Selected motors, propellers, ESCs and battery from datasheets using thrust-to-weight, propeller sizing and motor rating calculations.",
      "Iterated FDM 3D-printed parts for strength and minimal supports.",
      "Integrated, debugged and flight-tested the airframe.",
    ],
    tags: ["Fixed-wing VTOL", "Propulsion sizing", "FDM 3D printing", "Integration"],
    media: [
      { kind: "video", src: "/video/vtol-night-flight-test.mp4", poster: "/img/vtol-night-flight-test-poster.jpg", alt: "Fixed-wing hybrid VTOL taking off and flying in a night test", caption: "VTOL night flight test" },
      { kind: "image", src: "/img/vtol-assembled.webp", alt: "The assembled fixed-wing hybrid VTOL on the floor", caption: "The assembled VTOL" },
      { kind: "image", src: "/img/vtol-wiring.webp", alt: "Wiring inside the VTOL fuselage with labelled ESC leads", caption: "Wiring inside the fuselage" },
      { kind: "image", src: "/img/vtol-airframe.jpg", alt: "The fixed-wing hybrid VTOL airframe", caption: "The VTOL airframe" },
      { kind: "image", src: "/img/vtol-team.jpg", alt: "Team holding the fixed-wing hybrid VTOL prototype", caption: "The VTOL prototype with the team" },
    ],
    links: [],
  },
  {
    id: "logs",
    title: "UAV flight-log analysis",
    kicker: "Data · Summer 2026",
    summary:
      "Explained crashes and erratic motors on lab multirotors by reading their DataFlash logs, then reconstructed and animated the flight paths.",
    points: [
      "12 ArduCopter DataFlash logs reviewed in Mission Planner and MAVExplorer; GPS/compass inconsistency recurred across flights.",
      "Root-caused a payload-test crash (S500 quad, 950 g payload): roll 47°, pitch −38°, a true loss of control.",
      "Vibration up to ~42 m/s² vs ≤21 baseline; pilot input, throttle and altitude ruled out as direct causes.",
    ],
    tags: ["Mission Planner", "MAVExplorer", "Python", "Matplotlib", "OpenCV"],
    media: [
      { kind: "video", src: "/video/flight-path-reconstruction.mp4", poster: "/img/flight-path-reconstruction-poster.jpg", alt: "Animated flight path reconstructed from a log", caption: "Flight path reconstructed from a DataFlash log" },
      { kind: "image", src: "/img/logs-gps-glitches.jpg", fit: "contain", alt: "Bar chart of GPS glitch counts for each of the 12 logs", caption: "GPS glitches per log, all 12 logs" },
      { kind: "image", src: "/img/logs-vibration-xyz.jpg", fit: "contain", alt: "Raw VibeX, VibeY and VibeZ vibration plots over time", caption: "Raw vibration, X, Y and Z" },
      { kind: "image", src: "/img/logs-rcou-mission-planner.jpg", fit: "contain", alt: "Mission Planner graph of motor outputs RCOU C1 to C4", caption: "Motor outputs RCOU C1–C4 in Mission Planner" },
    ],
    links: [{ label: "Report (PDF)", href: "/docs/internship-report-uav-flight-logs-vision-landing.pdf" }],
  },
  {
    id: "landing",
    title: "Vision-based precision landing",
    kicker: "Perception · Summer 2026",
    summary:
      "An early-stage landing prototype that uses nested ArUco markers instead of GPS for the final descent. Tested in Gazebo simulation so far.",
    points: [
      "Nested markers designed to stay detectable from 0.2 m to 15 m.",
      "Two Python ROS 2 nodes on a Raspberry Pi 4 send descent commands to a Cube Orange over MAVROS (in simulation).",
      "Next step: move from simulation to the real drone on the landing pad.",
    ],
    tags: ["OpenCV", "ArUco", "ROS 2", "MAVROS", "Gazebo"],
    media: [
      { kind: "image", src: "/img/landing-drone-pad-1.jpg", alt: "ArUco landing pad", caption: "ArUco landing pad" },
      { kind: "video", src: "/video/aruco-landing-gazebo.mp4", alt: "Drone landing on an ArUco marker in Gazebo", caption: "ArUco landing in Gazebo" },
      { kind: "image", src: "/img/landing-aruco-detection.jpg", fit: "contain", alt: "Eight test frames of ArUco marker detection with the offset from the image centre", caption: "Marker detection test frames" },
    ],
    links: [{ label: "Slides (PDF)", href: "/docs/internship-presentation.pdf" }],
  },
  {
    id: "firmware",
    title: "Flight-control firmware on STM32",
    kicker: "Embedded C · In progress · Dec 2026",
    summary:
      "Porting an RTOS-based quadcopter flight-control firmware, written in C, to new boards, and testing it on the PC before any hardware flight.",
    points: [
      "STM32F411 port with an MPU6050 IMU (I2C) and a BMP388 barometer (SPI); FlySky iBUS RC input and DShot motor output for the manual-flight build.",
      "Tested on the PC first: quadcopter SITL passed 11/11 checks (take-off, waypoint, return-to-launch, landing, tilt under 35°); a regression gate passed 12/12.",
      "Control-stack fixes tracked one by one and checked with host tests (29/29 fix tests, 17/17 control-task tests) and a quadrotor simulation: the old gains diverged, the new ones did not.",
      "Pixhawk 2.4.8 (STM32F427) port aiming at manual RC flight with self-levelling, with a bootloader-compatible build that flashes over USB like ArduPilot or PX4.",
      "Not flown on hardware yet: bring-up comes next, in small pass/fail steps.",
    ],
    tags: ["Embedded C", "STM32", "RTOS", "SITL", "DShot", "iBUS", "CMake"],
    media: [
      { kind: "image", src: "/img/fw-sim-old-vs-new.jpg", fit: "contain", alt: "Host simulation plots: tilt and path with old and new rate gains", caption: "Host simulation: old gains diverge, new gains hold" },
      { kind: "image", src: "/img/fw-sim-tracking.jpg", fit: "contain", alt: "Closed-loop host simulation: position, altitude and yaw tracking with the new gains", caption: "Closed-loop simulation with the new gains" },
    ],
    links: [],
  },
  {
    id: "sim",
    title: "Drone SLAM Simulator",
    kicker: "Simulation · Practice project",
    summary:
      "Gazebo maze, quad-X drone with 2D LiDAR, IMU and camera, live Cartographer SLAM, a web dashboard and phone joystick control. A practice setup for learning SLAM before moving to the real drone.",
    points: [
      "Seeded maze generator, so every experiment is repeatable.",
      "Python test pilot flies a fixed route and measures SLAM error against Gazebo ground truth.",
      "24-page manual with pipeline flowcharts, TF tree and troubleshooting.",
    ],
    tags: ["ROS 2 Jazzy", "Gazebo Harmonic", "Cartographer", "FastAPI", "RViz"],
    media: [
      { kind: "video", src: "/video/sim-demo.mp4", poster: "/img/sim-demo-poster.jpg", alt: "Simulator demo: phone joystick, web dashboard, Gazebo and RViz side by side", caption: "Demo: phone joystick, dashboard, Gazebo and RViz" },
      { kind: "image", src: "/img/sim-cover_maze.jpg", alt: "Seed-42 maze in Gazebo", caption: "Seed-42 maze in Gazebo Harmonic" },
      { kind: "image", src: "/img/sim-gazebo_chase_view.jpg", alt: "Chase camera view of the simulated drone in the Gazebo maze", caption: "Chase view in Gazebo" },
      { kind: "image", src: "/img/sim-rviz_midflight.jpg", alt: "RViz showing map, trajectory and ground truth", caption: "RViz: map, SLAM trajectory and ground truth" },
      { kind: "image", src: "/img/sim-dashboard_grid.jpg", alt: "Web dashboard with live map", caption: "Web dashboard with 1 m grid" },
    ],
    links: [
      { label: "Manual (PDF)", href: "/docs/drone-slam-simulator-manual.pdf" },
    ],
  },
  {
    id: "eyrc",
    title: "eYRC 2026–27: Khoj-o-Drone",
    kicker: "Competition · Stage 1 · Sep–Nov 2026",
    summary:
      "e-Yantra Robotics Competition, search-and-rescue theme: a simulated Swift Pico drone, seen by one overhead camera, finds survivors, plans a route around obstacles, holds over each one and lands back home as fast as possible. Team KD_3788, ARC BIT Sindri.",
    points: [
      "Completed every Stage 1 task, from environment setup (Task 0) to the recorded viva (Task 3B). The team did not qualify at the Task 2 evaluation and still finished Task 3.",
      "Three ROS 2 Humble nodes in Python: OpenCV survivor detection with perspective correction, visibility-graph + Dijkstra path planning, and a cascaded position-velocity controller.",
      "Full mission (Task 3A) graded 69.82/80 (marked not eligible): every hold, hover and landing mark earned; landing time cut from 70.5 s to 58.7 s using a local scorer that matched the grader.",
      "Wrote a Stage 1 report for future ARC teams.",
    ],
    tags: ["ROS 2 Humble", "Python", "OpenCV", "MuJoCo", "Path planning", "PID"],
    media: [
      { kind: "image", src: "/img/eyrc-detection.jpg", alt: "Arena image with detected survivors and obstacles", caption: "Survivors and obstacles detected from the overhead camera" },
      { kind: "image", src: "/img/eyrc-route.jpg", fit: "contain", alt: "Planned route around the obstacles", caption: "Planned route around obstacles" },
      { kind: "video", src: "/video/eyrc-task3a.mp4", alt: "Full mission run in the simulator", caption: "Task 3A: full mission in the simulator" },
      { kind: "image", src: "/img/eyrc-sim.jpg", alt: "Swift Pico drone in the MuJoCo simulation", caption: "Swift Pico in the MuJoCo simulation" },
    ],
    links: [],
  },
  {
    id: "workshop",
    title: "Drone Workshop, IIT (ISM) Dhanbad",
    kicker: "Teaching · 22 Aug 2026",
    summary:
      "Drone workshop at the Department of Electronics Engineering, IIT (ISM) Dhanbad, where I guided 50-55 participants from drone assembly to first flight.",
    points: [
      "Hands-on assembly at the tables: frame, motors, ESCs, flight controller and wiring.",
    ],
    tags: ["Teaching", "Drone assembly", "Flight setup"],
    media: [
      { kind: "image", src: "/img/workshop-welcome.jpg", alt: "Welcome slide of the Drone Workshop, Department of Electronics Engineering, IIT (ISM) Dhanbad", caption: "Workshop welcome slide" },
      { kind: "image", src: "/img/workshop-handson-1.jpg", alt: "Participants assembling a drone at a lab table", caption: "Hands-on assembly" },
      { kind: "image", src: "/img/workshop-handson-2.jpg", alt: "Guiding participants during drone assembly", caption: "Guiding a group" },
      { kind: "image", src: "/img/workshop-class.jpg", alt: "Workshop hall with participants", caption: "Workshop hall" },
    ],
    links: [],
  },
];

export type Doc = {
  title: string;
  type: string;
  meta: string;
  date: string;
  inside: string[];
  href: string;
  source?: { label: string; href: string };
};

export const docs: Doc[] = [
  {
    title: "Flight-Log Analysis and Vision-Based Landing for UAVs",
    type: "Internship report",
    meta: "56 pages · IIT (ISM) project MeitY/2022-2023/958/ECE",
    date: "Jul 2026",
    inside: [
      "Reading ArduPilot logs in Mission Planner and MAVExplorer",
      "Analysis of real flight logs and probable crash causes",
      "ArUco landing: architecture, pipeline, control strategy, Gazebo tests",
      "Expected real-world challenges and future work",
    ],
    href: "/docs/internship-report-uav-flight-logs-vision-landing.pdf",
  },
  {
    title: "Drone SLAM Simulator: User and Technical Manual",
    type: "Technical manual",
    meta: "24 pages · LaTeX, TikZ figures, real screenshots",
    date: "Nov 2026",
    inside: [
      "Full pipeline flowchart and TF tree",
      "How Cartographer builds the map, step by step",
      "Loop closure ON vs OFF experiment",
      "Troubleshooting table from real failures",
    ],
    href: "/docs/drone-slam-simulator-manual.pdf",
  },
  {
    title: "Project Internship Presentation",
    type: "Slides",
    meta: "25 slides",
    date: "Jul 2026",
    inside: [
      "Objectives and work taken up",
      "Flight log collection and DataFlash message types",
      "Findings, challenges and learnings",
      "Pipeline and next steps",
    ],
    href: "/docs/internship-presentation.pdf",
  },
  {
    title: "Overview of Global Navigation Satellite System",
    type: "Course certificate",
    meta: "IIRS (ISRO) online course · 8 hours",
    date: "Sep - Oct 2025",
    inside: ["GNSS fundamentals, attended through the BIT Sindri nodal centre"],
    href: "/docs/gnss-course-certificate.pdf",
  },
];

export const skills: { area: string; items: string[] }[] = [
  { area: "UAV systems", items: ["ArduPilot", "PX4", "Pixhawk 6C", "Cube Orange", "MAVLink", "MAVROS", "Mission Planner", "QGroundControl", "Herelink", "SIYI gimbal", "DJI Tello", "Propulsion sizing"] },
  { area: "Testing and analysis", items: ["Flight testing", "DataFlash log analysis", "MAVExplorer", "Root cause analysis", "Gazebo", "PX4 SITL", "ArduPilot SITL"] },
  { area: "Embedded and interfaces", items: ["Embedded C", "STM32 (F411, F427)", "UART", "I2C", "SBUS", "CAN", "Raspberry Pi 4 / 5", "Jetson Orin Nano", "RPLIDAR", "Optical flow", "Rangefinder"] },
  { area: "Software", items: ["Python (primary)", "C++ (basic)", "Bash", "ROS 2 Humble / Jazzy", "Cartographer SLAM", "OpenCV", "Fast DDS"] },
  { area: "Tools", items: ["Linux (Ubuntu)", "systemd", "Git", "Docker", "NumPy", "Matplotlib", "FDM 3D printing", "LaTeX"] },
];

export const loopClosure = {
  runs: [
    { off: 0.078, on: 0.339 },
    { off: 0.039, on: 0.52 },
    { off: 0.168, on: 0.388 },
  ],
  avgOff: 0.1,
  avgOn: 0.42,
  worstOn: 1.75,
};

export const sections = [
  { id: "log", label: "Experience" },
  { id: "work", label: "Projects" },
  { id: "toolkit", label: "Toolkit" },
  { id: "docs", label: "Docs" },
  { id: "contact", label: "Contact" },
];
