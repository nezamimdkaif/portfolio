"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { MediaEl } from "./motion";

/* Flight-test fly-by: the frame opens from the page width out to the full
   screen width as it scrolls into view. No text over the footage. */
export default function FlightBand() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const inset = useTransform(scrollYProgress, [0, 1], [7, 0]);
  const radius = useTransform(scrollYProgress, [0, 1], [14, 0]);
  const clip = useTransform([inset, radius] as const, ([i, r]: number[]) => `inset(0% ${i}% 0% ${i}% round ${r}px)`);

  return (
    <section aria-label="Flight test video" className="py-[clamp(24px,4vw,56px)]">
      <div ref={ref}>
        <motion.div style={{ clipPath: clip }} className="relative h-[min(82svh,760px)] w-full overflow-hidden bg-band">
          <MediaEl
            m={{ kind: "video", src: "/video/flight-flyby.mp4", poster: "/img/flight-flyby-poster.jpg", alt: "Drone flying past the camera during a flight test" }}
            className="h-full w-full object-cover"
          />
        </motion.div>
      </div>
      <p className="shell mt-3 text-[12.5px] text-ink-mute">Flight test</p>
    </section>
  );
}
