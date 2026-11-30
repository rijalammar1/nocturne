import { isSelectable } from "@/lib/booking";
import type { Table, TableStatus } from "@/lib/types";
import { ACCENT, STATUS_COLORS } from "./constants";
import FloorPlanScenery from "./FloorPlanScenery";
import type { VenueViewProps } from "./types";

const AREA_SIZE = 3.6;

/** Tint of the booth area behind each table pin. */
const AREA: Record<
  TableStatus,
  { color: string; fill: number; stroke: number }
> = {
  available: { color: ACCENT, fill: 0.08, stroke: 0.7 },
  selected: { color: ACCENT, fill: 0.28, stroke: 1 },
  reserved: { color: "#ff4d4d", fill: 0.1, stroke: 0.5 },
  small: { color: "#8a8a8a", fill: 0.05, stroke: 0.4 },
};

interface TableMarkerProps {
  table: Table;
  status: TableStatus;
  onPick: (tableId: string) => void;
}

function TableMarker({ table, status, onPick }: TableMarkerProps) {
  const pickable = isSelectable(status);
  const area = AREA[status];
  const activate = () => {
    if (pickable) onPick(table.id);
  };

  return (
    <g
      role="button"
      tabIndex={pickable ? 0 : -1}
      aria-disabled={!pickable}
      aria-label={`Table ${table.name}, ${status}, seats ${table.capacity}`}
      onClick={activate}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          activate();
        }
      }}
      style={{ cursor: pickable ? "pointer" : "not-allowed" }}
      className="outline-none transition-opacity hover:opacity-80 focus-visible:opacity-80"
    >
      <rect
        x={table.x - AREA_SIZE / 2}
        y={table.z - AREA_SIZE / 2}
        width={AREA_SIZE}
        height={AREA_SIZE}
        rx=".5"
        fill={area.color}
        fillOpacity={area.fill}
        stroke={area.color}
        strokeOpacity={area.stroke}
        strokeWidth=".1"
      />
      {status === "selected" && (
        <circle
          cx={table.x}
          cy={table.z}
          r="1.1"
          fill="none"
          stroke={ACCENT}
          strokeWidth=".1"
        >
          <animate
            attributeName="r"
            values="1.1;1.8"
            dur="1.6s"
            repeatCount="indefinite"
          />
          <animate
            attributeName="opacity"
            values=".8;0"
            dur="1.6s"
            repeatCount="indefinite"
          />
        </circle>
      )}
      <circle cx={table.x} cy={table.z} r="1" fill={STATUS_COLORS[status]} />
      <text
        x={table.x}
        y={table.z + 0.3}
        textAnchor="middle"
        fontSize=".8"
        fontWeight="700"
        fill={status === "reserved" || status === "small" ? "#777" : "#000"}
      >
        {table.name}
      </text>
      <text
        x={table.x}
        y={table.z + AREA_SIZE / 2 - 0.25}
        textAnchor="middle"
        fontSize=".45"
        fill="#999"
      >
        {table.capacity} pax
      </text>
    </g>
  );
}

export default function FloorPlan({
  tables,
  statusOf,
  onPick,
}: VenueViewProps) {
  return (
    <svg
      viewBox="-14 -13 28 26"
      className="h-full w-full"
      role="group"
      aria-label="Venue floor plan"
    >
      <FloorPlanScenery />
      {tables.map((table) => (
        <TableMarker
          key={table.id}
          table={table}
          status={statusOf(table)}
          onPick={onPick}
        />
      ))}
    </svg>
  );
}
