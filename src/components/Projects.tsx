"use client";

import React, { useState } from "react";
import { projects } from "@/data/portfolioData";
import {
  FolderGit2,
  ExternalLink,
  Github,
  Sparkles,
  CheckCircle2,
  Layers,
  Terminal,
  Cpu,
  Car,
} from "lucide-react";

export const Projects: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<string>("All");

  const filterOptions = ["All", "Full Stack", "AI & Web"];

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-grid-pattern">
      {/* Background radial glow */}
      <div className="absolute top-1/3 -left-48 w-96 h-96 bg-purple-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-100 dark:bg-cyan-950/60 border border-cyan-300 dark:border-cyan-500/30 text-xs font-mono uppercase tracking-widest text-cyan-800 dark:text-cyan-300 mb-3">
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>Showcase</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            <span className="text-gradient-white">FEATURED PROJECTS</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-cyan-400 rounded-full mt-4" />
          <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm mt-3 max-w-xl">
            Production-grade full-stack web applications and AI-accelerated developer platforms built with modern architectures.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex justify-center items-center gap-2 mb-12">
          {filterOptions.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-4 py-2 rounded-xl text-xs uppercase tracking-wider font-semibold transition-all duration-200 ${
                activeFilter === filter
                  ? "bg-gradient-to-r from-purple-600 to-cyan-600 text-white shadow-lg shadow-purple-600/30 font-bold"
                  : "bg-white dark:bg-[#0F1428] text-slate-700 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-[#141B35] border border-slate-200 dark:border-white/[0.06] shadow-sm"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group relative rounded-2xl bg-white dark:bg-[#0F1428]/90 border border-slate-200 dark:border-white/[0.08] hover:border-purple-400 dark:hover:border-purple-500/40 backdrop-blur-xl shadow-xl shadow-slate-200/60 dark:shadow-black/40 hover:shadow-purple-200/50 dark:hover:shadow-purple-950/30 transition-all duration-300 flex flex-col justify-between overflow-hidden"
            >
              {/* Top Accent Gradient Bar */}
              <div className="h-1.5 w-full bg-gradient-to-r from-purple-500 via-indigo-500 to-cyan-400" />

              <div className="p-6 sm:p-8 space-y-5">
                {/* Project Header */}
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-slate-50 dark:bg-[#080B1A] border border-purple-300 dark:border-purple-500/30 flex items-center justify-center text-purple-600 dark:text-purple-400 group-hover:scale-110 group-hover:text-cyan-600 dark:group-hover:text-cyan-300 group-hover:border-cyan-400 transition-all duration-300 shadow-sm">
                      {project.id === "car-rental" ? (
                        <Car className="w-6 h-6 text-cyan-600 dark:text-cyan-400" />
                      ) : (
                        <Cpu className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                      )}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight group-hover:text-purple-700 dark:group-hover:text-cyan-300 transition-colors">
                          {project.title}
                        </h3>
                      </div>
                      <p className="text-xs text-purple-700 dark:text-purple-300 font-mono mt-0.5">
                        {project.subtitle}
                      </p>
                    </div>
                  </div>

                  <span className="px-2.5 py-1 rounded-full bg-purple-100 dark:bg-purple-950/70 border border-purple-300 dark:border-purple-500/30 text-purple-800 dark:text-purple-300 text-[10px] font-mono uppercase tracking-wider font-semibold">
                    {project.category}
                  </span>
                </div>

                {/* Description */}
                <p className="text-slate-600 dark:text-slate-300 text-xs sm:text-sm leading-relaxed">
                  {project.description}
                </p>

                {/* Key Features list */}
                <div className="space-y-2 pt-2">
                  <div className="text-xs uppercase font-mono text-slate-500 dark:text-slate-400 tracking-wider">
                    Key Architectural Features:
                  </div>
                  <div className="space-y-1.5">
                    {project.features.map((feature, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-purple-600 dark:text-cyan-400 shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Role badge */}
                <div className="pt-2">
                  <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                    Role: <span className="text-slate-800 dark:text-slate-200 font-medium">{project.role}</span>
                  </span>
                </div>

                {/* Technology Badges */}
                <div className="pt-2 flex flex-wrap items-center gap-2">
                  {project.technologies.map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2.5 py-1 rounded-md bg-slate-100 dark:bg-[#080B1A] border border-slate-200 dark:border-white/[0.06] text-slate-700 dark:text-slate-300 text-[11px] font-mono group-hover:border-purple-300 dark:group-hover:border-white/[0.12] transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons Footer */}
              <div className="px-6 py-4 sm:px-8 bg-slate-50 dark:bg-[#0B0F20]/90 border-t border-slate-200 dark:border-white/[0.06] flex items-center justify-between gap-3">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl bg-white dark:bg-[#080B1A] border border-slate-200 dark:border-white/[0.1] hover:border-purple-400 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white text-xs font-semibold flex items-center gap-2 transition-all duration-200 shadow-sm"
                >
                  <Github className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                  <span>View Code</span>
                </a>

                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-600 text-white text-xs font-semibold flex items-center gap-2 shadow-md shadow-purple-600/25 hover:shadow-purple-600/40 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
                >
                  <span>Live Demo</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
