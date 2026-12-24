"use client";
import { useMemo, useState } from "react";
import { actAt, crowdAt } from "@/lib/crowd";
import { EVENTS } from "@/lib/data";
import { ZONE_IMAGES } from "@/lib/data/zone-images";
import { useI18n } from "@/lib/i18n";
import { VENUE_PAGE } from "@/lib/i18n/venue-page";
import type { Zone } from "@/lib/types";
import { ZONES } from "@/lib/zones";
import NightSlider from "./NightSlider";
import SectionHead from "./SectionHead";
import ZonePanel from "./ZonePanel";
import ZonePlan from "./ZonePlan";
import ZoneShowcase from "./ZoneShowcase";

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
      className="mx-auto max-w-7xl scroll-mt-20 px-5 pb-10 pt-4 md:px-10 md:pb-14"
    >
      <SectionHead
        compact
        eyebrow={v.eyebrow}
        first={v.title1}
        accent={v.title2}
        body={v.body}
      />

      {/* From lg up the whole block is one screen tall and nothing inside it scrolls: plan on the left,
          zone photos and details on the right. Below lg it simply stacks. */}
      <div className="grid gap-5 lg:h-[clamp(30rem,calc(100svh-14.5rem),42rem)] lg:grid-cols-[1fr_1.15fr]">
        <div className="flex min-h-0 flex-col border border-white/10 bg-ink/80 p-3 backdrop-blur-md">
          <div className="aspect-[28/26] w-full bg-black lg:aspect-auto lg:min-h-0 lg:flex-1">
            <ZonePlan
              active={zone.id}
              onSelect={setActiveId}
              density={density}
            />
          </div>

          <div className="mt-3 flex items-center gap-3 px-1">
            <span className="label !text-[9px]">{t.crowd.quiet}</span>
            <span
              aria-hidden
              className="h-1.5 flex-1"
              style={{
                background:
                  "linear-gradient(90deg, color-mix(in srgb, var(--color-acid) 12%, transparent), var(--color-acid))",
              }}
            />
            <span className="label !text-[9px]">{t.crowd.packed}</span>
          </div>

          <NightSlider
            compact
            minute={minute}
            onChange={setMinute}
            playing={actAt(SAMPLE_NIGHT, minute)}
            sampleName={SAMPLE_NIGHT.title}
          />
          <p className="label mt-3 px-1 lg:hidden">{t.venue.hintTap}</p>
        </div>

        <div className="flex min-h-0 flex-col gap-3">
          <ZoneShowcase compact active={zone.id} onSelect={setActiveId} />
          <div className="min-h-0 lg:flex-1">
            <ZonePanel
              key={zone.id}
              zone={zone}
              crowd={density[zone.id]}
              minute={minute}
            />
          </div>
        </div>
      </div>

      <p className="label mt-5 flex flex-wrap gap-x-4 gap-y-1">
        <span>{locale === "id" ? "Foto" : "Photos"} · Unsplash</span>
        {ZONES.map((z) => {
          const { author, page } = ZONE_IMAGES[z.id];
          return author && page ? (
            <a
              key={z.id}
              href={page}
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:!text-acid hover:underline hover:underline-offset-4"
            >
              {author}
            </a>
          ) : null;
        })}
      </p>
    </section>
  );
}
