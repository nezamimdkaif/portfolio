import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import type { CSSProperties } from "react";
import { availability, profile } from "@/lib/data";
import { getAssetPath } from "@/utils";
import { Fade, Photo, Words } from "./motion";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-[var(--nav-h)] lg:flex lg:min-h-[100svh] lg:items-center">
      <div className="shell relative z-10 pt-10 sm:pt-14 lg:pt-0">
        <div className="flex flex-col gap-8 lg:max-w-[46vw]">
          <Fade className="label flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="text-paper">{profile.role}</span>
            <span className="h-px w-8 bg-ink-600" />
            <span className="flex items-center gap-2 text-signal">
              <span className="h-1.5 w-1.5 rounded-full bg-signal" />
              {availability}
            </span>
          </Fade>

          <h1 data-rv className="display text-[clamp(44px,min(6.4vw,11.5vh),112px)]" aria-label={profile.tagline}>
            <span className="block">
              <Words text="I build autonomy" d={150} />
            </span>
            <span className="block">
              <Words text="for robots that fly" d={280} />
            </span>
            <span className="block">
              <span className="redact" style={{ "--d": "1100ms" } as CSSProperties}>
                <Words text="without GPS." d={410} className="italic text-signal" />
                <span className="redact-bar" aria-hidden />
              </span>
            </span>
          </h1>

          <Fade d={900} className="max-w-[560px]">
            <p className="text-[clamp(16px,1.25vw,19px)] leading-relaxed text-paper-dim">
              I&apos;m <span className="text-paper">{profile.name}</span>, a third-year ECE undergraduate at BIT Sindri (B.Tech, 2024–2028) and Project
              Intern at the Drone Electronics Laboratory, IIT (ISM) Dhanbad.
            </p>
          </Fade>

          <Fade d={1050} className="flex flex-wrap items-center gap-x-6 gap-y-4">
            <a href={getAssetPath(profile.resume)} target="_blank" rel="noreferrer" className="btn btn-primary">
              Resume <ArrowUpRight size={16} />
            </a>
            <a href="#projects" className="ulink text-[15px] text-paper/80 hover:text-paper">
              See the work →
            </a>
            <span className="flex items-center gap-1">
              {[
                { href: profile.github, icon: Github, label: "GitHub" },
                { href: profile.linkedin, icon: Linkedin, label: "LinkedIn" },
                { href: `mailto:${profile.email}`, icon: Mail, label: "Email" },
              ].map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full text-paper-dim transition-colors hover:bg-ink-800 hover:text-paper"
                >
                  <Icon size={18} />
                </a>
              ))}
            </span>
          </Fade>
        </div>
      </div>

      {/* three photos at different depths: each drifts at its own speed while scrolling */}
      <div className="pointer-events-none relative mt-14 h-[110vw] sm:h-[88vw] lg:absolute lg:inset-0 lg:mt-0 lg:h-auto">
        <figure className="absolute left-[4vw] top-0 w-[62vw] lg:left-auto lg:right-[5vw] lg:top-[calc(var(--nav-h)+6vh)] lg:w-[30vw]">
          <Photo
            eager
            shift={60}
            d={350}
            className="aspect-[4/5]"
            m={{ kind: "image", src: "/img/airmouse-drone.jpg", alt: "The AirMouse quadcopter with a 2D LiDAR on top" }}
          />
          <figcaption data-rv className="rv-fade label mt-3" style={{ "--d": "1300ms" } as CSSProperties}>
            AirMouse · indoor GPS-denied mapping
          </figcaption>
        </figure>
        <div className="absolute bottom-0 right-[4vw] w-[44vw] lg:bottom-[8vh] lg:left-[45vw] lg:right-auto lg:w-[17vw]">
          <Photo
            shift={110}
            d={550}
            className="aspect-[4/3]"
            m={{ kind: "image", src: "/img/vtol-night-flight-test-poster.jpg", alt: "Fixed-wing hybrid VTOL during a night flight test" }}
          />
        </div>
        <div className="absolute right-[6vw] top-[-6vw] w-[26vw] lg:right-[2vw] lg:top-[calc(var(--nav-h)+2vh)] lg:w-[10vw]">
          <Photo shift={30} d={700} className="aspect-square" m={{ kind: "image", src: "/img/micro-fpv.jpg", alt: "Mini whoop micro FPV drone held in hand" }} />
        </div>
      </div>

      <a href="#about" className="absolute bottom-6 left-[var(--gutter)] hidden items-center gap-3 lg:flex" aria-label="Scroll down">
        <span className="relative block h-10 w-px overflow-hidden bg-ink-700">
          <span className="cue absolute inset-0 bg-paper" />
        </span>
        <span className="label flex items-center gap-1">
          Scroll <ArrowDown size={12} />
        </span>
      </a>
    </section>
  );
}
