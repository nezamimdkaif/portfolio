// Copy for the editorial redesign. Every line is sourced from the resume
// (public/docs/Md_Kaif_Nezami_Resume.pdf) and/or src/lib/data.ts.
// No role label, no autonomy / GPS-denied-flight claims, no photo descriptions.

export type Spec = { k: string; v: string };
export type ProjectMeta = { domain: string; status: string; specs: Spec[]; myPart?: string };

export const projectMeta: Record<string, ProjectMeta> = {
  builds: {
    domain: "Hardware", // source: data.ts
    status: "Flight-tested", // source: data.ts ("tested in the field")
    specs: [
      { k: "Airframes", v: "Quad, hexa, octa, 5-inch and micro FPV" }, // source: data.ts
      { k: "Autopilot", v: "Pixhawk with ArduPilot / PX4" }, // source: data.ts
      { k: "Setup", v: "Missions, geofence, RTL and battery failsafes" }, // source: data.ts
    ],
    myPart: "Assembled, wired, set up and field-tested them.", // source: data.ts
  },
  vtol: {
    domain: "Hardware", // source: data.ts
    status: "Flight-tested", // source: data.ts + resume ("flight testing")
    specs: [
      { k: "Type", v: "Fixed-wing hybrid VTOL prototype" }, // source: data.ts + resume
      { k: "Team", v: "3 members, built from scratch" }, // source: data.ts + resume
      { k: "Parts", v: "FDM 3D-printed, design–print–test cycles" }, // source: data.ts + resume
    ],
    myPart: "Propulsion sizing from datasheets, 3D-print iterations, integration, debugging and flight testing. Frame designed by a designer.", // source: data.ts + resume + CLAUDE.md
  },
  logs: {
    domain: "Data", // source: data.ts
    status: "Completed", // source: resume + data.ts
    specs: [
      { k: "Logs", v: "12 ArduCopter DataFlash logs" }, // source: resume + data.ts
      { k: "Crash", v: "Roll 47°, pitch −38°, loss of control" }, // source: resume + data.ts
      { k: "Vibration", v: "~42 m/s² vs ≤21 baseline" }, // source: resume + data.ts
    ],
    myPart: "Reviewed the logs in Mission Planner and MAVExplorer and root-caused the S500 payload-test crash.", // source: resume + data.ts
  },
  landing: {
    domain: "Perception", // source: data.ts
    status: "Gazebo only", // source: resume + data.ts + CLAUDE.md
    specs: [
      { k: "Markers", v: "Nested ArUco, designed for 0.2–15 m" }, // source: data.ts
      { k: "Software", v: "Python ROS 2 nodes, OpenCV, MAVROS" }, // source: resume + data.ts
      { k: "Tested", v: "Gazebo simulation only" }, // source: data.ts
    ],
  },
  "real-slam": {
    domain: "Mapping", // source: data.ts + resume
    status: "In progress", // source: data.ts + resume ("Present")
    specs: [
      { k: "LiDAR", v: "RPLIDAR A2M12 over USB" }, // source: data.ts + resume
      { k: "IMU", v: "Pixhawk 6C, 50 Hz via MAVROS" }, // source: data.ts + resume
      { k: "SLAM", v: "Cartographer 2D on Raspberry Pi 4" }, // source: data.ts + resume
    ],
    myPart: "Selected the full AirMouse stack from datasheets; integrated LiDAR and IMU; fixed Fast DDS discovery over WiFi; one-command start at boot and a wireless ground station.", // source: resume + data.ts + CLAUDE.md
  },
  "airmouse-sim": {
    domain: "Simulation", // source: NIDAR CLAUDE.md T01-T03
    status: "In progress", // source: NIDAR CLAUDE.md
    specs: [
      { k: "Autopilot", v: "ArduPilot SITL 4.7.3, GPS off" }, // source: T01
      { k: "World", v: "Seeded 15 x 15 m maze generator" }, // source: T02
      { k: "Sim", v: "Gazebo Harmonic, LiDAR + camera" }, // source: T03
    ],
  },
  sim: {
    domain: "Simulation", // source: data.ts
    status: "Practice project", // source: data.ts
    specs: [
      { k: "Stack", v: "ROS 2 Jazzy, Gazebo Harmonic, Cartographer" }, // source: data.ts + resume
      { k: "Finding", v: "Loop closure: 0.10 → 0.42 m mean error" }, // source: resume + data.ts
      { k: "Manual", v: "24 pages, flowcharts, TF tree" }, // source: data.ts
    ],
  },
  workshop: {
    domain: "Teaching", // source: data.ts
    status: "22 Aug 2026", // source: data.ts
    specs: [
      { k: "Host", v: "Dept of Electronics Engg, IIT (ISM)" }, // source: data.ts
      { k: "Participants", v: "50–55" }, // source: data.ts
      { k: "Scope", v: "Drone assembly to first flight" }, // source: data.ts
    ],
    myPart: "Guided participants through hands-on assembly: frame, motors, ESCs, flight controller and wiring.", // source: data.ts
  },
};

export const about =
  "I'm a third-year Electronics and Communication Engineering student at BIT Sindri, working on drones and mobile robots, from choosing parts and wiring autopilots to writing ROS 2 software in Python. " + // source: resume summary + experience
  "I can integrate sensors such as LiDAR, IMU and optical flow, set up PX4 and ArduPilot, test in Gazebo before moving to real hardware, and debug problems from flight logs and data. " + // source: resume summary + skills
  "I'm most interested in robots that map and navigate on their own (SLAM, perception and autonomy), and in taking those ideas from simulation onto real drones."; // source: resume headline "Robotics and Autonomy" + summary // source: resume + data.ts

export const facts: { k: string; v: string; sub: string }[] = [
  { k: "Currently", v: "NIDAR 2.0 AirMouse", sub: "Drone Electronics Laboratory, IIT (ISM) Dhanbad · Sep 2026–present" }, // source: resume + data.ts
  { k: "Education", v: "B.Tech, ECE", sub: "BIT Sindri · 2024–2028" }, // source: resume
  { k: "Competition", v: "ISRO IRoC-U 2026", sub: "Team AADISHAKTI · reached the elimination round" }, // source: resume + data.ts
  { k: "Sponsorship", v: "INR 1,00,000", sub: "Secured from SAIL for the team" }, // source: resume + data.ts
];

export const education: { degree: string; school: string; years: string; note?: string }[] = [
  {
    degree: "B.Tech, Electronics and Communication Engineering", // source: resume
    school: "Birsa Institute of Technology (BIT) Sindri, Dhanbad", // source: resume
    years: "2024 – 2028 (expected)", // source: resume
    note: "Third year · CGPA 7.3 / 10", // source: resume
  },
  // Resume lists no school-level entries.
];

export type Capability = { stage: string; items: { name: string; usedIn: string[] }[] };

export const capabilities: Capability[] = [
  {
    stage: "Sense",
    items: [
      { name: "Cartographer LiDAR SLAM", usedIn: ["real-slam", "sim"] }, // source: data.ts + resume
      { name: "RPLIDAR A2M12", usedIn: ["real-slam"] }, // source: data.ts + resume
      { name: "LiDAR-IMU integration", usedIn: ["real-slam"] }, // source: data.ts + resume
      { name: "OpenCV", usedIn: ["landing"] }, // source: data.ts + resume
    ],
  },
  {
    stage: "Compute",
    items: [
      { name: "Raspberry Pi 4 / 5", usedIn: ["real-slam", "landing"] }, // source: data.ts + resume
      { name: "Pixhawk 6C", usedIn: ["real-slam"] }, // source: data.ts + resume
      { name: "Cube Orange", usedIn: ["landing"] }, // source: data.ts + resume
      { name: "Linux (Ubuntu)", usedIn: ["real-slam"] }, // source: data.ts + resume
    ],
  },
  {
    stage: "Autopilot",
    items: [
      { name: "ArduPilot", usedIn: ["builds", "logs", "airmouse-sim"] }, // source: data.ts + resume
      { name: "PX4", usedIn: ["builds"] }, // source: data.ts + resume
      { name: "MAVLink / MAVROS", usedIn: ["real-slam", "landing"] }, // source: data.ts + resume
      { name: "Mission Planner", usedIn: ["builds", "logs"] }, // source: data.ts + resume
    ],
  },
  {
    stage: "Software",
    items: [
      { name: "Python", usedIn: ["landing", "sim", "airmouse-sim"] }, // source: data.ts + resume
      { name: "ROS 2 Humble / Jazzy", usedIn: ["real-slam", "sim", "landing"] }, // source: data.ts + resume
      { name: "Fast DDS", usedIn: ["real-slam"] }, // source: data.ts + resume
      { name: "RViz", usedIn: ["real-slam", "sim"] }, // source: data.ts + resume
    ],
  },
  {
    stage: "Build",
    items: [
      { name: "Drone assembly and wiring", usedIn: ["builds", "vtol", "workshop"] }, // source: data.ts + resume
      { name: "UART / USB sensor integration", usedIn: ["real-slam"] }, // source: data.ts + resume
      { name: "FDM 3D printing", usedIn: ["vtol"] }, // source: data.ts + resume
    ],
  },
];

export const strip: string[] = [
  "Drone Electronics Laboratory, IIT (ISM) Dhanbad", // source: resume + data.ts
  "BIT Sindri", // source: resume + data.ts
  "ISRO IRoC-U 2026", // source: resume + data.ts
  "NIDAR 2.0", // source: resume + data.ts
  "SAIL (sponsor)", // source: resume + data.ts
];
