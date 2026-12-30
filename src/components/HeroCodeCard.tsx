"use client";

import React, { memo, useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { Check, Copy, Cpu, RotateCcw, Terminal } from "lucide-react";
import { copyToClipboard } from "@/lib/utils";

/** Shown in the editor and copied by the copy button. */
const CODE = `const softwareEngineer = {
  name: "Md Khalid",
  role: "Software Engineer",
  education: {
    degree: "B.Tech Computer Science",
    university: "MMU (Ambala, Haryana)",
    gpa: "7.0 / 10"
  },
  stack: [
    "React.js", "Next.js", "Node.js", "Express.js",
    "MongoDB", "FastAPI", "Python"
  ],
  metrics: {
    challengesSolved: "180+ (LeetCode/Codeforces)",
    professionalRoles: 5,
    productionSystems: [
      "LIMS Healthcare",
      "Converiqo.ai"
    ]
  },
  hireable: true
};`;

const tokenClass = (token: string, next: string) => {
  if (token.startsWith('"')) return "syntax-string";
  if (token === "const") return "syntax-keyword font-semibold";
  if (token === "true") return "syntax-boolean font-semibold";
  if (token === "softwareEngineer") return "text-brand-300 font-semibold";
  if (/^\d+$/.test(token)) return "syntax-number";
  if (/^\w+$/.test(token) && next.startsWith(":")) return "syntax-property";
  return "";
};

/** Each line with its position in CODE and its coloured pieces. */
const LINES = CODE.split("\n").map((text, index, all) => {
  const parts = text.match(/"[^"]*"|\w+|[^\w"]+/g) ?? [];
  let offset = 0;
  return {
    start: all.slice(0, index).reduce((sum, line) => sum + line.length + 1, 0),
    length: text.length,
    tokens: parts.map((token, i) => {
      const from = offset;
      offset += token.length;
      return { text: token, from, className: tokenClass(token, parts[i + 1] ?? "") };
    }),
  };
});

/** Pause before the next character: quick within words, longer after a line. */
const typingDelay = (typed: number) => {
  if (typed === 0) return 500;
  if (CODE[typed - 1] === "\n") return 110;
  return 8 + Math.random() * 14;
};

interface CodeLineProps {
  number: number;
  line: (typeof LINES)[number];
  /** How many characters of this line are written so far. */
  typed: number;
  cursor: "typing" | "idle" | null;
}

/** Unwritten text stays in the page, invisible, so the card never changes size. */
const CodeLine = memo<CodeLineProps>(function CodeLine({ number, line, typed, cursor }) {
  return (
    <div className={`flex ${cursor === "typing" ? "bg-white/[0.04]" : ""}`}>
      <span
        aria-hidden="true"
        className={`mr-4 w-7 shrink-0 select-none border-r border-white/[0.06] pr-2 text-right transition-colors ${
          cursor ? "text-neutral-300" : "text-neutral-600"
        }`}
      >
        {number}
      </span>
      <span className="relative whitespace-pre">
        {line.tokens.map((token) => {
          const shown = Math.max(0, typed - token.from);
          return (
            <span key={token.from} className={token.className}>
              {token.text.slice(0, shown)}
              {shown < token.text.length && (
                <span data-reveal className="opacity-0">
                  {token.text.slice(shown)}
                </span>
              )}
            </span>
          );
        })}
        {cursor && (
          <span
            aria-hidden="true"
            style={{ left: `${typed}ch` }}
            className={`absolute top-1/2 h-[1.2em] w-[2px] -translate-y-1/2 bg-brand-400 ${
              cursor === "idle" ? "animate-cursor-blink" : ""
            }`}
          />
        )}
      </span>
    </div>
  );
});

export const HeroCodeCard: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [typed, setTyped] = useState(0);
  const codeRef = useRef<HTMLDivElement>(null);
  const inView = useInView(codeRef, { once: true, amount: 0.3 });
  const reducedMotion = useReducedMotion();
  const isDone = typed >= CODE.length;

  // Write the code one character at a time once the card is on screen
  useEffect(() => {
    if (!inView || isDone) return;
    if (reducedMotion) {
      setTyped(CODE.length);
      return;
    }
    const timeout = setTimeout(() => {
      let next = typed + 1;
      // An editor indents new lines by itself, so skip over leading spaces
      if (CODE[next - 1] === "\n") while (CODE[next] === " ") next++;
      setTyped(next);
    }, typingDelay(typed));
    return () => clearTimeout(timeout);
  }, [inView, isDone, reducedMotion, typed]);

  const activeLine = LINES.reduce((found, line, i) => (typed >= line.start ? i : found), 0);

  const handleCopy = async () => {
    const success = await copyToClipboard(CODE);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="relative group h-full w-full max-w-xl mx-auto lg:max-w-none">
      {/* Main Code Editor Card */}
      <div className="relative flex h-full flex-col rounded-2xl bg-ink-soft border border-ink-line overflow-hidden font-mono text-xs sm:text-sm">
        {/* Editor Title Bar */}
        <div className="flex items-center justify-between px-4 py-3 bg-[#0C0C0C] border-b border-white/[0.08]">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[#EF4444]" />
            <span className="w-3 h-3 rounded-full bg-[#F59E0B]" />
            <span className="w-3 h-3 rounded-full bg-[#10B981]" />
            <div className="ml-3 flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#2A2A2A] border border-white/[0.06] text-[11px] text-neutral-300 font-medium">
              <Terminal className="w-3 h-3 text-brand-400" />
              <span>khalid.config.ts</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="hidden sm:inline-block text-[10px] text-neutral-500 font-mono">TypeScript</span>
            {!reducedMotion && (
              <button
                onClick={() => setTyped(0)}
                disabled={!isDone}
                title="Replay typing"
                aria-label="Replay typing"
                className="p-1.5 rounded bg-white/[0.04] hover:bg-white/[0.1] text-neutral-400 hover:text-white transition border border-white/[0.05] disabled:opacity-40 disabled:pointer-events-none"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            )}
            <button
              onClick={handleCopy}
              title="Copy code snippet"
              aria-label="Copy code snippet"
              className="p-1.5 rounded bg-white/[0.04] hover:bg-white/[0.1] text-neutral-400 hover:text-white transition-colors border border-white/[0.05]"
            >
              {copied ? (
                <Check className="w-3.5 h-3.5 text-emerald-400" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
        </div>

        {/* Code Content with Line Numbers and Syntax Highlighting */}
        <div ref={codeRef} className="flex-1 p-4 sm:p-5 overflow-x-auto [&::-webkit-scrollbar-thumb]:bg-neutral-700 text-[11px] sm:text-xs lg:text-sm leading-relaxed selection:bg-brand-900/60">
          <div className="w-max min-w-full space-y-0.5 text-neutral-200">
            {LINES.map((line, i) => (
              <CodeLine
                key={line.start}
                number={i + 1}
                line={line}
                typed={Math.min(line.length, Math.max(0, typed - line.start))}
                cursor={i !== activeLine ? null : isDone || typed === 0 ? "idle" : "typing"}
              />
            ))}
          </div>
        </div>

        {/* Editor Bottom Status Bar */}
        <div className="flex items-center justify-between px-4 py-1.5 bg-[#0C0C0C]/95 border-t border-white/[0.06] text-[10px] text-neutral-400">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1 text-emerald-400 font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              Ready for Engineering Roles
            </span>
            <span className="hidden sm:inline-block text-neutral-600">|</span>
            <span className="hidden sm:inline-block font-mono text-neutral-400">
              Ln {activeLine + 1}, Col {typed - LINES[activeLine].start + 1}
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-brand-300 font-medium">
            <Cpu className="w-3 h-3 text-brand-400" />
            <span>Full Stack & AI</span>
          </div>
        </div>
      </div>
    </div>
  );
};
