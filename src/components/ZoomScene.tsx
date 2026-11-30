"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { MediaEl } from "./motion";

/* Hexacopter fly-by. It starts as a portrait window in the middle of the screen and
   opens up to fill the whole screen as you scroll; then a line of text rises over it. */
export default function ZoomScene() {
  const ref = useRef<HTMLDivElement>(null);
  // horizontal inset (in %) that makes the starting window portrait-shaped on this screen
  const [startX, setStartX] = useState(34);
  useEffect(() => {
    const calc = () => {
      const winW = window.innerHeight * 0.76 * (9 / 16);
      setStartX(Math.max(6, ((window.innerWidth - winW) / 2 / window.innerWidth) * 100));
    };
    calc();
    window.addEventListener("resize", calc);
    return () => window.removeEventListener("resize", calc);
  }, []);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const open = useTransform(scrollYProgress, [0.05, 0.55], [1, 0], { clamp: true });
  const clip = useTransform(open, (k) => `inset(${12 * k}% ${startX * k}% ${12 * k}% ${startX * k}% round ${16 * k}px)`);
  const scale = useTransform(scrollYProgress, [0.05, 0.6], [1.15, 1]);
  const textY = useTransform(scrollYProgress, [0.58, 0.8], [50, 0]);
  const textO = useTransform(scrollYProgress, [0.58, 0.78], [0, 1]);
  const shade = useTransform(scrollYProgress, [0.55, 0.8], [0, 1]);
  const labelO = useTransform(scrollYProgress, [0, 0.15], [1, 0]);

  return (
    <div ref={ref} className="relative h-[240vh]" aria-label="Hexacopter flight test video">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <motion.div className="absolute inset-0" style={{ clipPath: clip }}>
          <motion.div className="h-full w-full" style={{ scale }}>
            <MediaEl
              m={{
                kind: "video",
                src: "/video/hexacopter-flyby.mp4",
                poster: "/img/hexacopter-flyby-poster.jpg",
                alt: "Hexacopter flying past the camera during a flight test",
              }}
              className="h-full w-full object-cover"
            />
          </motion.div>
          <motion.div aria-hidden style={{ opacity: shade }} className="absolute inset-0 bg-gradient-to-t from-ink-950/85 via-ink-950/20 to-transparent" />
        </motion.div>
        <motion.p style={{ opacity: labelO }} className="label absolute inset-x-0 top-[calc(var(--nav-h)+1vh)] text-center">
          Flight test · Drone Electronics Laboratory
        </motion.p>
        <div className="shell pointer-events-none absolute inset-x-0 bottom-[9vh]">
          <motion.div style={{ y: textY, opacity: textO }}>
            <p className="label text-signal">Flight test</p>
            <p className="display mt-4 max-w-[20ch] text-[clamp(32px,4vw,68px)] leading-[1.06]">
              Hexacopter fly-by, <span className="italic text-signal">Drone Electronics Laboratory.</span>
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
