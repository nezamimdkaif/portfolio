"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { loopClosure } from "@/lib/data";
import { getAssetPath } from "@/utils";
import { Fade, Heading } from "./motion";

/* Research finding from the Drone SLAM Simulator: loop closure ON vs OFF.
   The bars fill as the section scrolls into view. */
export default function Finding() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "start 35%"] });
  const max = 0.6;
  const offW = useTransform(scrollYProgress, [0, 1], ["0%", `${(loopClosure.avgOff / max) * 100}%`]);
  const onW = useTransform(scrollYProgress, [0, 1], ["0%", `${(loopClosure.avgOn / max) * 100}%`]);

  return (
    <section id="finding" className="border-y border-line bg-band py-[clamp(72px,10vw,140px)]">
      <div className="shell grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="eyebrow">Research finding · Drone SLAM Simulator</p>
          <Heading text="Loop closure made the map" accent="worse." className="mt-6 text-[clamp(38px,4.6vw,66px)]" />
          <Fade as="p" className="mt-6 text-[16px] leading-relaxed text-ink-body">
            Cartographer 2D SLAM in a Gazebo maze, the same route flown three times per setting by a Python test pilot and compared with ground truth.
            With loop closure on, walls appear twice and slightly rotated: corridors that look alike seem to be matched to the wrong place.
          </Fade>

          <div ref={ref} className="mt-10 space-y-6">
            {[
              { label: "Loop closure OFF", v: loopClosure.avgOff, runs: loopClosure.runs.map((r) => r.off), w: offW, c: "bg-ink-mute" },
              { label: "Loop closure ON", v: loopClosure.avgOn, runs: loopClosure.runs.map((r) => r.on), w: onW, c: "bg-accent" },
            ].map((b) => (
              <div key={b.label}>
                <div className="mb-2 flex justify-between text-[13px]">
                  <span className="text-ink-soft">{b.label}</span>
                  <span className="font-medium text-ink">{b.v.toFixed(2)} m mean error</span>
                </div>
                <div className="relative h-2 rounded-full bg-line/70">
                  <motion.div className={`h-full rounded-full ${b.c}`} style={{ width: b.w }} />
                  {b.runs.map((r, i) => (
                    <span key={i} title={`run ${i + 1}: ${r.toFixed(3)} m`} className="absolute top-1/2 h-3.5 w-px -translate-y-1/2 bg-ink/60" style={{ left: `${(r / max) * 100}%` }} />
                  ))}
                </div>
              </div>
            ))}
            <p className="text-[12px] text-ink-mute">Bars: mean of 3 runs. Ticks: each run. Worst single error with loop closure on: {loopClosure.worstOn} m.</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 self-center lg:col-span-7">
          {[
            { src: "/img/lc-off.png", tag: "Loop closure OFF", note: "Walls straight and square", alt: "SLAM map with loop closure off: straight, square walls" },
            { src: "/img/lc-on.png", tag: "Loop closure ON", note: "Walls doubled and rotated", alt: "SLAM map with loop closure on: doubled, rotated walls" },
          ].map((m, i) => (
            <Fade key={m.src} d={i * 120}>
              <figure>
                <div className="aspect-square overflow-hidden rounded-[10px] border border-line bg-card p-4">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={getAssetPath(m.src)} alt={m.alt} className="h-full w-full object-contain [image-rendering:pixelated]" />
                </div>
                <figcaption className="mt-3 text-[13px]">
                  <span className={i ? "font-medium text-accent" : "font-medium text-ink"}>{m.tag}</span>
                  <span className="block text-ink-soft">{m.note}</span>
                </figcaption>
              </figure>
            </Fade>
          ))}
        </div>
      </div>
    </section>
  );
}
