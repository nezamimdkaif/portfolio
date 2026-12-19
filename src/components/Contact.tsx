"use client";

import { Check, Copy, Github, Linkedin, FileText, Mail } from "lucide-react";
import { useState } from "react";
import { profile } from "@/lib/data";
import { getAssetPath } from "@/utils";
import { Astronaut, Planet } from "./Space";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = () =>
    navigator.clipboard?.writeText(profile.email).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    });

  return (
    <section id="contact" className="shell pb-10 pt-14">
      <div className="grid gap-5 md:grid-cols-[minmax(260px,340px)_1fr]">
        {/* crew badge: photo on a light sky card, name strip below */}
        <figure className="overflow-hidden rounded-[24px] border-[3px] border-ink bg-white shadow-pop">
          <div className="relative overflow-hidden border-b-[3px] border-ink" style={{ background: "linear-gradient(180deg, #CFE9FF 0%, #A9D6FF 100%)" }}>
            <Planet color="#FF6B4A" className="absolute left-4 top-4 h-9 w-9" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={getAssetPath("/img/crew-portrait.webp")} alt={`${profile.name}, portrait`} loading="lazy" className="relative mx-auto block w-full" />
          </div>
          <figcaption className="p-4">
            <p className="font-display text-[19px] font-bold text-ink">{profile.name}</p>
            <p className="text-[13px] text-ink-soft">B.Tech ECE, BIT Sindri · {profile.location}</p>
          </figcaption>
        </figure>

        <div className="relative overflow-hidden rounded-[24px] border-[3px] border-ink p-6 text-white shadow-pop sm:p-10" style={{ background: "radial-gradient(120% 120% at 20% 0%, #2E86F0 0%, #1556C4 55%, #0B3A8E 100%)" }}>
          <Astronaut pose="wave" className="absolute right-4 top-4 hidden w-24 lg:block" />
          <h2 className=" font-display text-[clamp(32px,4.4vw,56px)] font-bold leading-[1.02] tracking-[-0.015em]">Get in touch</h2>
          <p className="mt-2 max-w-[440px] text-[15px] text-white/80">Email is the fastest way to reach me.</p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 break-all rounded-full border-2 border-ink bg-sun px-4 py-2.5 text-[15px] font-semibold text-ink shadow-popsm transition hover:-translate-y-0.5">
              <Mail size={16} /> {profile.email}
            </a>
            <button onClick={copy} className="inline-flex items-center gap-2 rounded-full border-2 border-white/50 px-4 py-2.5 text-[14px] hover:border-white">
              {copied ? <Check size={14} /> : <Copy size={14} />} {copied ? "Copied" : "Copy email"}
            </button>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {[
              { k: "LinkedIn", v: "md-kaif-nezami", href: profile.linkedin, I: Linkedin },
              { k: "GitHub", v: profile.githubUser, href: profile.github, I: Github },
              { k: "Resume", v: "PDF", href: getAssetPath(profile.resume), I: FileText },
            ].map(({ k, v, href, I }) => (
              <a key={k} href={href} target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-2xl bg-white/15 p-3 transition hover:bg-white/25">
                <I size={18} />
                <span>
                  <span className="block font-sans text-[11px] uppercase tracking-[0.06em] text-white/70">{k}</span>
                  <span className="text-[14px]">{v} ↗</span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
      <footer className="mt-8 flex flex-col gap-2 text-[12.5px] text-ink-mute sm:flex-row sm:justify-between">
        <span>© 2026 {profile.name}</span>
        <a href="#top" className="hover:text-ink">Back to top ↑</a>
      </footer>
    </section>
  );
}
