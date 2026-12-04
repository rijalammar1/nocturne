"use client";
import { useEffect, useState } from "react";
import type { CSSProperties } from "react";
import { AGE_EVENT } from "@/lib/age";
import { useI18n } from "@/lib/i18n";

const WORD = "NOCTURNE".split("");
const DURATION_MS = 1800;
const EXIT_MS = 900;
const STORAGE_KEY = "nocturne-intro-seen";

const stagger = (i: number) => ({ "--i": i }) as CSSProperties;

/** First-visit intro: wordmark reveal + counter, then the curtain lifts. Plays once per session, after the age check. */
export default function Intro() {
  const { t } = useI18n();
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);
  const [gone, setGone] = useState(false);
  const [run, setRun] = useState(0); // changing this key restarts the letter animation

  useEffect(() => {
    const root = document.documentElement;
    if (root.dataset.intro !== "play") {
      setGone(true);
      return;
    }

    let frame = 0;
    let timer = 0;

    const play = () => {
      setRun((n) => n + 1);
      document.body.style.overflow = "hidden";
      const start = performance.now();

      const tick = (now: number) => {
        const elapsed = Math.min(1, (now - start) / DURATION_MS);
        setProgress(Math.round((1 - Math.pow(1 - elapsed, 3)) * 100));
        if (elapsed < 1) {
          frame = requestAnimationFrame(tick);
          return;
        }

        setExiting(true);
        timer = window.setTimeout(() => {
          try {
            sessionStorage.setItem(STORAGE_KEY, "1");
          } catch {
            /* storage unavailable */
          }
          root.dataset.intro = "seen";
          document.body.style.overflow = "";
          setGone(true);
        }, EXIT_MS);
      };
      frame = requestAnimationFrame(tick);
    };

    // While the age gate is open the intro waits behind it.
    const waitingForAge =
      root.dataset.age === "ask" || root.dataset.age === "denied";
    if (waitingForAge) window.addEventListener(AGE_EVENT, play, { once: true });
    else play();

    return () => {
      window.removeEventListener(AGE_EVENT, play);
      cancelAnimationFrame(frame);
      clearTimeout(timer);
      document.body.style.overflow = "";
    };
  }, []);

  if (gone) return null;

  return (
    <div className="intro" data-exiting={exiting} aria-hidden>
      <div
        key={run}
        className="font-display text-6xl tracking-wider sm:text-8xl md:text-9xl"
      >
        {WORD.map((char, i) => (
          <span key={i} className="intro-letter">
            <span style={stagger(i)}>{char}</span>
          </span>
        ))}
        <span className="intro-letter text-acid">
          <span style={stagger(WORD.length)}>.</span>
        </span>
      </div>

      <div className="absolute inset-x-5 bottom-8 flex items-end justify-between md:inset-x-10">
        <span className="label">{t.intro.doors}</span>
        <span className="font-display text-5xl tabular-nums text-acid md:text-7xl">
          {String(progress).padStart(3, "0")}
        </span>
      </div>
      <div className="absolute inset-x-0 bottom-0 h-1 bg-white/10">
        <div
          className="h-full origin-left bg-acid"
          style={{ transform: `scaleX(${progress / 100})` }}
        />
      </div>
    </div>
  );
}
