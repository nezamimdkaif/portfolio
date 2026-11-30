import { skills } from "@/lib/data";
import { Fade, RiseHeading, Rule } from "./motion";

export default function Skills() {
  return (
    <section id="skills" className="shell py-[clamp(56px,8vw,130px)]">
      <div className="grid grid-cols-12 gap-x-4 gap-y-6">
        <p className="label col-span-12">
          <span className="text-signal">04</span> — Skills
        </p>
        <RiseHeading text="Tools I use." className="display col-span-12 text-[clamp(44px,6vw,104px)] lg:col-span-7" />
        <p data-rv className="rv-fade col-span-12 max-w-[46ch] text-[clamp(15px,1.15vw,18px)] leading-relaxed text-paper-dim lg:col-span-5 lg:self-end">
          Python first, ROS 2 every day, and enough hardware to wire up what I write.
        </p>
      </div>
      <div className="mt-[clamp(40px,5vw,80px)]">
        {skills.map((s, i) => (
          <div key={s.area}>
            <Rule d={i * 60} className="bg-ink-700" />
            <Fade d={i * 60 + 120} className="grid grid-cols-1 gap-3 py-6 lg:grid-cols-12 lg:gap-6">
              <p className="label pt-1 lg:col-span-3">{s.area}</p>
              <p className="min-w-0 font-serif text-[clamp(19px,1.7vw,26px)] leading-snug text-paper lg:col-span-9">
                {s.items.map((it, k) => (
                  <span key={it}>
                    {it}
                    {k < s.items.length - 1 && <span className="px-2 text-ink-600">/</span>}{" "}
                  </span>
                ))}
              </p>
            </Fade>
          </div>
        ))}
        <Rule className="bg-ink-700" />
      </div>
    </section>
  );
}
