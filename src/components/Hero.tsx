"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { personalInfo } from "@/data/portfolioData";
import { FileDown, Mail, Github, Linkedin, Code2 } from "lucide-react";

interface HeroProps {
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  const [titleIndex, setTitleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  // The skyline scrolls slower than the copy, which fades out as it leaves
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const facadeY = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const copyOpacity = useTransform(scrollYProgress, [0.3, 0.9], [1, 0]);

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
      ref={sectionRef}
      id="home"
      className="hero-backdrop relative flex min-h-[640px] flex-col justify-center overflow-hidden pb-24 pt-36 text-white lg:min-h-[78vh] lg:pb-32"
    >
      <motion.div style={{ y: facadeY }} className="pointer-events-none absolute inset-0">
        <HeroFacade />
      </motion.div>

      <motion.div style={{ y: copyY, opacity: copyOpacity }} className="container-page relative text-center">
        <p className="animate-rise-in text-2xl font-semibold sm:text-3xl lg:text-4xl">Hello, I&apos;m</p>
        <h1
          style={{ animationDelay: "100ms" }}
          className="animate-rise-in mt-2 text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
          {personalInfo.name}
        </h1>

        <p
          style={{ animationDelay: "220ms" }}
          className="animate-rise-in mt-4 flex h-10 items-center justify-center text-xl font-semibold text-brand-300 sm:text-2xl">
          <span className="sr-only">{personalInfo.titles[0]}</span>
          <span aria-hidden="true">{displayedText}</span>
          <span
            aria-hidden="true"
            className="ml-1 inline-block h-6 w-0.5 animate-cursor-blink bg-accent"
          />
        </p>

        <p
          style={{ animationDelay: "320ms" }}
          className="animate-rise-in mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-white/85">
          {personalInfo.bio}
        </p>

        <div
          style={{ animationDelay: "420ms" }}
          className="animate-rise-in mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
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

        <div
          style={{ animationDelay: "520ms" }}
          className="animate-rise-in mt-8 flex justify-center gap-2">
          {socials.map(({ href, label, Icon }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("mailto:") ? undefined : "_blank"}
              rel="noopener noreferrer"
              aria-label={label}
              title={label}
              className="flex h-11 w-11 items-center justify-center rounded-xl text-white/75 transition duration-200 hover:-translate-y-1 hover:bg-white/10 hover:text-white"
            >
              <Icon className="h-5 w-5" />
            </a>
          ))}
        </div>
      </motion.div>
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
          <g key={i} className="animate-tower" style={{ animationDelay: `${Math.abs(i - 4) * 90}ms` }}>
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
            {/* A few lit windows, skewed to match the slope of the glass */}
            {[0, 1, 2].map((n) => {
              const row = (i * 2 + n * 3) % Math.floor((height - 50) / 62);
              const wx = x + ((i + n) % 2) * 80;
              const edge = (px: number) => top + left + ((right - left) * (px - x)) / 160 + 62 * row;
              return (
                <path
                  key={`window-${n}`}
                  d={`M${wx + 5} ${edge(wx + 5) + 5}L${wx + 75} ${edge(wx + 75) + 5}V${edge(wx + 75) + 57}L${wx + 5} ${edge(wx + 5) + 57}Z`}
                  fill="#9DBCFF"
                  fillOpacity="0.1"
                  className="animate-window"
                  style={{ animationDelay: `${1.2 + ((i * 5 + n * 7) % 12) * 0.5}s` }}
                />
              );
            })}
            <path d={`M${x + 80} ${top + 25}V640M${x} ${top + left}V640`} stroke="#C9DAFD" strokeOpacity="0.1" />
          </g>
        );
      })}
    </svg>
  );
};
