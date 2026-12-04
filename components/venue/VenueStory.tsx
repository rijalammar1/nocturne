"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { actAt, crowdAt, crowdLevel, formatNightClock } from "@/lib/crowd";
import { EVENTS, TABLES } from "@/lib/data";
import { formatCurrency } from "@/lib/format";
import { useI18n } from "@/lib/i18n";
import type { RatingKey } from "@/lib/i18n/en";
import type { Zone } from "@/lib/types";
import { ZONES, zoneStats } from "@/lib/zones";
import DetailList from "../ui/DetailList";
import RatingBar from "../ui/RatingBar";
import NightSlider from "./NightSlider";
import ZonePlan from "./ZonePlan";
import ZoneTables from "./ZoneTables";

const SAMPLE_NIGHT = EVENTS[1];
const PEAK_MINUTE = 4 * 60; // 01:00

export default function VenueStory() {
  const { t } = useI18n();
  const [activeId, setActiveId] = useState<Zone>(ZONES[0].id);
  const [minute, setMinute] = useState(PEAK_MINUTE);

  const zone = ZONES.find((z) => z.id === activeId) ?? ZONES[0];
  const text = t.zones[zone.id];
  const stats = zoneStats(zone.id, TABLES);

  const density = useMemo(
    () =>
      Object.fromEntries(
        ZONES.map((z) => [z.id, crowdAt(z.id, minute)]),
      ) as Record<Zone, number>,
    [minute],
  );
  const crowd = density[zone.id];

  return (
    <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr]">
      <div>
        <div className="aspect-[28/26] w-full border border-white/10 bg-black">
          <ZonePlan active={zone.id} onSelect={setActiveId} density={density} />
        </div>
        <NightSlider
          minute={minute}
          onChange={setMinute}
          playing={actAt(SAMPLE_NIGHT, minute)}
          sampleName={SAMPLE_NIGHT.title}
        />
        <p className="label mt-3">{t.venue.hintTap}</p>
      </div>

      <div>
        <div
          role="tablist"
          aria-label={t.venue.zonesAria}
          className="grid grid-cols-2 gap-px border border-white/10 bg-white/10"
        >
          {ZONES.map((z) => {
            const selected = z.id === zone.id;
            return (
              <button
                key={z.id}
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveId(z.id)}
                className={`p-3 text-left transition ${selected ? "bg-steel text-acid" : "bg-ink hover:text-acid"}`}
              >
                <span className="block font-display text-xl">
                  {t.zones[z.id].name.toUpperCase()}
                </span>
                <span className="label">
                  {t.common.from}{" "}
                  {formatCurrency(zoneStats(z.id, TABLES).fromSpend)}
                </span>
              </button>
            );
          })}
        </div>

        <article role="tabpanel" className="mt-6">
          <h2 className="font-display text-5xl leading-[.95] md:text-6xl">
            {text.name.toUpperCase()}
          </h2>
          <p className="mt-2 text-lg text-acid">{text.tagline}</p>
          <p className="mt-4 max-w-md text-white/60">{text.description}</p>

          <div className="mt-5 max-w-md">
            <p className="label flex justify-between">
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

          <div className="mt-6 grid gap-3">
            {zone.ratings.map((r) => (
              <RatingBar
                key={r.label}
                label={t.ratings[r.label as RatingKey]}
                value={r.value}
              />
            ))}
          </div>

          <div className="mt-6 grid max-w-md gap-4 text-sm sm:grid-cols-2">
            <p>
              <span className="label block">{t.common.bestFor}</span>
              <span className="mt-1 block text-white/70">{text.bestFor}</span>
            </p>
            <p>
              <span className="label block">{t.common.skipIf}</span>
              <span className="mt-1 block text-white/70">{text.skipIf}</span>
            </p>
          </div>

          <div className="mt-6 max-w-md">
            <DetailList
              rows={[
                [t.venue.tables, String(stats.tables)],
                [
                  t.venue.seatsPerTable,
                  stats.minSeats === stats.maxSeats
                    ? String(stats.minSeats)
                    : `${stats.minSeats}–${stats.maxSeats}`,
                ],
                [t.venue.minFrom, formatCurrency(stats.fromSpend)],
              ]}
            />
          </div>

          <ZoneTables zone={zone.id} />

          <Link href="/book" className="btn btn-acid mt-6 w-fit">
            {t.common.bookZone}
          </Link>
        </article>
      </div>
    </div>
  );
}
