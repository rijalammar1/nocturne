"use client";
import { useMemo } from "react";
import { EVENTS } from "@/lib/data";
import { formatDayMonth } from "@/lib/format";
import { useI18n } from "@/lib/i18n";

/** Copies of the list per half of the strip: keeps it wider than any screen so no gap ever shows. */
const REPEAT = 4;
/** Seconds for one full loop; scaled with REPEAT so the speed stays the same as before. */
const LOOP_SECONDS = 30 * REPEAT;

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
  const items = useMemo(() => {
    const once = EVENTS.map((event) => {
      const { day, month } = formatDayMonth(event.date, locale);
      return `${event.lineup.find((a) => a.headliner)?.dj ?? event.title} · ${day} ${month}`;
    });
    return Array.from({ length: REPEAT }, () => once).flat();
  }, [locale]);

  return (
    <div aria-hidden className="marquee border-b border-white/10 py-4">
      <div
        className="marquee-track flex w-max"
        style={{ animationDuration: `${LOOP_SECONDS}s` }}
      >
        <Row items={items} />
        <Row items={items} />
      </div>
    </div>
  );
}
