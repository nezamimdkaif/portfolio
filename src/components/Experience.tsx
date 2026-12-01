import { experience } from "@/lib/data";
import { education } from "@/lib/meta";
import { getAssetPath } from "@/utils";
import { Fade, Heading } from "./motion";

/* Timeline: heading on the left, entries on the right with a dot on a thin line. */
function Timeline({ children }: { children: React.ReactNode }) {
  return <ol className="relative border-l border-line pl-8 lg:pl-10">{children}</ol>;
}

export default function Experience() {
  return (
    <>
      <section id="experience" className="shell py-[clamp(72px,10vw,140px)]">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-[calc(var(--nav-h)+40px)]">
              <p className="eyebrow">Experience</p>
              <Heading text="Where I've" accent="worked" className="mt-6 text-[clamp(38px,4.6vw,64px)]" />
            </div>
          </div>
          <div className="lg:col-span-8">
            <Timeline>
              {experience.map((e, i) => (
                <li key={e.role} className="relative pb-12 last:pb-0">
                  <span className={`absolute -left-[37px] top-[7px] h-2.5 w-2.5 rounded-full lg:-left-[45px] ${i === 0 ? "bg-accent" : "border border-ink-mute bg-page"}`} />
                  <Fade>
                    <p className="text-[12.5px] text-ink-mute">
                      {i === 0 && <span className="mr-2 font-medium text-accent">Current</span>}
                      {e.period}
                    </p>
                    <h3 className="mt-2 font-serif text-[clamp(22px,2vw,28px)] leading-snug text-ink">{e.role}</h3>
                    <p className="mt-1 text-[14px] text-ink-soft">{e.org}</p>
                    {e.note && <p className="mt-2 text-[13.5px] italic text-ink-mute">{e.note}</p>}
                    <ul className="mt-4 space-y-2.5">
                      {e.points.slice(0, 2).map((pt) => (
                        <li key={pt} className="flex gap-3 text-[15px] leading-relaxed text-ink-body">
                          <span className="mt-[11px] h-px w-3 shrink-0 bg-accent-gold" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                    {e.points.length > 2 && (
                      <details className="group mt-3">
                        <summary className="flex cursor-pointer list-none items-center gap-2 text-[13px] font-medium text-ink-soft hover:text-ink [&::-webkit-details-marker]:hidden">
                          <span className="inline-block transition-transform duration-300 group-open:rotate-45">+</span> {e.points.length - 2} more
                        </summary>
                        <ul className="mt-3 space-y-2.5">
                          {e.points.slice(2).map((pt) => (
                            <li key={pt} className="flex gap-3 text-[15px] leading-relaxed text-ink-body">
                              <span className="mt-[11px] h-px w-3 shrink-0 bg-accent-gold" />
                              <span>{pt}</span>
                            </li>
                          ))}
                        </ul>
                      </details>
                    )}
                    <p className="mt-4 text-[12.5px] text-ink-mute">{e.tags.join(" · ")}</p>
                    {e.photo && (
                      <figure className="mt-6">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={getAssetPath(e.photo.src)} alt={e.photo.alt} loading="lazy" decoding="async" className="w-full rounded-[10px] border border-line object-cover" />
                        <figcaption className="mt-2 text-[12.5px] text-ink-mute">{e.photo.caption}</figcaption>
                      </figure>
                    )}
                  </Fade>
                </li>
              ))}
            </Timeline>
          </div>
        </div>
      </section>

      <section aria-label="Education" className="border-t border-line">
        <div className="shell grid gap-12 py-[clamp(56px,7vw,100px)] lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow">Education</p>
            <Heading text="Where I" accent="study" className="mt-6 text-[clamp(34px,4vw,56px)]" />
          </div>
          <div className="lg:col-span-8">
            <Timeline>
              {education.map((ed) => (
                <li key={ed.degree} className="relative">
                  <span className="absolute -left-[37px] top-[7px] h-2.5 w-2.5 rounded-full bg-accent lg:-left-[45px]" />
                  <Fade>
                    <p className="text-[12.5px] text-ink-mute">{ed.years}</p>
                    <h3 className="mt-2 font-serif text-[clamp(22px,2vw,28px)] leading-snug text-ink">{ed.degree}</h3>
                    <p className="mt-1 text-[14px] text-ink-soft">{ed.school}</p>
                    {ed.note && <p className="mt-1 text-[13.5px] text-ink-mute">{ed.note}</p>}
                  </Fade>
                </li>
              ))}
            </Timeline>
          </div>
        </div>
      </section>
    </>
  );
}
