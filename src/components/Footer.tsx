"use client";

import React from "react";
import { Reveal } from "@/components/Motion";
import { personalInfo } from "@/data/portfolioData";
import { Github, Linkedin, Code2, Mail, ArrowUp } from "lucide-react";

interface FooterProps {
  onOpenTerminal: () => void;
  onOpenResume: () => void;
}

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact", href: "#contact" },
];

export const Footer: React.FC<FooterProps> = ({ onOpenTerminal, onOpenResume }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const socials = [
    { href: personalInfo.github, label: "GitHub", Icon: Github },
    { href: personalInfo.linkedin, label: "LinkedIn", Icon: Linkedin },
    { href: personalInfo.leetcode, label: "LeetCode", Icon: Code2 },
    { href: `mailto:${personalInfo.email}`, label: "Email", Icon: Mail },
  ];

  const linkClass = "text-base text-neutral-300 transition-colors hover:text-white";

  return (
    <footer className="border-t border-ink-line bg-ink text-white">
      <div className="container-page grid gap-12 py-16 md:grid-cols-12">
        <Reveal className="md:col-span-6">
          <div className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/profile.jpg" alt="" className="h-12 w-12 rounded-xl object-cover object-top" />
            <span className="text-3xl font-bold tracking-tight">{personalInfo.name}</span>
          </div>
          <p className="mt-5 max-w-md text-base leading-relaxed text-neutral-300">
            Software Engineer specializing in scalable full-stack web applications, REST APIs, healthcare systems, and AI-accelerated developer solutions.
          </p>
          <div className="mt-6 flex gap-2">
            {socials.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("mailto:") ? undefined : "_blank"}
                rel="noopener noreferrer"
                aria-label={label}
                title={label}
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 transition duration-200 hover:-translate-y-1 hover:border-brand-600 hover:bg-brand-600"
              >
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.1} className="md:col-span-3">
          <nav aria-label="Footer">
            <h2 className="text-xl font-bold">Menu</h2>
            <div className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3">
              {NAV_LINKS.map((link) => (
                <a key={link.label} href={link.href} className={linkClass}>
                  {link.label}
                </a>
              ))}
            </div>
          </nav>
        </Reveal>

        <Reveal delay={0.2} className="md:col-span-3">
          <h2 className="text-xl font-bold">More</h2>
          <div className="mt-5 flex flex-col items-start gap-3">
            <button onClick={onOpenResume} className={linkClass}>
              View CV
            </button>
            <a
              href="/resume.pdf"
              download="Md_Khalid_Software_Engineer_CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              Download CV (PDF)
            </a>
            <button onClick={onOpenTerminal} className={linkClass}>
              Launch terminal
            </button>
          </div>
        </Reveal>
      </div>

      <div className="border-t border-ink-line">
        <div className="container-page flex items-center justify-between gap-4 pb-24 pt-6">
          <p className="text-sm text-neutral-400">
            © 2026 {personalInfo.name}. All rights reserved.
          </p>
          <button
            onClick={scrollToTop}
            className="flex shrink-0 items-center gap-2 text-sm font-medium text-neutral-300 transition-colors hover:text-white"
          >
            <span>Back to top</span>
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </div>
    </footer>
  );
};
