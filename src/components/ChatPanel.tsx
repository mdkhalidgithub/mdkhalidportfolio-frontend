"use client";

import React, { useEffect, useRef, useState } from "react";
import { RotateCcw, Send, X } from "lucide-react";
import { HighlightedText } from "@/components/HighlightedText";
import { ask, STARTER_QUESTIONS, type Answer } from "@/lib/assistant";

type Message = { id: number; from: "user"; text: string } | { id: number; from: "bot"; answer: Answer };

const WELCOME: Answer = {
  blocks: [
    {
      text: "Hi! I'm the portfolio assistant. Ask me about **Md Khalid**: experience, skills, projects, education, or how to get in touch.",
    },
  ],
  links: [],
  sources: [],
  suggestions: STARTER_QUESTIONS,
};

const chipClass =
  "rounded-full border border-brand-600/40 px-3 py-1.5 text-left text-sm font-medium text-brand-600 transition hover:border-brand-600 hover:bg-brand-600 hover:text-white dark:border-brand-400/40 dark:text-brand-400 dark:hover:text-white";
const headerButtonClass =
  "flex h-10 w-10 items-center justify-center rounded-xl text-white/80 transition hover:bg-white/15 hover:text-white";

const isPhone = () => window.matchMedia("(max-width: 639px)").matches;
const hasMouse = () => window.matchMedia("(pointer: fine)").matches;

interface ChatPanelProps {
  onClose: () => void;
}

/** Chat window. Answers are found in the portfolio content, inside the browser. */
export const ChatPanel: React.FC<ChatPanelProps> = ({ onClose }) => {
  const [messages, setMessages] = useState<Message[]>([{ id: 0, from: "bot", answer: WELCOME }]);
  const [input, setInput] = useState("");
  const [isThinking, setIsThinking] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>();
  const nextId = useRef(1);
  const topicId = useRef<string>();

  /** Keeps the cursor in the box. On touch screens this would pop up the keyboard, so it is left alone. */
  const focusInput = () => {
    if (hasMouse()) inputRef.current?.focus({ preventScroll: true });
  };

  useEffect(() => {
    focusInput();
    return () => clearTimeout(timer.current);
  }, []);

  // On phones the chat fills the screen: hold the page still and shrink with the keyboard
  useEffect(() => {
    if (!isPhone()) return;
    const viewport = window.visualViewport;
    const root = document.documentElement;
    const fit = () => {
      if (!viewport) return;
      panelRef.current?.style.setProperty("--chat-top", `${viewport.offsetTop}px`);
      panelRef.current?.style.setProperty("--chat-height", `${viewport.height}px`);
    };
    fit();
    root.style.overflow = "hidden";
    viewport?.addEventListener("resize", fit);
    viewport?.addEventListener("scroll", fit);
    return () => {
      root.style.overflow = "";
      viewport?.removeEventListener("resize", fit);
      viewport?.removeEventListener("scroll", fit);
    };
  }, []);

  // Bring the newest question to the top, so a long answer is read from its start
  useEffect(() => {
    const list = listRef.current;
    const questions = list?.querySelectorAll<HTMLElement>("[data-question]");
    const latest = questions?.[questions.length - 1];
    if (list && latest) list.scrollTo({ top: latest.offsetTop - 16, behavior: "smooth" });
  }, [messages, isThinking]);

  const send = (text: string) => {
    const question = text.trim();
    focusInput();
    if (!question || isThinking) return;
    setInput("");
    setIsThinking(true);
    setMessages((all) => [...all, { id: nextId.current++, from: "user", text: question }]);
    // A short pause so the reply reads as a response to the question
    timer.current = setTimeout(() => {
      const answer = ask(question, topicId.current);
      topicId.current = answer.topicId ?? topicId.current;
      setMessages((all) => [...all, { id: nextId.current++, from: "bot", answer }]);
      setIsThinking(false);
    }, 550);
  };

  const reset = () => {
    clearTimeout(timer.current);
    topicId.current = undefined;
    setIsThinking(false);
    setMessages([{ id: nextId.current++, from: "bot", answer: WELCOME }]);
    focusInput();
  };

  const goToSection = (section: string) => {
    // On phones the chat covers the page, so close it to show the section
    if (isPhone()) onClose();
    else focusInput();
    // Wait for the page to be scrollable again after closing
    setTimeout(() => document.getElementById(section.toLowerCase())?.scrollIntoView({ behavior: "smooth" }), 50);
  };

  // A click on empty space keeps the cursor in the box; selecting text to copy still works
  const handleClick = (e: React.MouseEvent) => {
    const onControl = (e.target as HTMLElement).closest("a, button, input");
    if (!onControl && !window.getSelection()?.toString()) focusInput();
  };

  return (
    <div
      ref={panelRef}
      id="portfolio-chat"
      role="dialog"
      aria-label="Chat about Md Khalid"
      onClick={handleClick}
      onKeyDown={(e) => e.key === "Escape" && onClose()}
      className="animate-dialog-in fixed inset-x-0 top-[var(--chat-top,0px)] z-[70] flex h-[var(--chat-height,100dvh)] flex-col overflow-hidden border-neutral-200 bg-white text-ink shadow-lift dark:border-ink-line dark:bg-ink-soft dark:text-white sm:inset-x-auto sm:bottom-6 sm:right-6 sm:top-auto sm:z-[48] sm:h-[min(640px,calc(100vh-120px))] sm:w-[410px] sm:rounded-2xl sm:border print:hidden"
    >
      <div className="flex shrink-0 items-center gap-3 bg-brand-600 py-3 pl-4 pr-2 text-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/profile.jpg" alt="" className="h-10 w-10 rounded-full object-cover object-top" />
        <p className="min-w-0 flex-1 text-lg font-bold">Ask about Md Khalid</p>
        <button onClick={reset} aria-label="Start again" title="Start again" className={headerButtonClass}>
          <RotateCcw className="h-[18px] w-[18px]" />
        </button>
        <button onClick={onClose} aria-label="Close chat" title="Close chat" className={headerButtonClass}>
          <X className="h-5 w-5" />
        </button>
      </div>

      <div
        ref={listRef}
        role="log"
        aria-live="polite"
        className="relative flex-1 space-y-4 overflow-y-auto overscroll-contain p-4 text-[15px] leading-relaxed"
      >
        {messages.map((message, i) =>
          message.from === "user" ? (
            <div key={message.id} data-question className="flex justify-end">
              <p className="animate-rise-in max-w-[85%] break-words rounded-2xl rounded-br-md bg-brand-600 px-4 py-2.5 text-white">
                {message.text}
              </p>
            </div>
          ) : (
            <BotMessage
              key={message.id}
              answer={message.answer}
              isLatest={i === messages.length - 1}
              onAsk={send}
              onOpenSection={goToSection}
            />
          )
        )}
        {isThinking && (
          <div className="flex w-fit gap-1.5 rounded-2xl rounded-bl-md bg-mist px-4 py-4 dark:bg-white/[0.06]">
            <span className="sr-only">Searching the portfolio</span>
            {[0, 1, 2].map((dot) => (
              <span
                key={dot}
                aria-hidden="true"
                style={{ animationDelay: `${dot * 120}ms` }}
                className="h-2 w-2 animate-bounce rounded-full bg-brand-600 dark:bg-brand-400"
              />
            ))}
          </div>
        )}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
        className="flex shrink-0 gap-2 border-t border-neutral-200 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] dark:border-ink-line"
      >
        <input
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          maxLength={300}
          // Grammarly's badge would cover the send button
          data-gramm="false"
          aria-label="Your question"
          enterKeyHint="send"
          autoComplete="off"
          placeholder="Type your question..."
          className="field min-w-0 flex-1 !py-2.5"
        />
        <button
          type="submit"
          // Not "disabled": clicking it early would take the cursor out of the box
          aria-disabled={!input.trim() || isThinking}
          onMouseDown={(e) => e.preventDefault()}
          aria-label="Send question"
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-600 text-white transition hover:bg-brand-700 aria-disabled:opacity-50"
        >
          <Send className="h-5 w-5" />
        </button>
      </form>
    </div>
  );
};

interface BotMessageProps {
  answer: Answer;
  isLatest: boolean;
  onAsk: (question: string) => void;
  onOpenSection: (section: string) => void;
}

const BotMessage: React.FC<BotMessageProps> = ({ answer, isLatest, onAsk, onOpenSection }) => (
  <div className="animate-rise-in space-y-3">
    <div className="max-w-[94%] space-y-3 break-words rounded-2xl rounded-bl-md bg-mist px-4 py-3 dark:bg-white/[0.06]">
      {answer.blocks.map((block) => (
        <div key={block.text}>
          <p>
            <HighlightedText text={block.text} className="font-semibold" />
          </p>
          {block.bullets && (
            <ul className="mt-2 list-disc space-y-1.5 pl-5 marker:text-brand-600 dark:marker:text-brand-400">
              {block.bullets.map((bullet) => (
                <li key={bullet}>
                  <HighlightedText text={bullet} className="font-semibold" />
                </li>
              ))}
            </ul>
          )}
        </div>
      ))}

      {answer.links.length > 0 && (
        <div className="flex flex-wrap gap-x-4 gap-y-1">
          {answer.links.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              target={/^(mailto|tel):/.test(href) ? undefined : "_blank"}
              rel="noopener noreferrer"
              className="font-semibold text-brand-600 underline underline-offset-4 hover:text-brand-700 dark:text-brand-400 dark:hover:text-brand-300"
            >
              {label}
            </a>
          ))}
        </div>
      )}

      {answer.sources.length > 0 && (
        <p className="flex flex-wrap items-center gap-x-2 border-t border-neutral-200 pt-2 text-sm text-neutral-600 dark:border-white/10 dark:text-neutral-400">
          <span>Source:</span>
          {answer.sources.map((section) => (
            <button
              key={section}
              onClick={() => onOpenSection(section)}
              className="font-medium underline underline-offset-2 hover:text-brand-600 dark:hover:text-brand-400"
            >
              {section}
            </button>
          ))}
        </p>
      )}
    </div>

    {isLatest && (
      <div className="flex flex-wrap gap-2">
        {answer.suggestions.map((question) => (
          <button key={question} onClick={() => onAsk(question)} className={chipClass}>
            {question}
          </button>
        ))}
      </div>
    )}
  </div>
);
