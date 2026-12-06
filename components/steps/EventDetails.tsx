import { useMemo } from "react";
import { formatLongDate } from "@/lib/format";
import { useI18n } from "@/lib/i18n";
import { CALENDAR } from "@/lib/i18n/calendar";
import { EVENT_INFO } from "@/lib/i18n/event-info";
import { localizeEvent } from "@/lib/i18n/localize";
import type { NightEvent } from "@/lib/types";
import DetailList from "../ui/DetailList";
import PhotoAccess from "../ui/PhotoAccess";
import PhotoCredit from "../ui/PhotoCredit";
import EventFlyer from "./EventFlyer";
import EventPromos from "./EventPromos";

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
  const { t, locale } = useI18n();
  const info = EVENT_INFO[locale];
  const l = info.labels;
  const extra = info.events[event.id];
  const shown = useMemo(() => localizeEvent(event, t), [event, t]);
  const special = event.kind === "special";

  const first = shown.lineup[0];
  const last = shown.lineup[shown.lineup.length - 1];
  const notes = [...info.common.notes, ...(extra?.notes ?? [])];

  const rows: [string, string][] = [
    [l.date, formatLongDate(event.date, locale)],
    [l.doors, info.common.doors],
    [l.music, `${first.start} – ${last.end}`],
    [l.venue, info.common.address],
    [l.age, info.common.age],
    [l.dress, info.common.dress],
    [l.ticket, shown.ticket],
    [l.tables, t.date.tablesAvailable(availableTables, totalTables)],
  ];

  return (
    <div className="grid gap-8">
      <div className="grid gap-6 sm:grid-cols-[200px_1fr]">
        <EventFlyer event={shown} alt={l.flyerAlt(shown.title)} />
        <div>
          <p className="label">
            {formatLongDate(event.date, locale)}
            <span
              className={`ml-3 ${special ? "!text-amber-300" : "!text-acid"}`}
            >
              {CALENDAR[locale][event.kind]}
              {special && " ✦"}
            </span>
          </p>
          <h2 className="mt-2 font-display text-5xl leading-[.95]">
            {shown.title.toUpperCase()}
          </h2>
          <p className="mt-2 text-acid">{shown.theme}</p>
          {extra && <p className="mt-4 text-white/60">{extra.about}</p>}
        </div>
      </div>

      <section>
        <h3 className="label">{l.lineup}</h3>
        <ul className="mt-3 divide-y divide-white/10 border-y border-white/10">
          {shown.lineup.map((act) => (
            <li key={act.dj} className="flex items-center justify-between py-3">
              <span
                className={
                  act.headliner ? "font-display text-2xl text-acid" : "text-lg"
                }
              >
                {act.dj}
                {act.headliner && (
                  <span className="label ml-3">{t.common.headliner}</span>
                )}
              </span>
              <span className="text-sm tabular-nums text-white/55">
                {act.start} – {act.end}
              </span>
            </li>
          ))}
        </ul>
      </section>

      {extra && extra.promos.length > 0 && (
        <EventPromos
          title={l.promos}
          codeLabel={l.code}
          promos={extra.promos}
        />
      )}

      <section>
        <h3 className="label mb-3">{l.eventInfo}</h3>
        <DetailList rows={rows} />
      </section>

      <section>
        <h3 className="label mb-3">{l.goodToKnow}</h3>
        <ul className="space-y-2 text-sm text-white/60">
          {notes.map((note) => (
            <li key={note} className="flex gap-3">
              <span aria-hidden className="mt-2 h-1 w-1 shrink-0 bg-acid" />
              {note}
            </li>
          ))}
        </ul>
      </section>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
        <PhotoCredit event={shown} />
        <PhotoAccess event={shown} />
      </div>
    </div>
  );
}
