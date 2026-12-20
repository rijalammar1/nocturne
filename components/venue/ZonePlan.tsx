import { useI18n } from "@/lib/i18n";
import type { Zone } from "@/lib/types";
import { ZONES } from "@/lib/zones";
import { ACCENT } from "./constants";
import FloorPlanScenery from "./FloorPlanScenery";

interface ZonePlanProps {
  active: Zone | null;
  onSelect: (zone: Zone) => void;
  /** Optional crowd density (0–1) per zone, drawn as a heatmap. */
  density?: Partial<Record<Zone, number>>;
}

/** Green (quiet) → red (packed). */
const heatColor = (d: number) => `hsl(${Math.round(80 - d * 75)} 100% 55%)`;

export default function ZonePlan({ active, onSelect, density }: ZonePlanProps) {
  const { t } = useI18n();

  return (
    <svg
      viewBox="-14 -13 28 26"
      className="h-full w-full"
      role="group"
      aria-label={t.venue.zonesAria}
    >
      <FloorPlanScenery />
      {ZONES.map((zone) => {
        const name = t.zones[zone.id].name;
        const isActive = zone.id === active;
        const heat = density?.[zone.id];
        const tint = heat === undefined ? ACCENT : heatColor(heat);
        const fillOpacity =
          heat === undefined
            ? isActive
              ? 0.2
              : 0.03
            : 0.06 + heat * 0.4 + (isActive ? 0.08 : 0);
        const { x, y, width, height } = zone.region;
        const [lx, ly, rotate = 0] = zone.labelAt;
        return (
          <g
            key={zone.id}
            role="button"
            tabIndex={0}
            aria-pressed={isActive}
            aria-label={name}
            onClick={() => onSelect(zone.id)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onSelect(zone.id);
              }
            }}
            style={{ cursor: "pointer" }}
            className="outline-none"
          >
            <rect
              x={x}
              y={y}
              width={width}
              height={height}
              rx=".4"
              className={isActive ? "zone-active" : undefined}
              fill={tint}
              fillOpacity={fillOpacity}
              stroke={isActive ? ACCENT : tint}
              strokeOpacity={isActive ? 1 : heat === undefined ? 0.3 : 0.6}
              strokeWidth={isActive ? 0.14 : 0.07}
              style={{ transition: "fill .4s, fill-opacity .4s, stroke .4s" }}
            />
            <text
              x={lx}
              y={ly}
              transform={`rotate(${rotate} ${lx} ${ly})`}
              textAnchor="middle"
              fontSize=".7"
              fontWeight="700"
              letterSpacing=".12"
              fill={isActive ? ACCENT : "#a0a0a0"}
              stroke="#0a0a0a"
              strokeWidth=".25"
              paintOrder="stroke"
              style={{ pointerEvents: "none" }}
            >
              {name.toUpperCase()}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
