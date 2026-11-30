"use client";

import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { projects, type Media, type Project } from "@/lib/data";
import { getAssetPath } from "@/utils";
import { SectionHead } from "./ui";
import { Tilt } from "./effects";

function MediaView({ m }: { m: Media }) {
  const vref = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const v = vref.current;
    if (!v) return;
    // load the video only when it is about to scroll into view, play only while visible
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setNear(true);
          v.play().catch(() => {});
        } else v.pause();
      },
      { rootMargin: "300px 0px" }
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (near) vref.current?.play().catch(() => {});
  }, [near]);
  if (m.kind === "video") {
    return <video ref={vref} src={near ? getAssetPath(m.src) : undefined} muted loop playsInline preload="none" aria-label={m.alt} className="h-full w-full object-cover" />;
  }
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={getAssetPath(m.src)} alt={m.alt} loading="lazy" decoding="async" className="h-full w-full object-cover" />;
}

function Card({ p, i }: { p: Project; i: number }) {
  const [k, setK] = useState(0);
  const n = p.media.length;
  const m = p.media[k];
  const go = (d: number) => setK((x) => (x + d + n) % n);
  const touchX = useRef<number | null>(null);
  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: (i % 2) * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col frame overflow-hidden rounded-md border border-ink-700 bg-card shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-signal-200 hover:shadow-xl hover:shadow-walnut/[0.08]"
    >
      <Tilt>
        <div
          className="relative aspect-[16/10] overflow-hidden bg-ink-800"
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current === null || n < 2) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
            touchX.current = null;
          }}
        >
          <div key={m.src} className="h-full w-full transition-transform duration-500 group-hover:scale-[1.03]">
            <MediaView m={m} />
          </div>
          <span className="absolute left-3 top-3 rounded-sm bg-card/90 px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-paper shadow-sm backdrop-blur">{p.kicker}</span>
          {m.caption && (
            <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent px-3 pb-8 pt-8 text-[12.5px] font-medium text-white">
              {m.caption}
            </span>
          )}
          {n > 1 && (
            <>
              <button
                onClick={() => go(-1)}
                aria-label="Previous photo"
                className="absolute left-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-card/90 text-paper shadow-md backdrop-blur transition hover:bg-card md:opacity-0 md:group-hover:opacity-100"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={() => go(1)}
                aria-label="Next photo"
                className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-card/90 text-paper shadow-md backdrop-blur transition hover:bg-card md:opacity-0 md:group-hover:opacity-100"
              >
                <ChevronRight size={20} />
              </button>
              <span className="absolute right-3 top-3 rounded-full bg-black/55 px-2.5 py-1 font-mono text-[11.5px] text-white">
                {k + 1} / {n}
              </span>
              <div className="absolute bottom-3 left-3 flex gap-1.5">
                {p.media.map((x, j) => (
                  <button
                    key={x.src}
                    onClick={() => setK(j)}
                    aria-label={`Show ${x.caption ?? x.alt}`}
                    className={`h-1.5 rounded-full shadow transition-all ${j === k ? "w-6 bg-white" : "w-1.5 bg-white/60 hover:bg-white"}`}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      </Tilt>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-semibold tracking-tight text-paper">{p.title}</h3>
        <p className="mt-2 text-[15px] leading-relaxed text-paper-dim">{p.summary}</p>
        <ul className="mt-4 space-y-2 text-[14px] leading-relaxed text-paper-dim">
          {p.points.map((pt) => (
            <li key={pt} className="flex gap-2.5">
              <span className="mt-[8px] h-1.5 w-1.5 shrink-0 rounded-full bg-signal" />
              <span>{pt}</span>
            </li>
          ))}
        </ul>
        <div className="mt-5 flex flex-wrap gap-1.5">
          {p.tags.map((t) => (
            <span key={t} className="rounded-sm border border-signal-100 bg-signal-50 px-2 py-0.5 font-mono text-[11.5px] text-signal-700">
              {t}
            </span>
          ))}
        </div>
        {p.links.length > 0 && (
          <div className="mt-auto flex flex-wrap gap-4 pt-5">
            {p.links.map((l) => (
              <a key={l.href} href={getAssetPath(l.href)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-[14px] font-medium text-signal hover:underline">
                {l.label} <ArrowUpRight size={15} />
              </a>
            ))}
          </div>
        )}
      </div>
    </motion.article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-page px-5 py-20 md:px-6 md:py-24">
      <SectionHead index="01" title="Projects" heading="Selected work" lead="From a simulated maze to a real map, each step tested and measured." />
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p, i) => (
          <Card key={p.id} p={p} i={i} />
        ))}
      </div>
    </section>
  );
}
