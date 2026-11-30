import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Statement from "@/components/Statement";
import FlyThrough from "@/components/FlyThrough";
import ZoomScene from "@/components/ZoomScene";
import Projects from "@/components/Projects";
import Finding from "@/components/Finding";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Docs from "@/components/Docs";
import Contact from "@/components/Contact";
import { ScrollMarquee, ScrollRuntime } from "@/components/motion";
import { profile } from "@/lib/data";

export default function Home() {
  return (
    <>
      <ScrollRuntime />
      <Nav />
      <main>
        <Hero />
        <Statement />
        <FlyThrough />
        <ZoomScene />
        <Projects />
        <Finding />
        <ScrollMarquee text="GPS-denied navigation — LiDAR SLAM — ROS 2 — PX4 / ArduPilot —" />
        <Experience />
        <Skills />
        <Docs />
        <Contact />
      </main>
      <footer className="border-t border-ink-700">
        <div className="shell flex flex-col gap-2 py-8 font-mono text-[12px] text-paper-mute md:flex-row md:justify-between">
          <span>© 2026 {profile.name}</span>
          <a href="#top" className="ulink hover:text-paper">
            Back to top ↑
          </a>
        </div>
      </footer>
    </>
  );
}
