import React from "react";
import { Reveal, RevealText } from "@/components/Motion";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  /** Set when the section background is dark in both themes. */
  onDark?: boolean;
}

/** Orange label and large heading on the left, supporting copy on the right. */
export const SectionHeader: React.FC<SectionHeaderProps> = ({
  eyebrow,
  title,
  description,
  onDark = false,
}) => (
  <div className="mb-12 grid gap-5 lg:mb-14 lg:grid-cols-12 lg:items-end lg:gap-10">
    <div className="lg:col-span-7">
      <Reveal as="p" className={onDark ? "eyebrow-on-dark" : "eyebrow"}>
        {eyebrow}
      </Reveal>
      <RevealText text={title} className={`section-title mt-3 ${onDark ? "text-white" : ""}`} />
    </div>
    {description && (
      <Reveal
        as="p"
        delay={0.15}
        className={`text-base leading-relaxed lg:col-span-5 lg:pb-2 ${
          onDark ? "text-neutral-300" : "text-neutral-600 dark:text-neutral-300"
        }`}
      >
        {description}
      </Reveal>
    )}
  </div>
);
