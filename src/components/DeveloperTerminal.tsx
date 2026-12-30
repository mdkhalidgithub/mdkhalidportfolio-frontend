"use client";

import React, { useState, useRef, useEffect } from "react";
import { personalInfo, experiences, projects, education, skillCategories } from "@/data/portfolioData";
import { Terminal as TerminalIcon, X, Minimize2, CornerDownLeft } from "lucide-react";

interface DeveloperTerminalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenContact: () => void;
}

interface CommandHistoryItem {
  command: string;
  output: React.ReactNode;
}

export const DeveloperTerminal: React.FC<DeveloperTerminalProps> = ({
  isOpen,
  onClose,
  onOpenContact,
}) => {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<CommandHistoryItem[]>([
    {
      command: "init",
      output: (
        <div className="space-y-1 text-neutral-300">
          <p className="text-brand-300 font-bold">
            🚀 Welcome to Md Khalid&apos;s Portfolio Terminal!
          </p>
          <p className="text-neutral-400">
            Type <span className="text-brand-400 font-semibold">&apos;help&apos;</span> to view all available commands.
          </p>
        </div>
      ),
    },
  ]);

  const inputRef = useRef<HTMLInputElement>(null);
  const terminalEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  if (!isOpen) return null;

  const handleCommand = (cmd: string) => {
    const trimmed = cmd.trim().toLowerCase();
    let output: React.ReactNode = null;

    switch (trimmed) {
      case "help":
        output = (
          <div className="space-y-1 text-neutral-300 font-mono text-xs">
            <p className="text-brand-400 font-bold">Available Commands:</p>
            <div className="grid grid-cols-[120px_1fr] gap-x-2 gap-y-0.5 pt-1">
              <span className="text-brand-400">about</span>
              <span>Overview of Md Khalid & background</span>
              <span className="text-brand-400">experience</span>
              <span>Professional roles & projects</span>
              <span className="text-brand-400">skills</span>
              <span>Categorized technical competencies</span>
              <span className="text-brand-400">projects</span>
              <span>Featured production projects</span>
              <span className="text-brand-400">education</span>
              <span>University, degree & GPA</span>
              <span className="text-brand-400">contact</span>
              <span>Direct contact info & channels</span>
              <span className="text-brand-400">hire</span>
              <span>Initiate contact for hiring</span>
              <span className="text-brand-400">clear</span>
              <span>Clear terminal screen</span>
              <span className="text-brand-400">exit</span>
              <span>Close terminal window</span>
            </div>
          </div>
        );
        break;

      case "about":
        output = (
          <div className="space-y-1 text-neutral-300 text-xs">
            <p className="text-brand-300 font-bold">{personalInfo.name} — {personalInfo.bio}</p>
            <p>{personalInfo.about[0]}</p>
          </div>
        );
        break;

      case "experience":
        output = (
          <div className="space-y-2 text-neutral-300 text-xs">
            {experiences.map((exp, idx) => (
              <div key={idx} className="border-l-2 border-brand-500/50 pl-2">
                <span className="text-white font-bold">{exp.role}</span> @{" "}
                <span className="text-brand-300">{exp.company}</span> ({exp.duration})
                <p className="text-neutral-400 text-[11px]">{exp.project ? `Project: ${exp.project}` : ""}</p>
              </div>
            ))}
          </div>
        );
        break;

      case "skills":
        output = (
          <div className="space-y-1 text-neutral-300 text-xs">
            {skillCategories.map((cat, idx) => (
              <div key={idx}>
                <span className="text-brand-400 font-bold">{cat.name}:</span>{" "}
                <span>{cat.skills.map((s) => s.name).join(", ")}</span>
              </div>
            ))}
          </div>
        );
        break;

      case "projects":
        output = (
          <div className="space-y-2 text-neutral-300 text-xs">
            {projects.map((proj, idx) => (
              <div key={idx} className="border-l-2 border-brand-500/50 pl-2">
                <span className="text-white font-bold">{proj.title}</span> ({proj.category})
                <p className="text-neutral-400 text-[11px]">{proj.description}</p>
                <p className="text-brand-300 text-[10px] font-mono">Stack: {proj.technologies.join(", ")}</p>
              </div>
            ))}
          </div>
        );
        break;

      case "education":
        output = (
          <div className="space-y-1 text-neutral-300 text-xs">
            <p className="text-white font-bold">{education.degree} in {education.major}</p>
            <p className="text-brand-300">{education.institution} ({education.location})</p>
            <p className="text-amber-400 font-mono">GPA: {education.gpa} | {education.duration}</p>
          </div>
        );
        break;

      case "contact":
        output = (
          <div className="space-y-1 text-neutral-300 text-xs font-mono">
            <p>📧 Email: <span className="text-brand-300">{personalInfo.email}</span></p>
            <p>📱 Mobile: <span className="text-brand-300">{personalInfo.phone}</span></p>
            <p>🔗 LinkedIn: <span className="text-brand-300">{personalInfo.linkedin}</span></p>
            <p>💻 GitHub: <span className="text-brand-300">{personalInfo.github}</span></p>
            <p>⚡ LeetCode: <span className="text-brand-300">{personalInfo.leetcode}</span></p>
          </div>
        );
        break;

      case "hire":
        onClose();
        onOpenContact();
        return;

      case "clear":
        setHistory([]);
        return;

      case "exit":
      case "quit":
        onClose();
        return;

      case "sudo":
        output = (
          <p className="text-red-400 text-xs">
            Permission granted: You are authorized to contact Md Khalid for high-impact software engineering roles!
          </p>
        );
        break;

      case "":
        return;

      default:
        output = (
          <p className="text-red-400 text-xs">
            Command not found: &apos;{trimmed}&apos;. Type &apos;help&apos; for a list of commands.
          </p>
        );
    }

    setHistory((prev) => [...prev, { command: cmd, output }]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    handleCommand(input);
    setInput("");
  };

  return (
    <div className="animate-fade-in fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md">
      <div className="animate-dialog-in relative w-full max-w-3xl h-[520px] bg-[#0C0C0C] border border-brand-500/30 rounded-2xl shadow-2xl shadow-black/60 flex flex-col overflow-hidden font-mono">
        {/* Terminal Title Bar */}
        <div className="flex items-center justify-between px-4 py-3 bg-[#1A1A1A] border-b border-white/[0.08]">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[#EF4444]" />
            <span className="w-3 h-3 rounded-full bg-[#F59E0B]" />
            <span className="w-3 h-3 rounded-full bg-[#10B981]" />
            <div className="ml-3 flex items-center gap-1.5 text-xs text-neutral-300 font-semibold">
              <TerminalIcon className="w-3.5 h-3.5 text-brand-400" />
              <span>khalid@dev-box:~ (zsh)</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              aria-label="Close Terminal"
              className="p-1 rounded bg-white/[0.05] hover:bg-red-500/20 text-neutral-400 hover:text-red-400 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Terminal Body */}
        <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4 text-xs">
          {history.map((item, index) => (
            <div key={index} className="space-y-1.5">
              <div className="flex items-center gap-2 text-brand-400 font-semibold">
                <span className="text-brand-400">guest@khalid-portfolio:~$</span>
                <span>{item.command}</span>
              </div>
              <div className="pl-4">{item.output}</div>
            </div>
          ))}
          <div ref={terminalEndRef} />
        </div>

        {/* Terminal Input Bar */}
        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-2 px-4 py-3 bg-[#1A1A1A] border-t border-white/[0.08]"
        >
          <span className="text-brand-400 text-xs shrink-0">guest@khalid-portfolio:~$</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type 'help' for commands, or 'hire' to contact..."
            className="flex-1 bg-transparent text-xs text-white placeholder-neutral-600 focus:outline-none"
          />
          <button
            type="submit"
            aria-label="Execute command"
            className="p-1.5 rounded bg-brand-950/60 border border-brand-500/40 text-brand-300 hover:bg-brand-900/60"
          >
            <CornerDownLeft className="w-3.5 h-3.5" />
          </button>
        </form>
      </div>
    </div>
  );
};
