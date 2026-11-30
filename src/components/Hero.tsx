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
          <Fade className="label flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
            <span className="text-paper">{profile.role}</span>
            <span className="hidden h-px w-8 bg-ink-600 sm:block" />
            <span className="flex items-center gap-2 whitespace-nowrap text-[11px] tracking-[0.1em] text-signal sm:text-[12px] sm:tracking-[0.16em]">
              <span className="h-1.5 w-1.5 rounded-full bg-signal" />
              {availability}
            </span>
          </Fade>

          <h1 data-rv className="display text-[clamp(52px,min(7.4vw,13vh),132px)] leading-[0.95]" aria-label={profile.name}>
            <span className="block">
              <Words text="Md Kaif" d={150} />
            </span>
            <span className="block">
              <Words text="Nezami" d={280} className="italic text-signal" />
            </span>
          </h1>

          <Fade d={700} className="max-w-[560px]">
            <p className="text-[clamp(17px,1.35vw,21px)] leading-relaxed text-paper-dim">
              Drone builds, flight testing and LiDAR mapping at the <span className="text-paper">Drone Electronics Laboratory, IIT (ISM) Dhanbad</span>.
              B.Tech ECE, BIT Sindri.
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

      {/* real footage: hexacopter take-off from a lab flight test */}
      <figure className="relative mx-[var(--gutter)] mt-12 lg:absolute lg:right-[var(--gutter)] lg:top-1/2 lg:mx-0 lg:mt-0 lg:w-[min(36vw,520px)] lg:-translate-y-[46%]">
        <Photo
          eager
          shift={30}
          d={300}
          className="aspect-[4/5] overflow-hidden rounded-[14px]"
          m={{
            kind: "video",
            src: "/video/hexacopter-takeoff.mp4",
            poster: "/img/hexacopter-takeoff-poster.jpg",
            alt: "Hexacopter spinning up and taking off during a flight test",
          }}
        />
        <figcaption data-rv className="rv-fade label mt-3" style={{ "--d": "1200ms" } as CSSProperties}>
          Hexacopter take-off · flight test
        </figcaption>
      </figure>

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
