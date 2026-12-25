"use client";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { CSSProperties } from "react";
import BackdropImage from "@/components/ui/BackdropImage";
import { EVENTS } from "@/lib/data";
import { HERO_IMAGE } from "@/lib/data/section-images";
import { useI18n } from "@/lib/i18n";
import { HOME } from "@/lib/i18n/home";
import { localizeEvent } from "@/lib/i18n/localize";

const DOORS_TIME = "21:00:00";
const pad = (n: number) => String(n).padStart(2, "0");

function nextNight(now: number) {
  for (const event of EVENTS) {
    const at = new Date(`${event.date}T${DOORS_TIME}`).getTime();
    if (at > now) return { event, at };
  }
  return null;
}

/** One large photo beside the hero title, with the countdown to the next night as a strip along its bottom edge. */
export default function HeroVisual() {
  const { t, locale } = useI18n();
  // Start empty so server and client markup match; fill in after mount.
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const next = now === null ? null : nextNight(now);
  const shown = next ? localizeEvent(next.event, t) : null;
  const left = next && now !== null ? Math.max(0, next.at - now) : 0;
  const parts: [label: string, value: number][] = [
    [t.hero.days, Math.floor(left / 864e5)],
    [t.hero.hrs, Math.floor(left / 36e5) % 24],
    [t.hero.min, Math.floor(left / 6e4) % 60],
    [t.hero.sec, Math.floor(left / 1e3) % 60],
  ];

  return (
    <div
      className="rise relative aspect-[4/5] w-full max-w-md justify-self-center overflow-hidden border border-white/10 bg-steel lg:justify-self-end"
      style={{ "--i": 6 } as CSSProperties}
    >
      <BackdropImage src={HERO_IMAGE.src} className="kenburns hero-recolor" />
      <span
        aria-hidden
        className="absolute inset-x-0 top-0 z-10 h-0.5 bg-acid"
      />
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to top, #070707 3%, rgb(7 7 7 / .35) 38%, transparent 70%)",
        }}
      />

      {next && shown && (
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-4 md:p-5">
          <div className="min-w-0">
            <p className="label flex items-center gap-2 truncate !text-acid">
              <span
                aria-hidden
                className="h-1.5 w-1.5 shrink-0 animate-pulse bg-acid"
              />
              {t.hero.nextNight} ·{" "}
              <span className="truncate text-white">{shown.title}</span>
            </p>
            <div className="mt-2 flex gap-4">
              {parts.map(([label, value]) => (
                <div key={label}>
                  <p className="leading-none">
                    <span
                      key={value}
                      className="tick font-display text-3xl tabular-nums"
                    >
                      {pad(value)}
                    </span>
                  </p>
                  <p className="label mt-1 !text-[9px]">{label}</p>
                </div>
              ))}
            </div>
          </div>
          <Link
            href={`/book?event=${next.event.id}`}
            aria-label={HOME[locale].hero.reserve}
            title={HOME[locale].hero.reserve}
            className="btn btn-acid shrink-0 !p-3"
          >
            <ArrowUpRight size={18} />
          </Link>
        </div>
      )}
    </div>
  );
}
