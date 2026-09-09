"use client";

import React from "react";
import { personalInfo } from "@/data/portfolioData";
import {
  Github,
  Linkedin,
  Code2,
  Mail,
  ArrowUp,
  Heart,
  Terminal,
  FileDown,
} from "lucide-react";

interface FooterProps {
  onOpenTerminal: () => void;
  onOpenResume: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenTerminal, onOpenResume }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Experience", href: "#experience" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Education", href: "#education" },
    { label: "Achievements", href: "#achievements" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <footer className="relative bg-slate-100/90 dark:bg-[#050714] border-t border-slate-200 dark:border-white/[0.08] text-slate-600 dark:text-slate-400 overflow-hidden pt-16 pb-12 transition-colors duration-300">
      {/* Background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-1 bg-gradient-to-r from-transparent via-purple-500/40 to-transparent" />
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-96 h-40 bg-purple-600/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-slate-200 dark:border-white/[0.06]">
          {/* Brand & Bio */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="relative w-8 h-8 rounded-lg bg-gradient-to-tr from-purple-600 via-indigo-600 to-cyan-500 p-0.5 shadow-md shadow-purple-500/20 shrink-0">
                <div className="w-full h-full rounded-[6px] overflow-hidden bg-white dark:bg-[#080B1A]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/profile.jpg"
                    alt="Md Khalid"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
              <span className="text-lg font-bold text-slate-900 dark:text-white tracking-tight">
                {personalInfo.name}
              </span>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-sm">
              Software Engineer specializing in scalable full-stack web applications, REST APIs, healthcare systems, and AI-accelerated developer solutions.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Md Khalid GitHub"
                className="p-2.5 rounded-xl bg-white dark:bg-[#0F1428] border border-slate-200 dark:border-white/[0.08] text-slate-600 dark:text-slate-400 hover:text-purple-600 dark:hover:text-white hover:border-purple-400 hover:bg-slate-50 dark:hover:bg-[#141B35] transition-colors shadow-sm"
              >
                <Github className="w-4 h-4" />
              </a>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Md Khalid LinkedIn"
                className="p-2.5 rounded-xl bg-white dark:bg-[#0F1428] border border-slate-200 dark:border-white/[0.08] text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 hover:border-cyan-400 hover:bg-slate-50 dark:hover:bg-[#141B35] transition-colors shadow-sm"
              >
                <Linkedin className="w-4 h-4" />
              </a>

              <a
                href={personalInfo.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Md Khalid LeetCode"
                className="p-2.5 rounded-xl bg-white dark:bg-[#0F1428] border border-slate-200 dark:border-white/[0.08] text-slate-600 dark:text-slate-400 hover:text-amber-600 dark:hover:text-amber-400 hover:border-amber-400 hover:bg-slate-50 dark:hover:bg-[#141B35] transition-colors shadow-sm"
              >
                <Code2 className="w-4 h-4" />
              </a>

              <a
                href={`mailto:${personalInfo.email}`}
                aria-label="Email Md Khalid"
                className="p-2.5 rounded-xl bg-white dark:bg-[#0F1428] border border-slate-200 dark:border-white/[0.08] text-slate-600 dark:text-slate-400 hover:text-pink-600 dark:hover:text-pink-400 hover:border-pink-400 hover:bg-slate-50 dark:hover:bg-[#141B35] transition-colors shadow-sm"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs uppercase font-mono text-slate-900 dark:text-slate-200 tracking-wider font-semibold">
              Navigation
            </h4>
            <div className="grid grid-cols-2 gap-2 text-xs">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-slate-600 dark:text-slate-400 hover:text-purple-600 dark:hover:text-cyan-400 transition-colors py-1 font-medium"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Interactive Tools & Actions */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs uppercase font-mono text-slate-900 dark:text-slate-200 tracking-wider font-semibold">
              Developer Utilities
            </h4>
            <div className="space-y-2">
              <button
                onClick={onOpenTerminal}
                className="w-full py-2 px-3 rounded-xl bg-white hover:bg-slate-50 dark:bg-[#0F1428] dark:hover:bg-[#141B35] border border-slate-200 dark:border-white/[0.08] hover:border-cyan-500 dark:hover:border-cyan-400 text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white text-xs font-mono flex items-center justify-between transition-colors shadow-sm"
              >
                <span className="flex items-center gap-2">
                  <Terminal className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" />
                  <span className="font-semibold">Launch Terminal</span>
                </span>
                <span className="text-[10px] text-slate-500 dark:text-slate-400">CLI</span>
              </button>

              <a
                href="/resume.pdf"
                download="Md_Khalid_Software_Engineer_CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2 px-3 rounded-xl bg-white hover:bg-slate-50 dark:bg-[#0F1428] dark:hover:bg-[#141B35] border border-slate-200 dark:border-white/[0.08] hover:border-purple-500 dark:hover:border-purple-400 text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white text-xs font-mono flex items-center justify-between transition-colors shadow-sm"
              >
                <span className="flex items-center gap-2">
                  <FileDown className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
                  <span className="font-semibold">Download CV (PDF)</span>
                </span>
                <span className="text-[10px] text-slate-500 dark:text-slate-400">PDF</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p className="text-slate-500 dark:text-slate-400 text-center sm:text-left">
            © 2026 {personalInfo.name}. All rights reserved.
          </p>

          <button
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="p-2.5 rounded-xl bg-white hover:bg-slate-50 dark:bg-[#0F1428] dark:hover:bg-[#141B35] border border-slate-200 dark:border-white/[0.08] text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white hover:border-purple-400 transition-all flex items-center gap-2 shadow-sm"
          >
            <span className="text-[11px] font-mono">Back to top</span>
            <ArrowUp className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
          </button>
        </div>
      </div>
    </footer>
  );
};
