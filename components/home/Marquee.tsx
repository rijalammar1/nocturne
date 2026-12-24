"use client";
import { useMemo } from "react";
import { useNow } from "@/hooks/useNow";
import { EVENTS } from "@/lib/data";
import { upcomingEvents } from "@/lib/events";
import { formatDayMonth } from "@/lib/format";
import { useI18n } from "@/lib/i18n";

/** Each half of the strip needs at least this many items to stay wider than any screen, however few events there are. */
const MIN_ITEMS_PER_ROW = 24;
/** Seconds per item, so the speed does not depend on the number of events (6s × 20 items = the previous 120s loop). */
const SECONDS_PER_ITEM = 6;

function Row({ items }: { items: string[] }) {
  return (
    <ul className="flex shrink-0 items-center gap-10 pr-10">
      {items.map((text, i) => (
        <li
          key={`${text}-${i}`}
          className="flex items-center gap-10 font-display text-3xl uppercase"
        >
          <span>{text}</span>
          <span className="text-acid">✦</span>
        </li>
      ))}
    </ul>
  );
}

export default function Marquee() {
  const { locale } = useI18n();
  const now = useNow();
  const ready = now !== null;

  const items = useMemo(() => {
    if (!ready) return [];
    const once = upcomingEvents(EVENTS, Date.now()).map((event) => {
      const { day, month } = formatDayMonth(event.date, locale);
      return `${event.lineup.find((a) => a.headliner)?.dj ?? event.title} · ${day} ${month}`;
    });
    if (once.length === 0) return [];
    const repeat = Math.ceil(MIN_ITEMS_PER_ROW / once.length);
    return Array.from({ length: repeat }, () => once).flat();
  }, [locale, ready]);

  if (ready && items.length === 0) return null;

  return (
    <div
      aria-hidden
      className="marquee min-h-[4.5rem] border-b border-white/10 py-4"
    >
      {items.length > 0 && (
        <div
          className="marquee-track flex w-max"
          style={{ animationDuration: `${items.length * SECONDS_PER_ITEM}s` }}
        >
          <Row items={items} />
          <Row items={items} />
        </div>
      )}
    </div>
  );
}
