"use client";
import type { CSSProperties } from "react";

export type StatKind = "zones" | "tables" | "capacity" | "hours";

const HOURS = ["21", "22", "23", "00", "01", "02", "03"];
const DOT_COLUMNS = 14;
const DOT_ROWS = 4;

/** Tiny illustration for one stat. It lights up when an ancestor has data-in="true" (see .stats-grid in effects.css). */
export default function StatVisual({
  kind,
  count = 0,
}: {
  kind: StatKind;
  count?: number;
}) {
  if (kind === "zones") {
    return (
      <div aria-hidden className="grid h-14 w-14 grid-cols-2 gap-1.5">
        {Array.from({ length: Math.max(1, count) }, (_, i) => (
          <span
            key={i}
            className="sv-cell"
            style={{ "--i": i } as CSSProperties}
          />
        ))}
      </div>
    );
  }

  if (kind === "tables") {
    return (
      <div aria-hidden className="flex max-w-[9.5rem] flex-wrap gap-1.5">
        {Array.from({ length: count }, (_, i) => (
          <span
            key={i}
            className={`sv-cell h-4 w-4 ${i % 4 === 3 ? "sv-cell-dim" : ""}`}
            style={{ "--i": i } as CSSProperties}
          />
        ))}
      </div>
    );
  }

  if (kind === "capacity") {
    return (
      <div
        aria-hidden
        className="grid w-full max-w-[14rem] grid-cols-[repeat(14,minmax(0,1fr))] gap-1.5"
      >
        {Array.from({ length: DOT_COLUMNS * DOT_ROWS }, (_, i) => (
          <span
            key={i}
            className="sv-dot"
            style={
              {
                "--x": i % DOT_COLUMNS,
                "--y": Math.floor(i / DOT_COLUMNS),
              } as CSSProperties
            }
          />
        ))}
      </div>
    );
  }

  return (
    <div aria-hidden className="w-full">
      <div className="relative h-0.5 bg-white/15">
        <span className="sv-line-fill absolute inset-0 bg-acid" />
        <span className="sv-marker absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 bg-acid shadow-[0_0_12px_var(--color-acid)]" />
      </div>
      <div className="label mt-2 flex justify-between !text-[9px]">
        {HOURS.map((hour) => (
          <span key={hour}>{hour}</span>
        ))}
      </div>
    </div>
  );
}
