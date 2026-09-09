"use client";

import React, { useState } from "react";
import { experiences } from "@/data/portfolioData";
import {
  Briefcase,
  Calendar,
  MapPin,
  ExternalLink,
  ChevronRight,
  Sparkles,
  Building2,
  CheckCircle2,
} from "lucide-react";

export const Experience: React.FC = () => {
  const [activeExpId, setActiveExpId] = useState<string>(experiences[0].id);

  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-grid-pattern">
      {/* Ambient background glow */}
      <div className="absolute top-1/3 -right-36 w-96 h-96 bg-cyan-500/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-100 dark:bg-cyan-950/60 border border-cyan-300 dark:border-cyan-500/30 text-xs font-mono uppercase tracking-widest text-cyan-800 dark:text-cyan-300 mb-3">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Career Path</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            <span className="text-gradient-white">EXPERIENCE</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-cyan-400 rounded-full mt-4" />
          <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm mt-3 max-w-xl">
            Demonstrated production software engineering and internship experiences across full-stack web, APIs, healthcare platforms, and AI systems.
          </p>
        </div>

        {/* Vertical Timeline */}
        <div className="relative border-l-2 border-purple-300 dark:border-purple-500/20 md:ml-6 pl-6 md:pl-10 space-y-12">
          {experiences.map((exp) => {
            const isSelected = activeExpId === exp.id;
            return (
              <div
                key={exp.id}
                className={`relative group transition-all duration-300 ${
                  isSelected ? "opacity-100" : "opacity-95 hover:opacity-100"
                }`}
                onClick={() => setActiveExpId(exp.id)}
              >
                {/* Timeline node icon */}
                <div
                  className={`absolute -left-[31px] md:-left-[47px] top-1.5 w-7 h-7 md:w-8 md:h-8 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                    exp.isCurrent
                      ? "bg-purple-600 border-purple-300 text-white shadow-lg shadow-purple-600/50 scale-110"
                      : "bg-white dark:bg-[#0B1020] border-purple-300 dark:border-purple-500/50 text-slate-700 dark:text-slate-300 group-hover:border-cyan-500 group-hover:text-cyan-600 dark:group-hover:text-cyan-300 shadow-sm"
                  }`}
                >
                  <Briefcase className="w-3.5 h-3.5" />
                </div>

                {/* Experience Card */}
                <div
                  className={`p-6 sm:p-8 rounded-2xl border transition-all duration-300 backdrop-blur-xl ${
                    isSelected
                      ? "bg-white dark:bg-[#0F1428] border-purple-400 dark:border-purple-500/40 shadow-xl shadow-purple-200/50 dark:shadow-purple-950/30"
                      : "bg-white/80 dark:bg-[#0C1022]/80 border-slate-200 dark:border-white/[0.08] hover:border-purple-300 dark:hover:border-white/[0.15] hover:bg-white dark:hover:bg-[#0F1428] shadow-md shadow-slate-200/40"
                  }`}
                >
                  {/* Card Header: Role & Company */}
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 mb-4 pb-4 border-b border-slate-200 dark:border-white/[0.06]">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white tracking-tight">
                          {exp.role}
                        </h3>
                        {exp.isCurrent && (
                          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-100 dark:bg-emerald-950/70 border border-emerald-300 dark:border-emerald-500/40 text-emerald-800 dark:text-emerald-300 flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                            CURRENT ROLE
                          </span>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                        <span className="font-semibold text-purple-700 dark:text-purple-300 flex items-center gap-1.5">
                          <Building2 className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
                          {exp.company}
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1 text-slate-500 dark:text-slate-400">
                          <MapPin className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500" />
                          {exp.location}
                        </span>
                      </div>
                    </div>

                    {/* Duration Badge */}
                    <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-[#080B1A] border border-slate-200 dark:border-white/[0.08] text-xs font-mono text-cyan-700 dark:text-cyan-300 w-fit font-semibold">
                      <Calendar className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" />
                      <span>{exp.duration}</span>
                    </div>
                  </div>

                  {/* Project Tag & Link (if exists) */}
                  {exp.project && (
                    <div className="mb-4 inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-purple-50 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-500/20 text-xs text-purple-800 dark:text-purple-200">
                      <span className="font-mono text-purple-600 dark:text-purple-400 font-semibold">Project:</span>
                      <span className="font-medium text-slate-900 dark:text-white">{exp.project}</span>
                      {exp.projectUrl && (
                        <a
                          href={exp.projectUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-cyan-600 dark:text-cyan-400 hover:text-cyan-700 dark:hover:text-cyan-300 ml-1 inline-flex items-center gap-1 font-semibold"
                        >
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  )}

                  {/* Bullet points */}
                  <div className="space-y-2.5 mb-6">
                    {exp.description.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        <CheckCircle2 className="w-4 h-4 text-purple-600 dark:text-cyan-400 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>

                  {/* Technologies used tags */}
                  <div className="pt-4 border-t border-slate-200 dark:border-white/[0.06] flex flex-wrap items-center gap-2">
                    <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400 mr-1">Technologies:</span>
                    {exp.technologies.map((tech, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2.5 py-1 rounded bg-slate-100 dark:bg-[#080B1A] border border-slate-200 dark:border-white/[0.06] hover:border-purple-400 dark:hover:border-purple-500/30 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white text-[11px] font-mono transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
