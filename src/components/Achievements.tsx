"use client";

import React from "react";
import { achievements } from "@/data/portfolioData";
import { Trophy, Code2, Users, Sparkles, Award } from "lucide-react";

export const Achievements: React.FC = () => {
  return (
    <section id="achievements" className="py-24 relative overflow-hidden bg-grid-pattern">
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-100 dark:bg-cyan-950/60 border border-cyan-300 dark:border-cyan-500/30 text-xs font-mono uppercase tracking-widest text-cyan-800 dark:text-cyan-300 mb-3">
            <Trophy className="w-3.5 h-3.5" />
            <span>Milestones & Competitions</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            <span className="text-gradient-white">ACHIEVEMENTS & ACTIVITIES</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-cyan-400 rounded-full mt-4" />
          <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm mt-3 max-w-xl">
            Algorithmic problem-solving milestones, hackathon participations, and collegiate technology fest representations.
          </p>
        </div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {achievements.map((item, index) => (
            <div
              key={index}
              className="group relative p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#0F1428]/90 border border-slate-200 dark:border-white/[0.08] hover:border-purple-400 dark:hover:border-purple-500/40 backdrop-blur-xl shadow-xl shadow-slate-200/50 dark:shadow-black/30 hover:shadow-purple-200/50 dark:hover:shadow-purple-950/30 transition-all duration-300 flex flex-col justify-between hover:-translate-y-1"
            >
              <div className="space-y-4">
                {/* Header with Icon */}
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-xl bg-slate-50 dark:bg-[#080B1A] border border-purple-300 dark:border-purple-500/30 flex items-center justify-center text-purple-600 dark:text-purple-400 group-hover:scale-110 group-hover:text-cyan-600 dark:group-hover:text-cyan-300 group-hover:border-cyan-400 transition-all duration-300 shadow-sm">
                    {index === 0 ? (
                      <Code2 className="w-6 h-6 text-amber-500" />
                    ) : index === 1 ? (
                      <Trophy className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                    ) : (
                      <Users className="w-6 h-6 text-cyan-600 dark:text-cyan-400" />
                    )}
                  </div>

                  {item.metrics && (
                    <span className="px-2.5 py-1 rounded-full bg-purple-100 dark:bg-purple-950/70 border border-purple-300 dark:border-purple-500/30 text-purple-800 dark:text-purple-300 text-[10px] font-mono font-semibold">
                      {item.metrics}
                    </span>
                  )}
                </div>

                <div>
                  <span className="text-[11px] font-mono text-cyan-700 dark:text-cyan-400 uppercase tracking-wider font-semibold">
                    {item.category}
                  </span>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight mt-1 group-hover:text-purple-700 dark:group-hover:text-cyan-300 transition-colors">
                    {item.title}
                  </h3>
                  {item.organization && (
                    <p className="text-xs text-purple-700 dark:text-purple-300 font-mono mt-0.5">
                      {item.organization}
                    </p>
                  )}
                </div>

                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-200 dark:border-white/[0.06] flex items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400 font-mono">
                <Award className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
                <span>Verified CV Activity</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
