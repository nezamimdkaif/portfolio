import { capabilities } from "@/lib/meta";
import { Fade, Heading } from "./motion";

/* Capabilities as a pipeline: each stage of a drone system and the tools I have used there. */
export default function Skills() {
  return (
    <section id="skills" className="border-t border-line py-[clamp(72px,10vw,140px)]">
      <div className="shell">
        <p className="eyebrow">Capabilities</p>
        <Heading text="Tools I" accent="use." className="mt-6 text-[clamp(38px,4.6vw,64px)]" />

        <div className="relative mt-[clamp(40px,5vw,72px)]">
          <div aria-hidden className="absolute left-0 right-0 top-[5px] hidden h-px bg-line lg:block" />
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-8">
            {capabilities.map((c, i) => {
              return (
                <Fade key={c.stage} d={i * 80} className="relative">
                  <span aria-hidden className="hidden h-[11px] w-[11px] rounded-full border border-accent bg-page lg:block" />
                  <h3 className="font-serif text-[26px] text-ink lg:mt-5">{c.stage}</h3>
                  <ul className="mt-4 space-y-1.5 text-[14px] text-ink-body">
                    {c.items.slice(0, 4).map((it) => (
                      <li key={it.name}>{it.name}</li>
                    ))}
                  </ul>
                </Fade>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
