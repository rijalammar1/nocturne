"use client";
import { useEffect, useRef } from "react";
import { ACCENT } from "@/lib/theme";

const DUST_DESKTOP = 70;
const DUST_MOBILE = 30;

interface PageBackdropProps {
  /** Quiet mode for heavy pages (e.g. the 3D step): no beams, floor or dust, and the glows stand still. */
  calm?: boolean;
}

/**
 * Living background for a whole page: drifting glows, sweeping stage beams, a moving dance-floor grid and
 * floating dust. It is fixed, so sections scroll over it; scroll progress is exposed as --p for the parallax.
 */
export default function PageBackdrop({ calm = false }: PageBackdropProps) {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  // Scroll progress (0–1) for the parallax of the glows.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      el.style.setProperty(
        "--p",
        String(max > 0 ? Math.min(1, window.scrollY / max) : 0),
      );
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  // Floating dust (skipped in calm mode and for reduced motion; paused while the tab is hidden).
  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext("2d");
    if (!el || !ctx || matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let w = 0;
    let h = 0;
    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      el.width = w * dpr;
      el.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    if (calm) {
      ctx.clearRect(0, 0, w, h);
      return;
    }

    const count = w < 768 ? DUST_MOBILE : DUST_DESKTOP;
    const dust = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 0.6 + Math.random() * 1.6,
      speed: 0.08 + Math.random() * 0.25,
      phase: Math.random() * Math.PI * 2,
      accent: Math.random() < 0.35,
    }));

    let frame = 0;
    const tick = (time: number) => {
      ctx.clearRect(0, 0, w, h);
      for (const d of dust) {
        d.y -= d.speed;
        if (d.y < -4) {
          d.y = h + 4;
          d.x = Math.random() * w;
        }
        ctx.globalAlpha =
          0.15 + 0.35 * (0.5 + 0.5 * Math.sin(time / 900 + d.phase));
        ctx.fillStyle = d.accent ? ACCENT : "#ffffff";
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();
      }
      frame = requestAnimationFrame(tick);
    };
    const start = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };
    const onVisibility = () => (document.hidden ? stop() : start());

    start();
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("resize", resize);
    return () => {
      stop();
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("resize", resize);
    };
  }, [calm]);

  return (
    <div ref={root} aria-hidden data-calm={calm} className="bd">
      <div className="bd-parallax">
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
      <canvas ref={canvas} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
