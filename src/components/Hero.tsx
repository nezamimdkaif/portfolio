import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";
import type { Media } from "@/lib/data";
import { profile } from "@/lib/data";
import CardMedia from "./CardMedia";
import { Astronaut, Drone, HeroBanner } from "./Space";

const FACTS = [
  { k: "Now", v: "Research Project Intern", sub: "Drone Electronics Lab, IIT (ISM) Dhanbad" },
  { k: "Education", v: "B.Tech, ECE", sub: "BIT Sindri · 2024–2028" },
  { k: "Competition", v: "eYRC 2026–27", sub: "Khoj-o-Drone · Stage 1 completed" },
  { k: "Earlier", v: "ISRO IRoC-U 2026", sub: "Team AADISHAKTI · reached the elimination round" },
];

const HIGHLIGHTS = [
  { v: "INR 1,00,000", l: "sponsorship secured from SAIL for the IRoC-U team" },
  { v: "50–55 people", l: "guided from drone assembly to first flight" },
  { v: "12 flight logs", l: "reviewed; a payload-test crash traced to its cause" },
  { v: "80 pages", l: "of technical documents: a 56-page report and a 24-page manual" },
];

// Real work in the first screen. Not the first item of any project card, so nothing shows twice at once.
const WORK: { m: Media; href: string; cls: string }[] = [
  { m: { kind: "video", src: "/video/flight-flyby.mp4", poster: "/img/flight-flyby-poster.jpg", alt: "Quadcopter flying over the campus", caption: "Quadcopter fly-by" }, href: "#work", cls: "row-span-2" },
  { m: { kind: "video", src: "/video/flight-test-field.mp4", poster: "/img/flight-test-field-poster.jpg", alt: "Multirotor flights on an open field", caption: "Field flight tests" }, href: "#work", cls: "aspect-[4/3]" },
  { m: { kind: "image", src: "/img/vtol-team.jpg", alt: "Team holding the fixed-wing hybrid VTOL prototype", caption: "VTOL prototype with the team" }, href: "#work", cls: "aspect-[4/3]" },
];

export default function Hero() {
  return (
    <section id="top">
      <HeroBanner>
        <div className="shell grid items-center gap-10 pb-[120px] pt-10 md:pt-14 lg:grid-cols-[1fr_1.05fr]">
          <div className="max-w-[540px]">
            <h1 className="font-display text-[clamp(34px,4.4vw,58px)] font-bold leading-[1.05] tracking-[-0.02em] text-white lg:whitespace-nowrap">
              {profile.name}
            </h1>
            <p className="mt-2 font-display text-[clamp(18px,1.9vw,24px)] font-semibold text-sun">{profile.tagline}</p>
            <p className="mt-4 text-[16.5px] leading-relaxed text-white">{profile.intro}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#work" className="btn btn-sun">
                See the projects <ArrowDown size={15} />
              </a>
              <a href="#contact" className="btn">
                <Mail size={15} /> Get in touch
              </a>
              <a href={profile.github} target="_blank" rel="noreferrer" className="btn !px-3" aria-label="GitHub" title="GitHub">
                <Github size={17} />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn !px-3" aria-label="LinkedIn" title="LinkedIn">
                <Linkedin size={17} />
              </a>
            </div>
          </div>

          {/* real work, with the characters sitting on top of the panel */}
          <div className="relative mt-16 lg:mt-12">
            <div className="pointer-events-none absolute -top-[78px] right-3 w-[84px] sm:w-[96px]">
              <div className="anim-float">
                <Astronaut />
              </div>
            </div>
            <div className="pointer-events-none absolute -top-[64px] left-4 w-[86px] sm:w-[100px]">
              <div className="relative">
                <Drone />
                <span className="anim-scan absolute left-1/2 top-[30%] aspect-square w-[70%] -translate-x-1/2 rounded-full border-2 border-mint/80" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {WORK.map((w) => (
                <a
                  key={w.m.src}
                  href={w.href}
                  className={`group relative block overflow-hidden rounded-2xl border-[3px] border-ink bg-space-deep shadow-pop transition-transform duration-200 hover:-translate-y-1 ${w.cls}`}
                >
                  <CardMedia media={[w.m]} label={w.m.caption ?? w.m.alt} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </HeroBanner>

      <div className="shell">
        <dl className="relative z-10 -mt-8 grid overflow-hidden rounded-2xl border-2 border-ink bg-white shadow-popsm sm:grid-cols-2 lg:grid-cols-4">
          {FACTS.map((f, i) => (
            <div key={f.k} className={`p-4 ${i ? "border-t-2 border-dashed border-ink/15 sm:border-t-0 sm:border-l-2" : ""} ${i === 2 ? "sm:border-l-0 sm:border-t-2 lg:border-l-2 lg:border-t-0" : ""}`}>
              <dt className="label">{f.k}</dt>
              <dd className="mt-1 font-display text-[16px] font-bold leading-snug text-ink">{f.v}</dd>
              <dd className="text-[13px] text-ink-soft">{f.sub}</dd>
            </div>
          ))}
        </dl>

        {/* highlights: numbers a reviewer can check against the work below */}
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {HIGHLIGHTS.map((h) => (
            <li key={h.v} className="rounded-2xl border-2 border-ink/80 bg-accent-sand/50 px-4 py-3">
              <span className="block font-display text-[22px] font-bold leading-tight text-ink">{h.v}</span>
              <span className="block text-[13.5px] leading-snug text-ink-body">{h.l}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
