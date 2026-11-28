import dynamic from "next/dynamic";
import { useState } from "react";
import { Box, Eye, Map } from "lucide-react";
import { TABLES } from "@/lib/data";
import { formatCurrency } from "@/lib/format";
import type { Table, TableStatus } from "@/lib/types";
import DetailList from "../ui/DetailList";
import FloorPlan from "../venue/FloorPlan";
import Legend from "../venue/Legend";

const VenueScene = dynamic(() => import("../venue/VenueScene"), {
  ssr: false,
  loading: () => (
    <div className="grid h-full place-items-center label">Loading venue…</div>
  ),
});

type ViewMode = "3d" | "plan";

interface TableStepProps {
  table: Table | null;
  guests: number;
  statusOf: (table: Table) => TableStatus;
  onPick: (tableId: string) => void;
}

const viewButton = (active: boolean) =>
  `btn btn-ghost !py-2 ${active ? "!border-acid !text-acid" : ""}`;

export default function TableStep({
  table,
  guests,
  statusOf,
  onPick,
}: TableStepProps) {
  const [mode, setMode] = useState<ViewMode>("3d");
  const [seatView, setSeatView] = useState(false);

  const toggleSeatView = () => {
    setMode("3d");
    setSeatView((on) => !on);
  };
  const hint =
    mode === "3d" && seatView
      ? "Drag to look around from your seat"
      : "Drag to rotate · scroll to zoom · right-drag to pan";

  return (
    <section className="grid gap-8 lg:grid-cols-[1.6fr_1fr]">
      <div>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-display text-4xl">PICK YOUR SPOT</h2>
          <div className="flex">
            <button
              onClick={() => setMode("3d")}
              className={viewButton(mode === "3d")}
            >
              <Box size={14} /> 3D
            </button>
            <button
              onClick={() => setMode("plan")}
              className={viewButton(mode === "plan")}
            >
              <Map size={14} /> Plan
            </button>
          </div>
        </div>
        <div className="h-[52vh] min-h-96 border border-white/10 bg-black">
          {mode === "3d" ? (
            <VenueScene
              tables={TABLES}
              statusOf={statusOf}
              onPick={onPick}
              seat={seatView ? table : null}
            />
          ) : (
            <FloorPlan tables={TABLES} statusOf={statusOf} onPick={onPick} />
          )}
        </div>
        <Legend guests={guests} hint={hint} />
      </div>

      <aside className="border border-white/10 p-6">
        {table ? (
          <>
            <p className="label">{table.zone} area</p>
            <h3 className="font-display text-7xl text-acid">{table.name}</h3>
            <div className="mt-6">
              <DetailList
                rows={[
                  ["Capacity", `${table.capacity} guests`],
                  ["Minimum spend", formatCurrency(table.minSpend)],
                  ["Your party", `${guests} guests`],
                  ["Status", "Available"],
                ]}
              />
            </div>
            <button
              onClick={toggleSeatView}
              className={`btn btn-ghost mt-5 w-full justify-center ${seatView ? "!border-acid !text-acid" : ""}`}
            >
              <Eye size={14} />{" "}
              {seatView ? "Back to venue" : "View from this table"}
            </button>
            <p className="mt-4 text-xs text-white/45">
              Pre-ordered food and drinks count toward your minimum spend.
            </p>
          </>
        ) : (
          <p className="label">
            Tap a table in the venue to see its capacity and minimum spend.
          </p>
        )}
      </aside>
    </section>
  );
}
