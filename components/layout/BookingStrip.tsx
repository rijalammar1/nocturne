"use client";
import { formatCurrency, formatDayMonth } from "@/lib/format";
import { useI18n } from "@/lib/i18n";
import type { NightEvent, Table } from "@/lib/types";

interface BookingStripProps {
  event: NightEvent;
  guests: number | null;
  arrival: string | null;
  table: Table | null;
  total: number | null;
}

/** Running summary of the booking so far, shown above every step after the date. */
export default function BookingStrip({
  event,
  guests,
  arrival,
  table,
  total,
}: BookingStripProps) {
  const { t, locale } = useI18n();
  const { day, month } = formatDayMonth(event.date, locale);

  const items: [label: string, value: string][] = [];
  if (guests !== null) items.push([t.common.guests, String(guests)]);
  if (arrival !== null) items.push([t.common.arrival, arrival]);
  if (table)
    items.push([t.review.table, `${table.name} · ${t.zoneShort[table.zone]}`]);

  return (
    <div className="mb-8 flex flex-wrap items-center gap-x-6 gap-y-2 border border-white/10 bg-white/[0.03] px-4 py-3">
      <span className="flex items-baseline gap-2">
        <span className="font-display text-2xl text-acid">{day}</span>
        <span className="label">{month}</span>
        <span className="font-display text-xl">
          {event.title.toUpperCase()}
        </span>
      </span>
      {items.map(([label, value]) => (
        <span key={label} className="text-sm">
          <span className="label mr-2">{label}</span>
          {value}
        </span>
      ))}
      {total !== null && (
        <span className="ml-auto text-sm">
          <span className="label mr-2">{t.common.estimatedTotal}</span>
          <span
            key={total}
            className="tick font-display text-xl tabular-nums text-acid"
          >
            {formatCurrency(total)}
          </span>
        </span>
      )}
    </div>
  );
}
