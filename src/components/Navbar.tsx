"use client";

import React, { useState, useEffect } from "react";
import { personalInfo } from "@/data/portfolioData";
import { Menu, X, FileDown, Terminal } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";

interface NavbarProps {
  onOpenResume: () => void;
  onOpenTerminal: () => void;
}

const NAV_ITEMS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact", href: "#contact" },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenResume, onOpenTerminal }) => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Scrollspy detection
      const sections = NAV_ITEMS.map((item) => item.href.substring(1));
      const scrollPosition = window.scrollY + 120;

      for (let i = sections.length - 1; i >= 0; i--) {
        const sectionEl = document.getElementById(sections[i]);
        if (sectionEl) {
          const top = sectionEl.offsetTop;
          if (scrollPosition >= top) {
            setActiveSection(sections[i]);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.substring(1);
    const targetEl = document.getElementById(targetId);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: "smooth" });
      setActiveSection(targetId);
      setMobileMenuOpen(false);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 dark:bg-[#080B1A]/95 backdrop-blur-xl border-b border-purple-500/25 shadow-lg shadow-purple-900/5 dark:shadow-black/50 py-3"
          : "bg-white/85 dark:bg-[#080B1A]/85 backdrop-blur-lg border-b border-slate-200/80 dark:border-white/[0.08] shadow-sm py-4"
      }`}
    >
      {/* Top subtle neon line */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-purple-500/50 via-cyan-400/40 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo with Photo */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, "#home")}
          className="group flex items-center gap-2.5 text-lg font-bold text-slate-900 dark:text-white tracking-tight"
        >
          <div className="relative w-9 h-9 rounded-xl bg-gradient-to-tr from-purple-600 via-indigo-600 to-cyan-500 p-0.5 shadow-md shadow-purple-500/30 group-hover:scale-105 group-hover:shadow-purple-500/50 transition-all duration-200 shrink-0">
            <div className="w-full h-full rounded-[10px] overflow-hidden bg-slate-900 dark:bg-[#080B1A]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/profile.jpg"
                alt="Md Khalid"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-white dark:border-[#080B1A]" />
          </div>
          <span className="group-hover:text-purple-600 dark:group-hover:text-cyan-400 transition-colors duration-200">
            {personalInfo.name}
          </span>
        </a>

        {/* Desktop Nav Items Floating Dock */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-1.5 px-3 py-1.5 rounded-full bg-slate-100/90 dark:bg-[#0B1024]/90 border border-slate-200 dark:border-purple-500/20 shadow-md shadow-slate-200/50 dark:shadow-black/40 backdrop-blur-md">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.href.substring(1);
            return (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`relative px-3 py-1.5 text-[11px] xl:text-xs uppercase tracking-wider font-semibold rounded-full transition-all duration-200 ${
                  isActive
                    ? "text-purple-700 dark:text-cyan-300 font-bold bg-purple-200/70 dark:bg-gradient-to-r dark:from-purple-900/60 dark:to-cyan-950/60 border border-purple-300 dark:border-cyan-500/30 shadow-sm"
                    : "text-slate-600 dark:text-slate-300 hover:text-purple-700 dark:hover:text-white hover:bg-white/60 dark:hover:bg-white/[0.05]"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Action Buttons */}
        <div className="hidden md:flex items-center gap-2.5">
          {/* Light / Dark Theme Switcher Button */}
          <ThemeToggle />

          {/* Terminal Toggle Button */}
          <button
            onClick={onOpenTerminal}
            aria-label="Open Interactive Terminal"
            title="Open Interactive Terminal"
            className="p-2 rounded-xl bg-white dark:bg-card border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:text-purple-600 dark:hover:text-cyan-300 hover:border-purple-400 dark:hover:border-cyan-500/40 hover:bg-slate-50 dark:hover:bg-card-hover shadow-sm transition-all duration-200 text-xs flex items-center gap-1.5 font-mono"
          >
            <Terminal className="w-3.5 h-3.5 text-purple-600 dark:text-cyan-400" />
            <span className="hidden xl:inline">CLI</span>
          </button>

          {/* Download Resume Button */}
          <a
            href="/resume.pdf"
            download="Md_Khalid_Software_Engineer_CV.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="relative group overflow-hidden px-4 py-2 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-600 text-white font-semibold text-xs tracking-wider uppercase shadow-md shadow-purple-600/25 hover:shadow-purple-600/40 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 flex items-center gap-2"
          >
            <FileDown className="w-3.5 h-3.5" />
            <span>Resume</span>
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 pointer-events-none" />
          </a>
        </div>

        {/* Mobile menu hamburger button & Quick toggles */}
        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />

          <a
            href="/resume.pdf"
            download="Md_Khalid_Software_Engineer_CV.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg bg-purple-100 dark:bg-purple-950/60 border border-purple-300 dark:border-purple-500/40 text-purple-700 dark:text-purple-300 text-xs font-semibold flex items-center gap-1"
          >
            <FileDown className="w-3.5 h-3.5" />
            <span className="text-[11px]">CV</span>
          </a>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
            className="p-2 rounded-lg bg-white dark:bg-card border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white/95 dark:bg-[#0B1020]/95 backdrop-blur-xl border-b border-slate-200 dark:border-white/10 px-4 pt-3 pb-6 space-y-3 shadow-2xl">
          <div className="grid grid-cols-2 gap-2 pt-2">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.href.substring(1);
              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`px-3 py-2.5 rounded-lg text-xs uppercase tracking-wider font-semibold transition-all ${
                    isActive
                      ? "bg-purple-100 dark:bg-gradient-to-r dark:from-purple-900/60 dark:to-cyan-950/60 text-purple-800 dark:text-cyan-300 border border-purple-300 dark:border-cyan-500/30 font-bold"
                      : "text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5 hover:text-purple-700 dark:hover:text-white"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>

          <div className="pt-2 flex items-center justify-between border-t border-slate-200 dark:border-white/10 py-2">
            <span className="text-xs font-mono font-medium text-slate-600 dark:text-slate-400">Theme Switcher:</span>
            <ThemeToggle variant="segmented" />
          </div>

          <div className="pt-1 flex gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenTerminal();
              }}
              className="flex-1 py-2.5 rounded-lg bg-slate-100 dark:bg-card border border-slate-200 dark:border-white/10 text-slate-800 dark:text-slate-200 text-xs font-mono font-medium flex items-center justify-center gap-2 hover:border-purple-400 dark:hover:border-cyan-500/40"
            >
              <Terminal className="w-3.5 h-3.5 text-purple-600 dark:text-cyan-400" />
              <span>Interactive CLI</span>
            </button>
            <a
              href="/resume.pdf"
              download="Md_Khalid_Software_Engineer_CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="flex-1 py-2.5 rounded-lg bg-gradient-to-r from-purple-600 to-cyan-600 text-white text-xs font-semibold flex items-center justify-center gap-2 shadow-lg shadow-purple-600/30"
            >
              <FileDown className="w-3.5 h-3.5" />
              <span>Download CV</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
