"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { MediaEl } from "./motion";

/* Flight-test fly-by. It starts as a portrait window in the middle of the screen and
   opens up to fill the whole screen as you scroll. No text over the footage. */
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

  return (
    <div ref={ref} className="relative h-[200vh]" aria-label="Flight test video">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <motion.div className="absolute inset-0" style={{ clipPath: clip }}>
          <motion.div className="h-full w-full" style={{ scale }}>
            <MediaEl
              m={{
                kind: "video",
                src: "/video/flight-flyby.mp4",
                poster: "/img/flight-flyby-poster.jpg",
                alt: "Drone flying past the camera during a flight test",
              }}
              className="h-full w-full object-cover"
            />
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
