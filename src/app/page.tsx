"use client";

import dynamic from "next/dynamic";
import { Achievements } from "@/components/Achievements";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Education } from "@/components/Education";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero, Services } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { HireMe, RetainerPackages } from "@/components/Packages";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";

const SplashScreen = dynamic(
  () =>
    import("@/components/SplashScreen").then((mod) => ({
      default: mod.SplashScreen,
    })),
  { ssr: false },
);

export default function HomePage() {
  return (
    <>
      <SplashScreen />
      <Header />
      <main>
        <Hero />
        <Services />
        <RetainerPackages />
        <HireMe />
        <HowItWorks />
        <About />
        <Skills />
        <Projects />
        <Achievements />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
