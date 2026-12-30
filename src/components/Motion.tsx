"use client";

import React, { useEffect, useRef } from "react";
import {
  animate,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  type HTMLMotionProps,
} from "framer-motion";

/** Shared timing so every section moves the same way. */
const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const VIEWPORT = { once: true, margin: "0px 0px -60px 0px" };

interface RevealProps extends HTMLMotionProps<"div"> {
  as?: "div" | "li" | "p";
  delay?: number;
}

/** Fades and lifts its content into place the first time it scrolls into view. */
export const Reveal: React.FC<RevealProps> = ({ as = "div", delay = 0, ...props }) => {
  const Tag = motion[as] as typeof motion.div;
  return (
    <Tag
      data-reveal
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: 0.7, delay, ease: EASE }}
      {...props}
    />
  );
};

interface RevealTextProps {
  as?: "h2" | "h3";
  text: string;
  className?: string;
}

/** Heading whose words slide up one after another from behind a mask. */
export const RevealText: React.FC<RevealTextProps> = ({ as = "h2", text, className }) => {
  const Tag = motion[as] as typeof motion.h2;
  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
      transition={{ staggerChildren: 0.06 }}
    >
      {text.split(" ").map((word, i) => (
        <React.Fragment key={i}>
          {i > 0 && " "}
          <span className="-mb-[0.15em] inline-block overflow-hidden pb-[0.15em] align-bottom">
            <motion.span
              data-reveal
              className="inline-block"
              variants={{ hidden: { y: "120%" }, visible: { y: 0 } }}
              transition={{ duration: 0.7, ease: EASE }}
            >
              {word}
            </motion.span>
          </span>
        </React.Fragment>
      ))}
    </Tag>
  );
};

/** Counts up to the leading number in a value such as "180+" or "7.0 / 10". */
export const CountUp: React.FC<{ value: string }> = ({ value }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const match = value.match(/^(\d+(?:\.(\d+))?)(.*)$/);
    if (!inView || reducedMotion || !match) return;
    const [, number, decimals = "", rest] = match;
    const controls = animate(0, Number(number), {
      duration: 1.6,
      ease: EASE,
      onUpdate: (latest) => {
        if (ref.current) ref.current.textContent = latest.toFixed(decimals.length) + rest;
      },
    });
    return () => controls.stop();
  }, [inView, reducedMotion, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {value}
    </span>
  );
};

interface TiltCardProps {
  className?: string;
  /** Largest tilt in degrees; keep it small on big cards. */
  max?: number;
  children: React.ReactNode;
}

/** Card that leans towards the mouse and glows under it. Touch is left alone. */
export const TiltCard: React.FC<TiltCardProps> = ({ className = "", max = 6, children }) => {
  const reducedMotion = useReducedMotion();
  const rotateX = useSpring(0, { stiffness: 220, damping: 22 });
  const rotateY = useSpring(0, { stiffness: 220, damping: 22 });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const box = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width;
    const y = (e.clientY - box.top) / box.height;
    e.currentTarget.style.setProperty("--glow-x", `${x * 100}%`);
    e.currentTarget.style.setProperty("--glow-y", `${y * 100}%`);
    if (reducedMotion) return;
    rotateX.set((0.5 - y) * max);
    rotateY.set((x - 0.5) * max);
  };

  const handleLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.div
      className={`glow-card group/card h-full ${className}`}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      {children}
    </motion.div>
  );
};

/** Thin bar along the top edge that fills as the page is read. */
export const ScrollProgress: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, restDelta: 0.001 });
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-accent print:hidden"
    />
  );
};

/** Vertical line that draws itself down a list while it is scrolled through. */
export const ScrollLine: React.FC<{ target: React.RefObject<HTMLElement> }> = ({ target }) => {
  const { scrollYProgress } = useScroll({ target, offset: ["start 75%", "end 55%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.001 });
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleY }}
      className="absolute inset-y-0 left-0 z-10 w-1 origin-top bg-gradient-to-b from-brand-600 to-accent"
    />
  );
};

/** Blue background that glides between filter buttons. */
export const ActivePill: React.FC<{ id: string }> = ({ id }) => (
  <motion.span
    layoutId={id}
    aria-hidden="true"
    className="absolute inset-0 -z-10 rounded-xl bg-brand-600"
    transition={{ type: "spring", stiffness: 380, damping: 32 }}
  />
);
