"use client";
import { useMemo } from "react";
import { EVENTS } from "@/lib/data";
import { formatDayMonth } from "@/lib/format";
import { useI18n } from "@/lib/i18n";

function Row({ items }: { items: string[] }) {
  return (
    <ul className="flex shrink-0 items-center gap-10 pr-10">
      {items.map((text) => (
        <li
          key={text}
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
  const items = useMemo(
    () =>
      EVENTS.map((event) => {
        const { day, month } = formatDayMonth(event.date, locale);
        return `${event.lineup.find((a) => a.headliner)?.dj ?? event.title} · ${day} ${month}`;
      }),
    [locale],
  );

  return (
    <div aria-hidden className="marquee border-b border-white/10 py-4">
      <div className="marquee-track flex w-max">
        <Row items={items} />
        <Row items={items} />
      </div>
    </div>
  );
}
