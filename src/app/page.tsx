import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import FlightBand from "@/components/FlightBand";
import Projects from "@/components/Projects";
import Finding from "@/components/Finding";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Docs from "@/components/Docs";
import Contact from "@/components/Contact";
import { ScrollRuntime } from "@/components/motion";

export default function Home() {
  return (
    <>
      <ScrollRuntime />
      <Nav />
      <main>
        <Hero />
        <About />
        <FlightBand />
        <Projects />
        <Finding />
        <Experience />
        <Skills />
        <Docs />
        <Contact />
      </main>
    </>
  );
}
