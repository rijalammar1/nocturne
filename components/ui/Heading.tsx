"use client";
import { Fragment } from "react";
import type { CSSProperties } from "react";
import { useInView } from "@/hooks/useInView";

interface HeadingProps {
  /** Plain part of the title. */
  first: string;
  /** Part shown in the accent colour. */
  accent?: string;
  className?: string;
}

const words = (text: string, accent: boolean) =>
  text
    .split(" ")
    .filter(Boolean)
    .map((word) => ({ word, accent }));

/** Section title whose words slide up from behind a mask when it scrolls into view. */
export default function Heading({
  first,
  accent = "",
  className = "",
}: HeadingProps) {
  const { ref, inView } = useInView<HTMLHeadingElement>(0.3);
  const all = [...words(first, false), ...words(accent, true)];

  return (
    <h2
      ref={ref}
      data-in={inView}
      aria-label={`${first}${accent}`}
      className={`split-heading ${className}`}
    >
      {all.map(({ word, accent: isAccent }, i) => (
        <Fragment key={i}>
          <span aria-hidden className="split-mask">
            <span
              className={`split-word ${isAccent ? "text-acid" : ""}`}
              style={{ "--i": i } as CSSProperties}
            >
              {word}
            </span>
          </span>
          {/* The space sits outside the mask, otherwise it is collapsed and the words stick together. */}{" "}
        </Fragment>
      ))}
    </h2>
  );
}
