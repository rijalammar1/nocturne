"use client";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { CSSProperties } from "react";
import EventFlyer from "@/components/steps/EventFlyer";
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

/** The upcoming night: its poster, a live countdown and a shortcut to book exactly that event. */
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
  const left = Math.max(0, next.at - now);
  const parts: [label: string, value: number][] = [
    [t.hero.days, Math.floor(left / 864e5)],
    [t.hero.hrs, Math.floor(left / 36e5) % 24],
    [t.hero.min, Math.floor(left / 6e4) % 60],
    [t.hero.sec, Math.floor(left / 1e3) % 60],
  ];

  return (
    <aside
      className="rise w-full max-w-sm justify-self-center lg:justify-self-end"
      style={{ "--i": 6 } as CSSProperties}
    >
      <div className="relative border border-white/10 bg-ink/70 p-3 backdrop-blur-md">
        <span aria-hidden className="absolute inset-x-0 top-0 h-0.5 bg-acid" />

        <div className="flex items-center justify-between px-1 pb-3 pt-2">
          <p className="label flex items-center gap-2 !text-acid">
            <span aria-hidden className="h-1.5 w-1.5 animate-pulse bg-acid" />
            {t.hero.nextNight}
          </p>
          <p className="label">
            {day} {month}
          </p>
        </div>

        {/* The poster: a registered flyer if there is one, otherwise the generated poster */}
        <div className="group relative overflow-hidden [&>*]:!border-0 [&>*]:transition-transform [&>*]:duration-700 group-hover:[&>*]:scale-[1.03]">
          <EventFlyer event={shown} alt={shown.title} />
        </div>

        <div className="mt-4 grid grid-cols-4 divide-x divide-white/10 border-y border-white/10 py-3 text-center">
          {parts.map(([label, value]) => (
            <div key={label}>
              <p className="leading-none">
                <span
                  key={value}
                  className="tick font-display text-4xl tabular-nums"
                >
                  {pad(value)}
                </span>
              </p>
              <p className="label mt-1.5 !text-[9px]">{label}</p>
            </div>
          ))}
        </div>

        <Link
          href={`/book?event=${next.event.id}`}
          className="btn btn-acid mt-4 w-full justify-center"
        >
          {HOME[locale].hero.reserve} <ArrowUpRight size={14} />
        </Link>
      </div>
    </aside>
  );
}
