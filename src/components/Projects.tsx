"use client";

import React, { useState } from "react";
import { projects } from "@/data/portfolioData";
import { ActivePill, Reveal, TiltCard } from "@/components/Motion";
import { SectionHeader } from "@/components/SectionHeader";
import { ArrowUpRight, Check, Github, Cpu, Car } from "lucide-react";

export const Projects: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<string>("All");

  const filterOptions = ["All", "Full Stack", "AI & Web"];

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="py-20 dark:bg-ink-deep lg:py-28">
      <div className="container-page">
        <SectionHeader
          eyebrow="Best projects"
          title="Featured projects"
          description="Production-grade full-stack web applications and AI-accelerated developer platforms built with modern architectures."
        />

        <div className="mb-10 flex flex-wrap gap-2">
          {filterOptions.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              aria-pressed={activeFilter === filter}
              className={`relative isolate rounded-xl px-5 py-2.5 text-base font-semibold transition-colors ${
                activeFilter === filter
                  ? "text-white"
                  : "bg-mist text-neutral-700 hover:bg-neutral-200 dark:bg-white/[0.06] dark:text-neutral-300 dark:hover:bg-white/[0.12]"
              }`}
            >
              {activeFilter === filter && <ActivePill id="projects-pill" />}
              {filter}
            </button>
          ))}
        </div>

        <div key={activeFilter} className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
          {filteredProjects.map((project, i) => {
            const Icon = project.id === "car-rental" ? Car : Cpu;
            return (
              <Reveal key={project.id} delay={i * 0.12}>
                <TiltCard
                  max={3}
                  className="card flex flex-col overflow-hidden hover:border-brand-600 dark:hover:border-brand-400"
                >
                  <header className="hero-backdrop relative flex min-h-[220px] flex-col justify-end overflow-hidden p-6 text-white sm:p-8">
                    <Icon
                      className="absolute -right-4 -top-6 h-48 w-48 text-brand-400/25 transition-transform duration-700 ease-out group-hover/card:-translate-x-6 group-hover/card:scale-110"
                      strokeWidth={1}
                      aria-hidden="true"
                    />
                    <p className="relative text-sm font-semibold text-white/80">{project.category}</p>
                    <h3 className="relative mt-1 text-3xl font-bold tracking-tight">{project.title}</h3>
                    <p className="relative mt-1 text-base text-white/85">{project.subtitle}</p>
                  </header>

                  <div className="flex flex-1 flex-col p-6 sm:p-8">
                    <p className="text-base leading-relaxed text-neutral-600 dark:text-neutral-300">
                      {project.description}
                    </p>

                    <h4 className="mt-6 text-lg font-semibold">Key features</h4>
                    <ul className="mt-3 space-y-2.5">
                      {project.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-3 text-base text-neutral-600 dark:text-neutral-300">
                          <Check
                            className="mt-1 h-4 w-4 shrink-0 text-brand-600 dark:text-brand-400"
                            strokeWidth={3}
                            aria-hidden="true"
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <p className="mt-6 text-base">
                      <span className="font-semibold">Role:</span>{" "}
                      <span className="text-neutral-600 dark:text-neutral-300">{project.role}</span>
                    </p>

                    <ul aria-label="Technologies" className="mb-8 mt-5 flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <li key={tech} className="tag">
                          {tech}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto flex flex-wrap gap-3">
                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
                        <span>Live demo</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn-outline">
                        <Github className="h-4 w-4" />
                        <span>View code</span>
                      </a>
                    </div>
                  </div>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
