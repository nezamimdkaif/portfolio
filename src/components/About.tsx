import { about, facts } from "@/lib/meta";
import { Fade, Rule } from "./motion";

export default function About() {
  return (
    <section id="about" className="shell border-t border-line py-[clamp(64px,8vw,120px)]">
      <p className="eyebrow">About</p>
      <Fade as="p" className="mt-8 max-w-[1040px] font-serif text-[clamp(22px,2.2vw,32px)] leading-[1.4] text-ink">
        {about}
      </Fade>
      <div className="mt-[clamp(40px,5vw,64px)] grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
        {facts.map((f, i) => (
          <div key={f.k}>
            <Rule d={i * 80} />
            <Fade d={i * 80 + 100} className="py-5">
              <p className="label">{f.k}</p>
              <p className="mt-2 text-[16px] font-medium text-ink">{f.v}</p>
              <p className="mt-1 text-[13.5px] leading-snug text-ink-soft">{f.sub}</p>
            </Fade>
          </div>
        ))}
      </div>
    </section>
  );
}
