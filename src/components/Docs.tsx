import { ArrowUpRight } from "lucide-react";
import { docs } from "@/lib/data";
import { getAssetPath } from "@/utils";
import { Fade, Heading } from "./motion";

export default function Docs() {
  return (
    <section id="docs" className="shell py-[clamp(72px,10vw,140px)]">
      <p className="eyebrow">Documentation</p>
      <Heading text="Reports and" accent="manuals." className="mt-6 text-[clamp(38px,4.6vw,64px)]" />
      <div className="mt-[clamp(32px,4vw,56px)] border-t border-line">
        {docs.map((d, i) => (
          <Fade key={d.title} d={i * 60}>
            <a href={getAssetPath(d.href)} target="_blank" rel="noreferrer" className="group grid gap-2 border-b border-line py-6 lg:grid-cols-12 lg:gap-6">
              <div className="lg:col-span-3">
                <p className="label text-accent">{d.type}</p>
                <p className="mt-1.5 text-[13px] text-ink-mute">{d.date}</p>
              </div>
              <div className="lg:col-span-8">
                <h3 className="font-serif text-[clamp(20px,1.9vw,26px)] leading-snug text-ink transition-colors group-hover:text-accent">{d.title}</h3>
                <p className="mt-1.5 text-[13.5px] text-ink-mute">{d.meta}</p>
                <p className="mt-2 max-w-[70ch] text-[14.5px] leading-relaxed text-ink-body">{d.inside.join(" · ")}</p>
              </div>
              <div className="hidden justify-end lg:col-span-1 lg:flex">
                <ArrowUpRight size={20} className="text-ink-mute transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
              </div>
            </a>
          </Fade>
        ))}
      </div>
    </section>
  );
}
