import dynamic from "next/dynamic";
import { useState } from "react";
import { Eye, Lightbulb, Play, Square, Zap } from "lucide-react";
import { TABLES } from "@/lib/data";
import { formatCurrency } from "@/lib/format";
import { useI18n } from "@/lib/i18n";
import { TABLE_INFO } from "@/lib/i18n/tables";
import { surchargePercent } from "@/lib/pricing";
import type { Demand } from "@/lib/pricing";
import type { Table, TableStatus } from "@/lib/types";
import DetailList from "../ui/DetailList";
import FloorPlan from "../venue/FloorPlan";
import Legend from "../venue/Legend";
import type { LightMode } from "../venue/types";
import WaitingList from "./WaitingList";

const VenueScene = dynamic(() => import("../venue/VenueScene"), {
  ssr: false,
  loading: () => <div className="grid h-full place-items-center label">…</div>,
});

interface TableStepProps {
  table: Table | null;
  guests: number;
  demand: Demand | null;
  statusOf: (table: Table) => TableStatus;
  onPick: (tableId: string) => void;
}

const toggleClass = (active: boolean) =>
  `btn btn-ghost !px-3 !py-2 ${active ? "!border-acid !text-acid" : ""}`;

export default function TableStep({
  table,
  guests,
  demand,
  statusOf,
  onPick,
}: TableStepProps) {
  const { t, locale } = useI18n();
  const [seatView, setSeatView] = useState(false);
  const [lights, setLights] = useState<LightMode>("peak");
  const [touring, setTouring] = useState(false);
  const [tourStep, setTourStep] = useState(0);
  const [notified, setNotified] = useState<string[]>([]);

  const startTour = () => {
    setSeatView(false);
    setTourStep(0);
    setTouring(true);
  };
  const toggleSeatView = () => {
    setTouring(false);
    setSeatView((on) => !on);
  };
  const toggleNotify = (id: string) =>
    setNotified((list) =>
      list.includes(id) ? list.filter((x) => x !== id) : [...list, id],
    );

  const reservedTables = TABLES.filter((tbl) => statusOf(tbl) === "reserved");
  const stop = t.tour[tourStep] ?? t.tour[0];
  const hint = touring
    ? t.table.hintTour
    : seatView
      ? t.table.hintSeat
      : t.table.hintDefault;
  const note = table ? TABLE_INFO[locale].tables[table.id] : null;

  return (
    <section className="grid gap-8 lg:grid-cols-[1.6fr_1fr]">
      <div>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-4xl">{t.table.title}</h2>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setLights("house")}
              aria-pressed={lights === "house"}
              className={toggleClass(lights === "house")}
            >
              <Lightbulb size={14} /> {t.table.house}
            </button>
            <button
              onClick={() => setLights("peak")}
              aria-pressed={lights === "peak"}
              className={toggleClass(lights === "peak")}
            >
              <Zap size={14} /> {t.table.peak}
            </button>
            <button
              onClick={touring ? () => setTouring(false) : startTour}
              className={toggleClass(touring)}
            >
              {touring ? <Square size={14} /> : <Play size={14} />}{" "}
              {touring ? t.table.stopTour : t.table.tour}
            </button>
          </div>
        </div>

        <div className="relative h-[52vh] min-h-96 border border-white/10 bg-black">
          <VenueScene
            tables={TABLES}
            statusOf={statusOf}
            onPick={onPick}
            seat={seatView ? table : null}
            lights={lights}
            tour={touring}
            onTourStep={setTourStep}
            onTourEnd={() => setTouring(false)}
          />
          <div
            aria-label={t.table.minimap}
            className="absolute bottom-3 left-3 aspect-[28/26] w-40 border border-white/15 bg-ink/85 md:w-52"
          >
            <FloorPlan tables={TABLES} statusOf={statusOf} onPick={onPick} />
          </div>
          {touring && (
            <div
              role="status"
              className="absolute bottom-3 right-3 w-64 border border-acid/60 bg-ink/90 p-4"
            >
              <p className="label !text-acid">
                {t.table.stop(tourStep + 1, t.tour.length)}
              </p>
              <p className="mt-1 font-display text-2xl">
                {stop.title.toUpperCase()}
              </p>
              <p className="mt-1 text-sm text-white/60">{stop.text}</p>
            </div>
          )}
        </div>
        <Legend guests={guests} hint={hint} />
      </div>

      <div className="grid h-fit gap-6">
        <aside className="border border-white/10 p-6">
          {demand && (
            <p className="label mb-4 !text-acid">
              {t.demand[demand.level]} ·{" "}
              {t.table.surcharge(surchargePercent(demand))}
            </p>
          )}
          {table ? (
            <>
              <p className="label">{t.table.area(t.zoneShort[table.zone])}</p>
              <h3 className="font-display text-7xl text-acid">{table.name}</h3>

              {note && (
                <>
                  <p className="mt-3 text-white/60">{note.summary}</p>
                  <p className="label mt-5">
                    {TABLE_INFO[locale].labels.highlights}
                  </p>
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {note.features.map((feature) => (
                      <li
                        key={feature}
                        className="label border border-white/15 px-2.5 py-1"
                      >
                        {feature}
                      </li>
                    ))}
                  </ul>
                </>
              )}

              <div className="mt-6">
                <DetailList
                  rows={[
                    [t.table.capacity, t.table.guestsCount(table.capacity)],
                    [t.common.minimumSpend, formatCurrency(table.minSpend)],
                    [t.table.yourParty, t.table.guestsCount(guests)],
                    [t.table.status, t.table.available],
                  ]}
                />
              </div>
              <button
                onClick={toggleSeatView}
                className={`btn btn-ghost mt-5 w-full justify-center ${seatView ? "!border-acid !text-acid" : ""}`}
              >
                <Eye size={14} />{" "}
                {seatView ? t.table.backToVenue : t.table.viewFrom}
              </button>
              <p className="mt-4 text-xs text-white/45">{t.table.note}</p>
            </>
          ) : (
            <p className="label">{t.table.prompt}</p>
          )}
        </aside>

        <WaitingList
          tables={reservedTables}
          notified={notified}
          onToggle={toggleNotify}
        />
      </div>
    </section>
  );
}
