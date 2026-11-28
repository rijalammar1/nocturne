import { isSelectable } from "@/lib/booking";
import { STATUS_COLORS } from "./constants";
import type { VenueViewProps } from "./types";

export default function FloorPlan({
  tables,
  statusOf,
  onPick,
}: VenueViewProps) {
  return (
    <svg viewBox="-14 -13 28 26" className="h-full w-full">
      <rect
        x="-13"
        y="-12"
        width="26"
        height="24"
        fill="#0b0b0b"
        stroke="#333"
        strokeWidth=".1"
      />
      <rect x="-7" y="-12" width="14" height="3" fill="#c6ff00" opacity=".9" />
      <text
        x="0"
        y="-10.2"
        textAnchor="middle"
        fontSize=".9"
        fontWeight="700"
        letterSpacing=".2"
      >
        DJ BOOTH · STAGE
      </text>
      <rect
        x="-12.5"
        y="-8.5"
        width="5"
        height="17"
        fill="#161616"
        stroke="#333"
        strokeWidth=".08"
      />
      <text x="-10" y="-9" textAnchor="middle" fontSize=".6" fill="#777">
        VIP
      </text>
      <rect
        x="11.5"
        y="-7"
        width="1.2"
        height="14"
        fill="#222"
        stroke="#c6ff00"
        strokeWidth=".08"
      />
      <text x="10.6" y="-7.6" textAnchor="middle" fontSize=".6" fill="#777">
        BAR
      </text>
      <rect
        x="-5"
        y="-5"
        width="10"
        height="9"
        fill="none"
        stroke="#2f2f2f"
        strokeDasharray=".4 .4"
        strokeWidth=".1"
      />
      <text x="0" y="0" textAnchor="middle" fontSize=".7" fill="#555">
        DANCE FLOOR
      </text>
      {tables.map((table) => {
        const status = statusOf(table);
        const pickable = isSelectable(status);
        return (
          <g
            key={table.id}
            onClick={() => pickable && onPick(table.id)}
            style={{ cursor: pickable ? "pointer" : "not-allowed" }}
          >
            <circle
              cx={table.x}
              cy={table.z}
              r="1.1"
              fill={STATUS_COLORS[status]}
            />
            <text
              x={table.x}
              y={table.z + 0.3}
              textAnchor="middle"
              fontSize=".8"
              fontWeight="700"
              fill={status === "reserved" ? "#777" : "#000"}
            >
              {table.name}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
