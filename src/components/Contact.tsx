"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";
import { availability, profile } from "@/lib/data";
import { getAssetPath } from "@/utils";
import GitHubLive from "./GitHubLive";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [time, setTime] = useState("");
  useEffect(() => {
    const tick = () =>
      setTime(new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit" }).format(new Date()) + " IST");
    tick();
    const t = setInterval(tick, 30000);
    return () => clearInterval(t);
  }, []);
  const copy = () =>
    navigator.clipboard?.writeText(profile.email).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    });

  return (
    <section id="contact" className="bg-night text-[#EDEAE6]">
      <div className="shell py-[clamp(72px,10vw,140px)]">
        <p className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.18em] text-[#B9AFA7] before:block before:h-px before:w-6 before:bg-accent-gold">
          Contact
        </p>
        <h2 className="mt-6 font-serif text-[clamp(40px,5.4vw,80px)] leading-[1.04] tracking-[-0.02em]">
          Get in <span className="italic text-accent-gold">touch.</span>
        </h2>
        <p className="mt-5 text-[15px] text-[#B9AFA7]">{availability}</p>

        <div className="mt-12 flex flex-col gap-5 border-y border-white/10 py-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-[12.5px] text-[#B9AFA7]">Email is the fastest way to reach me.</p>
            <a href={`mailto:${profile.email}`} className="mt-2 block break-all font-serif text-[clamp(24px,3.2vw,44px)] hover:text-accent-gold">
              {profile.email}
            </a>
          </div>
          <button onClick={copy} className="inline-flex w-fit items-center gap-2 rounded-[6px] border border-white/20 px-4 py-2.5 text-[13.5px] hover:border-white/60">
            {copied ? <Check size={14} /> : <Copy size={14} />} {copied ? "Copied" : "Copy email"}
          </button>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <dl className="grid grid-cols-2 gap-6 text-[14px] lg:col-span-6">
            {[
              { k: "LinkedIn", v: "md-kaif-nezami", href: profile.linkedin },
              { k: "GitHub", v: profile.githubUser, href: profile.github },
              { k: "Resume", v: "PDF", href: getAssetPath(profile.resume) },
              { k: "Based in", v: profile.location },
              { k: "Local time", v: time || "IST" },
            ].map((f) => (
              <div key={f.k}>
                <dt className="text-[11px] uppercase tracking-[0.16em] text-[#8F857D]">{f.k}</dt>
                <dd className="mt-1.5">
                  {f.href ? (
                    <a href={f.href} target="_blank" rel="noreferrer" className="ulink">
                      {f.v} ↗
                    </a>
                  ) : (
                    f.v
                  )}
                </dd>
              </div>
            ))}
          </dl>
          <div className="rounded-[10px] bg-[#F4F2EE] text-ink lg:col-span-6">
            <GitHubLive />
          </div>
        </div>
      </div>
      <footer className="border-t border-white/10">
        <div className="shell flex flex-col gap-2 py-6 text-[12.5px] text-[#8F857D] sm:flex-row sm:justify-between">
          <span>© 2026 {profile.name}</span>
          <a href="#top" className="hover:text-[#EDEAE6]">
            Back to top ↑
          </a>
        </div>
      </footer>
    </section>
  );
}
