"use client";

import React from "react";
import { education } from "@/data/portfolioData";
import { GraduationCap, Calendar, MapPin, Award, BookOpen, CheckCircle2 } from "lucide-react";

export const Education: React.FC = () => {
  return (
    <section id="education" className="py-24 relative overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-1/2 right-1/4 w-80 h-80 bg-purple-600/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-100 dark:bg-purple-950/60 border border-purple-300 dark:border-purple-500/30 text-xs font-mono uppercase tracking-widest text-purple-700 dark:text-purple-300 mb-3">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Academic Background</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            <span className="text-gradient-white">EDUCATION</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-cyan-400 rounded-full mt-4" />
        </div>

        {/* Education Card */}
        <div className="max-w-4xl mx-auto">
          <div className="relative group">
            {/* Outer glow on hover */}
            <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-500 rounded-2xl blur-md opacity-30 dark:opacity-40 group-hover:opacity-80 transition duration-500" />

            <div className="relative rounded-2xl bg-white dark:bg-[#0F1428] border border-slate-200 dark:border-white/[0.1] p-6 sm:p-10 space-y-6 shadow-xl shadow-slate-200/50 dark:shadow-none">
              {/* Header banner */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-white/[0.08]">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-600 to-cyan-500 p-0.5 shrink-0 flex items-center justify-center shadow-lg shadow-purple-900/20">
                    <div className="w-full h-full bg-white dark:bg-[#0F1428] rounded-[14px] flex items-center justify-center">
                      <GraduationCap className="w-7 h-7 text-purple-600 dark:text-cyan-400" />
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
                      {education.degree} in {education.major}
                    </h3>
                    <p className="text-sm font-semibold text-purple-700 dark:text-purple-300 mt-1">
                      {education.institution}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500" />
                      {education.location}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap md:flex-col items-start md:items-end gap-2">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-[#080B1A] border border-slate-200 dark:border-white/[0.08] text-xs font-mono text-cyan-700 dark:text-cyan-300 font-semibold">
                    <Calendar className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" />
                    <span>{education.duration}</span>
                  </div>

                  <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-purple-100 dark:bg-purple-950/60 border border-purple-300 dark:border-purple-500/30 text-xs font-mono text-purple-800 dark:text-purple-300 font-bold">
                    <Award className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
                    <span>GPA: {education.gpa}</span>
                  </div>
                </div>
              </div>

              {/* Highlights & Coursework */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-xs uppercase font-mono text-slate-500 dark:text-slate-400 tracking-wider">
                  <BookOpen className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                  <span>Curriculum & Focus Areas:</span>
                </div>

                <div className="space-y-3">
                  {education.highlights.map((highlight, idx) => (
                    <div key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-purple-600 dark:text-cyan-400 shrink-0 mt-0.5" />
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
