import { ArrowUpRight } from "lucide-react";
import type { CSSProperties } from "react";
import { projects, type Project } from "@/lib/data";
import { getAssetPath } from "@/utils";
import { Fade, Photo, RiseHeading, Rule } from "./motion";

/* Each project is a chapter: the text stays pinned on one side while its photos
   and videos scroll past on the other, unmasking as they arrive. */

function Chapter({ p, i }: { p: Project; i: number }) {
  const flip = i % 2 === 1;
  const n = String(i + 1).padStart(2, "0");
  return (
    <article id={`p-${p.id}`} className="scroll-mt-[var(--nav-h)] py-[clamp(56px,8vw,120px)]">
      <Rule className="mb-[clamp(40px,5vw,72px)] bg-ink-700" />
      <div className="grid grid-cols-12 gap-x-6 gap-y-10">
        <div className={`col-span-12 lg:col-span-5 ${flip ? "lg:order-2 lg:col-start-8" : ""}`}>
          <div className="lg:sticky lg:top-[calc(var(--nav-h)+6vh)]">
            <p data-rv className="rv-fade label flex items-center gap-3">
              <span className="text-signal">
                {n} / {String(projects.length).padStart(2, "0")}
              </span>
              <span className="h-px w-8 bg-ink-600" />
              <span>{p.kicker}</span>
            </p>
            <RiseHeading as="h3" text={p.title} className="display mt-5 text-[clamp(34px,3.6vw,60px)] leading-[1.04]" />
            <Fade d={200} as="p" className="mt-6 text-[clamp(15px,1.15vw,18px)] leading-relaxed text-paper-dim">
              {p.summary}
            </Fade>
            <ul className="mt-6 space-y-3">
              {p.points.map((pt, k) => (
                <Fade key={pt} as="li" d={280 + k * 80} className="flex gap-3 text-[15px] leading-relaxed text-paper-dim">
                  <span className="mt-[11px] h-px w-4 shrink-0 bg-signal" />
                  <span>{pt}</span>
                </Fade>
              ))}
            </ul>
            <Fade d={500} className="mt-7 flex flex-wrap gap-1.5">
              {p.tags.map((t) => (
                <span key={t} className="tag">
                  {t}
                </span>
              ))}
            </Fade>
            {p.links.length > 0 && (
              <Fade d={560} className="mt-6 flex flex-wrap gap-5">
                {p.links.map((l) => (
                  <a key={l.href} href={getAssetPath(l.href)} target="_blank" rel="noreferrer" className="ulink inline-flex items-center gap-1 text-[15px] text-signal">
                    {l.label} <ArrowUpRight size={15} />
                  </a>
                ))}
              </Fade>
            )}
          </div>
        </div>

        <div className={`col-span-12 space-y-[clamp(28px,4vw,64px)] lg:col-span-7 ${flip ? "lg:order-1 lg:col-start-1" : ""}`}>
          {p.media.map((m, k) => (
            <figure key={m.src} className={k % 2 === 1 && p.media.length > 2 ? "lg:ml-[16%]" : ""}>
              <Photo m={m} shift={k === 0 ? 50 : 35} className={k === 0 ? "aspect-[16/10]" : "aspect-[4/3]"} />
              {m.caption && (
                <figcaption data-rv className="rv-fade mt-3 flex gap-3 font-mono text-[12px] text-paper-mute" style={{ "--d": "300ms" } as CSSProperties}>
                  <span className="text-signal">
                    Fig. {n}.{k + 1}
                  </span>
                  <span>{m.caption}</span>
                </figcaption>
              )}
            </figure>
          ))}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="shell pt-[clamp(96px,12vw,200px)]">
      <div className="grid grid-cols-12 gap-x-4 gap-y-6">
        <p className="label col-span-12">
          <span className="text-signal">01</span> — Projects
        </p>
        <RiseHeading text="Selected work." className="display col-span-12 text-[clamp(48px,7vw,124px)] lg:col-span-7" />
        <p data-rv className="rv-fade col-span-12 max-w-[50ch] text-[clamp(15px,1.15vw,18px)] leading-relaxed text-paper-dim lg:col-span-5 lg:self-end">
          From a simulated maze to a real map, each step tested and measured.
        </p>
      </div>
      <div className="mt-[clamp(24px,4vw,64px)]">
        {projects.map((p, i) => (
          <Chapter key={p.id} p={p} i={i} />
        ))}
      </div>
    </section>
  );
}
