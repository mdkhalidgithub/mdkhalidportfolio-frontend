import React from "react";

interface HighlightedTextProps {
  text: string;
  className?: string;
}

/** Renders text, showing phrases wrapped in **double asterisks** as bold. */
export const HighlightedText: React.FC<HighlightedTextProps> = ({
  text,
  className = "font-semibold text-ink dark:text-white",
}) => (
  <>
    {text.split("**").map((part, i) =>
      i % 2 === 1 ? (
        <strong key={i} className={className}>
          {part}
        </strong>
      ) : (
        part
      )
    )}
  </>
);
