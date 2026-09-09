"use client";

import React from "react";
import { stats } from "@/data/portfolioData";
import { Code2, Briefcase, FolderGit2, GraduationCap } from "lucide-react";

const getIcon = (iconName: string) => {
  switch (iconName) {
    case "Code2":
      return <Code2 className="w-5 h-5 text-amber-400" />;
    case "Briefcase":
      return <Briefcase className="w-5 h-5 text-purple-400" />;
    case "FolderGit2":
      return <FolderGit2 className="w-5 h-5 text-cyan-400" />;
    case "GraduationCap":
      return <GraduationCap className="w-5 h-5 text-pink-400" />;
    default:
      return <Code2 className="w-5 h-5 text-cyan-400" />;
  }
};

export const StatsStrip: React.FC = () => {
  return (
    <section className="relative z-20 -mt-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="group relative p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#0C1022]/90 border border-slate-200 dark:border-white/[0.08] hover:border-purple-400 dark:hover:border-purple-500/40 backdrop-blur-xl shadow-lg shadow-slate-200/50 dark:shadow-black/40 hover:shadow-purple-200/50 dark:hover:shadow-purple-950/30 transition-all duration-300 hover:-translate-y-1"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="p-2 rounded-lg bg-slate-100 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.06] group-hover:bg-purple-50 dark:group-hover:bg-white/[0.08] transition-colors">
                {getIcon(stat.iconName)}
              </div>
              <span className="text-[10px] uppercase font-mono text-slate-500 tracking-wider">
                Metric #{index + 1}
              </span>
            </div>

            <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight group-hover:text-purple-600 dark:group-hover:text-cyan-300 transition-colors">
              {stat.value}
            </div>

            <div className="text-xs font-semibold text-slate-800 dark:text-slate-200 mt-1">
              {stat.label}
            </div>

            <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
              {stat.sublabel}
            </div>

            {/* Subtle bottom gradient accent */}
            <div className="absolute bottom-0 left-4 right-4 h-[1px] bg-gradient-to-r from-transparent via-purple-500/30 to-transparent group-hover:via-purple-600 dark:group-hover:via-cyan-400/60 transition-all duration-300" />
          </div>
        ))}
      </div>
    </section>
  );
};
