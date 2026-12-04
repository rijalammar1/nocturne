"use client";
import { Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef } from "react";
import { useSound } from "@/components/sound/SoundProvider";
import { useI18n } from "@/lib/i18n";

const BARS = 32;
const WIDTH = 448;
const HEIGHT = 40;

export default function SoundVisualizer() {
  const { t } = useI18n();
  const sound = useSound();
  const canvas = useRef<HTMLCanvasElement>(null);

  // The draw loop reads the latest playback state without being restarted.
  const playing = useRef(false);
  playing.current = sound.on && !sound.paused;
  const { analyser } = sound;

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
      const live = playing.current ? analyser.current : null;
      if (live) live.getByteFrequencyData(data);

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

    return () => cancelAnimationFrame(frame);
  }, [analyser]);

  return (
    <div className="flex items-center gap-4">
      <button
        onClick={sound.toggle}
        aria-pressed={sound.on}
        className={`btn btn-ghost !py-2.5 ${sound.on ? "!border-acid !text-acid" : ""}`}
      >
        {sound.on ? <Volume2 size={14} /> : <VolumeX size={14} />}{" "}
        {sound.on ? t.hero.soundOn : t.hero.soundOff}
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
