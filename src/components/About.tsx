"use client";

import React from "react";
import { motion } from "framer-motion";
import { personalInfo } from "@/data/portfolioData";
import { Reveal, RevealText, TiltCard } from "@/components/Motion";
import { HeroCodeCard } from "./HeroCodeCard";
import {
  Code,
  Server,
  Bot,
  ShieldCheck,
  FileSpreadsheet,
  FileText,
  Activity,
  Layers,
} from "lucide-react";

const CAPABILITIES = [
  { name: "Full Stack MERN", Icon: Layers },
  { name: "FastAPI & Python", Icon: Server },
  { name: "LIMS Healthcare", Icon: Activity },
  { name: "AI Web Solutions", Icon: Bot },
  { name: "RBAC & JWT Auth", Icon: ShieldCheck },
  { name: "PDF & Barcode Gen", Icon: FileText },
  { name: "CSV/Excel Bulk Import", Icon: FileSpreadsheet },
  { name: "RESTful Architecture", Icon: Code },
];

export const About: React.FC = () => {
  const details = [
    { label: "Email", value: personalInfo.email, href: `mailto:${personalInfo.email}` },
    { label: "Phone", value: personalInfo.phone, href: `tel:${personalInfo.phone}` },
    { label: "Website", value: "mdkhalid.in", href: "https://www.mdkhalid.in" },
    { label: "Location", value: personalInfo.location },
  ];

  return (
    <section id="about">
      {/* Intro band, dark in both themes */}
      <div className="bg-ink py-20 text-white lg:py-28">
        <div className="container-page">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5">
              <Reveal as="p" className="eyebrow-on-dark">
                Who I am
              </Reveal>
              <RevealText
                text="Engineering scalable, production-ready web & AI systems"
                className="mt-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl"
              />
            </div>
            <div className="space-y-5 lg:col-span-7">
              {personalInfo.about.map((paragraph, index) => (
                <Reveal as="p" key={index} delay={index * 0.1} className="text-base leading-[1.8] text-neutral-300">
                  {paragraph}
                </Reveal>
              ))}
            </div>
          </div>

          <div className="mt-14 grid gap-6 lg:grid-cols-12 lg:gap-8">
            <Reveal className="flex flex-col overflow-hidden rounded-2xl border border-ink-line bg-ink-soft lg:col-span-5">
              {/* Framed so the hair and shoulders both stay in view */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <div className="overflow-hidden">
                <motion.img
                  initial={{ scale: 1.2 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
                  src="/profile.jpg"
                  alt="Portrait of Md Khalid"
                  width={912}
                  height={1024}
                  className="aspect-square w-full object-cover object-[50%_80%] lg:aspect-[6/5] lg:object-[50%_57%]"
                />
              </div>
              <div className="px-6 pt-6">
                <p className="text-2xl font-bold tracking-tight">{personalInfo.name}</p>
                <p className="mt-1 text-base text-brand-400">Software Engineer (Full Stack)</p>
              </div>
              <dl className="mx-6 mb-6 mt-5 space-y-2.5 border-t border-ink-line pt-5 text-base">
                {details.map(({ label, value, href }) => (
                  <div key={label} className="flex flex-wrap justify-between gap-x-4">
                    <dt className="text-neutral-400">{label}</dt>
                    <dd className="font-medium">
                      {href ? (
                        <a href={href} className="hover:text-brand-400">
                          {value}
                        </a>
                      ) : (
                        value
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
            <Reveal delay={0.15} className="min-w-0 lg:col-span-7">
              <HeroCodeCard />
            </Reveal>
          </div>
        </div>
      </div>

      {/* Capabilities */}
      <div className="py-20 dark:bg-ink-deep lg:py-24">
        <div className="container-page">
          <Reveal as="p" className="eyebrow">
            What I do
          </Reveal>
          <RevealText
            as="h3"
            text="Production engineering capabilities"
            className="section-title mt-3 max-w-2xl"
          />
          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {CAPABILITIES.map(({ name, Icon }, i) => (
              <Reveal key={name} delay={(i % 4) * 0.08}>
                <TiltCard
                  className="card flex items-center gap-4 p-5 hover:border-brand-600 dark:hover:border-brand-400 lg:flex-col lg:items-start lg:p-6"
                >
                  <span className="icon-badge">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <p className="text-lg font-semibold lg:mt-2">{name}</p>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
