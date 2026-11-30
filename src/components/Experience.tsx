"use client";

import { motion, useScroll } from "framer-motion";
import { useRef } from "react";
import { experience } from "@/lib/data";
import { Fade, Photo, RiseHeading } from "./motion";

export default function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });

  return (
    <section id="work" className="shell pb-[clamp(56px,8vw,130px)]">
      <div className="grid grid-cols-12 gap-x-4 gap-y-6">
        <p className="label col-span-12">
          <span className="text-signal">03</span> — Experience
        </p>
        <RiseHeading text="Where I have worked." className="display col-span-12 text-[clamp(44px,6vw,104px)]" />
      </div>

      <div ref={ref} className="relative mt-[clamp(48px,6vw,96px)]">
        {/* progress line that fills as you scroll */}
        <div className="absolute bottom-0 left-0 top-0 hidden w-px bg-ink-700 lg:block" />
        <motion.div className="absolute left-0 top-0 hidden h-full w-px origin-top bg-signal-bright lg:block" style={{ scaleY: scrollYProgress }} />

        <div className="space-y-[clamp(64px,8vw,120px)]">
          {experience.map((e) => (
            <article key={e.role} className="grid grid-cols-12 gap-x-6 gap-y-6 lg:pl-10">
              <div className="col-span-12 lg:col-span-4">
                <div className="lg:sticky lg:top-[calc(var(--nav-h)+6vh)]">
                  <Fade>
                    <p className="font-mono text-[13px] text-signal">{e.period}</p>
                    <p className="mt-2 text-[15px] leading-snug text-paper-dim">{e.org}</p>
                  </Fade>
                </div>
              </div>
              <div className="col-span-12 lg:col-span-8">
                <RiseHeading as="h3" text={e.role} className="display text-[clamp(28px,2.8vw,46px)] leading-[1.08]" />
                {e.note && (
                  <Fade d={150} as="p" className="mt-3 text-[14px] italic text-paper-mute">
                    {e.note}
                  </Fade>
                )}
                <ul className="mt-6 space-y-3">
                  {e.points.slice(0, 2).map((pt, k) => (
                    <Fade key={pt} as="li" d={200 + k * 70} className="flex gap-3 text-[16px] leading-relaxed text-paper-dim">
                      <span className="mt-[12px] h-px w-4 shrink-0 bg-signal" />
                      <span>{pt}</span>
                    </Fade>
                  ))}
                </ul>
                {e.points.length > 2 && (
                  <details className="group mt-3">
                    <summary className="flex cursor-pointer list-none items-center gap-2 font-mono text-[12px] uppercase tracking-[0.14em] text-paper-mute transition-colors hover:text-paper [&::-webkit-details-marker]:hidden">
                      <span className="inline-block transition-transform duration-300 group-open:rotate-45">+</span> {e.points.length - 2} more
                    </summary>
                    <ul className="mt-3 space-y-3">
                      {e.points.slice(2).map((pt) => (
                        <li key={pt} className="flex gap-3 text-[16px] leading-relaxed text-paper-dim">
                          <span className="mt-[12px] h-px w-4 shrink-0 bg-signal" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </details>
                )}
                <Fade d={300} className="mt-6 flex flex-wrap gap-1.5">
                  {e.tags.map((t) => (
                    <span key={t} className="tag">
                      {t}
                    </span>
                  ))}
                </Fade>
                {e.photo && (
                  <figure className="mt-10">
                    <Photo m={{ kind: "image", src: e.photo.src, alt: e.photo.alt }} className="aspect-[16/7]" shift={40} />
                    <figcaption className="mt-3 font-mono text-[12px] text-paper-mute">{e.photo.caption}</figcaption>
                  </figure>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
