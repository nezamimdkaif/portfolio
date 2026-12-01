"use client";

import { ArrowDown, Check, Copy } from "lucide-react";
import { useState } from "react";
import { availability, profile } from "@/lib/data";
import { strip } from "@/lib/meta";
import { getAssetPath } from "@/utils";
import { Fade, Words } from "./motion";

export default function Hero() {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard?.writeText(profile.email).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    });
  };

  return (
    <section id="top" className="pt-[var(--nav-h)]">
      <div className="shell grid items-center gap-12 pb-14 pt-12 lg:min-h-[calc(100svh-var(--nav-h)-88px)] lg:grid-cols-12 lg:gap-10 lg:pb-10 lg:pt-6">
        <div className="lg:col-span-6">
          <Fade className="flex items-center gap-2 text-[12px] font-medium text-accent">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            {availability}
          </Fade>
          <h1 data-rv className="h-display mt-6 text-[clamp(56px,7.6vw,112px)] leading-[0.95]" aria-label={profile.name}>
            <span className="block">
              <Words text="Md Kaif" d={120} />
            </span>
            <span className="block">
              <Words text="Nezami" d={240} className="italic text-accent" />
            </span>
          </h1>
          <Fade d={500} as="p" className="mt-7 max-w-[34rem] text-[17px] leading-relaxed text-ink-body">
            Drone builds, flight testing and LiDAR mapping at the <span className="text-ink">Drone Electronics Laboratory, IIT (ISM) Dhanbad</span>.
            B.Tech ECE, BIT Sindri.
          </Fade>
          <Fade d={650} className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#work" className="btn btn-dark">
              View the work <ArrowDown size={15} />
            </a>
            <button onClick={copy} className="btn font-normal text-ink-body" aria-label="Copy email address">
              {profile.email} {copied ? <Check size={14} className="text-accent" /> : <Copy size={14} />}
            </button>
          </Fade>
          <Fade d={750} className="mt-6 flex gap-6 text-[13.5px] text-ink-soft">
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="ulink hover:text-ink">
              LinkedIn ↗
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" className="ulink hover:text-ink">
              GitHub ↗
            </a>
            <a href={getAssetPath(profile.resume)} target="_blank" rel="noreferrer" className="ulink hover:text-ink">
              Resume ↗
            </a>
          </Fade>
        </div>

        <Fade d={300} className="lg:col-span-6">
          <figure className="overflow-hidden rounded-[12px] border border-line bg-card">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={getAssetPath("/img/airmouse-studio.jpg")}
              alt="The AirMouse drone"
              fetchPriority="high"
              className="aspect-[16/10] w-full object-cover"
            />
          </figure>
          <p className="mt-3 flex justify-between text-[12.5px] text-ink-mute">
            <span>AirMouse · NIDAR 2.0</span>
            <span>In progress</span>
          </p>
        </Fade>
      </div>

      {/* credential strip */}
      <div className="border-y border-line">
        <div className="shell flex flex-col gap-3 py-5 lg:flex-row lg:items-center lg:gap-10">
          <p className="label shrink-0">Labs &amp; competitions</p>
          <ul className="flex flex-wrap gap-x-8 gap-y-2 font-serif text-[16px] text-ink-body">
            {strip.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
