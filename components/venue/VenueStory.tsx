"use client";
import { useMemo, useState } from "react";
import { actAt, crowdAt } from "@/lib/crowd";
import { EVENTS } from "@/lib/data";
import { useI18n } from "@/lib/i18n";
import type { Zone } from "@/lib/types";
import { ZONES } from "@/lib/zones";
import NightSlider from "./NightSlider";
import ZonePanel from "./ZonePanel";
import ZonePlan from "./ZonePlan";

const SAMPLE_NIGHT = EVENTS[1];
const PEAK_MINUTE = 4 * 60; // 01:00

export default function VenueStory() {
  const { t } = useI18n();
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
    <div className="grid gap-8 lg:grid-cols-[1.05fr_1fr]">
      {/* The plan stays in view while the zone card scrolls on wide screens */}
      <div className="lg:sticky lg:top-24 lg:self-start">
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
          className="grid grid-cols-2 gap-px border border-white/10 bg-white/10 sm:grid-cols-4"
        >
          {ZONES.map((z) => {
            const selected = z.id === zone.id;
            return (
              <button
                key={z.id}
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveId(z.id)}
                className={`px-3 py-3 text-left font-display text-lg transition ${selected ? "bg-steel text-acid" : "bg-ink hover:text-acid"}`}
              >
                {t.zones[z.id].name.toUpperCase()}
              </button>
            );
          })}
        </div>

        <div className="mt-4">
          <ZonePanel
            key={zone.id}
            zone={zone}
            crowd={density[zone.id]}
            minute={minute}
          />
        </div>
      </div>
    </div>
  );
}
