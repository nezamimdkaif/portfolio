import SectionHead from "./SectionHead";

// How the user takes a task from start to finish (written generally, any domain),
// with the learning steps highlighted for when something new comes up. Proof lines from real work.
const STEPS = [
  {
    t: "Understand the task",
    d: "What it must do, the limits, and what \"done\" looks like. Then what I have already built that applies.",
    proof: "eYRC: the scoring rules turned into a local scorer before any tuning.",
    c: "#FFB627",
  },
  {
    t: "Research and plan",
    d: "Datasheets, documentation and papers, so every choice has a reason. Then a plan in small steps.",
    proof: "VTOL: motors, props, ESCs and battery chosen from datasheets with thrust-to-weight and prop-sizing calculations.",
    c: "#2CCFA8",
  },
  {
    t: "Build and test",
    d: "Simulation first, then the real hardware, in small pass/fail steps.",
    proof: "Multirotors, FPV drones and a VTOL built and flown; firmware tested in simulation first.",
    c: "#4EB4FF",
  },
  {
    t: "Debug to the cause",
    d: "Hardware, wiring, firmware, operating system, network or code: I follow the data to the real cause.",
    proof: "A crash cause found in flight logs; network and startup problems between machines fixed.",
    c: "#FF6B4A",
  },
  {
    t: "Document it",
    d: "Every task ends with documentation someone else can follow.",
    proof: "56-page internship report, 24-page simulator manual.",
    c: "#FF8FB3",
  },
];

const LEARN = [
  { n: "1", t: "Basics from one good source", d: "Official docs, a datasheet or one solid course, not ten tutorials." },
  { n: "2", t: "Take a working example apart", d: "Run it, change it, see what breaks and why." },
  { n: "3", t: "Build my own version", d: "Fit it into the task, then test it like everything else." },
];

export default function HowIWork() {
  return (
    <section id="how" className="shell py-14">
      <SectionHead title="How I work" color="#FFB627" note="From the moment a task lands to the hand-over." />

      <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {STEPS.map((x, i) => (
          <li key={x.t} className="relative flex flex-col rounded-2xl border-2 border-ink bg-white p-4 shadow-popsm">
            <span className="grid h-8 w-8 place-items-center rounded-full border-2 border-ink font-display text-[15px] font-bold text-ink" style={{ background: x.c }}>
              {i + 1}
            </span>
            <h3 className="mt-3 font-display text-[16.5px] font-bold leading-snug text-ink">{x.t}</h3>
            <p className="mt-1.5 text-[14px] text-ink-body">{x.d}</p>
            <p className="mt-auto border-t border-dashed border-ink/20 pt-3 text-[13.5px] leading-snug text-ink-soft">{x.proof}</p>
          </li>
        ))}
      </ol>

      {/* when the task needs something new */}
      <div className="mt-5 rounded-2xl border-2 border-ink bg-accent-sand/60 p-5 shadow-popsm">
        <p className="font-display text-[17px] font-bold text-ink">When the task needs something I haven&apos;t used before</p>
        <ol className="mt-3 grid gap-3 md:grid-cols-3">
          {LEARN.map((s) => (
            <li key={s.n} className="flex gap-3 rounded-xl border-2 border-ink/80 bg-white p-3">
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-ink font-display text-[13px] font-bold text-white">{s.n}</span>
              <span>
                <span className="block font-display text-[15px] font-bold text-ink">{s.t}</span>
                <span className="block text-[13.5px] text-ink-body">{s.d}</span>
              </span>
            </li>
          ))}
        </ol>
        <p className="mt-3 text-[13.5px] text-ink-soft">
          This is how I picked up flight controllers, LiDAR SLAM, embedded firmware and ROS 2 networking on the job.
        </p>
      </div>
    </section>
  );
}
