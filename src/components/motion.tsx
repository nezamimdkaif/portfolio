"use client";

import Lenis from "lenis";
import { motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import type { Media } from "@/lib/data";
import { getAssetPath } from "@/utils";

/* Smooth scrolling (Lenis) and the reveal-on-enter observer. Mounted once on the page. */
export function ScrollRuntime() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // reveal: add .is-in when an element with data-rv enters the viewport (or is already above it)
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting || e.boundingClientRect.top < 0) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
    );
    document.querySelectorAll("[data-rv]").forEach((el) => io.observe(el));

    if (reduce) return () => io.disconnect();

    const lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1 });
    let raf = 0;
    const loop = (t: number) => {
      lenis.raf(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const onClick = (ev: MouseEvent) => {
      const a = (ev.target as HTMLElement).closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!a) return;
      const id = a.getAttribute("href")!.slice(1);
      const el = id === "top" ? null : document.getElementById(id);
      if (id !== "top" && !el) return;
      ev.preventDefault();
      lenis.scrollTo(el ?? 0, { offset: el ? -60 : 0, duration: 1.4 });
      history.replaceState(null, "", `#${id}`);
    };
    document.addEventListener("click", onClick);

    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      document.removeEventListener("click", onClick);
      lenis.destroy();
    };
  }, []);
  return null;
}

/* Words that rise one after another. Put data-rv on the parent heading. */
export function Words({ text, d = 0, className = "" }: { text: string; d?: number; className?: string }) {
  return (
    <>
      {text.split(" ").map((w, i, arr) => (
        <span key={i}>
          <span className={`rv-word ${className}`} aria-hidden>
            <span style={{ "--i": i, "--d": `${d}ms` } as CSSProperties}>{w}</span>
          </span>
          {i < arr.length - 1 ? " " : ""}
        </span>
      ))}
    </>
  );
}

/* Heading with rising words; screen readers get the plain text. */
export function RiseHeading({
  as: Tag = "h2",
  text,
  className = "",
  d = 0,
  children,
}: {
  as?: "h1" | "h2" | "h3" | "p";
  text: string;
  className?: string;
  d?: number;
  children?: ReactNode;
}) {
  return (
    <Tag data-rv className={className} aria-label={text}>
      <Words text={text} d={d} />
      {children}
    </Tag>
  );
}

/* Fades and lifts in when it enters the viewport. */
export function Fade({ children, d = 0, className = "", as: Tag = "div" }: { children: ReactNode; d?: number; className?: string; as?: "div" | "p" | "li" | "ul" }) {
  return (
    <Tag data-rv className={`rv-fade ${className}`} style={{ "--d": `${d}ms` } as CSSProperties}>
      {children}
    </Tag>
  );
}

/* A line that draws itself from left to right. */
export function Rule({ d = 0, className = "" }: { d?: number; className?: string }) {
  return <div data-rv aria-hidden className={`rv-rule h-px bg-ink-600 ${className}`} style={{ "--d": `${d}ms` } as CSSProperties} />;
}

/* Muted video that loads when it is about to be seen and plays only while visible. */
function LazyVideo({ m, className }: { m: Extract<Media, { kind: "video" }>; className: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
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
    if (near) ref.current?.play().catch(() => {});
  }, [near]);
  return (
    <video
      ref={ref}
      src={near ? getAssetPath(m.src) : undefined}
      poster={m.poster ? getAssetPath(m.poster) : undefined}
      muted
      loop
      playsInline
      preload="none"
      aria-label={m.alt}
      className={className}
    />
  );
}

export function MediaEl({ m, className = "", eager = false }: { m: Media; className?: string; eager?: boolean }) {
  if (m.kind === "video") return <LazyVideo m={m} className={className} />;
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={getAssetPath(m.src)} alt={m.alt} loading={eager ? "eager" : "lazy"} decoding="async" className={className} />;
}

/* Photo or video that unmasks on enter and drifts slower than the page (parallax). */
export function Photo({
  m,
  className = "",
  style,
  shift = 40,
  d = 0,
  eager = false,
}: {
  m: Media;
  className?: string;
  style?: CSSProperties;
  shift?: number;
  d?: number;
  eager?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [shift, -shift]);
  return (
    <div ref={ref} data-rv className={`rv-photo relative ${className}`} style={{ ...style, "--d": `${d}ms` } as CSSProperties}>
      <div className="rv-clip absolute inset-0 overflow-hidden bg-ink-800">
        <motion.div className="absolute inset-x-0" style={{ top: -shift, height: `calc(100% + ${shift * 2}px)`, y }}>
          <MediaEl m={m} eager={eager} className="rv-media h-full w-full object-cover" />
        </motion.div>
      </div>
    </div>
  );
}

/* Paragraph whose words light up as you scroll through it. */
export function ScrubText({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 45%"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => ref.current?.style.setProperty("--p", v.toFixed(4)));
  const words = text.split(" ");
  const n = words.length;
  return (
    <p ref={ref} className={className} style={{ "--p": 0 } as CSSProperties}>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {words.map((w, i) => (
          <span
            key={i}
            style={{
              opacity: `calc(0.16 + 0.84 * clamp(0, (var(--p) - ${i / n}) * ${n / 1.5}, 1))`,
              transition: "opacity 0.15s linear",
            }}
          >
            {w}{" "}
          </span>
        ))}
      </span>
    </p>
  );
}

/* Large outlined text that slides sideways as the page scrolls. */
export function ScrollMarquee({ text }: { text: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x1 = useTransform(scrollYProgress, [0, 1], ["0%", "-35%"]);
  const x2 = useTransform(scrollYProgress, [0, 1], ["-35%", "0%"]);
  return (
    <div ref={ref} aria-hidden className="overflow-hidden py-[clamp(40px,8vw,110px)]">
      <motion.p style={{ x: x1 }} className="display whitespace-nowrap text-[clamp(56px,10vw,170px)] text-outline text-paper/40">
        {text} {text}
      </motion.p>
      <motion.p style={{ x: x2 }} className="display mt-2 whitespace-nowrap text-[clamp(56px,10vw,170px)] italic text-signal-bright/80">
        {text} {text}
      </motion.p>
    </div>
  );
}
