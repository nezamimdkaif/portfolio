"use client";

import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";
import { projects } from "@/lib/data";
import { getAssetPath } from "@/utils";
import { RiseHeading } from "./motion";

/* 3D fly-through: photos from every project hang in space at different depths.
   The section pins while you scroll, and the camera moves forward through them. */

type Card = { src: string; alt: string; title: string; id: string };

// one or two stills per project (video posters stand in for videos)
const CARDS: Card[] = projects.flatMap((p) =>
  p.media
    .map((m) => ({ src: m.kind === "video" ? m.poster : m.src, alt: m.alt, title: p.title, id: p.id }))
    .filter((c): c is Card => !!c.src)
    .slice(0, 2)
);

// spread positions: x in vw, y in vh, width in vw (desktop)
const SLOTS = [
  [-30, -18, 17],
  [27, 10, 13],
  [-12, 24, 12],
  [32, -22, 15],
  [-34, 14, 14],
  [8, -26, 11],
  [24, 24, 17],
  [-22, -4, 12],
  [36, 0, 12],
  [-6, -14, 14],
  [-36, -26, 11],
  [16, 4, 15],
  [-18, 30, 13],
  [30, 26, 12],
];

const DEPTH = 650; // distance between cards along the flight path
const TRAVEL = DEPTH * (CARDS.length - 1) + 1300;

function FlyCard({ c, i, p }: { c: Card; i: number; p: MotionValue<number> }) {
  const [x, y, w] = SLOTS[i % SLOTS.length];
  const z0 = -i * DEPTH - 300;
  const z = useTransform(p, (v) => z0 + v * TRAVEL);
  const opacity = useTransform(z, [-2600, -1700, 350, 800], [0, 1, 1, 0]);
  const transform = useTransform(z, (zz) => `translate3d(${x}vw, calc(${y}vh - 50%), ${zz}px)`);
  const pe = useTransform(opacity, (o) => (o > 0.5 ? "auto" : "none"));
  return (
    <motion.div
      className="absolute left-1/2 top-1/2 -ml-[calc(var(--w)*1.1vw)] w-[calc(var(--w)*2.2vw)] lg:-ml-[calc(var(--w)*0.75vw)] lg:w-[calc(var(--w)*1.5vw)]"
      style={{ "--w": w, transform, opacity } as never}
    >
      <motion.a href={`#p-${c.id}`} style={{ pointerEvents: pe }} className="bob group block" aria-label={`${c.title}: ${c.alt}`}>
        <span className="block overflow-hidden rounded-[10px] ring-1 ring-white/10">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={getAssetPath(c.src)}
            alt=""
            loading="lazy"
            decoding="async"
            className="aspect-[4/3] w-full object-cover grayscale-[0.6] transition duration-700 group-hover:scale-105 group-hover:grayscale-0"
          />
        </span>
        <span className="label mt-2 block truncate text-[10.5px] text-paper/70 group-hover:text-signal">{c.title}</span>
      </motion.a>
    </motion.div>
  );
}

export default function FlyThrough() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const hint = useTransform(scrollYProgress, [0, 0.08], [1, 0]);
  const rx = useTransform(scrollYProgress, [0, 1], [4, -4]);

  return (
    <section id="field" aria-label="Photos from the lab and the field" className="pt-[clamp(96px,12vw,200px)]">
      <div className="shell grid grid-cols-12 gap-x-4 gap-y-6">
        <RiseHeading
          text="From the lab and the field."
          className="display col-span-12 text-[clamp(40px,5.6vw,96px)] lg:col-span-7"
        />
        <p data-rv className="rv-fade col-span-12 max-w-[52ch] text-[clamp(15px,1.15vw,18px)] leading-relaxed text-paper-dim lg:col-span-5 lg:self-end">
          Drones I have built, flown, mapped with and taught on. Keep scrolling to fly through; click any photo to open its project.
        </p>
      </div>

      <div ref={ref} className="relative" style={{ height: `${Math.max(260, CARDS.length * 26)}vh` }}>
        <div className="sticky top-0 h-[100svh] overflow-hidden" style={{ perspective: "1000px" }}>
          <motion.div className="absolute inset-0" style={{ transformStyle: "preserve-3d", rotateX: rx }}>
            {CARDS.map((c, i) => (
              <FlyCard key={c.src} c={c} i={i} p={scrollYProgress} />
            ))}
          </motion.div>
          <motion.p style={{ opacity: hint }} className="label pointer-events-none absolute inset-x-0 bottom-10 text-center">
            Scroll to fly through
          </motion.p>
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,#0E0C0B_100%)]" />
        </div>
      </div>
    </section>
  );
}
