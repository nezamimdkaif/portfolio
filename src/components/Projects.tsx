import { ArrowRight, ArrowUpRight } from "lucide-react";
import { projects, type Project } from "@/lib/data";
import { projectMeta } from "@/lib/meta";
import { getAssetPath } from "@/utils";
import Gallery from "./Gallery";
import { Fade, Heading, Rule } from "./motion";

function Chapter({ p, i }: { p: Project; i: number }) {
  const meta = projectMeta[p.id];
  const flip = i % 2 === 1;
  return (
    <article id={`p-${p.id}`} className="scroll-mt-[calc(var(--nav-h)+16px)] py-[clamp(48px,7vw,96px)]">
      <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
        <Fade className={`lg:col-span-7 ${flip ? "lg:order-2" : ""}`}>
          <Gallery media={p.media} label={p.title} />
        </Fade>

        <div className={`lg:col-span-5 ${flip ? "lg:order-1" : ""}`}>
          {meta && (
            <p className="label">
              {meta.domain} <span className="mx-1.5 text-line">·</span> <span className="text-accent">{meta.status}</span>
            </p>
          )}
          <Heading as="h3" text={p.title} className="mt-4 text-[clamp(30px,3vw,44px)] leading-[1.08]" />
          <Fade as="p" d={150} className="mt-5 text-[15.5px] leading-relaxed text-ink-body">
            {p.summary}
          </Fade>
          {meta?.myPart && (
            <Fade as="p" d={200} className="mt-4 text-[15px] leading-relaxed text-ink-body">
              <span className="font-semibold text-ink">My part: </span>
              {meta.myPart}
            </Fade>
          )}

          {meta && (
            <Fade d={250} className="mt-7">
              <dl className="divide-y divide-line border-y border-line">
                {meta.specs.map((s) => (
                  <div key={s.k} className="grid grid-cols-[7.5rem_1fr] gap-4 py-3 text-[14px]">
                    <dt className="text-ink-mute">{s.k}</dt>
                    <dd className="text-ink">{s.v}</dd>
                  </div>
                ))}
              </dl>
            </Fade>
          )}

          <Fade d={300} className="mt-5">
            <p className="text-[12.5px] leading-relaxed text-ink-mute">{p.tags.join(" · ")}</p>
            <details className="group mt-4">
              <summary className="flex cursor-pointer list-none items-center gap-2 text-[13px] font-medium text-ink-soft transition-colors hover:text-ink [&::-webkit-details-marker]:hidden">
                <span className="inline-block transition-transform duration-300 group-open:rotate-45">+</span> Details
              </summary>
              <ul className="mt-3 space-y-2.5">
                {p.points.map((pt) => (
                  <li key={pt} className="flex gap-3 text-[14.5px] leading-relaxed text-ink-body">
                    <span className="mt-[10px] h-px w-3 shrink-0 bg-accent-gold" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </details>
            {p.links.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-5">
                {p.links.map((l) => (
                  <a key={l.href} href={getAssetPath(l.href)} target="_blank" rel="noreferrer" className="ulink inline-flex items-center gap-1 text-[14px] text-accent">
                    {l.label} <ArrowUpRight size={14} />
                  </a>
                ))}
              </div>
            )}
          </Fade>
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="work" className="shell pt-[clamp(72px,10vw,140px)]">
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="eyebrow">Work</p>
          <Heading text="Selected" accent="work." className="mt-6 text-[clamp(40px,5vw,72px)]" />
        </div>
      </div>

      {/* index */}
      <div className="mt-[clamp(40px,5vw,72px)]">
        <Rule />
        <ul>
          {projects.map((p, i) => {
            const meta = projectMeta[p.id];
            return (
              <li key={p.id}>
                <Fade d={i * 50}>
                  <a href={`#p-${p.id}`} className="group grid grid-cols-[1fr_auto] items-center gap-4 border-b border-line py-4 sm:grid-cols-[1fr_10rem_12rem_auto]">
                    <span className="font-serif text-[clamp(18px,1.6vw,22px)] text-ink transition-colors group-hover:text-accent">{p.title}</span>
                    <span className="hidden text-[13px] text-ink-mute sm:block">{meta?.domain}</span>
                    <span className="hidden text-[13px] text-accent sm:block">{meta?.status}</span>
                    <ArrowRight size={16} className="text-ink-mute transition-transform group-hover:translate-x-1 group-hover:text-ink" />
                  </a>
                </Fade>
              </li>
            );
          })}
        </ul>
      </div>

      <div>
        {projects.map((p, i) => (
          <div key={p.id}>
            {i > 0 && <Rule />}
            <Chapter p={p} i={i} />
          </div>
        ))}
      </div>
    </section>
  );
}
