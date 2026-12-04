"use client";
import { Pause, Play, SkipBack, SkipForward, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useI18n } from "@/lib/i18n";
import { SOUND } from "@/lib/i18n/sound";
import { useSound } from "./SoundProvider";

const SCROLL_THRESHOLD = 300;
const BAR_COUNT = 4;

const controlClass =
  "grid h-9 w-9 shrink-0 place-items-center border border-white/15 transition hover:border-acid hover:text-acid";

/** Floating player under the header: shown while sound is on and the page is scrolled (or on any page but home). */
export default function MiniPlayer() {
  const { locale } = useI18n();
  const s = SOUND[locale];
  const sound = useSound();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > SCROLL_THRESHOLD);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const visible = sound.on && (scrolled || pathname !== "/");

  return (
    <div
      role="region"
      aria-label={s.label}
      aria-hidden={!visible}
      className={`fixed inset-x-3 top-[4.75rem] z-30 mx-auto flex max-w-md items-center gap-3 border border-acid/50 bg-ink/95 px-3 py-2 backdrop-blur transition duration-300 ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none invisible -translate-y-3 opacity-0"
      }`}
    >
      <span aria-hidden className="flex h-4 items-end gap-0.5">
        {Array.from({ length: BAR_COUNT }, (_, i) => (
          <span
            key={i}
            className="eq-seg block w-0.5 bg-acid"
            style={{
              height: `${55 + ((i * 17) % 45)}%`,
              animationDelay: `${i * 140}ms`,
              animationPlayState: sound.paused ? "paused" : "running",
            }}
          />
        ))}
      </span>

      <div className="min-w-0 flex-1">
        <p className="truncate font-display text-lg leading-tight">
          {sound.trackName.toUpperCase()}
        </p>
        <p className="label">
          {sound.trackIndex + 1} / {sound.trackCount}
        </p>
      </div>

      <button
        onClick={sound.previous}
        aria-label={s.previous}
        className={controlClass}
      >
        <SkipBack size={14} />
      </button>
      <button
        onClick={sound.togglePause}
        aria-label={sound.paused ? s.play : s.pause}
        className={`${controlClass} !border-acid !bg-acid !text-black hover:!text-black`}
      >
        {sound.paused ? <Play size={14} /> : <Pause size={14} />}
      </button>
      <button onClick={sound.next} aria-label={s.next} className={controlClass}>
        <SkipForward size={14} />
      </button>
      <button
        onClick={sound.stop}
        aria-label={s.close}
        className={controlClass}
      >
        <X size={14} />
      </button>
    </div>
  );
}
