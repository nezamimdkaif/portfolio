import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import HowIWork from "@/components/HowIWork";
import Missions from "@/components/Missions";
import Log from "@/components/Log";
import Toolkit from "@/components/Toolkit";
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
        <Log />
        <Missions />
        <HowIWork />
        <Toolkit />
        <Docs />
        <Contact />
      </main>
    </>
  );
}
