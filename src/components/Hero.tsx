"use client";

import { ArrowDown, Check, Copy } from "lucide-react";
import { useState } from "react";
import { availability, profile } from "@/lib/data";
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
        <div className="lg:col-span-7">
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

        <Fade d={300} className="mx-auto w-full max-w-[420px] lg:col-span-5 lg:col-start-8 lg:max-w-none">
          <figure className="overflow-hidden rounded-[12px] border border-line bg-card">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={getAssetPath("/img/portrait.jpg")} alt={profile.name} fetchPriority="high" className="aspect-[4/5] w-full object-cover" />
          </figure>
        </Fade>
      </div>

    </section>
  );
}
