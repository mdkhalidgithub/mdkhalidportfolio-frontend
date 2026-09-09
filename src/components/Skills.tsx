"use client";

import React, { useState } from "react";
import { skillCategories } from "@/data/portfolioData";
import {
  Code,
  Globe,
  Wrench,
  Bot,
  Layers,
  Terminal,
  Database,
  Server,
  Coffee,
  FileCode,
  Github,
  GitBranch,
  Gitlab,
  Send,
  Box,
  Wand2,
  Cpu,
  Atom,
} from "lucide-react";

const getSkillIcon = (iconName?: string) => {
  switch (iconName) {
    case "FileCode":
      return <FileCode className="w-6 h-6 text-amber-400" />;
    case "Coffee":
      return <Coffee className="w-6 h-6 text-red-400" />;
    case "Database":
      return <Database className="w-6 h-6 text-cyan-400" />;
    case "Terminal":
      return <Terminal className="w-6 h-6 text-emerald-400" />;
    case "Atom":
      return <Atom className="w-6 h-6 text-cyan-400 animate-spin-slow" />;
    case "Layers":
      return <Layers className="w-6 h-6 text-white" />;
    case "Server":
      return <Server className="w-6 h-6 text-emerald-500" />;
    case "Cpu":
      return <Cpu className="w-6 h-6 text-slate-300" />;
    case "DatabaseZap":
      return <Database className="w-6 h-6 text-green-500" />;
    case "GitBranch":
      return <GitBranch className="w-6 h-6 text-orange-500" />;
    case "Github":
      return <Github className="w-6 h-6 text-purple-400" />;
    case "Gitlab":
      return <Gitlab className="w-6 h-6 text-orange-400" />;
    case "Send":
      return <Send className="w-6 h-6 text-orange-500" />;
    case "Box":
      return <Box className="w-6 h-6 text-blue-400" />;
    case "Sparkles":
    case "Bot":
      return <Bot className="w-6 h-6 text-purple-300" />;
    case "Wand2":
      return <Wand2 className="w-6 h-6 text-violet-400" />;
    default:
      return <Code className="w-6 h-6 text-cyan-400" />;
  }
};

const getCategoryIcon = (categoryName: string) => {
  if (categoryName.toLowerCase().includes("language")) {
    return <Code className="w-4 h-4 text-amber-400" />;
  }
  if (categoryName.toLowerCase().includes("web")) {
    return <Globe className="w-4 h-4 text-cyan-400" />;
  }
  return <Wrench className="w-4 h-4 text-purple-400" />;
};

export const Skills: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>("All");

  const categories = ["All", ...skillCategories.map((c) => c.name)];

  const displayedCategories =
    activeTab === "All"
      ? skillCategories
      : skillCategories.filter((c) => c.name === activeTab);

  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      {/* Background glow orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-100 dark:bg-purple-950/60 border border-purple-300 dark:border-purple-500/30 text-xs font-mono uppercase tracking-widest text-purple-700 dark:text-purple-300 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
            <span>Tech Stack & Tools</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            <span className="text-gradient-white">TECHNICAL SKILLS</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-cyan-400 rounded-full mt-4" />
          <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm mt-3 max-w-xl">
            Core programming languages, full-stack frameworks, backend databases, and modern AI development tooling.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex justify-center items-center gap-2 mb-12 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`px-4 py-2 rounded-xl text-xs uppercase tracking-wider font-semibold transition-all duration-200 ${
                activeTab === cat
                  ? "bg-gradient-to-r from-purple-600 to-cyan-600 text-white shadow-lg shadow-purple-600/30 font-bold"
                  : "bg-white dark:bg-[#0F1428] text-slate-700 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-[#141B35] border border-slate-200 dark:border-white/[0.06] shadow-sm"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Skills Grid by Category */}
        <div className="space-y-12">
          {displayedCategories.map((category) => (
            <div key={category.name} className="space-y-4">
              {/* Category Header */}
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/[0.08] pb-3">
                <div className="flex items-center gap-2.5">
                  <div className="p-1.5 rounded-lg bg-white dark:bg-[#0F1428] border border-slate-200 dark:border-white/[0.08] shadow-sm">
                    {getCategoryIcon(category.name)}
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white tracking-wide">
                    {category.name}
                  </h3>
                </div>
                <span className="text-xs text-slate-500 dark:text-slate-400 font-mono hidden sm:inline-block">
                  {category.skills.length} competencies
                </span>
              </div>

              {/* Skills cards */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5 sm:gap-4">
                {category.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="group relative p-4 rounded-2xl bg-white dark:bg-[#0F1428]/90 border border-slate-200 dark:border-white/[0.08] hover:border-purple-400 dark:hover:border-purple-500/40 backdrop-blur-md shadow-md shadow-slate-200/50 dark:shadow-black/30 hover:shadow-purple-200/50 dark:hover:shadow-purple-950/40 hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center justify-center gap-3"
                  >
                    {/* Glow backdrop on hover */}
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-purple-500/0 to-cyan-500/0 group-hover:from-purple-500/5 group-hover:to-cyan-500/10 transition-colors pointer-events-none" />

                    {/* Skill Icon */}
                    <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#080B1A] border border-slate-200 dark:border-white/[0.06] group-hover:border-purple-400 dark:group-hover:border-purple-500/40 group-hover:scale-110 transition-all duration-300 shadow-sm">
                      {getSkillIcon(skill.icon)}
                    </div>

                    {/* Skill Name */}
                    <div>
                      <div className="text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-100 group-hover:text-purple-700 dark:group-hover:text-cyan-300 transition-colors">
                        {skill.name}
                      </div>
                      {skill.level && (
                        <div className="text-[10px] font-mono text-slate-500 dark:text-slate-400 mt-0.5">
                          {skill.level}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
