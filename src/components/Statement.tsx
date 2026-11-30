import type { CSSProperties } from "react";
import { stats } from "@/lib/data";
import { Fade, Rule, ScrubText } from "./motion";

export default function Statement() {
  return (
    <section id="about" className="relative pt-[clamp(96px,16vw,240px)]">
      <div className="shell">
        <p className="label">
          <span className="text-signal">00</span> — What I do
        </p>
        <ScrubText
          className="mt-10 max-w-[1200px] font-serif text-[clamp(28px,min(3.8vw,7vh),58px)] leading-[1.14] tracking-[-0.01em]"
          text="I choose parts from datasheets, wire and set up autopilots, flight-test multirotors and a VTOL, and read flight logs to find out why a drone crashed. Now: indoor LiDAR mapping with ROS 2 on AirMouse."
        />

        {/* key numbers */}
        <div className="mt-[clamp(64px,9vw,140px)] grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-3">
          {stats.map((s, i) => (
            <div key={s.label}>
              <Rule d={i * 120} />
              <p data-rv className="mt-5" aria-label={s.value}>
                <span className="rv-word display text-[clamp(44px,5.4vw,84px)]" aria-hidden>
                  <span style={{ "--d": `${i * 120 + 150}ms` } as CSSProperties}>{s.value}</span>
                </span>
              </p>
              <Fade d={i * 120 + 300} className="mt-3 max-w-[22ch] text-[14px] leading-snug text-paper-mute">
                {s.label}
              </Fade>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
