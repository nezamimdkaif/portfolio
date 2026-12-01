"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useEffect, useState } from "react";
import { profile, sections } from "@/lib/data";
import { getAssetPath } from "@/utils";

export default function Nav() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const [active, setActive] = useState("top");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const els = sections.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver((entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)), {
      rootMargin: "-45% 0px -50% 0px",
    });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line/70 bg-page/85 backdrop-blur-md">
      <div className="shell flex h-[var(--nav-h)] items-center justify-between">
        <a href="#top" className="flex items-center gap-2.5 font-serif text-[18px] text-ink">
          <span aria-hidden className="flex h-6 w-6 items-center justify-center rounded-full border border-ink/40 font-sans text-[10px] font-semibold">
            K
          </span>
          {profile.name}
        </a>
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Sections">
          {sections.filter((s) => ["about", "work", "experience", "skills"].includes(s.id)).map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className={`text-[13.5px] transition-colors ${active === s.id ? "text-ink underline decoration-accent-gold underline-offset-[6px]" : "text-ink-soft hover:text-ink"}`}
            >
              {s.label}
            </a>
          ))}
          <a href={getAssetPath(profile.resume)} target="_blank" rel="noreferrer" className="text-[13.5px] text-ink-soft hover:text-ink">
            Resume ↗
          </a>
          <a href="#contact" className="btn px-3.5 py-1.5">
            Get in touch
          </a>
        </nav>
        <button className="relative h-10 w-10 lg:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
          <span className={`absolute left-2 right-2 h-px bg-ink transition-transform duration-300 ${open ? "top-5 rotate-45" : "top-4"}`} />
          <span className={`absolute left-2 right-2 h-px bg-ink transition-transform duration-300 ${open ? "top-5 -rotate-45" : "top-6"}`} />
        </button>
      </div>
      <motion.div className="h-px origin-left bg-accent-gold" style={{ scaleX: progress }} />
      {open && (
        <nav className="shell border-t border-line pb-6 pt-3 lg:hidden" aria-label="Sections">
          {sections.slice(1).map((s) => (
            <a key={s.id} href={`#${s.id}`} onClick={() => setOpen(false)} className="block py-2 font-serif text-2xl text-ink">
              {s.label}
            </a>
          ))}
          <a href={getAssetPath(profile.resume)} target="_blank" rel="noreferrer" className="mt-3 block text-[15px] text-accent">
            Resume (PDF) ↗
          </a>
        </nav>
      )}
    </header>
  );
}
