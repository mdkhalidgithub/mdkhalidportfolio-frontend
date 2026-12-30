"use client";

import React, { useState } from "react";
import { skillCategories } from "@/data/portfolioData";
import { ActivePill, Reveal, TiltCard } from "@/components/Motion";
import { SectionHeader } from "@/components/SectionHeader";
import {
  Code,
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
  Sparkles,
  BrainCircuit,
  FileSearch,
  Mic,
  MessagesSquare,
  Plug,
  Phone,
  LucideIcon,
} from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  FileCode,
  Coffee,
  Database,
  Terminal,
  Atom,
  Layers,
  Server,
  Cpu,
  DatabaseZap: Database,
  GitBranch,
  Github,
  Gitlab,
  Send,
  Box,
  Sparkles,
  BrainCircuit,
  FileSearch,
  Mic,
  MessagesSquare,
  Plug,
  Phone,
  Bot,
  Wand2,
};

export const Skills: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>("All");

  const categories = ["All", ...skillCategories.map((c) => c.name)];

  const displayedCategories =
    activeTab === "All"
      ? skillCategories
      : skillCategories.filter((c) => c.name === activeTab);

  const allSkills = skillCategories.flatMap((c) => c.skills.map((s) => s.name));

  return (
    <section id="skills" className="overflow-hidden bg-ink pb-20 text-white lg:pb-28">
      {/* Decorative ticker; the same skills are listed properly below */}
      <div aria-hidden="true" className="marquee mb-20 border-b border-ink-line py-6 lg:mb-28">
        <div className="animate-marquee flex w-max">
          {[...allSkills, ...allSkills].map((name, i) => (
            <span key={i} className="flex items-center whitespace-nowrap text-lg font-semibold text-neutral-400">
              {name}
              <span className="mx-7 h-1.5 w-1.5 rounded-full bg-accent" />
            </span>
          ))}
        </div>
      </div>

      <div className="container-page">
        <SectionHeader
          onDark
          eyebrow="Tech stack & tools"
          title="Technical skills"
          description="Core programming languages, full-stack frameworks, AI integration, and modern development tooling."
        />

        <div className="mb-12 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              aria-pressed={activeTab === cat}
              className={`relative isolate rounded-xl px-5 py-2.5 text-base font-semibold transition-colors ${
                activeTab === cat
                  ? "text-white"
                  : "bg-white/[0.06] text-neutral-300 hover:bg-white/[0.12] hover:text-white"
              }`}
            >
              {activeTab === cat && <ActivePill id="skills-pill" />}
              {cat}
            </button>
          ))}
        </div>

        <div key={activeTab} className="space-y-12">
          {displayedCategories.map((category) => (
            <div key={category.name} className="grid gap-6 border-t border-ink-line pt-8 lg:grid-cols-12 lg:gap-10">
              <Reveal className="lg:col-span-4">
                <h3 className="text-2xl font-bold tracking-tight">{category.name}</h3>
                <p className="mt-2 max-w-sm text-base leading-relaxed text-neutral-400">
                  {category.description}
                </p>
              </Reveal>
              <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 lg:col-span-8">
                {category.skills.map((skill, i) => {
                  const Icon = ICONS[skill.icon ?? ""] ?? Code;
                  return (
                    <Reveal as="li" key={skill.name} delay={(i % 3) * 0.07}>
                      <TiltCard max={10} className="flex items-center gap-4 rounded-2xl border border-ink-line bg-ink-soft p-4 transition-colors hover:border-brand-400">
                        <Icon className="h-6 w-6 shrink-0 text-brand-400 transition-transform duration-300 group-hover/card:-rotate-6 group-hover/card:scale-125" aria-hidden="true" />
                        <div className="min-w-0">
                          <p className="text-base font-semibold">{skill.name}</p>
                          {skill.level && <p className="text-sm text-neutral-400">{skill.level}</p>}
                        </div>
                      </TiltCard>
                    </Reveal>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
