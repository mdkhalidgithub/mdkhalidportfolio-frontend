"use client";

import React, { useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import { ScrollProgress } from "@/components/Motion";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { StatsStrip } from "@/components/StatsStrip";
import { About } from "@/components/About";
import { Experience } from "@/components/Experience";
import { Skills } from "@/components/Skills";
import { Projects } from "@/components/Projects";
import { Education } from "@/components/Education";
import { Achievements } from "@/components/Achievements";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Snowfall } from "@/components/Snowfall";
import { ChatWidget } from "@/components/ChatWidget";
import { ResumeModal } from "@/components/ResumeModal";
import { DeveloperTerminal } from "@/components/DeveloperTerminal";

const SNOW_STORAGE_KEY = "khalid_portfolio_snow";

export default function Home() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);

  const [isSnowing, setIsSnowing] = useState(false);

  // On by default, unless the visitor turned it off or prefers reduced motion
  useEffect(() => {
    const saved = localStorage.getItem(SNOW_STORAGE_KEY);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setIsSnowing(saved ? saved === "on" : !reducedMotion);
  }, []);

  const toggleSnow = () => {
    localStorage.setItem(SNOW_STORAGE_KEY, isSnowing ? "off" : "on");
    setIsSnowing(!isSnowing);
  };

  const handleOpenContact = () => {
    const el = document.getElementById("contact");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-white text-ink dark:bg-ink dark:text-white">
        <ScrollProgress />
        {isSnowing && <Snowfall />}

        {/* Navigation Header */}
        <Navbar
          isSnowing={isSnowing}
          onToggleSnow={toggleSnow}
          onOpenResume={() => setIsResumeOpen(true)}
          onOpenTerminal={() => setIsTerminalOpen(true)}
        />

        <main className="relative">
          {/* Hero Section */}
          <Hero onOpenResume={() => setIsResumeOpen(true)} />

          {/* Developer Metrics Strip */}
          <StatsStrip />

          {/* About Section */}
          <About />

          {/* Experience Section */}
          <Experience />

          {/* Technical Skills Section */}
          <Skills />

          {/* Featured Projects Section */}
          <Projects />

          {/* Education Section */}
          <Education />

          {/* Achievements & Activities Section */}
          <Achievements />

          {/* Contact Section */}
          <Contact />
        </main>

        {/* Footer */}
        <Footer
          onOpenTerminal={() => setIsTerminalOpen(true)}
          onOpenResume={() => setIsResumeOpen(true)}
        />

        <ChatWidget />

      {/* Interactive CV / Resume Modal */}
        <ResumeModal
          isOpen={isResumeOpen}
          onClose={() => setIsResumeOpen(false)}
        />

        {/* Interactive Developer CLI Terminal */}
        <DeveloperTerminal
          isOpen={isTerminalOpen}
          onClose={() => setIsTerminalOpen(false)}
          onOpenContact={handleOpenContact}
        />
      </div>
    </MotionConfig>
  );
}
