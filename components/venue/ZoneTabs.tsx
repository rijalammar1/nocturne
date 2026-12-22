"use client";
import BackdropImage from "@/components/ui/BackdropImage";
import { TABLES } from "@/lib/data";
import { ZONE_IMAGES } from "@/lib/data/zone-images";
import { formatCurrency } from "@/lib/format";
import { useI18n } from "@/lib/i18n";
import type { Zone } from "@/lib/types";
import { ZONES, zoneStats } from "@/lib/zones";

interface ZoneTabsProps {
  active: Zone;
  onSelect: (zone: Zone) => void;
}

/** Zone selector as photo tiles. The selected tile is bright and framed; the others stay dim. */
export default function ZoneTabs({ active, onSelect }: ZoneTabsProps) {
  const { t } = useI18n();

  return (
    <div
      role="tablist"
      aria-label={t.venue.zonesAria}
      className="grid grid-cols-2 gap-3 lg:grid-cols-4"
    >
      {ZONES.map((zone, i) => {
        const selected = zone.id === active;
        return (
          <button
            key={zone.id}
            role="tab"
            aria-selected={selected}
            onClick={() => onSelect(zone.id)}
            className={`group relative isolate aspect-[16/10] overflow-hidden border bg-steel text-left transition-all duration-300 ${
              selected
                ? "border-acid shadow-[0_0_0_1px_var(--color-acid),0_14px_40px_-18px_var(--color-acid)]"
                : "border-white/10 hover:border-white/40"
            }`}
          >
            <BackdropImage
              src={ZONE_IMAGES[zone.id].src}
              className={`photo-grade transition duration-500 group-hover:scale-105 ${selected ? "opacity-90" : "opacity-45"}`}
            />
            <span
              aria-hidden
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(to top, #070707 6%, rgb(7 7 7 / .15) 70%)",
              }}
            />
            <span className="relative flex h-full flex-col justify-between p-3.5">
              <span
                className={`label !text-[9px] ${selected ? "!text-acid" : ""}`}
              >
                0{i + 1}
              </span>
              <span>
                <span
                  className={`block font-display text-2xl leading-none ${selected ? "text-acid" : ""}`}
                >
                  {t.zones[zone.id].name.toUpperCase()}
                </span>
                <span className="label mt-1.5 block !text-[9px]">
                  {t.common.from}{" "}
                  {formatCurrency(zoneStats(zone.id, TABLES).fromSpend)}
                </span>
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
