"use client";
import { useState } from "react";
import RatingBar from "@/components/ui/RatingBar";
import { crowdLevel, formatNightClock } from "@/lib/crowd";
import { TABLES } from "@/lib/data";
import { formatCurrency } from "@/lib/format";
import { useI18n } from "@/lib/i18n";
import type { RatingKey } from "@/lib/i18n/en";
import { TABLE_INFO } from "@/lib/i18n/tables";
import { ZONES } from "@/lib/zones";
import type { ZoneInfo } from "@/lib/zones";

interface ZonePanelProps {
  zone: ZoneInfo;
  /** Crowd density 0–1 at the chosen time of night. */
  crowd: number;
  minute: number;
}

/**
 * Detail card for the selected zone. The name, numbers and booking button live in the photo panel above, so
 * this card carries the rest, laid out to fit without scrolling: the tables are chips and the chosen table's
 * description shows on one line. Render with key={zone.id} so it animates in (and resets the chosen table).
 */
export default function ZonePanel({ zone, crowd, minute }: ZonePanelProps) {
  const { t, locale } = useI18n();
  const info = TABLE_INFO[locale];
  const text = t.zones[zone.id];
  const number = ZONES.findIndex((z) => z.id === zone.id) + 1;
  const tables = TABLES.filter((table) => table.zone === zone.id);
  const [tableId, setTableId] = useState(tables[0]?.id);
  const table = tables.find((x) => x.id === tableId) ?? tables[0];

  return (
    <article
      role="tabpanel"
      className="rise flex h-full flex-col gap-4 overflow-hidden border border-white/10 bg-ink/85 p-4 backdrop-blur-md md:p-5"
    >
      <header>
        <p className="label !text-acid">
          0{number} · {text.name.toUpperCase()}
        </p>
        {/* The tagline is already in the photo panel, so on short screens this line gives way */}
        <p className="mt-2 line-clamp-2 text-sm text-white/65 lg:[@media(max-height:800px)]:hidden">
          {text.description}
        </p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-3">
          <div>
            <p className="label flex flex-wrap justify-between gap-x-3">
              <span>{t.venue.crowdAt(formatNightClock(minute))}</span>
              <span className="text-white">
                {t.crowd[crowdLevel(crowd)]} · {Math.round(crowd * 100)}%
              </span>
            </p>
            <div className="mt-2 h-1.5 bg-white/10">
              <div
                className="h-full transition-all duration-300"
                style={{
                  width: `${crowd * 100}%`,
                  background:
                    "linear-gradient(90deg, color-mix(in srgb, var(--color-acid) 35%, transparent), var(--color-acid))",
                }}
              />
            </div>
          </div>
          <div className="space-y-1.5">
            {zone.ratings.map((r) => (
              <RatingBar
                key={r.label}
                compact
                label={t.ratings[r.label as RatingKey]}
                value={r.value}
              />
            ))}
          </div>
        </div>

        <div className="grid content-start gap-3 text-sm">
          <p>
            <span className="label !text-acid">{t.common.bestFor}</span>
            <span className="mt-0.5 block text-white/70">{text.bestFor}</span>
          </p>
          <p>
            <span className="label">{t.common.skipIf}</span>
            <span className="mt-0.5 block text-white/50">{text.skipIf}</span>
          </p>
        </div>
      </div>

      <div className="mt-auto border-t border-white/10 pt-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="label mr-1">{info.labels.inZone}</span>
          {tables.map((x) => {
            const selected = x.id === table?.id;
            return (
              <button
                key={x.id}
                aria-pressed={selected}
                onClick={() => setTableId(x.id)}
                className={`px-3 py-1 font-display text-lg leading-tight transition ${
                  selected
                    ? "bg-acid text-black"
                    : "border border-white/20 hover:border-acid hover:text-acid"
                }`}
              >
                {x.name}
              </button>
            );
          })}
        </div>
        {table && (
          <p
            key={table.id}
            className="rise mt-2 line-clamp-2 text-sm text-white/60"
          >
            <span className="label mr-2 !text-acid">
              {table.capacity} pax · {formatCurrency(table.minSpend)}
            </span>
            {info.tables[table.id]?.summary}
          </p>
        )}
      </div>
    </article>
  );
}
