"use client";
import { useMemo, useState } from "react";
import { actAt, crowdAt } from "@/lib/crowd";
import { EVENTS, TABLES } from "@/lib/data";
import { formatCurrency } from "@/lib/format";
import { useI18n } from "@/lib/i18n";
import { VENUE_PAGE } from "@/lib/i18n/venue-page";
import type { Zone } from "@/lib/types";
import { ZONES, zoneStats } from "@/lib/zones";
import NightSlider from "./NightSlider";
import SectionHead from "./SectionHead";
import ZonePanel from "./ZonePanel";
import ZonePlan from "./ZonePlan";

const SAMPLE_NIGHT = EVENTS[1];
const PEAK_MINUTE = 4 * 60; // 01:00

export default function VenueStory() {
  const { t, locale } = useI18n();
  const v = VENUE_PAGE[locale].zones;
  const [activeId, setActiveId] = useState<Zone>(ZONES[0].id);
  const [minute, setMinute] = useState(PEAK_MINUTE);

  const zone = ZONES.find((z) => z.id === activeId) ?? ZONES[0];

  const density = useMemo(
    () =>
      Object.fromEntries(
        ZONES.map((z) => [z.id, crowdAt(z.id, minute)]),
      ) as Record<Zone, number>,
    [minute],
  );

  return (
    <section
      id="zones"
      className="mx-auto max-w-7xl scroll-mt-20 px-5 pb-16 pt-8 md:px-10 md:pb-20"
    >
      <SectionHead
        eyebrow={v.eyebrow}
        first={v.title1}
        accent={v.title2}
        body={v.body}
      />

      {/* Zone tabs span both columns, so the plan and the zone card start on the same line */}
      <div
        role="tablist"
        aria-label={t.venue.zonesAria}
        className="grid grid-cols-2 gap-px border border-white/10 bg-white/10 sm:grid-cols-4"
      >
        {ZONES.map((z, i) => {
          const selected = z.id === zone.id;
          return (
            <button
              key={z.id}
              role="tab"
              aria-selected={selected}
              onClick={() => setActiveId(z.id)}
              className={`px-4 py-3.5 text-left transition ${
                selected
                  ? "bg-steel text-acid shadow-[inset_0_-2px_0_var(--color-acid)]"
                  : "bg-ink/85 hover:text-acid"
              }`}
            >
              <span className="label block !text-[9px]">0{i + 1}</span>
              <span className="block font-display text-xl">
                {t.zones[z.id].name.toUpperCase()}
              </span>
              <span className="label hidden !text-[9px] sm:block">
                {t.common.from}{" "}
                {formatCurrency(zoneStats(z.id, TABLES).fromSpend)}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.05fr_1fr] lg:items-start">
        {/* Plan and night timeline read as one tool, and stay in view while the zone card scrolls */}
        <div className="border border-white/10 bg-ink/80 p-3 backdrop-blur-md lg:sticky lg:top-24">
          <div className="aspect-[28/26] w-full bg-black">
            <ZonePlan
              active={zone.id}
              onSelect={setActiveId}
              density={density}
            />
          </div>
          <NightSlider
            minute={minute}
            onChange={setMinute}
            playing={actAt(SAMPLE_NIGHT, minute)}
            sampleName={SAMPLE_NIGHT.title}
          />
          <p className="label mt-3 px-1">{t.venue.hintTap}</p>
        </div>

        <ZonePanel
          key={zone.id}
          zone={zone}
          crowd={density[zone.id]}
          minute={minute}
        />
      </div>
    </section>
  );
}
