"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef, useState } from "react";
import type { Media } from "@/lib/data";
import { MediaEl } from "./motion";

/* One media card per project: every photo and video, one at a time,
   with arrows, swipe, a counter and the caption underneath. */
export default function Gallery({ media, label }: { media: Media[]; label: string }) {
  const [k, setK] = useState(0);
  const n = media.length;
  const m = media[k];
  const go = (d: number) => setK((x) => (x + d + n) % n);
  const touchX = useRef<number | null>(null);

  return (
    <figure>
      <div
        className="group relative aspect-[4/3] overflow-hidden rounded-[10px] border border-line bg-card"
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchX.current === null || n < 2) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
          touchX.current = null;
        }}
      >
        <MediaEl key={m.src} m={m} className={`h-full w-full ${m.fit === "contain" ? "bg-white object-contain p-3" : "object-cover"}`} />
        {n > 1 && (
          <>
            <button
              onClick={() => go(-1)}
              aria-label={`Previous: ${label}`}
              className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-card/95 text-ink shadow-sm transition md:opacity-0 md:group-hover:opacity-100"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={() => go(1)}
              aria-label={`Next: ${label}`}
              className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-card/95 text-ink shadow-sm transition md:opacity-0 md:group-hover:opacity-100"
            >
              <ChevronRight size={18} />
            </button>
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
                onClick={() => setK(j)}
                aria-label={`Show ${x.caption ?? x.alt}`}
                className={`h-1.5 rounded-full transition-all ${j === k ? "w-5 bg-accent" : "w-1.5 bg-line hover:bg-ink-mute"}`}
              />
            ))}
          </span>
        )}
      </figcaption>
    </figure>
  );
}
