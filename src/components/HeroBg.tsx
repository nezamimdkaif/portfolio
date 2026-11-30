"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { MediaEl } from "./motion";

/* Full-screen take-off footage behind the hero text. Widescreen crop on desktop,
   the original portrait clip on phones. As you scroll away it zooms in slightly
   and darkens, so the page below takes over. */
export default function HeroBg() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const dim = useTransform(scrollYProgress, [0, 0.9], [0, 0.85]);

  return (
    <div ref={ref} aria-hidden className="absolute inset-0 overflow-hidden">
      {/* desktop: footage on the right ~65%; phones: footage on the top part */}
      <motion.div className="absolute inset-x-0 top-0 bottom-[40%] lg:bottom-0 lg:left-[35%]" style={{ scale }}>
        <div className="hidden h-full w-full lg:block">
          <MediaEl
            eager
            m={{ kind: "video", src: "/video/hero-takeoff-wide.mp4", poster: "/img/hero-takeoff-wide-poster.jpg", alt: "" }}
            className="h-full w-full object-cover object-center"
          />
        </div>
        <div className="h-full w-full lg:hidden">
          <MediaEl
            eager
            m={{ kind: "video", src: "/video/hero-takeoff-tall.mp4", poster: "/img/hero-takeoff-tall-poster.jpg", alt: "" }}
            className="h-full w-full object-cover object-[50%_45%]"
          />
        </div>
        {/* darken the top so the menu stays readable */}
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-ink-950/80 to-transparent" />
        {/* blend the footage edge into the page */}
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-transparent via-40% to-ink-950/40 lg:bg-gradient-to-r lg:from-ink-950 lg:via-transparent lg:via-30% lg:to-transparent" />
      </motion.div>
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink-950 to-transparent" />
      <motion.div className="absolute inset-0 bg-ink-950" style={{ opacity: dim }} />
    </div>
  );
}
