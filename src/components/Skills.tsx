import { projects } from "@/lib/data";
import { capabilities } from "@/lib/meta";
import { Fade, Heading } from "./motion";

const titleOf = (id: string) => projects.find((p) => p.id === id)?.title ?? id;

/* Capabilities as a pipeline: each stage of a drone system, the tools I have used
   there, and the projects where they were used. */
export default function Skills() {
  return (
    <section id="skills" className="border-y border-line bg-band py-[clamp(72px,10vw,140px)]">
      <div className="shell">
        <p className="eyebrow">Capabilities</p>
        <Heading text="From sensor to" accent="flight." className="mt-6 text-[clamp(38px,4.6vw,64px)]" />

        <div className="relative mt-[clamp(40px,5vw,72px)]">
          <div aria-hidden className="absolute left-0 right-0 top-[5px] hidden h-px bg-line lg:block" />
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-8">
            {capabilities.map((c, i) => {
              const used = Array.from(new Set(c.items.flatMap((it) => it.usedIn)));
              return (
                <Fade key={c.stage} d={i * 80} className="relative">
                  <span aria-hidden className="hidden h-[11px] w-[11px] rounded-full border border-accent bg-band lg:block" />
                  <h3 className="font-serif text-[26px] text-ink lg:mt-5">{c.stage}</h3>
                  <ul className="mt-4 space-y-1.5 text-[14px] text-ink-body">
                    {c.items.map((it) => (
                      <li key={it.name}>{it.name}</li>
                    ))}
                  </ul>
                  <p className="label mt-5">Used in</p>
                  <p className="mt-1.5 text-[12.5px] leading-relaxed text-ink-soft">
                    {used.map((id, k) => (
                      <span key={id}>
                        <a href={`#p-${id}`} className="hover:text-accent">
                          {titleOf(id)}
                        </a>
                        {k < used.length - 1 ? ", " : ""}
                      </span>
                    ))}
                  </p>
                </Fade>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
