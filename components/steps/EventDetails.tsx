import { formatLongDate } from "@/lib/format";
import type { NightEvent } from "@/lib/types";

interface EventDetailsProps {
  event: NightEvent;
  availableTables: number;
  totalTables: number;
}

export default function EventDetails({
  event,
  availableTables,
  totalTables,
}: EventDetailsProps) {
  return (
    <>
      <p className="label">{formatLongDate(event.date)}</p>
      <h2 className="mt-2 font-display text-5xl">
        {event.title.toUpperCase()}
      </h2>
      <p className="mt-1 text-white/55">{event.theme}</p>
      <ul className="mt-6 divide-y divide-white/10 border-y border-white/10">
        {event.lineup.map((act) => (
          <li key={act.dj} className="flex items-center justify-between py-3">
            <span
              className={
                act.headliner ? "font-display text-2xl text-acid" : "text-lg"
              }
            >
              {act.dj}
              {act.headliner && <span className="label ml-3">Headliner</span>}
            </span>
            <span className="text-sm tabular-nums text-white/55">
              {act.start} – {act.end}
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-sm text-white/55">Ticket · {event.ticket}</p>
      <p className="mt-1 text-sm text-white/55">
        {availableTables} of {totalTables} tables available
      </p>
    </>
  );
}
