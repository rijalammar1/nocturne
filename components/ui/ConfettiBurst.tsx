"use client";
import { useEffect, useRef } from "react";
import { ACCENT } from "../venue/constants";

const COLORS = [ACCENT, "#ffffff", "#ffb020", "#e8e8e8"];
const COUNT = 140;
const DURATION_MS = 3200;
const FADE_MS = 700;

interface Piece {
  x: number;
  y: number;
  vx: number;
  vy: number;
  w: number;
  h: number;
  rotation: number;
  spin: number;
  color: string;
}

/** One-off confetti burst from the upper middle of the screen. Does nothing for reduced motion. */
export default function ConfettiBurst() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext("2d");
    if (!el || !ctx || matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      el.width = window.innerWidth * dpr;
      el.height = window.innerHeight * dpr;
    };
    resize();
    window.addEventListener("resize", resize);

    const pieces: Piece[] = Array.from({ length: COUNT }, () => ({
      x: el.width / 2,
      y: el.height * 0.3,
      vx: (Math.random() - 0.5) * 18 * dpr,
      vy: (-Math.random() * 15 - 4) * dpr,
      w: (6 + Math.random() * 6) * dpr,
      h: (4 + Math.random() * 5) * dpr,
      rotation: Math.random() * Math.PI,
      spin: (Math.random() - 0.5) * 0.4,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
    }));

    let frame = 0;
    const start = performance.now();
    let last = start;

    const tick = (now: number) => {
      const step = Math.min(2, (now - last) / 16.67); // normalise to 60fps
      last = now;
      const elapsed = now - start;

      ctx.clearRect(0, 0, el.width, el.height);
      ctx.globalAlpha =
        elapsed > DURATION_MS - FADE_MS
          ? Math.max(0, (DURATION_MS - elapsed) / FADE_MS)
          : 1;

      for (const p of pieces) {
        p.vy += 0.36 * dpr * step;
        p.vx *= 0.995;
        p.x += p.vx * step;
        p.y += p.vy * step;
        p.rotation += p.spin * step;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      }

      if (elapsed < DURATION_MS) frame = requestAnimationFrame(tick);
      else ctx.clearRect(0, 0, el.width, el.height);
    };
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvas}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-40 h-full w-full"
    />
  );
}
