"use client";
import { Plus } from "lucide-react";
import Link from "next/link";
import BackdropImage from "@/components/ui/BackdropImage";
import RatingBar from "@/components/ui/RatingBar";
import { crowdLevel, formatNightClock } from "@/lib/crowd";
import { TABLES } from "@/lib/data";
import { ZONE_IMAGES } from "@/lib/data/zone-images";
import { formatCurrency } from "@/lib/format";
import { useI18n } from "@/lib/i18n";
import type { RatingKey } from "@/lib/i18n/en";
import { TABLE_INFO } from "@/lib/i18n/tables";
import { zoneStats } from "@/lib/zones";
import type { ZoneInfo } from "@/lib/zones";
import ZoneTables from "./ZoneTables";

interface ZonePanelProps {
  zone: ZoneInfo;
  /** Crowd density 0–1 at the chosen time of night. */
  crowd: number;
  minute: number;
}

/** Compact card for one zone. Render it with key={zone.id} so it animates in when the zone changes. */
export default function ZonePanel({ zone, crowd, minute }: ZonePanelProps) {
  const { t, locale } = useI18n();
  const text = t.zones[zone.id];
  const stats = zoneStats(zone.id, TABLES);
  const image = ZONE_IMAGES[zone.id];
  const seats =
    stats.minSeats === stats.maxSeats
      ? String(stats.minSeats)
      : `${stats.minSeats}–${stats.maxSeats}`;

  const chips: [label: string, value: string][] = [
    [t.venue.tables, String(stats.tables)],
    [t.venue.seatsPerTable, seats],
    [t.common.from, formatCurrency(stats.fromSpend)],
  ];

  return (
    <article
      role="tabpanel"
      className="rise overflow-hidden border border-white/10 bg-ink/85 backdrop-blur-md"
    >
      <div className="relative h-44 overflow-hidden bg-steel md:h-52">
        <BackdropImage
          src={image.src}
          className="kenburns photo-grade opacity-80"
        />
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, #070707 5%, rgb(7 7 7 / .2) 70%)",
          }}
        />
        <div className="absolute inset-x-0 bottom-0 p-5">
          <h2 className="font-display text-4xl leading-[.95] md:text-5xl">
            {text.name.toUpperCase()}
          </h2>
          <p className="mt-1 text-sm text-acid">{text.tagline}</p>
        </div>
        {image.author && image.page && (
          <a
            href={image.page}
            target="_blank"
            rel="noopener noreferrer"
            className="label absolute right-3 top-3 bg-ink/70 px-2 py-1 transition hover:!text-acid"
          >
            {locale === "id" ? "Foto" : "Photo"} · {image.author}
          </a>
        )}
      </div>

      <div className="grid gap-5 p-5">
        <p className="line-clamp-2 text-sm text-white/60">{text.description}</p>

        <dl className="grid grid-cols-3 gap-px border border-white/10 bg-white/10 text-center">
          {chips.map(([label, value]) => (
            <div key={label} className="bg-ink px-2 py-3">
              <dd className="font-display text-xl tabular-nums sm:text-2xl">
                {value}
              </dd>
              <dt className="label mt-0.5 !text-[9px]">{label}</dt>
            </div>
          ))}
        </dl>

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
                background: `hsl(${Math.round(80 - crowd * 75)} 100% 55%)`,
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

        <details className="group border-t border-white/10 pt-4">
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

        <Link href="/book" className="btn btn-acid justify-center">
          {t.common.bookZone}
        </Link>
      </div>
    </article>
  );
}
