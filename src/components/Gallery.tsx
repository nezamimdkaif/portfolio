"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Media } from "@/lib/data";
import { MediaEl } from "./motion";

const PHOTO_MS = 5000; // how long a photo stays before the next item

/* One media card per project. It plays through on its own while it is on screen:
   a video moves on when it ends, a photo after a few seconds. The active dot fills
   as a progress bar; arrows, dots and swipe jump to any item. */
export default function Gallery({ media, label }: { media: Media[]; label: string }) {
  const [k, setK] = useState(0);
  const [prog, setProg] = useState(0);
  const [visible, setVisible] = useState(false);
  const n = media.length;
  const m = media[k];
  const boxRef = useRef<HTMLDivElement>(null);
  const touchX = useRef<number | null>(null);

  const go = useCallback((d: number) => {
    setProg(0);
    setK((x) => (x + d + n) % n);
  }, [n]);
  const jump = (j: number) => {
    setProg(0);
    setK(j);
  };

  // only advance while the gallery is on screen
  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // photos: fill the progress bar, then move on
  useEffect(() => {
    if (n < 2 || m.kind !== "image" || !visible) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const start = performance.now() - prog * PHOTO_MS;
    let raf = 0;
    const tick = (t: number) => {
      const f = (t - start) / PHOTO_MS;
      if (f >= 1) return go(1);
      setProg(f);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [k, visible, n, m.kind, go]);

  return (
    <figure>
      <div
        ref={boxRef}
        className="relative aspect-[4/3] overflow-hidden rounded-[10px] border border-line bg-card"
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchX.current === null || n < 2) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
          touchX.current = null;
        }}
      >
        <MediaEl
          key={m.src}
          m={m}
          loop={n < 2}
          onEnded={n > 1 ? () => go(1) : undefined}
          onTime={n > 1 ? setProg : undefined}
          className={`h-full w-full ${m.fit === "contain" ? "bg-white object-contain p-3" : "object-cover"}`}
        />
        {n > 1 && (
          <>
            <button
              onClick={() => go(-1)}
              aria-label={`Previous: ${label}`}
              className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-card/90 text-ink shadow-sm backdrop-blur transition hover:bg-card"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={() => go(1)}
              aria-label={`Next: ${label}`}
              className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-card/90 text-ink shadow-sm backdrop-blur transition hover:bg-card"
            >
              <ChevronRight size={18} />
            </button>
            <span className="absolute right-3 top-3 rounded-full bg-ink/60 px-2 py-0.5 text-[11.5px] text-white backdrop-blur">
              {k + 1} / {n}
            </span>
          </>
        )}
      </div>
      <figcaption className="mt-3 flex items-start justify-between gap-4 text-[13px] text-ink-soft">
        <span>{m.caption ?? m.alt}</span>
        {n > 1 && (
          <span className="flex shrink-0 items-center gap-1.5 pt-1">
            {media.map((x, j) => (
              <button
                key={x.src}
                onClick={() => jump(j)}
                aria-label={`Show ${x.caption ?? x.alt}`}
                className={`relative h-1.5 overflow-hidden rounded-full transition-all ${j === k ? "w-7 bg-line" : "w-1.5 bg-line hover:bg-ink-mute"}`}
              >
                {j === k && <span className="absolute inset-y-0 left-0 bg-accent" style={{ width: `${Math.min(1, prog) * 100}%` }} />}
              </button>
            ))}
          </span>
        )}
      </figcaption>
    </figure>
  );
}
