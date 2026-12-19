"use client";

import Lenis from "lenis";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import type { Media } from "@/lib/data";
import { getAssetPath } from "@/utils";

/* Smooth scrolling (Lenis) and the reveal-on-enter observer. Mounted once on the page. */
export function ScrollRuntime() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting || e.boundingClientRect.top < 0) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.1 }
    );
    document.querySelectorAll("[data-rv]").forEach((el) => io.observe(el));

    if (reduce) return () => io.disconnect();

    const lenis = new Lenis({ lerp: 0.12 });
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
      lenis.scrollTo(el ?? 0, { offset: el ? -56 : 0, duration: 1.2 });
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

/* Heading: plain words plus an optional italic accent part. */
export function Heading({
  as: Tag = "h2",
  text,
  accent,
  after,
  className = "",
}: {
  as?: "h1" | "h2" | "h3";
  text: string;
  accent?: string;
  after?: string;
  className?: string;
}) {
  const full = [text, accent, after].filter(Boolean).join(" ");
  const n = text.split(" ").length;
  return (
    <Tag data-rv className={`h-display ${className}`} aria-label={full}>
      <Words text={text} />
      {accent && (
        <>
          {" "}
          <Words text={accent} d={n * 40} className="italic text-accent" />
        </>
      )}
      {after && (
        <>
          {" "}
          <Words text={after} d={(n + (accent?.split(" ").length ?? 0)) * 40} />
        </>
      )}
    </Tag>
  );
}

export function Fade({ children, d = 0, className = "", as: Tag = "div" }: { children: ReactNode; d?: number; className?: string; as?: "div" | "p" | "li" | "ul" }) {
  return (
    <Tag data-rv className={`rv-fade ${className}`} style={{ "--d": `${d}ms` } as CSSProperties}>
      {children}
    </Tag>
  );
}

export function Rule({ d = 0, className = "" }: { d?: number; className?: string }) {
  return <div data-rv aria-hidden className={`rv-rule h-px bg-line ${className}`} style={{ "--d": `${d}ms` } as CSSProperties} />;
}

/* Muted video that loads when it is about to be seen and plays only while visible. */
function LazyVideo({
  m,
  className,
  loop = true,
  onEnded,
  onTime,
}: {
  m: Extract<Media, { kind: "video" }>;
  className: string;
  loop?: boolean;
  onEnded?: () => void;
  onTime?: (fraction: number) => void;
}) {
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
      loop={loop}
      onEnded={onEnded}
      onTimeUpdate={onTime ? (e) => onTime(e.currentTarget.currentTime / (e.currentTarget.duration || 1)) : undefined}
      playsInline
      preload="none"
      aria-label={m.alt || undefined}
      className={className}
    />
  );
}

export function MediaEl({
  m,
  className = "",
  eager = false,
  loop,
  onEnded,
  onTime,
}: {
  m: Media;
  className?: string;
  eager?: boolean;
  loop?: boolean;
  onEnded?: () => void;
  onTime?: (fraction: number) => void;
}) {
  if (m.kind === "video") return <LazyVideo m={m} className={className} loop={loop} onEnded={onEnded} onTime={onTime} />;
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={getAssetPath(m.src)} alt={m.alt} loading={eager ? "eager" : "lazy"} decoding="async" className={className} />;
}
