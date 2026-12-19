"use client";

import { useEffect, useRef, useState } from "react";
import type { Media } from "@/lib/data";
import { getAssetPath } from "@/utils";

const PHOTO_MS = 3500; // a photo stays this long
const VIDEO_MAX_MS = 8000; // a video plays at most this long before the next item

/* Card preview that plays through a project's photos and videos on its own while the card
   is on screen: photos cross-fade every few seconds, videos play muted. Hover pauses it. */
export default function CardMedia({ media, label }: { media: Media[]; label: string }) {
  const [k, setK] = useState(0);
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);
  const [reduce, setReduce] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const n = media.length;
  const m = media[k];

  useEffect(() => {
    setReduce(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // advance: photos after PHOTO_MS, videos after they end or VIDEO_MAX_MS
  useEffect(() => {
    if (n < 2 || !visible || paused || reduce) return;
    const t = setTimeout(() => setK((x) => (x + 1) % n), m.kind === "video" ? VIDEO_MAX_MS : PHOTO_MS);
    return () => clearTimeout(t);
  }, [k, n, visible, paused, reduce, m.kind]);

  return (
    <div ref={box} className="absolute inset-0" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      {media.map((x, i) => {
        const on = i === k;
        const fit = x.fit === "contain" ? "bg-white object-contain p-2" : "object-cover";
        return (
          <div key={x.src} className={`absolute inset-0 transition-opacity duration-700 ${on ? "opacity-100" : "opacity-0"}`} aria-hidden={!on}>
            {x.kind === "video" ? (
              on && visible ? (
                <video
                  src={getAssetPath(x.src)}
                  poster={x.poster ? getAssetPath(x.poster) : undefined}
                  muted
                  autoPlay
                  playsInline
                  loop={n < 2}
                  onEnded={() => n > 1 && setK((y) => (y + 1) % n)}
                  className={`h-full w-full ${fit}`}
                />
              ) : x.poster ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={getAssetPath(x.poster)} alt="" loading="lazy" className={`h-full w-full ${fit}`} />
              ) : null
            ) : (
              // only load photos near the current one
              (on || i === (k + 1) % n || i === 0) && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={getAssetPath(x.src)} alt={on ? x.alt : ""} loading="lazy" className={`h-full w-full ${fit}`} />
              )
            )}
          </div>
        );
      })}
      {/* caption of what is showing + progress dots */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-ink/75 to-transparent px-3 pb-2.5 pt-8">
        <span className="truncate text-[13px] font-medium text-white">{m.caption ?? m.alt}</span>
        {n > 1 && (
          <span className="flex shrink-0 gap-1" aria-label={`${label}: item ${k + 1} of ${n}`}>
            {media.map((x, i) => (
              <span key={x.src} className={`h-1.5 rounded-full transition-all ${i === k ? "w-4 bg-white" : "w-1.5 bg-white/50"}`} />
            ))}
          </span>
        )}
      </div>
    </div>
  );
}
