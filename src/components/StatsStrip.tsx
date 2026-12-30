"use client";

import React from "react";
import { stats } from "@/data/portfolioData";
import { CountUp, Reveal, TiltCard } from "@/components/Motion";
import { Code2, Briefcase, FolderGit2, GraduationCap, LucideIcon } from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  Code2,
  Briefcase,
  FolderGit2,
  GraduationCap,
};

/** Cards that overlap the bottom edge of the hero. */
export const StatsStrip: React.FC = () => (
  <section aria-label="Key figures" className="relative bg-ink">
    <div className="container-page relative -top-16 -mb-16">
      <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
        {stats.map((stat, i) => {
          const Icon = ICONS[stat.iconName] ?? Code2;
          return (
            <Reveal key={stat.label} delay={i * 0.1}>
              <TiltCard className="rounded-2xl border border-ink-line bg-ink-soft p-5 text-white transition-colors hover:border-brand-400 sm:p-6">
                <Icon className="h-6 w-6 text-brand-400" aria-hidden="true" />
                <p className="mt-6 text-2xl font-bold tracking-tight sm:text-4xl"><CountUp value={stat.value} /></p>
                <p className="mt-2 text-base font-semibold">{stat.label}</p>
                <p className="mt-0.5 text-sm text-neutral-400">{stat.sublabel}</p>
              </TiltCard>
            </Reveal>
          );
        })}
      </div>
    </div>
  </section>
);
