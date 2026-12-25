"use client";
import { useCallback, useEffect, useRef, useState } from "react";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&/";
const MS_PER_CHAR = 70;
/** Matches the intro curtain on a first visit (see --intro-delay in globals.css). */
const INTRO_WAIT_MS = 1900;

interface ScrambleTextProps {
  text: string;
  className?: string;
}

/** Resolves from random characters into the real text, then again whenever it is hovered. */
export default function ScrambleText({
  text,
  className = "",
}: ScrambleTextProps) {
  const [display, setDisplay] = useState(text);
  const frame = useRef(0);

  const run = useCallback(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplay(text);
      return;
    }
    cancelAnimationFrame(frame.current);
    const start = performance.now();

    const tick = (now: number) => {
      const settled = Math.floor((now - start) / MS_PER_CHAR);
      setDisplay(
        text
          .split("")
          .map((ch, i) =>
            i < settled || ch === " " || ch === "."
              ? ch
              : GLYPHS[Math.floor(Math.random() * GLYPHS.length)],
          )
          .join(""),
      );
      if (settled < text.length) frame.current = requestAnimationFrame(tick);
      else setDisplay(text);
    };
    frame.current = requestAnimationFrame(tick);
  }, [text]);

  useEffect(() => {
    const wait =
      document.documentElement.dataset.intro === "play" ? INTRO_WAIT_MS : 0;
    const timer = window.setTimeout(run, wait);
    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(frame.current);
    };
  }, [run]);

  return (
    <span
      className={`relative inline-block ${className}`}
      onMouseEnter={run}
      aria-label={text}
    >
      {/* The real text is invisible but reserves the exact width, so random glyphs never change the layout around it */}
      <span aria-hidden className="invisible">
        {text}
      </span>
      <span aria-hidden className="absolute left-0 top-0 whitespace-nowrap">
        {display}
      </span>
    </span>
  );
}
