import { experience, news } from "@/lib/data";
import { education } from "@/lib/meta";
import { getAssetPath } from "@/utils";
import SectionHead from "./SectionHead";

const DOT = ["#2CCFA8", "#FFB627", "#FF6B4A"];

export default function Log() {
  return (
    <section id="log" className="shell py-14">
      <SectionHead title="Experience" color="#2CCFA8" />
      <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr]">
        <ol className="relative space-y-5 border-l-2 border-dashed border-ink/30 pl-6">
          {experience.map((e, i) => (
            <li key={e.role} className="relative">
              <span className="absolute -left-[34px] top-5 h-4 w-4 rounded-full border-2 border-ink" style={{ background: DOT[i % 3] }} />
              <div className="rounded-2xl border-2 border-ink bg-white p-5 shadow-popsm">
                <p className="font-sans text-[13.5px] font-medium text-ink-mute">{e.period}</p>
                <h3 className="mt-1 font-display text-[19px] font-bold leading-snug text-ink">{e.role}</h3>
                <p className="text-[14px] text-ink-body">{e.org}</p>
                {e.note && <p className="mt-1 text-[13px] text-ink-soft">{e.note}</p>}
                {/* the first points are always visible: a reviewer should not need to click */}
                <ul className="mt-3 space-y-2 text-[14.5px] text-ink-body">
                  {e.points.slice(0, 2).map((pt) => (
                    <li key={pt} className="flex gap-2">
                      <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-ink" />
                      {pt}
                    </li>
                  ))}
                </ul>
                {e.photo && (
                  <figure className="mt-4">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={getAssetPath(e.photo.src)} alt={e.photo.alt} loading="lazy" className="w-full rounded-xl border-2 border-ink object-cover" />
                    <figcaption className="mt-2 text-[13.5px] text-ink-soft">{e.photo.caption}</figcaption>
                  </figure>
                )}
                {e.points.length > 2 && (
                  <details className="group mt-3">
                    <summary className="cursor-pointer list-none text-[13.5px] font-semibold text-accent">
                      <span className="group-open:hidden">Show {e.points.length - 2} more +</span>
                      <span className="hidden group-open:inline">Show less −</span>
                    </summary>
                    <ul className="mt-2 space-y-2 text-[14.5px] text-ink-body">
                      {e.points.slice(2).map((pt) => (
                        <li key={pt} className="flex gap-2">
                          <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-ink" />
                          {pt}
                        </li>
                      ))}
                    </ul>
                  </details>
                )}
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {e.tags.map((t) => (
                    <span key={t} className="tag">{t}</span>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ol>

        <aside className="space-y-5">
          {education.map((ed) => (
            <div key={ed.degree} className="rounded-2xl border-2 border-ink bg-sky/20 p-5">
              <p className="label">Education</p>
              <h3 className="mt-1 font-display text-[17px] font-bold text-ink">{ed.degree}</h3>
              <p className="text-[14px] text-ink-body">{ed.school}</p>
              <p className="mt-1 font-sans text-[13.5px] text-ink-soft">
                {ed.years}
                {ed.note ? ` · ${ed.note}` : ""}
              </p>
            </div>
          ))}
          <div className="rounded-2xl border-2 border-ink bg-white p-5">
            <p className="label">Recent updates</p>
            <ul className="mt-3 space-y-3">
              {news.slice(0, 4).map((n) => (
                <li key={n.text} className="grid grid-cols-[64px_1fr] gap-2 text-[13px] leading-snug">
                  <span className="font-sans text-[12.5px] text-ink-mute">{n.date}</span>
                  <span className="text-ink-body">
                    {n.text}
                    {n.href && (
                      <>
                        {" "}
                        <a href={getAssetPath(n.href)} target="_blank" rel="noreferrer" className="ulink font-semibold text-accent">PDF</a>
                      </>
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </section>
  );
}
