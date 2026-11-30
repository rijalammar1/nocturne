"use client";
import { Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { startAmbient } from "@/lib/ambient";
import type { Ambient } from "@/lib/ambient";
import { useI18n } from "@/lib/i18n";

const BARS = 32;
const WIDTH = 448;
const HEIGHT = 40;

export default function SoundVisualizer() {
  const { t } = useI18n();
  const [on, setOn] = useState(false);
  const canvas = useRef<HTMLCanvasElement>(null);
  const ambient = useRef<Ambient | null>(null);

  useEffect(() => {
    const el = canvas.current;
    const g = el?.getContext("2d");
    if (!el || !g) return;

    const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const data = new Uint8Array(64);
    const barW = WIDTH / BARS;
    let frame = 0;

    const draw = (time: number) => {
      g.clearRect(0, 0, WIDTH, HEIGHT);
      g.fillStyle = "#c6ff00";
      const live = ambient.current;
      if (live) live.analyser.getByteFrequencyData(data);

      for (let i = 0; i < BARS; i++) {
        const level = live
          ? Math.min(1, (data[i] / 255) * (1 + i / 24))
          : 0.08 + (reduceMotion ? 0 : 0.05 * Math.sin(time / 700 + i * 0.6));
        const h = Math.max(2, level * HEIGHT);
        g.globalAlpha = live ? 1 : 0.35;
        g.fillRect(i * barW + 1, HEIGHT - h, barW - 2, h);
      }
      frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(frame);
      ambient.current?.stop();
      ambient.current = null;
    };
  }, []);

  const toggle = () => {
    if (ambient.current) {
      ambient.current.stop();
      ambient.current = null;
      setOn(false);
      return;
    }
    try {
      ambient.current = startAmbient();
      setOn(true);
    } catch {
      /* audio unsupported or blocked */
    }
  };

  return (
    <div className="flex items-center gap-4">
      <button
        onClick={toggle}
        aria-pressed={on}
        className={`btn btn-ghost !py-2.5 ${on ? "!border-acid !text-acid" : ""}`}
      >
        {on ? <Volume2 size={14} /> : <VolumeX size={14} />}{" "}
        {on ? t.hero.soundOn : t.hero.soundOff}
      </button>
      <canvas
        ref={canvas}
        width={WIDTH}
        height={HEIGHT}
        aria-hidden
        className="h-10 w-[448px] max-w-full"
      />
    </div>
  );
}
