"use client";

import React, { useRef } from "react";
import { experiences } from "@/data/portfolioData";
import { HighlightedText } from "@/components/HighlightedText";
import { Reveal, ScrollLine } from "@/components/Motion";
import { SectionHeader } from "@/components/SectionHeader";
import { ArrowUpRight, MapPin } from "lucide-react";

export const Experience: React.FC = () => {
  const listRef = useRef<HTMLDivElement>(null);

  return (
    <section id="experience" className="border-t border-neutral-200 py-20 dark:border-ink-line lg:py-28">
      <div className="container-page">
        <SectionHeader
          eyebrow="Career path"
          title="Where I've worked"
          description="Full-stack engineering roles and internships across real estate, healthcare, and AI-powered products."
        />

        <div ref={listRef} className="relative overflow-hidden rounded-2xl border border-neutral-200 dark:border-ink-line">
          <ScrollLine target={listRef} />
          <ol>
            {experiences.map((exp) => (
              <li
                key={exp.id}
                className={`grid grid-cols-1 gap-6 border-b border-neutral-200 p-6 last:border-b-0 dark:border-ink-line sm:p-8 lg:grid-cols-12 lg:gap-10 ${
                  exp.isCurrent ? "bg-brand-50 dark:bg-brand-600/10" : ""
                }`}
              >
                <Reveal className="lg:col-span-4">
                  <p className="text-base font-semibold text-brand-600 dark:text-brand-400">
                    {exp.duration}
                  </p>
                  <h3 className="mt-2 text-2xl font-bold tracking-tight">{exp.company}</h3>
                  <p className="mt-1 text-lg font-medium">{exp.role}</p>
                  <p className="mt-2 flex items-center gap-1.5 text-base text-neutral-600 dark:text-neutral-400">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                    {exp.location}
                  </p>
                  {exp.isCurrent && (
                    <span className="mt-4 inline-block rounded-lg bg-brand-600 px-3 py-1 text-sm font-semibold text-white">
                      Current role
                    </span>
                  )}
                </Reveal>

                <Reveal delay={0.12} className="lg:col-span-8">
                  {exp.project && (
                    <p className="mb-4 text-lg font-semibold">
                      {exp.projectUrl ? (
                        <a
                          href={exp.projectUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 hover:text-brand-600 dark:hover:text-brand-400"
                        >
                          {exp.project}
                          <ArrowUpRight className="h-5 w-5 shrink-0" aria-hidden="true" />
                        </a>
                      ) : (
                        exp.project
                      )}
                    </p>
                  )}
                  <ul className="list-disc space-y-3 pl-5 text-base leading-relaxed text-neutral-600 marker:text-brand-600 dark:text-neutral-300 dark:marker:text-brand-400">
                    {exp.description.map((item, idx) => (
                      <li key={idx}>
                        <HighlightedText text={item} className="font-semibold text-ink dark:text-white" />
                      </li>
                    ))}
                  </ul>
                  <ul aria-label="Technologies" className="mt-6 flex flex-wrap gap-2">
                    {exp.technologies.map((tech) => (
                      <li
                        key={tech}
                        className={`tag ${exp.isCurrent ? "!bg-white dark:!bg-white/10" : ""}`}
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};
