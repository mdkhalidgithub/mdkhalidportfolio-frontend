"use client";

import React, { useState, useEffect } from "react";
import { personalInfo } from "@/data/portfolioData";
import { HeroCodeCard } from "./HeroCodeCard";
import {
  ArrowUpRight,
  FileDown,
  Mail,
  Github,
  Linkedin,
  Code2,
  Sparkles,
  ChevronDown,
} from "lucide-react";

interface HeroProps {
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  const [titleIndex, setTitleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  // Typewriter effect for rotating titles
  useEffect(() => {
    const currentTitle = personalInfo.titles[titleIndex];
    let timeout: NodeJS.Timeout;

    if (!isDeleting && displayedText === currentTitle) {
      timeout = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && displayedText === "") {
      setIsDeleting(false);
      setTitleIndex((prev) => (prev + 1) % personalInfo.titles.length);
    } else {
      const typingSpeed = isDeleting ? 40 : 80;
      timeout = setTimeout(() => {
        setDisplayedText(
          isDeleting
            ? currentTitle.substring(0, displayedText.length - 1)
            : currentTitle.substring(0, displayedText.length + 1)
        );
      }, typingSpeed);
    }

    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting, titleIndex]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen pt-28 pb-16 md:pt-36 md:pb-24 flex flex-col justify-center overflow-hidden bg-grid-pattern"
    >
      {/* Ambient background glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-purple-600/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[350px] h-[350px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[300px] h-[300px] bg-pink-500/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Bio & Actions */}
          <div className="lg:col-span-6 space-y-6 text-left">
            {/* Greeting & Name */}
            <div className="space-y-2">
              <p className="text-slate-500 dark:text-slate-400 text-sm sm:text-base font-medium tracking-wide">
                Hello, I&apos;m
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                <span className="text-gradient-white">{personalInfo.name}</span>
              </h1>
            </div>

            {/* Animated Dynamic Role */}
            <div className="h-10 sm:h-12 flex items-center">
              <span className="text-xl sm:text-2xl lg:text-3xl font-bold text-gradient-purple">
                {displayedText}
              </span>
              <span className="inline-block w-0.5 h-6 sm:h-8 ml-1 bg-purple-600 dark:bg-cyan-400 animate-cursor-blink" />
            </div>

            {/* Professional Summary */}
            <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed max-w-xl font-normal">
              {personalInfo.bio}
            </p>

            {/* CTA Buttons */}
            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <button
                onClick={() => scrollToSection("projects")}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-semibold text-xs tracking-wider uppercase shadow-lg shadow-purple-600/30 hover:shadow-purple-600/50 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 flex items-center gap-2"
              >
                <span>View My Work</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <a
                href="/resume.pdf"
                download="Md_Khalid_Software_Engineer_CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-xl bg-white dark:bg-[#0F1428] border border-purple-300 dark:border-purple-500/30 text-purple-700 dark:text-purple-200 font-semibold text-xs tracking-wider uppercase hover:border-purple-500 dark:hover:border-purple-400 hover:bg-purple-50 dark:hover:bg-[#141B35] shadow-sm hover:shadow-md transition-all duration-200 flex items-center gap-2"
              >
                <FileDown className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                <span>Download Resume</span>
              </a>

              <button
                onClick={() => scrollToSection("contact")}
                className="px-5 py-3 rounded-xl bg-white/60 dark:bg-transparent border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 font-semibold text-xs tracking-wider uppercase hover:border-purple-400 dark:hover:border-cyan-400/50 hover:text-purple-700 dark:hover:text-cyan-300 hover:bg-slate-100 dark:hover:bg-white/[0.03] shadow-sm transition-all duration-200 flex items-center gap-2"
              >
                <Mail className="w-4 h-4" />
                <span>Contact Me</span>
              </button>
            </div>

            {/* Verified Social Profile Links */}
            <div className="pt-4 flex items-center gap-4">
              <span className="text-xs uppercase font-mono text-slate-500 tracking-wider">
                Connect:
              </span>
              <div className="flex items-center gap-2.5">
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Md Khalid GitHub Profile"
                  className="p-2.5 rounded-xl bg-white dark:bg-[#0F1428] border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:border-purple-400 dark:hover:border-purple-500/40 hover:bg-slate-50 dark:hover:bg-[#151D38] shadow-sm transition-all duration-200"
                >
                  <Github className="w-4 h-4" />
                </a>

                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Md Khalid LinkedIn Profile"
                  className="p-2.5 rounded-xl bg-white dark:bg-[#0F1428] border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 hover:border-cyan-400 dark:hover:border-cyan-500/40 hover:bg-slate-50 dark:hover:bg-[#151D38] shadow-sm transition-all duration-200"
                >
                  <Linkedin className="w-4 h-4" />
                </a>

                <a
                  href={personalInfo.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Md Khalid LeetCode Profile"
                  className="p-2.5 rounded-xl bg-white dark:bg-[#0F1428] border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-400 hover:text-amber-600 dark:hover:text-amber-400 hover:border-amber-400 dark:hover:border-amber-500/40 hover:bg-slate-50 dark:hover:bg-[#151D38] shadow-sm transition-all duration-200"
                >
                  <Code2 className="w-4 h-4" />
                </a>

                <a
                  href={`mailto:${personalInfo.email}`}
                  aria-label="Send Email to Md Khalid"
                  className="p-2.5 rounded-xl bg-white dark:bg-[#0F1428] border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-400 hover:text-pink-600 dark:hover:text-pink-400 hover:border-pink-400 dark:hover:border-pink-500/40 hover:bg-slate-50 dark:hover:bg-[#151D38] shadow-sm transition-all duration-200"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive macOS Code Card */}
          <div className="lg:col-span-6 flex justify-center items-center">
            <HeroCodeCard />
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="mt-16 flex justify-center">
          <button
            onClick={() => scrollToSection("about")}
            aria-label="Scroll to About Section"
            className="group flex flex-col items-center gap-1.5 text-slate-500 hover:text-cyan-400 transition-colors duration-200"
          >
            <span className="text-[10px] uppercase font-mono tracking-widest">Scroll Down</span>
            <ChevronDown className="w-4 h-4 animate-bounce text-slate-400 group-hover:text-cyan-400" />
          </button>
        </div>
      </div>
    </section>
  );
};
