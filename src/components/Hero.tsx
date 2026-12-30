"use client";

import React, { useState, useEffect } from "react";
import { personalInfo } from "@/data/portfolioData";
import { FileDown, Mail, Github, Linkedin, Code2 } from "lucide-react";

interface HeroProps {
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  const [titleIndex, setTitleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  // Typewriter effect for rotating titles
  useEffect(() => {
    const currentTitle = personalInfo.titles[titleIndex];
    let timeout: NodeJS.Timeout;

    if (!isDeleting && displayedText === currentTitle) {
      timeout = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && displayedText === "") {
      setIsDeleting(false);
      setTitleIndex((prev) => (prev + 1) % personalInfo.titles.length);
    } else {
      const typingSpeed = isDeleting ? 40 : 80;
      timeout = setTimeout(() => {
        setDisplayedText(
          isDeleting
            ? currentTitle.substring(0, displayedText.length - 1)
            : currentTitle.substring(0, displayedText.length + 1)
        );
      }, typingSpeed);
    }

    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting, titleIndex]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const socials = [
    { href: personalInfo.github, label: "GitHub", Icon: Github },
    { href: personalInfo.linkedin, label: "LinkedIn", Icon: Linkedin },
    { href: personalInfo.leetcode, label: "LeetCode", Icon: Code2 },
    { href: `mailto:${personalInfo.email}`, label: "Email", Icon: Mail },
  ];

  return (
    <section
      id="home"
      className="hero-backdrop relative flex min-h-[640px] flex-col justify-center overflow-hidden pb-24 pt-36 text-white lg:min-h-[78vh] lg:pb-32"
    >
      <HeroFacade />

      <div className="container-page relative text-center">
        <p className="text-2xl font-semibold sm:text-3xl lg:text-4xl">Hello, I&apos;m</p>
        <h1 className="mt-2 text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
          {personalInfo.name}
        </h1>

        <p className="mt-4 flex h-10 items-center justify-center text-xl font-semibold text-brand-300 sm:text-2xl">
          <span className="sr-only">{personalInfo.titles[0]}</span>
          <span aria-hidden="true">{displayedText}</span>
          <span
            aria-hidden="true"
            className="ml-1 inline-block h-6 w-0.5 animate-cursor-blink bg-accent"
          />
        </p>

        <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-white/85">
          {personalInfo.bio}
        </p>

        <div className="mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
          <button onClick={() => scrollToSection("projects")} className="btn-primary">
            View my work
          </button>
          <a
            href="/resume.pdf"
            download="Md_Khalid_Software_Engineer_CV.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost-dark"
          >
            <FileDown className="h-4 w-4" />
            <span>Download resume</span>
          </a>
          <button onClick={() => scrollToSection("contact")} className="btn-ghost-dark">
            <Mail className="h-4 w-4" />
            <span>Contact me</span>
          </button>
        </div>

        <div className="mt-8 flex justify-center gap-2">
          {socials.map(({ href, label, Icon }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("mailto:") ? undefined : "_blank"}
              rel="noopener noreferrer"
              aria-label={label}
              title={label}
              className="flex h-11 w-11 items-center justify-center rounded-xl text-white/75 transition-colors hover:bg-white/10 hover:text-white"
            >
              <Icon className="h-5 w-5" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

/** Decorative glass-facade drawing behind the hero copy. */
const HeroFacade: React.FC = () => {
  const columns = [180, 270, 370, 480, 590, 480, 370, 270, 180];
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 640"
      preserveAspectRatio="xMidYMax slice"
      className="pointer-events-none absolute inset-x-0 bottom-0 h-full w-full"
    >
      {columns.map((height, i) => {
        const x = i * 160;
        const top = 640 - height;
        const slope = i < 4 ? -45 : i > 4 ? 45 : 0;
        const [left, right] = i === 4 ? [30, 30] : slope < 0 ? [45, 0] : [0, 45];
        return (
          <g key={i}>
            <path
              d={`M${x} ${top + left}L${i === 4 ? `${x + 80} ${top}L` : ""}${x + 160} ${top + right}V640H${x}Z`}
              fill="#6597FF"
              fillOpacity={i % 2 ? 0.07 : 0.12}
            />
            {Array.from({ length: Math.floor((height - 50) / 62) }).map((_, r) => (
              <path
                key={r}
                d={`M${x} ${top + left + 62 * (r + 1)}L${x + 160} ${top + right + 62 * (r + 1)}`}
                stroke="#C9DAFD"
                strokeOpacity="0.1"
              />
            ))}
            <path d={`M${x + 80} ${top + 25}V640M${x} ${top + left}V640`} stroke="#C9DAFD" strokeOpacity="0.1" />
          </g>
        );
      })}
    </svg>
  );
};
