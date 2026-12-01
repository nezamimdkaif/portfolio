import { about, facts } from "@/lib/meta";
import { Fade, Heading, Rule } from "./motion";

export default function About() {
  return (
    <section id="about" className="shell py-[clamp(72px,10vw,140px)]">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="eyebrow">About</p>
          <Heading text="Hello, I'm" accent="Kaif." className="mt-6 text-[clamp(40px,5vw,72px)]" />
        </div>
        <div className="lg:col-span-7">
          <Fade as="p" className="font-serif text-[clamp(20px,1.8vw,26px)] leading-[1.45] text-ink">
            {about}
          </Fade>
          <div className="mt-12 grid gap-x-10 sm:grid-cols-2">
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
        </div>
      </div>
    </section>
  );
}
