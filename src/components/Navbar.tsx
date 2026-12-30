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

  // Over the hero the bar is transparent with white text; it turns solid on scroll
  const solid = scrolled || mobileMenuOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        solid
          ? "border-b border-neutral-200 bg-white text-ink dark:border-ink-line dark:bg-ink dark:text-white"
          : "border-b border-transparent text-white"
      }`}
    >
      <div className="container-page flex h-[72px] items-center justify-between gap-6">
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, "#home")}
          className="flex shrink-0 items-center gap-3 text-xl font-bold tracking-tight"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/profile.jpg"
            alt=""
            className="h-10 w-10 rounded-xl object-cover object-top"
          />
          <span>{personalInfo.name}</span>
        </a>

        <nav aria-label="Main" className="hidden items-center gap-6 xl:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.href.substring(1);
            return (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                aria-current={isActive ? "true" : undefined}
                className={`text-base transition-colors ${
                  isActive
                    ? solid
                      ? "font-bold text-brand-600 dark:text-brand-400"
                      : "font-bold"
                    : "opacity-80 hover:opacity-100"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-1">
          <ThemeToggle />

          <button
            onClick={onOpenTerminal}
            aria-label="Open interactive terminal"
            title="Open interactive terminal"
            className="hidden h-11 w-11 items-center justify-center rounded-xl transition-colors hover:text-brand-400 sm:flex"
          >
            <Terminal className="h-[18px] w-[18px]" />
          </button>

          <a
            href="/resume.pdf"
            download="Md_Khalid_Software_Engineer_CV.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary ml-2 hidden !px-5 !py-2.5 sm:inline-flex"
          >
            <FileDown className="h-4 w-4" />
            <span>Resume</span>
          </a>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            className="flex h-11 w-11 items-center justify-center rounded-xl xl:hidden"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="max-h-[calc(100vh-72px)] overflow-y-auto border-t border-neutral-200 dark:border-ink-line xl:hidden">
          <div className="container-page pb-6 pt-2">
            <nav aria-label="Mobile">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.href.substring(1);
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className={`block border-b border-neutral-200 py-3.5 text-lg dark:border-ink-line ${
                      isActive ? "font-bold text-brand-600 dark:text-brand-400" : "font-medium"
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>

            <div className="mt-5 grid gap-3 sm:hidden">
              <a
                href="/resume.pdf"
                download="Md_Khalid_Software_Engineer_CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="btn-primary"
              >
                <FileDown className="h-4 w-4" />
                <span>Download resume</span>
              </a>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenTerminal();
                }}
                className="btn-outline"
              >
                <Terminal className="h-4 w-4" />
                <span>Open terminal</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
