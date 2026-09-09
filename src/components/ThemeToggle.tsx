"use client";

import React, { useEffect, useState } from "react";
import { useTheme } from "@/context/ThemeContext";
import { Sun, Moon } from "lucide-react";

interface ThemeToggleProps {
  className?: string;
  variant?: "icon" | "segmented";
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({
  className = "",
  variant = "icon",
}) => {
  const { theme, setTheme, toggleTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className={`h-9 w-9 rounded-lg bg-card/60 border border-white/10 ${className}`} />
    );
  }

  const isDark = theme === "dark";

  if (variant === "segmented") {
    return (
      <div
        className={`inline-flex items-center p-1 rounded-xl bg-slate-200/80 dark:bg-[#0B1024] border border-slate-300/80 dark:border-white/10 shadow-inner ${className}`}
        role="group"
        aria-label="Theme Switcher"
      >
        <button
          type="button"
          onClick={() => setTheme("light")}
          aria-pressed={!isDark}
          className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold transition-all duration-200 ${
            !isDark
              ? "bg-white text-purple-700 shadow-sm shadow-slate-300 font-bold"
              : "text-slate-400 hover:text-slate-200"
          }`}
        >
          <Sun className="w-3.5 h-3.5 text-amber-500" />
          <span>Light</span>
        </button>

        <button
          type="button"
          onClick={() => setTheme("dark")}
          aria-pressed={isDark}
          className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold transition-all duration-200 ${
            isDark
              ? "bg-purple-900/70 text-cyan-300 shadow-sm shadow-purple-950 border border-purple-500/30 font-bold"
              : "text-slate-600 hover:text-slate-900"
          }`}
        >
          <Moon className="w-3.5 h-3.5 text-purple-400" />
          <span>Dark</span>
        </button>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${isDark ? "Light (White)" : "Dark"} Theme`}
      title={`Switch to ${isDark ? "Light (White)" : "Dark"} Theme`}
      className={`relative p-2 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 group ${
        isDark
          ? "bg-[#0F1428] border border-purple-500/30 text-amber-300 hover:text-amber-200 hover:border-amber-400/50 hover:bg-[#151D38] shadow-md shadow-black/40"
          : "bg-white border border-purple-300/60 text-purple-700 hover:text-purple-900 hover:border-purple-500 hover:bg-slate-50 shadow-md shadow-purple-200/50"
      } ${className}`}
    >
      <div className="relative w-4 h-4 flex items-center justify-center">
        {isDark ? (
          <Sun className="w-4 h-4 text-amber-400 group-hover:rotate-45 transition-transform duration-300" />
        ) : (
          <Moon className="w-4 h-4 text-purple-600 group-hover:-rotate-12 transition-transform duration-300" />
        )}
      </div>
      <span className="text-[11px] font-mono font-semibold hidden xl:inline-block">
        {isDark ? "Light Mode" : "Dark Mode"}
      </span>
    </button>
  );
};

