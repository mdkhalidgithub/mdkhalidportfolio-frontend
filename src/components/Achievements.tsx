"use client";

import React from "react";
import { achievements } from "@/data/portfolioData";
import { Reveal, TiltCard } from "@/components/Motion";
import { SectionHeader } from "@/components/SectionHeader";
import { Trophy, Code2, Users } from "lucide-react";

const ICONS = [Code2, Trophy, Users];

export const Achievements: React.FC = () => (
  <section id="achievements" className="py-20 dark:bg-ink-deep lg:py-28">
    <div className="container-page">
      <SectionHeader
        eyebrow="Milestones & competitions"
        title="Achievements & activities"
        description="Algorithmic problem-solving milestones, hackathon participations, and collegiate technology fest representations."
      />

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {achievements.map((item, index) => {
          const Icon = ICONS[index % ICONS.length];
          return (
            <Reveal key={item.title} delay={index * 0.1}>
              <TiltCard
                className="card flex flex-col p-6 hover:border-brand-600 dark:hover:border-brand-400"
              >
                <span className="icon-badge">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-6 text-xl font-bold tracking-tight">{item.title}</h3>
                {item.organization && (
                  <p className="mt-1 text-base font-medium text-brand-600 dark:text-brand-400">
                    {item.organization}
                  </p>
                )}
                <p className="mt-4 text-base leading-relaxed text-neutral-600 dark:text-neutral-300">
                  {item.description}
                </p>
                <div className="mt-auto flex flex-wrap gap-2 pt-6">
                  <span className="tag">{item.category}</span>
                  {item.metrics && <span className="tag">{item.metrics}</span>}
                </div>
              </TiltCard>
            </Reveal>
          );
        })}
      </div>
    </div>
  </section>
);
