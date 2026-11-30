import type { CSSProperties } from "react";
import { news, stats } from "@/lib/data";
import { getAssetPath } from "@/utils";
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
          text="I develop autonomy software for drones that must navigate without GPS, with a focus on LiDAR SLAM, sensor integration and simulation-to-hardware testing in Python and ROS 2."
        />

        {/* key numbers */}
        <div className="mt-[clamp(64px,9vw,140px)] grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4">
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

        {/* latest updates */}
        <div className="mt-[clamp(80px,10vw,160px)] grid gap-8 lg:grid-cols-12">
          <p className="label lg:col-span-3">Latest</p>
          <ul className="lg:col-span-9">
            {news.slice(0, 5).map((n, i) => (
              <li key={n.text}>
                <Rule d={i * 60} className="bg-ink-700" />
                <Fade d={i * 60 + 100} className="grid gap-1 py-5 sm:grid-cols-[7rem_1fr] sm:gap-6">
                  <span className="font-mono text-[13px] leading-7 text-paper-mute">{n.date}</span>
                  <span className="text-[16px] leading-7 text-paper-dim">
                    {n.href ? (
                      <a href={getAssetPath(n.href)} target="_blank" rel="noreferrer" className="ulink hover:text-paper">
                        {n.text}
                      </a>
                    ) : (
                      n.text
                    )}
                  </span>
                </Fade>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
