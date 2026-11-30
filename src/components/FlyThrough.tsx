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

// spread positions: x in vw, y in vh, width in vw (desktop only)
const SLOTS = [
  [-28, -16, 20],
  [26, 12, 19],
  [-6, 22, 17],
  [30, -20, 18],
  [-32, 14, 17],
  [4, -24, 16],
  [22, 26, 19],
  [-22, -2, 17],
  [32, 2, 17],
  [-2, -8, 18],
  [-30, -24, 16],
  [14, 8, 19],
  [-16, 26, 17],
  [28, 26, 16],
]

const DEPTH = 400; // distance between cards along the flight path
const TRAVEL = DEPTH * (CARDS.length - 1) + 700; // last card ends close, still visible

function FlyCard({ c, i, p }: { c: Card; i: number; p: MotionValue<number> }) {
  const [x, y, w] = SLOTS[i % SLOTS.length];
  const z0 = -i * DEPTH - 300;
  const z = useTransform(p, (v) => z0 + v * TRAVEL);
  const opacity = useTransform(z, [-2200, -1400, 300, 650], [0, 1, 1, 0]);
  const transform = useTransform(z, (zz) => `translate3d(${x}vw, calc(${y}vh - 50%), ${zz}px)`);
  const pe = useTransform(opacity, (o) => (o > 0.5 ? "auto" : "none"));
  return (
    <motion.div className="absolute left-1/2 top-1/2" style={{ width: `${w}vw`, marginLeft: `${-w / 2}vw`, transform, opacity }}>
      <motion.a href={`#p-${c.id}`} style={{ pointerEvents: pe }} className="group block" aria-label={`${c.title}: ${c.alt}`}>
        <span className="block overflow-hidden rounded-[10px] ring-1 ring-white/10">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={getAssetPath(c.src)}
            alt=""
            loading="lazy"
            decoding="async"
            className="aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-105"
          />
        </span>
        <span className="mt-2 block font-mono text-[12px] leading-snug text-paper-dim group-hover:text-signal">{c.title}</span>
      </motion.a>
    </motion.div>
  );
}

export default function FlyThrough() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const hint = useTransform(scrollYProgress, [0, 0.08], [1, 0]);

  return (
    <section id="field" aria-label="Photos from the lab and the field" className="pt-[clamp(96px,12vw,200px)]">
      <div className="shell grid grid-cols-12 gap-x-4 gap-y-6">
        <RiseHeading
          text="From the lab and the field."
          className="display col-span-12 text-[clamp(40px,5.6vw,96px)] lg:col-span-7"
        />
        <p data-rv className="rv-fade col-span-12 max-w-[52ch] text-[clamp(15px,1.15vw,18px)] leading-relaxed text-paper-dim lg:col-span-5 lg:self-end">
          Drones I have built, flown, mapped with and taught on. Tap any photo to open its project.
        </p>
      </div>

      {/* desktop: pinned 3D fly-through */}
      <div ref={ref} className="relative hidden lg:block" style={{ height: `${Math.max(220, CARDS.length * 12)}vh` }}>
        <div className="sticky top-0 h-[100svh] overflow-hidden" style={{ perspective: "1000px" }}>
          <div className="absolute inset-0" style={{ transformStyle: "preserve-3d" }}>
            {CARDS.map((c, i) => (
              <FlyCard key={c.src} c={c} i={i} p={scrollYProgress} />
            ))}
          </div>
          <motion.p style={{ opacity: hint }} className="label pointer-events-none absolute inset-x-0 bottom-10 text-center">
            Scroll to fly through
          </motion.p>
        </div>
      </div>

      {/* phones: a swipeable strip */}
      <div className="mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-[var(--gutter)] pb-4 [scrollbar-width:none] lg:hidden">
        {CARDS.filter((c, i, a) => a.findIndex((x) => x.id === c.id) === i).map((c) => (
          <a key={c.src} href={`#p-${c.id}`} className="w-[72vw] shrink-0 snap-start">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={getAssetPath(c.src)} alt={c.alt} loading="lazy" decoding="async" className="aspect-[4/3] w-full rounded-[10px] object-cover" />
            <span className="mt-2 block truncate font-mono text-[12px] text-paper-dim">{c.title}</span>
          </a>
        ))}
      </div>
    </section>
  );
}
