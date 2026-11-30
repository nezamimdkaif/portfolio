import { ArrowUpRight, Linkedin, Mail, MapPin } from "lucide-react";
import type { CSSProperties } from "react";
import { profile } from "@/lib/data";
import { getAssetPath } from "@/utils";
import GitHubLive from "./GitHubLive";
import { Fade, Words } from "./motion";

export default function Contact() {
  return (
    <section id="contact" className="border-t border-ink-700 py-[clamp(72px,10vw,160px)]">
      <div className="shell">
        <p className="label">
          <span className="text-signal">06</span> — Contact
        </p>
        <h2 data-rv className="display mt-8 max-w-[14ch] text-[clamp(48px,7.4vw,132px)] leading-[0.98]" aria-label="Let's build robots that navigate without GPS.">
          <Words text="Let's build robots that navigate" />{" "}
          <span className="redact" style={{ "--d": "900ms" } as CSSProperties}>
            <Words text="without GPS." d={250} className="italic text-signal" />
            <span className="redact-bar" aria-hidden />
          </span>
        </h2>

        <div className="mt-[clamp(48px,6vw,96px)] grid gap-12 lg:grid-cols-12">
          <Fade className="lg:col-span-6">
            <p className="max-w-[44ch] text-[clamp(16px,1.25vw,19px)] leading-relaxed text-paper-dim">
              I am looking for robotics, ROS 2 and UAV autonomy internships.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={`mailto:${profile.email}`} className="btn btn-primary">
                <Mail size={16} /> Email me
              </a>
              <a href={getAssetPath(profile.resume)} target="_blank" rel="noreferrer" className="btn">
                Resume <ArrowUpRight size={16} />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn">
                <Linkedin size={16} /> LinkedIn
              </a>
            </div>
            <p className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[13px] text-paper-mute">
              <a href={`mailto:${profile.email}`} className="ulink hover:text-paper">
                {profile.email}
              </a>
              <span className="flex items-center gap-1.5">
                <MapPin size={13} /> {profile.location}
              </span>
            </p>
          </Fade>
          <Fade d={150} className="lg:col-span-6">
            <GitHubLive />
          </Fade>
        </div>
      </div>
    </section>
  );
}
