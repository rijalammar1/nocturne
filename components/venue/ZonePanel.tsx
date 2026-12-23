"use client";
import { Plus } from "lucide-react";
import RatingBar from "@/components/ui/RatingBar";
import { crowdLevel, formatNightClock } from "@/lib/crowd";
import { TABLES } from "@/lib/data";
import { useI18n } from "@/lib/i18n";
import type { RatingKey } from "@/lib/i18n/en";
import { TABLE_INFO } from "@/lib/i18n/tables";
import { ZONES, zoneStats } from "@/lib/zones";
import type { ZoneInfo } from "@/lib/zones";
import ZoneTables from "./ZoneTables";

interface ZonePanelProps {
  zone: ZoneInfo;
  /** Crowd density 0–1 at the chosen time of night. */
  crowd: number;
  minute: number;
}

/**
 * Detail card for the selected zone. The name, numbers and booking button live in the photo panel above,
 * so this card only carries what is not shown there. When its parent has a fixed height it scrolls inside itself.
 * Render with key={zone.id} so it animates in on change.
 */
export default function ZonePanel({ zone, crowd, minute }: ZonePanelProps) {
  const { t, locale } = useI18n();
  const text = t.zones[zone.id];
  const stats = zoneStats(zone.id, TABLES);
  const number = ZONES.findIndex((z) => z.id === zone.id) + 1;

  return (
    <article
      role="tabpanel"
      className="rise h-full overflow-y-auto border border-white/10 bg-ink/85 backdrop-blur-md"
    >
      <div className="grid gap-4 p-4 md:p-5">
        <header>
          <p className="label !text-acid">
            0{number} · {text.name.toUpperCase()}
          </p>
          <p className="mt-2 text-sm text-white/65">{text.description}</p>
        </header>

        <div>
          <p className="label flex justify-between gap-3">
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

        <div className="grid grid-cols-2 gap-x-6 gap-y-2">
          {zone.ratings.map((r) => (
            <RatingBar
              key={r.label}
              compact
              label={t.ratings[r.label as RatingKey]}
              value={r.value}
            />
          ))}
        </div>

        <div className="grid gap-3 text-sm sm:grid-cols-2">
          <p>
            <span className="label !text-acid">{t.common.bestFor}</span>
            <span className="mt-0.5 block text-white/70">{text.bestFor}</span>
          </p>
          <p>
            <span className="label">{t.common.skipIf}</span>
            <span className="mt-0.5 block text-white/50">{text.skipIf}</span>
          </p>
        </div>

        <details className="group border-t border-white/10 pt-3">
          <summary className="flex list-none items-center justify-between gap-3">
            <span className="label">
              {TABLE_INFO[locale].labels.inZone} ({stats.tables})
            </span>
            <Plus
              size={14}
              className="shrink-0 text-acid transition group-open:rotate-45"
            />
          </summary>
          <ZoneTables zone={zone.id} showTitle={false} />
        </details>
      </div>
    </article>
  );
}
