// All site content lives here. Every claim matches the resume and real work.

export const profile = {
  name: "Md Kaif Nezami",
  tagline: "I build, wire and flight-test drones.",
  intro:
    "Third-year Electronics and Communication Engineering undergraduate at BIT Sindri (B.Tech, 2024–2028) and Project Intern at the Drone Electronics Laboratory, IIT (ISM) Dhanbad. I select parts, integrate and flight-test multirotors and a VTOL, analyse flight logs, and am now working on indoor LiDAR mapping with ROS 2 for the AirMouse drone.",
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
  { date: "Dec 2026", text: "The drone's SLAM stack now starts by itself at boot (one ROS 2 launch file run by systemd), and a wireless ground station shows the live map, LiDAR scan, drone model and telemetry over WebSocket." },
  { date: "Dec 2026", text: "Started the AirMouse mission simulation: ArduPilot SITL flying on an external position source instead of GPS, and a Python generator for competition-style mazes in Gazebo." },
  { date: "Nov 2026", text: "Built the first real 2D LiDAR map on the drone: Cartographer on a Raspberry Pi 4 with Pixhawk 6C IMU over MAVROS." },
  { date: "Nov 2026", text: "Built a Drone SLAM Simulator to practise mapping before the real drone, with a 24-page manual.", href: "/docs/drone-slam-simulator-manual.pdf" },
  { date: "Nov 2026", text: "Found that loop closure made SLAM worse in a repetitive maze: 0.10 m vs 0.42 m mean error over 3 runs each." },
  { date: "Sep 2026", text: "Internship extended by six months to work on the NIDAR 2.0 AirMouse indoor mapping mission." },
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
    role: "Research Project Intern, NIDAR 2.0 AirMouse",
    org: "Drone Electronics Laboratory, IIT (ISM) Dhanbad",
    period: "Sep 2026 - Present",
    note: "Indoor GPS-denied search and mapping drone",
    points: [
      "Researched and selected the full AirMouse stack myself from datasheets: autopilot and firmware (Pixhawk 6C, ArduPilot), companion computer (Jetson Orin Nano), sensors (2D LiDAR, optical flow, rangefinder) and motors.",
      "Building the GPS-denied indoor mapping pipeline with ROS 2 and Google Cartographer 2D LiDAR SLAM.",
      "Integrated an RPLIDAR A2M12 and a Pixhawk 6C on a Raspberry Pi 4 (Ubuntu, ROS 2 Humble); streamed flight-controller IMU data at 50 Hz over MAVLink (MAVROS, UART 921600 baud).",
      "Packaged the onboard SLAM stack as one ROS 2 launch file started at boot by systemd, and built a wireless ground station (foxglove_bridge over WebSocket to Lichtblick) with the live map, LiDAR scan, a URDF drone model and MAVLink telemetry.",
      "Fixed drone-to-laptop ROS 2 communication over WiFi, where DDS multicast discovery was blocked, with Fast DDS unicast peers; live scans in RViz at about 12 Hz.",
      "Built a Gazebo maze simulation with Python test tools that fly a fixed route and score SLAM against ground truth.",
      "Found that loop closure raised mean position error from 0.10 m to 0.42 m (3 runs each) in a repetitive maze; now testing ways to reject false matches.",
    ],
    tags: ["ROS 2", "Cartographer", "MAVROS", "Fast DDS", "Gazebo", "Python"],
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
      "Waypoint missions, geofence and RTL / battery failsafes set up in Mission Planner.",
      "Herelink air and ground unit (HD video + telemetry) and a SIYI A8 gimbal camera set up and run.",
    ],
    tags: ["ArduPilot", "PX4", "Pixhawk", "Mission Planner", "Herelink", "SIYI A8"],
    media: [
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
      { kind: "video", src: "/video/flight-path-reconstruction.mp4", alt: "Animated flight path reconstructed from a log", caption: "Flight path reconstructed from a DataFlash log" },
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
    id: "real-slam",
    title: "AirMouse: LiDAR mapping on the real drone",
    kicker: "In progress · Nov–Dec 2026",
    summary:
      "First real 2D map from the drone's own sensors: a room and corridor mapped by carrying the drone by hand, with Cartographer running on the onboard Raspberry Pi 4.",
    points: [
      "RPLIDAR A2M12 on USB, Pixhawk 6C IMU over TELEM2 UART via MAVROS at 50 Hz.",
      "Cartographer 2D runs on the Pi; map and TF viewed live on a laptop in RViz.",
      "Solved WiFi DDS discovery with Fast DDS unicast peers between ROS 2 Humble and Jazzy.",
      "Whole stack in one ROS 2 launch file that starts at boot (systemd). The launch order turns on the IMU stream before Cartographer starts, which removed a startup crash.",
      "Wireless ground station: foxglove_bridge streams the map, LiDAR scan, URDF drone model and MAVLink telemetry over WebSocket to Lichtblick, which opens already connected with one SSH command.",
    ],
    tags: ["ROS 2 Humble", "Cartographer", "MAVROS", "RPLIDAR", "Raspberry Pi 4", "foxglove_bridge", "systemd"],
    media: [
      { kind: "image", src: "/img/airmouse-studio.jpg", alt: "The AirMouse drone", caption: "AirMouse" },
      { kind: "video", src: "/video/real-map-building.mp4", alt: "RViz view of the map being built on the real drone", caption: "Map building live in RViz (8x speed)" },
      { kind: "image", src: "/img/real-map-final.jpg", alt: "Final 2D occupancy map of a room and corridor", caption: "Final map: room and corridor" },
      { kind: "image", src: "/img/real-map-top.jpg", alt: "Final map seen from above", caption: "Final map from above" },
      { kind: "image", src: "/img/real-gcs-lichtblick.jpg", alt: "Lichtblick ground station showing the live map, LiDAR scan and drone model", caption: "Wireless ground station: live map, LiDAR scan and drone model" },
    ],
    links: [{ label: "Setup guide (PDF)", href: "/docs/airmouse-real-slam-setup-guide.pdf" }],
  },
  {
    id: "airmouse-sim",
    title: "AirMouse: mission simulation",
    kicker: "In progress · Dec 2026",
    summary:
      "Simulation of the NIDAR AirMouse mission, built to match the real drone and the competition arena, so the flight code can be tested before the real flights.",
    points: [
      "ArduPilot SITL (ArduCopter 4.7.3) flying with GPS off: EKF3 takes its position from an external vision source, the same path the LiDAR SLAM pose will use on the real drone.",
      "Python maze generator: a seed gives a repeatable 15 x 15 m maze with 1 m corridors, 2 x 2 m rooms and 6 survivor targets, written as a Gazebo world plus a ground-truth file.",
      "Gazebo Harmonic drone model with a 2D LiDAR and a front camera set to the real sensors' specs.",
    ],
    tags: ["ArduPilot SITL", "EKF3", "Gazebo Harmonic", "Python", "MAVProxy"],
    media: [
      { kind: "image", src: "/img/airmouse-sim-maze.jpg", alt: "Generated 15 x 15 m maze in Gazebo", caption: "Generated maze in Gazebo Harmonic" },
      { kind: "image", src: "/img/airmouse-sitl-no-gps.jpg", alt: "Altitude and track plots of a SITL flight without GPS", caption: "SITL flight without GPS: take-off to 5 m, 10 m square, land" },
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
    title: "AirMouse Real-Drone LiDAR SLAM: Setup Guide",
    type: "Technical documentation",
    meta: "29 pages · LaTeX, real screenshots",
    date: "Nov - Dec 2026",
    inside: [
      "Raspberry Pi 4 + RPLIDAR A2M12 + Pixhawk 6C IMU over MAVROS, step by step",
      "Cartographer 2D config and every parameter",
      "One launch file, start at boot with systemd, wireless ground station",
      "Problems found on the real hardware and their fixes",
    ],
    href: "/docs/airmouse-real-slam-setup-guide.pdf",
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
  { area: "Programming", items: ["Python (primary)", "Bash", "C++ (basic)"] },
  { area: "Robotics software", items: ["ROS 2 Humble / Jazzy", "rclpy", "TF2", "RViz", "colcon", "Fast DDS"] },
  { area: "Perception and localization", items: ["Cartographer LiDAR SLAM", "OpenCV", "ArUco pose estimation", "LiDAR-IMU integration"] },
  { area: "Simulation and autopilots", items: ["Gazebo", "PX4 SITL", "ArduPilot SITL", "PX4", "ArduPilot", "MAVLink", "MAVROS"] },
  { area: "Hardware", items: ["Raspberry Pi 4 / 5", "Pixhawk 6C", "Cube Orange", "RPLIDAR A2M12", "Optical flow", "FDM 3D printing"] },
  { area: "Tools", items: ["Linux (Ubuntu)", "Git", "Docker", "LaTeX", "QGroundControl", "Mission Planner"] },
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
  { id: "top", label: "Home" },
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "finding", label: "Finding" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Capabilities" },
  { id: "docs", label: "Docs" },
  { id: "contact", label: "Contact" },
];
