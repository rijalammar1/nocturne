"use client";
import Heading from "@/components/ui/Heading";
import Reveal from "@/components/ui/Reveal";

interface SectionHeadProps {
  eyebrow: string;
  first: string;
  accent?: string;
  body?: string;
  /** Smaller title, with the intro line beside it on large screens, to save height. */
  compact?: boolean;
}

/** Opening of every venue section: small label, big title, one line of context. */
export default function SectionHead({
  eyebrow,
  first,
  accent,
  body,
  compact = false,
}: SectionHeadProps) {
  return (
    <header
      className={
        compact
          ? "mb-5 lg:flex lg:items-end lg:justify-between lg:gap-10"
          : "mb-8 md:mb-10"
      }
    >
      <div>
        <Reveal>
          <p className="label !text-acid">{eyebrow}</p>
        </Reveal>
        <Heading
          first={first}
          accent={accent}
          className={`mt-3 font-display ${compact ? "text-4xl md:text-5xl" : "text-4xl md:text-6xl"}`}
        />
      </div>
      {body && (
        <Reveal
          delay={150}
          className={compact ? "mt-2 lg:mt-0 lg:max-w-sm lg:pb-1" : ""}
        >
          <p className={`text-white/60 ${compact ? "" : "mt-3 max-w-lg"}`}>
            {body}
          </p>
        </Reveal>
      )}
    </header>
  );
}
