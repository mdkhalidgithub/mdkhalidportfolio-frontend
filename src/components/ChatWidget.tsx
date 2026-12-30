"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { MessageCircle } from "lucide-react";

// Loaded on demand, so visitors who never chat don't download it
const loadPanel = () => import("@/components/ChatPanel").then((m) => m.ChatPanel);
const ChatPanel = dynamic(loadPanel, { ssr: false });

/** Floating button that opens the portfolio chat, and makes way for it while open. */
export const ChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);

  // Return keyboard focus to the button after the chat closes
  useEffect(() => {
    if (wasOpen.current && !isOpen) buttonRef.current?.focus({ preventScroll: true });
    wasOpen.current = isOpen;
  }, [isOpen]);

  if (isOpen) return <ChatPanel onClose={() => setIsOpen(false)} />;

  return (
    <button
      ref={buttonRef}
      onClick={() => setIsOpen(true)}
      onPointerEnter={() => void loadPanel()}
      aria-label="Chat with us"
      className="group animate-rise-in fixed bottom-5 right-5 z-[45] flex h-14 w-14 items-center justify-center rounded-full bg-brand-600 text-white shadow-lift transition-colors hover:bg-brand-700 sm:bottom-6 sm:right-6 print:hidden"
    >
      <MessageCircle className="h-6 w-6 transition-transform duration-200 group-hover:scale-110" />
      {/* Message shown beside the button on hover or keyboard focus */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-full mr-3 translate-x-2 whitespace-nowrap rounded-xl bg-white px-4 py-2.5 text-base font-semibold text-ink opacity-0 shadow-lift transition duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100"
      >
        Chat with us
      </span>
    </button>
  );
};
