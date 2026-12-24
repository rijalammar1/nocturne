"use client";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { CSSProperties } from "react";
import { EVENTS } from "@/lib/data";
import { formatDayMonth } from "@/lib/format";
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

/** The upcoming night with a live countdown and a shortcut to book exactly that event. */
export default function NextNightCard() {
  const { t, locale } = useI18n();
  // Start empty so server and client markup match; fill in after mount.
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const next = now === null ? null : nextNight(now);
  if (!next || now === null)
    return <div aria-hidden className="hidden lg:block" />;

  const shown = localizeEvent(next.event, t);
  const { day, month } = formatDayMonth(next.event.date, locale);
  const headliner =
    shown.lineup.find((act) => act.headliner) ?? shown.lineup[0];
  const left = Math.max(0, next.at - now);
  const parts: [label: string, value: number][] = [
    [t.hero.days, Math.floor(left / 864e5)],
    [t.hero.hrs, Math.floor(left / 36e5) % 24],
    [t.hero.min, Math.floor(left / 6e4) % 60],
    [t.hero.sec, Math.floor(left / 1e3) % 60],
  ];

  return (
    <aside
      className="rise relative overflow-hidden border border-white/10 bg-ink/70 p-6 backdrop-blur-md md:p-8"
      style={{ "--i": 6 } as CSSProperties}
    >
      <span aria-hidden className="absolute inset-x-0 top-0 h-0.5 bg-acid" />
      <span
        aria-hidden
        className="pointer-events-none absolute -right-4 -top-8 select-none font-display text-[11rem] leading-none text-transparent"
        style={{ WebkitTextStroke: "1px rgb(255 255 255 / .08)" }}
      >
        {day}
      </span>

      <p className="label relative flex items-center gap-2 !text-acid">
        <span aria-hidden className="h-1.5 w-1.5 animate-pulse bg-acid" />
        {t.hero.nextNight}
      </p>

      <div className="relative mt-5 flex items-baseline gap-3">
        <span className="font-display text-8xl leading-none text-acid">
          {day}
        </span>
        <span className="font-display text-3xl">{month}</span>
      </div>
      <h2 className="relative mt-3 font-display text-4xl leading-none">
        {shown.title.toUpperCase()}
      </h2>
      <p className="relative mt-1 text-sm text-white/60">{shown.theme}</p>

      {headliner && (
        <p className="relative mt-5 border-t border-white/10 pt-4 text-sm">
          <span className="label mr-3">{t.common.headliner}</span>
          {headliner.dj}
        </p>
      )}

      <div className="relative mt-5 flex gap-5">
        {parts.map(([label, value]) => (
          <div key={label}>
            <span
              key={value}
              className="tick block font-display text-4xl tabular-nums"
            >
              {pad(value)}
            </span>
            <span className="label !text-[9px]">{label}</span>
          </div>
        ))}
      </div>

      <Link
        href={`/book?event=${next.event.id}`}
        className="btn btn-acid relative mt-6 w-full justify-center"
      >
        {HOME[locale].hero.reserve} <ArrowUpRight size={14} />
      </Link>
    </aside>
  );
}
