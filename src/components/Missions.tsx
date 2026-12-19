"use client";

import { ArrowUpRight, X } from "lucide-react";
import { useEffect, useState } from "react";
import { projects, type Project } from "@/lib/data";
import { cardOrder, projectMeta } from "@/lib/meta";
import { getAssetPath } from "@/utils";
import CardMedia from "./CardMedia";
import Gallery from "./Gallery";
import SectionHead from "./SectionHead";

const byId = Object.fromEntries(projects.map((p) => [p.id, p]));

export default function Missions() {
  const [open, setOpen] = useState<string | null>(null);
  const cards = cardOrder.filter((c) => byId[c.id]);

  return (
    <section id="work" className="shell py-14">
      <SectionHead title="Projects" color="#FFB627" note="Real hardware first. Open a card for photos, videos, details and reports." />
      {/* one card style for every project; an unfinished last row is centred */}
      <div className="flex flex-wrap justify-center gap-5">
        {cards.map((c) => (
          <div key={c.id} className="flex w-full sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-13.34px)]">
            <Card p={byId[c.id]} result={c.result} color={c.color} onOpen={() => setOpen(c.id)} />
          </div>
        ))}
      </div>
      {open && <Modal p={byId[open]} color={cards.find((c) => c.id === open)!.color} onClose={() => setOpen(null)} />}
    </section>
  );
}

function Card({ p, result, color, onOpen }: { p: Project; result: string; color: string; onOpen: () => void }) {
  const meta = projectMeta[p.id];
  return (
    <button
      onClick={onOpen}
      className="group flex w-full flex-col overflow-hidden rounded-[22px] border-2 border-ink bg-white text-left shadow-popsm transition-all duration-200 hover:-translate-y-1 hover:shadow-pop"
    >
      <div className={`relative w-full overflow-hidden border-b-2 border-ink aspect-[16/10]`} style={{ background: color }}>
        <CardMedia media={p.media} label={p.title} />
        <span className="absolute left-3 top-3 z-10 rounded-full border-2 border-ink px-2.5 py-0.5 font-sans text-[12px] font-semibold text-ink" style={{ background: color }}>
          {meta?.status ?? p.kicker}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <p className="label">{p.kicker}</p>
        <h3 className={`mt-1 font-display font-bold leading-tight text-ink text-[19px]`}>{p.title}</h3>
        <p className={`mt-2 text-ink-body text-[14px]`}>{result}</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {p.tags.slice(0, 4).map((t) => (
            <span key={t} className="tag">{t}</span>
          ))}
        </div>
        <span className="mt-auto flex items-center gap-1 pt-3 text-[13px] font-semibold text-accent">
          Open details <ArrowUpRight size={14} />
        </span>
      </div>
    </button>
  );
}

function Modal({ p, color, onClose }: { p: Project; color: string; onClose: () => void }) {
  const meta = projectMeta[p.id];
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", k);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", k);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-ink/60 p-3 backdrop-blur-sm sm:p-8" onClick={onClose} data-lenis-prevent>
      <div role="dialog" aria-modal="true" aria-label={p.title} className="relative w-full max-w-[1000px] rounded-[26px] border-[3px] border-ink bg-page shadow-pop" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-start justify-between gap-4 rounded-t-[23px] border-b-2 border-ink p-5" style={{ background: color }}>
          <div>
            <p className="font-sans text-[13px] font-medium text-ink">{p.kicker}</p>
            <h3 className="mt-1 font-display text-[clamp(22px,3vw,32px)] font-bold leading-tight text-ink">{p.title}</h3>
          </div>
          <button onClick={onClose} aria-label="Close" autoFocus className="grid h-10 w-10 shrink-0 place-items-center rounded-full border-2 border-ink bg-white">
            <X size={18} />
          </button>
        </div>
        <div className="grid gap-6 p-5 lg:grid-cols-[1.25fr_1fr]">
          <Gallery media={p.media} label={p.title} />
          <div>
            <p className="text-[15px] leading-relaxed text-ink-body">{p.summary}</p>
            {meta && (
              <dl className="mt-4 divide-y divide-line overflow-hidden rounded-2xl border-2 border-ink bg-white text-[13.5px]">
                {meta.specs.map((s) => (
                  <div key={s.k} className="grid grid-cols-[96px_1fr] gap-3 px-3 py-2">
                    <dt className="font-sans text-[12px] font-semibold uppercase text-ink-mute">{s.k}</dt>
                    <dd className="text-ink">{s.v}</dd>
                  </div>
                ))}
                {meta.myPart && (
                  <div className="grid grid-cols-[96px_1fr] gap-3 px-3 py-2">
                    <dt className="font-sans text-[12px] font-semibold uppercase text-ink-mute">My part</dt>
                    <dd className="text-ink">{meta.myPart}</dd>
                  </div>
                )}
              </dl>
            )}
            <ul className="mt-4 space-y-2 text-[14px] text-ink-body">
              {p.points.map((pt) => (
                <li key={pt} className="flex gap-2">
                  <span className="mt-[7px] h-2 w-2 shrink-0 rounded-full border border-ink" style={{ background: color }} />
                  {pt}
                </li>
              ))}
            </ul>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {p.tags.map((t) => (
                <span key={t} className="tag">{t}</span>
              ))}
            </div>
            {p.links.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-2">
                {p.links.map((l) => (
                  <a key={l.href} href={getAssetPath(l.href)} target="_blank" rel="noreferrer" className="btn btn-sun !text-[13px]">
                    {l.label} <ArrowUpRight size={14} />
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
