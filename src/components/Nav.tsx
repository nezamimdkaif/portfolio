"use client";

import { motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { useEffect, useState } from "react";
import { profile, sections } from "@/lib/data";
import { getAssetPath } from "@/utils";

export default function Nav() {
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const [active, setActive] = useState("top");
  const [open, setOpen] = useState(false);

  // hide while scrolling down, show again when scrolling up
  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > prev && y > 400 && !open);
    setSolid(y > 40);
  });

  useEffect(() => {
    const els = sections.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver((entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)), {
      rootMargin: "-45% 0px -50% 0px",
    });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[transform,background-color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        hidden ? "-translate-y-full" : "translate-y-0"
      } ${solid || open ? "bg-ink-950/75 backdrop-blur-md" : "bg-transparent"}`}
    >
      <div className="shell flex h-[var(--nav-h)] items-center justify-between">
        <a href="#top" className="font-serif text-[19px] tracking-tight text-paper">
          {profile.name}
        </a>
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Sections">
          {sections.slice(1).map((s) => (
            <a key={s.id} href={`#${s.id}`} className={`ulink text-[14px] transition-colors ${active === s.id ? "text-paper" : "text-paper/60 hover:text-paper"}`}>
              {s.label}
            </a>
          ))}
          <a href={getAssetPath(profile.resume)} target="_blank" rel="noreferrer" className="btn btn-primary px-4 py-1.5">
            Resume
          </a>
        </nav>
        <button className="relative h-10 w-10 lg:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
          <span className={`absolute left-2 right-2 h-px bg-paper transition-transform duration-500 ${open ? "top-5 rotate-45" : "top-4"}`} />
          <span className={`absolute left-2 right-2 h-px bg-paper transition-transform duration-500 ${open ? "top-5 -rotate-45" : "top-6"}`} />
        </button>
      </div>
      <motion.div className="h-px origin-left bg-signal-bright/80" style={{ scaleX: progress }} />
      {open && (
        <nav className="shell pb-6 pt-2 lg:hidden" aria-label="Sections">
          {sections.slice(1).map((s) => (
            <a key={s.id} href={`#${s.id}`} onClick={() => setOpen(false)} className="display block py-2 text-3xl text-paper">
              {s.label}
            </a>
          ))}
          <a href={getAssetPath(profile.resume)} target="_blank" rel="noreferrer" className="btn btn-primary mt-4">
            Resume (PDF)
          </a>
        </nav>
      )}
    </header>
  );
}
