"use client";
import { useEffect, useRef } from "react";

/** localStorage key holding "lite" or "full". Set from the console to force a tier; set automatically when the page cannot keep up. */
const QUALITY_KEY = "nocturne-quality";
/** A frame slower than this (about 35fps) counts as dropped. */
const SLOW_FRAME_MS = 28;
/** Hydration and the intro always cost frames, so nothing is judged before this. */
const WARMUP_MS = 3000;
/** After this long without trouble the page stays at full quality and stops watching. */
const MONITOR_MS = 60000;
const WINDOW_FRAMES = 45;
/** Two bad windows in a row (not one hiccup) switch to lite. */
const BAD_WINDOWS = 2;
const SCROLL_IDLE_MS = 160;

interface PageBackdropProps {
  /** Quiet mode for heavy pages (e.g. the 3D step): no beams, floor or dust, and the glows stand still. */
  calm?: boolean;
}

/**
 * Living background for a whole page: drifting glows, stage beams, a moving dance-floor grid and floating dust.
 * Everything is CSS (compositor only). It pauses while the page scrolls, and it drops to a still "lite" version
 * on machines that cannot keep up (html[data-quality="lite"]).
 */
export default function PageBackdrop({ calm = false }: PageBackdropProps) {
  const root = useRef<HTMLDivElement>(null);
  const parallax = useRef<HTMLDivElement>(null);

  // Scroll: parallax of the glows (written straight to the element) and the flag that pauses the animations.
  useEffect(() => {
    const el = root.current;
    const layer = parallax.current;
    if (!el || !layer) return;
    let frame = 0;
    let idle = 0;

    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      layer.style.transform = `translate3d(0, ${progress * -18}vh, 0)`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
      el.dataset.scrolling = "true";
      window.clearTimeout(idle);
      idle = window.setTimeout(() => {
        el.dataset.scrolling = "false";
      }, SCROLL_IDLE_MS);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.clearTimeout(idle);
      cancelAnimationFrame(frame);
    };
  }, []);

  // Quality: "full" until the page proves it cannot keep up, then "lite" (remembered).
  useEffect(() => {
    const html = document.documentElement;
    let stored: string | null = null;
    try {
      stored = localStorage.getItem(QUALITY_KEY);
    } catch {
      /* storage unavailable */
    }
    if (stored === "lite" || stored === "full") {
      html.dataset.quality = stored; // decided earlier, or forced from the console: no monitoring
      return;
    }
    html.dataset.quality = "full";
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const mountedAt = performance.now();
    let frame = 0;
    let last = 0;
    let total = 0;
    let slow = 0;
    let bad = 0;

    const sample = (now: number) => {
      if (now - mountedAt > MONITOR_MS) return;
      frame = requestAnimationFrame(sample);
      if (now - mountedAt < WARMUP_MS || document.hidden) {
        last = 0;
        return;
      }
      if (last) {
        total++;
        if (now - last > SLOW_FRAME_MS) slow++;
      }
      last = now;
      if (total < WINDOW_FRAMES) return;

      bad = slow / total > 0.3 ? bad + 1 : 0;
      total = 0;
      slow = 0;
      if (bad >= BAD_WINDOWS) {
        html.dataset.quality = "lite";
        try {
          localStorage.setItem(QUALITY_KEY, "lite");
        } catch {
          /* storage unavailable */
        }
        cancelAnimationFrame(frame);
      }
    };
    frame = requestAnimationFrame(sample);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div
      ref={root}
      aria-hidden
      data-calm={calm}
      data-scrolling="false"
      className="bd"
    >
      <div ref={parallax} className="bd-parallax">
        <div className="bd-blob bd-blob-1" />
        <div className="bd-blob bd-blob-2" />
        <div className="bd-blob bd-blob-3" />
      </div>
      <div className="bd-beams">
        <span className="bd-beam" />
        <span className="bd-beam" />
        <span className="bd-beam" />
        <span className="bd-beam" />
      </div>
      <div className="bd-grid" />
      <div className="bd-floor-wrap">
        <div className="bd-floor" />
      </div>
      <div className="bd-dust" />
    </div>
  );
}
