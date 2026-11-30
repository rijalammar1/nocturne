import { useI18n } from "@/lib/i18n";
import { ACCENT } from "./constants";

const STOOLS = Array.from({ length: 8 }, (_, i) => -5.25 + i * 1.5);
const PLANTS: [number, number][] = [
  [-12.3, 11.3],
  [-6, 11.3],
  [6, 11.3],
  [12.3, -11.3],
];

const LABEL = {
  fill: "#7a7a7a",
  fontSize: 0.5,
  letterSpacing: 0.18,
  textAnchor: "middle",
} as const;

/**
 * Static architecture of the floor plan. Zone names (VIP, Bar, Dance Floor...)
 * are drawn by ZonePlan, so only utility labels live here.
 */
export default function FloorPlanScenery() {
  const { t } = useI18n();

  return (
    <>
      <defs>
        <pattern
          id="plan-grid"
          width="1"
          height="1"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M1 0H0V1"
            fill="none"
            stroke="#fff"
            strokeOpacity=".04"
            strokeWidth=".04"
          />
        </pattern>
        <pattern
          id="dance-grid"
          width="1.1"
          height="1.1"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M1.1 0H0V1.1"
            fill="none"
            stroke={ACCENT}
            strokeOpacity=".3"
            strokeWidth=".05"
          />
        </pattern>
        <linearGradient id="stage-glow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={ACCENT} stopOpacity=".35" />
          <stop offset="1" stopColor={ACCENT} stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* room shell */}
      <rect x="-13" y="-12" width="26" height="24" fill="#0a0a0a" />
      <rect
        x="-13"
        y="-12"
        width="26"
        height="24"
        fill="url(#plan-grid)"
        stroke="#2a2a2a"
        strokeWidth=".12"
      />

      {/* stage + DJ booth */}
      <rect x="-6.8" y="-9" width="13.6" height="3.4" fill="url(#stage-glow)" />
      <rect
        x="-6.8"
        y="-12"
        width="13.6"
        height="3"
        fill="#111"
        stroke="#333"
        strokeWidth=".08"
      />
      <rect
        x="-6.2"
        y="-11.8"
        width="12.4"
        height=".45"
        fill={ACCENT}
        opacity=".85"
      />
      <rect
        x="-2"
        y="-11"
        width="4"
        height="1.1"
        fill="#1c1c1c"
        stroke={ACCENT}
        strokeOpacity=".7"
        strokeWidth=".06"
      />
      <circle
        cx="-.9"
        cy="-10.45"
        r=".35"
        fill="none"
        stroke="#888"
        strokeWidth=".06"
      />
      <circle
        cx=".9"
        cy="-10.45"
        r=".35"
        fill="none"
        stroke="#888"
        strokeWidth=".06"
      />
      <text x="0" y="-9.3" {...LABEL}>
        {t.venue.djStage}
      </text>

      {/* dance floor */}
      <rect x="-5.5" y="-4.6" width="11" height="7.8" fill="#0d0d0d" />
      <rect
        x="-5.5"
        y="-4.6"
        width="11"
        height="7.8"
        fill="url(#dance-grid)"
        stroke={ACCENT}
        strokeOpacity=".5"
        strokeWidth=".08"
      />

      {/* VIP deck + storage */}
      <rect
        x="-12.6"
        y="-8"
        width="5.4"
        height="16"
        fill="#111"
        stroke="#2f2f2f"
        strokeWidth=".08"
      />
      <rect
        x="-12.6"
        y="-11.8"
        width="4.2"
        height="3"
        fill="#131313"
        stroke="#2a2a2a"
        strokeWidth=".08"
      />
      <text x="-10.5" y="-10.15" {...LABEL}>
        {t.venue.storage}
      </text>

      {/* bar */}
      <rect
        x="11.7"
        y="-6.5"
        width="1.1"
        height="13"
        fill="#161616"
        stroke={ACCENT}
        strokeOpacity=".6"
        strokeWidth=".08"
      />
      {STOOLS.map((y) => (
        <circle key={y} cx="11.2" cy={y} r=".25" fill="#2a2a2a" />
      ))}

      {/* WC */}
      <rect
        x="8.6"
        y="9"
        width="4"
        height="2.6"
        fill="#131313"
        stroke="#2a2a2a"
        strokeWidth=".08"
      />
      <text x="10.6" y="10.5" {...LABEL}>
        {t.venue.wc}
      </text>

      {/* entrance */}
      <rect
        x="-2"
        y="11.75"
        width="4"
        height=".5"
        fill="#0a0a0a"
        stroke={ACCENT}
        strokeWidth=".08"
      />
      <text x="0" y="12.75" {...LABEL}>
        {t.venue.entrance}
      </text>

      {PLANTS.map(([x, y]) => (
        <circle key={`${x}${y}`} cx={x} cy={y} r=".45" fill="#1f3318" />
      ))}
    </>
  );
}
