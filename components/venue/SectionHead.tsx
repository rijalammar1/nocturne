"use client";
import Heading from "@/components/ui/Heading";
import Reveal from "@/components/ui/Reveal";

interface SectionHeadProps {
  eyebrow: string;
  first: string;
  accent?: string;
  body?: string;
}

/** Opening of every venue section: small label, big title, one line of context. */
export default function SectionHead({
  eyebrow,
  first,
  accent,
  body,
}: SectionHeadProps) {
  return (
    <header className="mb-8 md:mb-10">
      <Reveal>
        <p className="label !text-acid">{eyebrow}</p>
      </Reveal>
      <Heading
        first={first}
        accent={accent}
        className="mt-3 font-display text-4xl md:text-6xl"
      />
      {body && (
        <Reveal delay={150}>
          <p className="mt-3 max-w-lg text-white/60">{body}</p>
        </Reveal>
      )}
    </header>
  );
}
