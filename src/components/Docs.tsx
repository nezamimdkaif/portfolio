import { ArrowUpRight } from "lucide-react";
import { docs } from "@/lib/data";
import { getAssetPath } from "@/utils";
import { Fade, RiseHeading, Rule } from "./motion";

export default function Docs() {
  return (
    <section id="docs" className="shell py-[clamp(56px,8vw,130px)]">
      <div className="grid grid-cols-12 gap-x-4 gap-y-6">
        <p className="label col-span-12">
          <span className="text-signal">05</span> — Documentation
        </p>
        <RiseHeading text="Reports and manuals." className="display col-span-12 text-[clamp(44px,6vw,104px)] lg:col-span-7" />
        <p data-rv className="rv-fade col-span-12 max-w-[46ch] text-[clamp(15px,1.15vw,18px)] leading-relaxed text-paper-dim lg:col-span-5 lg:self-end">
          I write down what I build, so others can pick it up and use it.
        </p>
      </div>
      <div className="mt-[clamp(40px,5vw,80px)]">
        {docs.map((d, i) => (
          <div key={d.title}>
            <Rule d={i * 60} className="bg-ink-700" />
            <Fade d={i * 60 + 120}>
              <a
                href={getAssetPath(d.href)}
                target="_blank"
                rel="noreferrer"
                className="group grid grid-cols-1 gap-3 py-8 transition-colors lg:grid-cols-12 lg:gap-6"
              >
                <div className="lg:col-span-3">
                  <p className="label text-signal">{d.type}</p>
                  <p className="mt-2 font-mono text-[12.5px] text-paper-mute">{d.date}</p>
                </div>
                <div className="lg:col-span-8">
                  <h3 className="font-serif text-[clamp(22px,2.2vw,34px)] leading-tight text-paper transition-colors group-hover:text-signal">{d.title}</h3>
                  <p className="mt-2 text-[13.5px] text-paper-mute">{d.meta}</p>
                  <p className="mt-3 max-w-[70ch] text-[15px] leading-relaxed text-paper-dim">{d.inside.join(" · ")}</p>
                </div>
                <div className="hidden justify-end lg:col-span-1 lg:flex">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-ink-600 text-paper-dim transition-all duration-500 group-hover:rotate-45 group-hover:border-signal group-hover:bg-signal group-hover:text-ink-950">
                    <ArrowUpRight size={20} />
                  </span>
                </div>
              </a>
            </Fade>
          </div>
        ))}
        <Rule className="bg-ink-700" />
      </div>
    </section>
  );
}
