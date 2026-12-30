"use client";

import React, { useState } from "react";
import { Check, Copy, Cpu, Terminal } from "lucide-react";
import { copyToClipboard } from "@/lib/utils";

export const HeroCodeCard: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const rawCode = `const softwareEngineer = {
  name: "Md Khalid",
  role: "Software Engineer",
  education: {
    degree: "B.Tech Computer Science",
    university: "MMU (Deemed University)",
    year: "2022 - 2026",
    gpa: "7.0 / 10"
  },
  stack: [
    "React.js", "Next.js", "Node.js",
    "Express.js", "MongoDB", "Python", "FastAPI"
  ],
  experience: {
    totalRoles: 5,
    current: "Genie Realty (Full Stack Developer)",
    productionProjects: ["Bikaner Laboratory LIMS", "Converiqo.ai"]
  },
  problemSolving: {
    challengesSolved: "180+",
    platforms: ["LeetCode", "Codeforces"]
  },
  hireable: true
};`;

  const handleCopy = async () => {
    const success = await copyToClipboard(rawCode);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="relative group h-full w-full max-w-xl mx-auto lg:max-w-none">
      {/* Main Code Editor Card */}
      <div className="relative flex h-full flex-col rounded-2xl bg-ink-soft border border-ink-line overflow-hidden font-mono text-xs sm:text-sm">
        {/* Editor Title Bar */}
        <div className="flex items-center justify-between px-4 py-3 bg-[#0C0C0C] border-b border-white/[0.08]">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[#EF4444]" />
            <span className="w-3 h-3 rounded-full bg-[#F59E0B]" />
            <span className="w-3 h-3 rounded-full bg-[#10B981]" />
            <div className="ml-3 flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#2A2A2A] border border-white/[0.06] text-[11px] text-neutral-300 font-medium">
              <Terminal className="w-3 h-3 text-brand-400" />
              <span>khalid.config.ts</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="hidden sm:inline-block text-[10px] text-neutral-500 font-mono">TypeScript</span>
            <button
              onClick={handleCopy}
              title="Copy code snippet"
              aria-label="Copy code snippet"
              className="p-1.5 rounded bg-white/[0.04] hover:bg-white/[0.1] text-neutral-400 hover:text-white transition-colors border border-white/[0.05]"
            >
              {copied ? (
                <Check className="w-3.5 h-3.5 text-emerald-400" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
        </div>

        {/* Code Content with Line Numbers and Syntax Highlighting */}
        <div className="flex-1 p-4 sm:p-5 overflow-x-auto text-[11px] sm:text-xs lg:text-sm leading-relaxed selection:bg-brand-900/60">
          <div className="grid grid-cols-[auto_1fr] gap-x-4">
            {/* Line numbers */}
            <div className="select-none text-right text-neutral-600 font-mono space-y-0.5 pr-2 border-r border-white/[0.06]">
              {Array.from({ length: 22 }).map((_, i) => (
                <div key={i}>{i + 1}</div>
              ))}
            </div>

            {/* Code Lines */}
            <div className="space-y-0.5 text-neutral-200">
              <div>
                <span className="syntax-keyword font-semibold">const</span>{" "}
                <span className="text-brand-300 font-semibold">softwareEngineer</span> = {"{"}
              </div>

              <div className="pl-4">
                <span className="syntax-property">name</span>:{" "}
                <span className="syntax-string">&quot;Md Khalid&quot;</span>,
              </div>

              <div className="pl-4">
                <span className="syntax-property">role</span>:{" "}
                <span className="syntax-string">&quot;Software Engineer&quot;</span>,
              </div>

              <div className="pl-4">
                <span className="syntax-property">education</span>: {"{"}
              </div>
              <div className="pl-8">
                <span className="syntax-property">degree</span>:{" "}
                <span className="syntax-string">&quot;B.Tech Computer Science&quot;</span>,
              </div>
              <div className="pl-8">
                <span className="syntax-property">university</span>:{" "}
                <span className="syntax-string">&quot;MMU (Ambala, Haryana)&quot;</span>,
              </div>
              <div className="pl-8">
                <span className="syntax-property">gpa</span>:{" "}
                <span className="syntax-string">&quot;7.0 / 10&quot;</span>
              </div>
              <div className="pl-4">{"}"},</div>

              <div className="pl-4">
                <span className="syntax-property">stack</span>: [
              </div>
              <div className="pl-8 text-neutral-300">
                <span className="syntax-string">&quot;React.js&quot;</span>,{" "}
                <span className="syntax-string">&quot;Next.js&quot;</span>,{" "}
                <span className="syntax-string">&quot;Node.js&quot;</span>,{" "}
                <span className="syntax-string">&quot;Express.js&quot;</span>,
              </div>
              <div className="pl-8 text-neutral-300">
                <span className="syntax-string">&quot;MongoDB&quot;</span>,{" "}
                <span className="syntax-string">&quot;FastAPI&quot;</span>,{" "}
                <span className="syntax-string">&quot;Python&quot;</span>
              </div>
              <div className="pl-4">],</div>

              <div className="pl-4">
                <span className="syntax-property">metrics</span>: {"{"}
              </div>
              <div className="pl-8">
                <span className="syntax-property">challengesSolved</span>:{" "}
                <span className="syntax-string">&quot;180+ (LeetCode/Codeforces)&quot;</span>,
              </div>
              <div className="pl-8">
                <span className="syntax-property">professionalRoles</span>:{" "}
                <span className="syntax-number">5</span>,
              </div>
              <div className="pl-8">
                <span className="syntax-property">productionSystems</span>: [
                <span className="syntax-string">&quot;LIMS Healthcare&quot;</span>,{" "}
                <span className="syntax-string">&quot;Converiqo.ai&quot;</span>]
              </div>
              <div className="pl-4">{"}"},</div>

              <div className="pl-4">
                <span className="syntax-property">hireable</span>:{" "}
                <span className="syntax-boolean font-semibold">true</span>
              </div>

              <div>
                {"}"};
                <span className="inline-block w-2 h-4 ml-1 bg-brand-400 align-middle animate-cursor-blink" />
              </div>
            </div>
          </div>
        </div>

        {/* Editor Bottom Status Bar */}
        <div className="flex items-center justify-between px-4 py-1.5 bg-[#0C0C0C]/95 border-t border-white/[0.06] text-[10px] text-neutral-400">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1 text-emerald-400 font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              Ready for Engineering Roles
            </span>
            <span className="hidden sm:inline-block text-neutral-600">|</span>
            <span className="hidden sm:inline-block font-mono text-neutral-400">UTF-8</span>
          </div>
          <div className="flex items-center gap-1.5 text-brand-300 font-medium">
            <Cpu className="w-3 h-3 text-brand-400" />
            <span>Full Stack & AI</span>
          </div>
        </div>
      </div>
    </div>
  );
};
