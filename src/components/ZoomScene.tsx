"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { MediaEl } from "./motion";

/* A small framed flight video that grows to fill the screen as you scroll,
   then a line of text rises over it. */
export default function ZoomScene() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const inset = useTransform(scrollYProgress, [0, 0.55], [22, 0]);
  const radius = useTransform(scrollYProgress, [0, 0.55], [16, 0]);
  // wide screens: start as a landscape window; phones: a near full-width window
  const clip = useTransform([inset, radius] as const, ([i, r]: number[]) => {
    const fx = typeof window !== "undefined" && window.innerWidth < 768 ? 0.35 : 1.6;
    return `inset(${i}% ${i * fx}% ${i}% ${i * fx}% round ${r}px)`;
  });
  const scale = useTransform(scrollYProgress, [0, 0.6], [1.25, 1]);
  const textY = useTransform(scrollYProgress, [0.5, 0.75], [60, 0]);
  const textO = useTransform(scrollYProgress, [0.5, 0.72], [0, 1]);
  const shade = useTransform(scrollYProgress, [0.45, 0.75], [0, 0.55]);
  const labelO = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  return (
    <div ref={ref} className="relative mt-[clamp(40px,6vw,96px)] h-[260vh]" aria-label="Flight test video">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <motion.div className="absolute inset-0" style={{ clipPath: clip }}>
          <motion.div className="h-full w-full" style={{ scale }}>
            <MediaEl
              m={{
                kind: "video",
                src: "/video/flight-test-high-alt.mp4",
                poster: "/img/flight-test-high-alt-poster.jpg",
                alt: "Multirotor flying at height during a flight test",
              }}
              className="h-full w-full object-cover"
            />
          </motion.div>
          <motion.div className="absolute inset-0 bg-ink-950" style={{ opacity: shade }} />
        </motion.div>
        <motion.p style={{ opacity: labelO }} className="label absolute inset-x-0 top-[calc(var(--nav-h)+2vh)] text-center">
          Flight test · Drone Electronics Laboratory
        </motion.p>
        <motion.div style={{ y: textY, opacity: textO }} className="shell absolute inset-x-0 bottom-[12vh]">
          <p className="label text-signal">Simulation → hardware</p>
          <p className="display mt-4 max-w-[16ch] text-[clamp(40px,6vw,104px)] leading-[1.02]">
            Tested in the air, <span className="italic text-signal">not only in simulation.</span>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
