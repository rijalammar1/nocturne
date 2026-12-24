"use client";
import Link from "next/link";
import BackdropImage from "@/components/ui/BackdropImage";
import { TABLES } from "@/lib/data";
import { ZONE_IMAGES } from "@/lib/data/zone-images";
import { formatCurrency } from "@/lib/format";
import { useI18n } from "@/lib/i18n";
import type { Zone } from "@/lib/types";
import { ZONES, zoneStats } from "@/lib/zones";

interface ZoneShowcaseProps {
  active: Zone;
  onSelect: (zone: Zone) => void;
  /** Shorter panels and smaller type, for layouts that must fit on one screen. */
  compact?: boolean;
}

/**
 * The four zones as photo panels. The selected one expands and shows its headline numbers and a booking button;
 * the others collapse to a slim strip with the zone name. (Side by side from md up, stacked on phones.)
 */
export default function ZoneShowcase({
  active,
  onSelect,
  compact = false,
}: ZoneShowcaseProps) {
  const { t } = useI18n();

  return (
    <div
      role="group"
      aria-label={t.venue.zonesAria}
      className={`flex shrink-0 flex-col gap-2 md:flex-row ${
        compact
          ? "h-[26rem] md:h-56 md:[@media(max-height:800px)]:h-48"
          : "h-[40rem] md:h-[30rem]"
      }`}
    >
      {ZONES.map((zone, i) => {
        const selected = zone.id === active;
        const text = t.zones[zone.id];
        const stats = zoneStats(zone.id, TABLES);
        const seats =
          stats.minSeats === stats.maxSeats
            ? String(stats.minSeats)
            : `${stats.minSeats}–${stats.maxSeats}`;
        const facts: [label: string, value: string][] = [
          [t.venue.tables, String(stats.tables)],
          [t.venue.seatsPerTable, seats],
          [t.common.from, formatCurrency(stats.fromSpend)],
        ];

        return (
          <div
            key={zone.id}
            aria-current={selected}
            style={{ flexGrow: selected ? 6 : 1, flexBasis: 0 }}
            className={`relative isolate min-h-14 min-w-0 overflow-hidden border bg-steel transition-[flex-grow,border-color,box-shadow] duration-500 ease-out md:min-h-0 md:min-w-[3.75rem] ${
              selected
                ? "border-acid shadow-[0_0_0_1px_var(--color-acid),0_16px_50px_-20px_var(--color-acid)]"
                : "border-white/10 hover:border-white/40"
            }`}
          >
            <BackdropImage
              src={ZONE_IMAGES[zone.id].src}
              className={`photo-grade transition duration-700 ${selected ? "scale-105 opacity-90" : "opacity-40"}`}
            />
            <span
              aria-hidden
              className="absolute inset-0"
              style={{
                background: selected
                  ? "linear-gradient(to top, #070707 6%, rgb(7 7 7 / .45) 55%, rgb(7 7 7 / .15))"
                  : "linear-gradient(to top, rgb(7 7 7 / .85), rgb(7 7 7 / .3))",
              }}
            />

            {/* Collapsed: the whole strip is a button */}
            {!selected && (
              <>
                <button
                  onClick={() => onSelect(zone.id)}
                  aria-label={text.name}
                  className="absolute inset-0 z-10"
                />
                <span className="label absolute left-4 top-3 !text-[9px]">
                  0{i + 1}
                </span>
                <span className="absolute inset-x-0 bottom-4 hidden justify-center md:flex">
                  <span className="rotate-180 font-display text-2xl [writing-mode:vertical-rl]">
                    {text.name.toUpperCase()}
                  </span>
                </span>
                <span className="absolute inset-0 flex items-center px-4 font-display text-2xl md:hidden">
                  {text.name.toUpperCase()}
                </span>
              </>
            )}

            {/* Expanded: headline, then the numbers and the booking button on one row */}
            {selected && (
              <div
                className={`rise absolute inset-0 flex flex-col justify-between ${compact ? "p-4" : "p-5 md:p-7"}`}
              >
                <span className="label !text-acid">0{i + 1}</span>
                <div>
                  <h3
                    className={`font-display leading-[.95] ${compact ? "text-4xl md:text-5xl" : "text-5xl md:text-7xl"}`}
                  >
                    {text.name.toUpperCase()}
                  </h3>
                  <p
                    className={`text-acid ${compact ? "mt-1 text-sm" : "mt-2"}`}
                  >
                    {text.tagline}
                  </p>
                  <div
                    className={`flex flex-wrap items-end justify-between gap-x-6 gap-y-3 ${compact ? "mt-3" : "mt-5"}`}
                  >
                    <dl className={`flex ${compact ? "gap-x-5" : "gap-x-7"}`}>
                      {facts.map(([label, value]) => (
                        <div key={label}>
                          <dd
                            className={`font-display tabular-nums ${compact ? "text-xl" : "text-2xl"}`}
                          >
                            {value}
                          </dd>
                          <dt className="label !text-[9px]">{label}</dt>
                        </div>
                      ))}
                    </dl>
                    <Link
                      href="/book"
                      className={`btn btn-acid ${compact ? "!px-4 !py-2.5" : ""}`}
                    >
                      {t.common.bookZone}
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
