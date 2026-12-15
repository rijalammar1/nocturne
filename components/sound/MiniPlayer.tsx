"use client";
import {
  ChevronsLeft,
  ChevronsRight,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  X,
} from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useI18n } from "@/lib/i18n";
import { SOUND } from "@/lib/i18n/sound";
import { useSound } from "./SoundProvider";

const SCROLL_THRESHOLD = 300;
const BAR_COUNT = 4;

const control =
  "grid h-8 w-8 shrink-0 place-items-center border border-white/15 transition hover:border-acid hover:text-acid";

/**
 * Floating player. Desktop: small card in the top-right corner that can shrink to a tiny pill.
 * Mobile: slim bar at the bottom of the screen, out of the way of headings and buttons.
 * Shown while sound is on and the page is scrolled (or on any page but home).
 */
export default function MiniPlayer() {
  const { locale } = useI18n();
  const s = SOUND[locale];
  const sound = useSound();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > SCROLL_THRESHOLD);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const visible = sound.on && (scrolled || pathname !== "/");
  // Collapsing only applies from md up; on phones the bar is already slim.
  const extra = collapsed ? "md:hidden" : "";

  return (
    <div
      role="region"
      aria-label={s.label}
      aria-hidden={!visible}
      className={`fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-30 flex items-center gap-2 border border-acid/50 bg-ink/90 p-2 backdrop-blur transition duration-300 md:inset-x-auto md:bottom-auto md:right-4 md:top-[4.75rem] ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none invisible translate-y-4 opacity-0 md:-translate-y-3"
      }`}
    >
      <span aria-hidden className="flex h-4 items-end gap-0.5 px-1">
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

      <div className={`min-w-0 flex-1 md:w-36 md:flex-none ${extra}`}>
        <p className="truncate font-display text-base leading-tight">
          {sound.trackName.toUpperCase()}
        </p>
        <p className="label !text-[9px]">
          {sound.trackIndex + 1} / {sound.trackCount}
        </p>
      </div>

      <button
        onClick={sound.previous}
        aria-label={s.previous}
        className={`${control} hidden sm:grid ${extra}`}
      >
        <SkipBack size={13} />
      </button>
      <button
        onClick={sound.togglePause}
        aria-label={sound.paused ? s.play : s.pause}
        className={`${control} !border-acid !bg-acid !text-black hover:!text-black`}
      >
        {sound.paused ? <Play size={13} /> : <Pause size={13} />}
      </button>
      <button
        onClick={sound.next}
        aria-label={s.next}
        className={`${control} ${extra}`}
      >
        <SkipForward size={13} />
      </button>
      <button
        onClick={sound.stop}
        aria-label={s.close}
        className={`${control} ${extra}`}
      >
        <X size={13} />
      </button>
      <button
        onClick={() => setCollapsed((c) => !c)}
        aria-label={collapsed ? s.expand : s.collapse}
        aria-expanded={!collapsed}
        className={`${control} hidden md:grid`}
      >
        {collapsed ? <ChevronsLeft size={13} /> : <ChevronsRight size={13} />}
      </button>
    </div>
  );
}
