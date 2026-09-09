"use client";

import React from "react";
import { personalInfo } from "@/data/portfolioData";
import {
  Code,
  Server,
  Bot,
  ShieldCheck,
  FileSpreadsheet,
  FileText,
  Activity,
  Layers,
} from "lucide-react";

export const About: React.FC = () => {
  const coreCompetencies = [
    { name: "Full Stack MERN", icon: <Layers className="w-4 h-4 text-cyan-400" /> },
    { name: "FastAPI & Python", icon: <Server className="w-4 h-4 text-emerald-400" /> },
    { name: "LIMS Healthcare", icon: <Activity className="w-4 h-4 text-pink-400" /> },
    { name: "AI Web Solutions", icon: <Bot className="w-4 h-4 text-purple-400" /> },
    { name: "RBAC & JWT Auth", icon: <ShieldCheck className="w-4 h-4 text-amber-400" /> },
    { name: "PDF & Barcode Gen", icon: <FileText className="w-4 h-4 text-blue-400" /> },
    { name: "CSV/Excel Bulk Import", icon: <FileSpreadsheet className="w-4 h-4 text-teal-400" /> },
    { name: "RESTful Architecture", icon: <Code className="w-4 h-4 text-indigo-400" /> },
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      {/* Background radial highlight */}
      <div className="absolute top-1/2 -left-48 w-96 h-96 bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-100 dark:bg-purple-950/60 border border-purple-300 dark:border-purple-500/30 text-xs font-mono uppercase tracking-widest text-purple-700 dark:text-purple-300 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
            <span>Profile Overview</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            <span className="text-gradient-white">WHO I AM</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-cyan-400 rounded-full mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column: Narrative Introduction */}
          <div className="lg:col-span-7 space-y-6">
            <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#0F1428]/80 border border-slate-200 dark:border-white/[0.08] backdrop-blur-xl shadow-xl shadow-slate-200/50 dark:shadow-black/30 space-y-4">
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight flex items-center gap-3">
                <span>Engineering Scalable, Production-Ready Web & AI Systems</span>
              </h3>

              {personalInfo.about.map((paragraph, index) => (
                <p key={index} className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
                  {paragraph}
                </p>
              ))}

              {/* Core capabilities badge grid */}
              <div className="pt-4 border-t border-slate-200 dark:border-white/[0.08]">
                <p className="text-xs uppercase font-mono text-slate-500 dark:text-slate-400 tracking-wider mb-3">
                  Production Engineering Capabilities:
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {coreCompetencies.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-2.5 rounded-lg bg-slate-50 dark:bg-[#0A0E1F] border border-slate-200 dark:border-white/[0.06] hover:border-purple-400 dark:hover:border-purple-500/30 flex items-center gap-2 text-xs font-medium text-slate-800 dark:text-slate-200 transition-colors"
                    >
                      {item.icon}
                      <span className="truncate">{item.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Professional Portrait & Developer Profile Card */}
          <div className="lg:col-span-5">
            <div className="relative group">
              {/* Outer glowing ambient background */}
              <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-500 rounded-3xl blur-md opacity-30 dark:opacity-50 group-hover:opacity-100 transition duration-500" />

              <div className="relative rounded-2xl bg-white dark:bg-[#0B1020] border border-slate-200 dark:border-white/[0.1] p-5 sm:p-7 space-y-5 backdrop-blur-xl shadow-xl shadow-slate-200/60 dark:shadow-none">
                {/* Professional Photo Frame */}
                <div className="relative overflow-hidden rounded-xl bg-slate-100 dark:bg-[#070A16] border border-slate-200 dark:border-purple-500/30 group/img shadow-2xl">
                  {/* Neon top accent */}
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 via-cyan-400 to-pink-500 z-10" />

                  {/* Photo with zoom effect */}
                  <div className="relative w-full aspect-[4/4.2] overflow-hidden bg-slate-100 dark:bg-[#0A0E1F]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/profile.jpg"
                      alt="Md Khalid — Software Engineer"
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover/img:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 dark:from-[#0B1020] via-transparent to-transparent opacity-60" />
                  </div>

                  {/* Floating Role Badge */}
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between p-2.5 rounded-lg bg-white/95 dark:bg-[#080B1A]/90 border border-slate-200 dark:border-white/10 backdrop-blur-md shadow-md">
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white tracking-tight">{personalInfo.name}</h4>
                      <p className="text-[11px] text-purple-700 dark:text-purple-300 font-mono">Software Engineer (Full Stack)</p>
                    </div>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/80 border border-emerald-300 dark:border-emerald-500/40 text-[10px] font-mono text-emerald-800 dark:text-emerald-300 font-semibold">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      Active
                    </span>
                  </div>
                </div>

                {/* Key stats summary grid */}
                <div className="grid grid-cols-2 gap-2.5 pt-1">
                  <div className="p-3 rounded-lg bg-slate-50 dark:bg-[#070A16] border border-slate-200 dark:border-white/[0.06] hover:border-purple-400 dark:hover:border-purple-500/30 transition-colors">
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">Competitive Solved</div>
                    <div className="text-base font-bold text-amber-600 dark:text-amber-400">180+ Problems</div>
                    <div className="text-[10px] text-slate-500 font-mono">LeetCode & Codeforces</div>
                  </div>

                  <div className="p-3 rounded-lg bg-slate-50 dark:bg-[#070A16] border border-slate-200 dark:border-white/[0.06] hover:border-cyan-400 dark:hover:border-cyan-500/30 transition-colors">
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">B.Tech Degree</div>
                    <div className="text-base font-bold text-cyan-600 dark:text-cyan-400">7.0 / 10 GPA</div>
                    <div className="text-[10px] text-slate-500 font-mono">MMU (2022–2026)</div>
                  </div>

                  <div className="p-3 rounded-lg bg-slate-50 dark:bg-[#070A16] border border-slate-200 dark:border-white/[0.06] hover:border-purple-400 dark:hover:border-purple-500/30 transition-colors">
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">Professional Exp</div>
                    <div className="text-base font-bold text-purple-600 dark:text-purple-400">4 Roles</div>
                    <div className="text-[10px] text-slate-500 font-mono">Full Stack & Internships</div>
                  </div>

                  <div className="p-3 rounded-lg bg-slate-50 dark:bg-[#070A16] border border-slate-200 dark:border-white/[0.06] hover:border-emerald-400 dark:hover:border-emerald-500/30 transition-colors">
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">Production Systems</div>
                    <div className="text-base font-bold text-emerald-600 dark:text-emerald-400">LIMS & AI</div>
                    <div className="text-[10px] text-slate-500 font-mono">Healthcare & Lead Gen</div>
                  </div>
                </div>

                {/* Verified Contact Details Quick Strip */}
                <div className="pt-2 border-t border-slate-200 dark:border-white/[0.08] space-y-1.5 text-xs">
                  <div className="flex justify-between items-center text-slate-700 dark:text-slate-300">
                    <span className="text-slate-500 font-mono text-[11px]">Email:</span>
                    <a
                      href={`mailto:${personalInfo.email}`}
                      className="text-purple-600 dark:text-cyan-400 hover:underline font-mono truncate max-w-[210px] text-[11px] font-semibold"
                    >
                      {personalInfo.email}
                    </a>
                  </div>
                  <div className="flex justify-between items-center text-slate-700 dark:text-slate-300">
                    <span className="text-slate-500 font-mono text-[11px]">Phone:</span>
                    <span className="font-mono text-slate-800 dark:text-slate-300 text-[11px]">{personalInfo.phone}</span>
                  </div>
                  <div className="flex justify-between items-center text-slate-700 dark:text-slate-300">
                    <span className="text-slate-500 font-mono text-[11px]">Location:</span>
                    <span className="text-slate-800 dark:text-slate-300 text-[11px]">{personalInfo.location}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
