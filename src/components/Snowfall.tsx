"use client";

import React, { useEffect, useRef } from "react";
import { useTheme } from "@/context/ThemeContext";

interface Flake {
  x: number;
  y: number;
  radius: number;
  speed: number;
  sway: number;
  phase: number;
  opacity: number;
  soft: boolean;
}

/** White on dark; a pale blue in light mode so flakes still show on white sections. */
const FLAKE_COLOR = { dark: "255, 255, 255", light: "150, 180, 238" };

const createFlake = (width: number, height: number): Flake => {
  // A few large, blurred flakes sit "closer" to the viewer to add depth
  const soft = Math.random() < 0.08;
  const radius = soft ? 5 + Math.random() * 5 : 0.8 + Math.random() * 1.8;
  return {
    x: Math.random() * width,
    y: Math.random() * height,
    radius,
    speed: soft ? 35 + Math.random() * 20 : 14 + radius * 12,
    sway: 6 + Math.random() * 14,
    phase: Math.random() * Math.PI * 2,
    opacity: soft ? 0.22 : 0.45 + Math.random() * 0.45,
    soft,
  };
};

/** Decorative snow over the whole page. Never blocks clicks and pauses in hidden tabs. */
export const Snowfall: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();
  const colorRef = useRef(FLAKE_COLOR[theme]);

  useEffect(() => {
    colorRef.current = FLAKE_COLOR[theme];
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let width = 0;
    let height = 0;
    let flakes: Flake[] = [];
    let frame = 0;
    let last = 0;

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      const nextWidth = window.innerWidth;
      const nextHeight = window.innerHeight;
      canvas.width = nextWidth * ratio;
      canvas.height = nextHeight * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

      // Keep existing flakes: phones resize whenever the address bar hides
      const count = Math.min(130, Math.max(35, Math.round((nextWidth * nextHeight) / 11000)));
      flakes = flakes.slice(0, count).map((flake) => ({
        ...flake,
        x: width ? (flake.x / width) * nextWidth : flake.x,
      }));
      while (flakes.length < count) flakes.push(createFlake(nextWidth, nextHeight));
      width = nextWidth;
      height = nextHeight;
    };

    const draw = (now: number) => {
      const seconds = Math.min((now - last) / 1000, 0.05);
      last = now;
      ctx.clearRect(0, 0, width, height);

      for (const flake of flakes) {
        flake.y += flake.speed * seconds;
        flake.phase += seconds * 0.6;
        if (flake.y - flake.radius > height) {
          flake.y = -flake.radius;
          flake.x = Math.random() * width;
        }

        const x = flake.x + Math.sin(flake.phase) * flake.sway;
        const color = colorRef.current;
        if (flake.soft) {
          const glow = ctx.createRadialGradient(x, flake.y, 0, x, flake.y, flake.radius);
          glow.addColorStop(0, `rgba(${color}, ${flake.opacity})`);
          glow.addColorStop(1, `rgba(${color}, 0)`);
          ctx.fillStyle = glow;
        } else {
          ctx.fillStyle = `rgba(${color}, ${flake.opacity})`;
        }
        ctx.beginPath();
        ctx.arc(x, flake.y, flake.radius, 0, Math.PI * 2);
        ctx.fill();
      }
      frame = requestAnimationFrame(draw);
    };

    const start = () => {
      cancelAnimationFrame(frame);
      if (document.hidden) return;
      last = performance.now();
      frame = requestAnimationFrame(draw);
    };

    resize();
    start();
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", start);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", start);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40 h-full w-full print:hidden"
    />
  );
};
