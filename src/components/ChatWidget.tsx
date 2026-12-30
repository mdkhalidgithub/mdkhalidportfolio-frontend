"use client";

import React, { useRef, useState } from "react";
import dynamic from "next/dynamic";
import { MessageCircle, X } from "lucide-react";

// Loaded on first open, so visitors who never chat don't download it
const ChatPanel = dynamic(() => import("@/components/ChatPanel").then((m) => m.ChatPanel), { ssr: false });

/** Floating button that opens the portfolio chat. */
export const ChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const close = () => {
    setIsOpen(false);
    buttonRef.current?.focus();
  };

  return (
    <>
      {isOpen && <ChatPanel onClose={close} />}
      <button
        ref={buttonRef}
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? "Close chat" : "Chat with us"}
        aria-expanded={isOpen}
        className="group animate-rise-in fixed bottom-5 right-5 z-[45] flex h-14 w-14 items-center justify-center rounded-full bg-brand-600 text-white shadow-lift transition-colors hover:bg-brand-700 sm:bottom-6 sm:right-6 print:hidden"
      >
        {isOpen ? (
          <X className="h-6 w-6" />
        ) : (
          <>
            <MessageCircle className="h-6 w-6 transition-transform duration-200 group-hover:scale-110" />
            {/* Message shown beside the button on hover or keyboard focus */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-full mr-3 translate-x-2 whitespace-nowrap rounded-xl bg-white px-4 py-2.5 text-base font-semibold text-ink opacity-0 shadow-lift transition duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100"
            >
              Chat with us
            </span>
          </>
        )}
      </button>
    </>
  );
};
