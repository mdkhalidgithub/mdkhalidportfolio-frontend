"use client";

import React from "react";
import { education } from "@/data/portfolioData";
import { Reveal, TiltCard } from "@/components/Motion";
import { SectionHeader } from "@/components/SectionHeader";
import { GraduationCap, MapPin } from "lucide-react";

export const Education: React.FC = () => (
  <section id="education" className="bg-mist py-20 dark:bg-ink lg:py-28">
    <div className="container-page">
      <SectionHeader eyebrow="Academic background" title="Education" />

      <Reveal>
        <TiltCard max={2} className="card grid gap-8 p-6 sm:p-10 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <span className="icon-badge">
              <GraduationCap className="h-6 w-6" aria-hidden="true" />
            </span>
            <h3 className="mt-6 text-2xl font-bold tracking-tight sm:text-3xl">
              {education.degree} in {education.major}
            </h3>
            <p className="mt-2 text-lg font-medium">{education.institution}</p>
            <p className="mt-2 flex items-center gap-1.5 text-base text-neutral-600 dark:text-neutral-400">
              <MapPin className="h-4 w-4" aria-hidden="true" />
              {education.location}
            </p>
          </div>

          <dl className="grid content-start gap-6 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1 lg:border-l lg:border-neutral-200 lg:pl-10 lg:dark:border-ink-line">
            <div>
              <dt className="text-base text-neutral-600 dark:text-neutral-400">Duration</dt>
              <dd className="mt-1 text-2xl font-bold">{education.duration}</dd>
            </div>
            <div>
              <dt className="text-base text-neutral-600 dark:text-neutral-400">GPA</dt>
              <dd className="mt-1 text-2xl font-bold text-brand-600 dark:text-brand-400">{education.gpa}</dd>
            </div>
          </dl>

          <div className="border-t border-neutral-200 pt-8 dark:border-ink-line lg:col-span-12">
            <h4 className="text-lg font-semibold">Curriculum and focus areas</h4>
            <ul className="mt-4 max-w-4xl list-disc space-y-3 pl-5 text-base leading-relaxed text-neutral-600 marker:text-brand-600 dark:text-neutral-300">
              {education.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          </div>
        </TiltCard>
      </Reveal>
    </div>
  </section>
);
