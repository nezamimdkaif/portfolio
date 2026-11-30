import { skills } from "@/lib/data";
import { Fade, RiseHeading } from "./motion";

export default function Skills() {
  return (
    <section id="skills" className="shell py-[clamp(56px,8vw,130px)]">
      <div className="grid grid-cols-12 gap-x-4 gap-y-6">
        <p className="label col-span-12">
          <span className="text-signal">04</span> — Skills
        </p>
        <RiseHeading text="Tools I use." className="display col-span-12 text-[clamp(44px,6vw,104px)]" />
      </div>
      <div className="mt-[clamp(32px,4vw,64px)] grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((s, i) => (
          <Fade key={s.area} d={(i % 3) * 80} className="border-t border-ink-700 pt-5">
            <p className="label">{s.area}</p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {s.items.map((it) => (
                <span key={it} className="tag text-[12.5px] text-paper">
                  {it}
                </span>
              ))}
            </div>
          </Fade>
        ))}
      </div>
    </section>
  );
}
