import { useEffect, useMemo, useState } from "react";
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

type Tab = "lineup" | "promos" | "info";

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
  const [tab, setTab] = useState<Tab>("lineup");

  // Start on the lineup whenever another event is picked.
  useEffect(() => setTab("lineup"), [event.id]);

  const first = shown.lineup[0];
  const last = shown.lineup[shown.lineup.length - 1];
  const promos = extra?.promos ?? [];
  const notes = [...info.common.notes, ...(extra?.notes ?? [])];

  const facts: [string, string][] = [
    [l.doors, info.common.doors],
    [l.music, `${first.start}–${last.end}`],
    [l.tables, `${availableTables}/${totalTables}`],
  ];

  const tabs: { id: Tab; label: string }[] = [
    { id: "lineup", label: l.lineup },
    ...(promos.length > 0
      ? [{ id: "promos" as const, label: `${l.promos} (${promos.length})` }]
      : []),
    { id: "info", label: l.eventInfo },
  ];

  return (
    <div className="grid gap-5">
      <div className="grid grid-cols-[120px_1fr] gap-4 sm:grid-cols-[150px_1fr]">
        <EventFlyer event={shown} alt={l.flyerAlt(shown.title)} />
        <div className="min-w-0">
          <p className="label">
            {formatLongDate(event.date, locale)}
            <span
              className={`ml-3 ${special ? "!text-amber-300" : "!text-acid"}`}
            >
              {CALENDAR[locale][event.kind]}
              {special && " ✦"}
            </span>
          </p>
          <h2 className="mt-2 font-display text-4xl leading-[.95] sm:text-5xl">
            {shown.title.toUpperCase()}
          </h2>
          <p className="mt-2 text-acid">{shown.theme}</p>
          {extra && (
            <p className="mt-2 line-clamp-2 text-sm text-white/55">
              {extra.about}
            </p>
          )}
        </div>
      </div>

      <dl className="grid grid-cols-3 gap-px border border-white/10 bg-white/10 text-center">
        {facts.map(([label, value]) => (
          <div key={label} className="bg-ink px-2 py-3">
            <dd className="font-display text-xl tabular-nums sm:text-2xl">
              {value}
            </dd>
            <dt className="label mt-0.5">{label}</dt>
          </div>
        ))}
      </dl>

      <div>
        <div role="tablist" className="flex gap-5 border-b border-white/10">
          {tabs.map(({ id, label }) => (
            <button
              key={id}
              role="tab"
              id={`event-tab-${id}`}
              aria-selected={tab === id}
              aria-controls="event-tabpanel"
              onClick={() => setTab(id)}
              className={`label pb-3 ${tab === id ? "!text-acid border-b border-acid" : ""}`}
            >
              {label}
            </button>
          ))}
        </div>

        <div
          role="tabpanel"
          id="event-tabpanel"
          aria-labelledby={`event-tab-${tab}`}
          className="min-h-56 pt-4"
        >
          {tab === "lineup" && (
            <ul className="divide-y divide-white/10 border-y border-white/10">
              {shown.lineup.map((act) => (
                <li
                  key={act.dj}
                  className="flex items-center justify-between py-3"
                >
                  <span
                    className={
                      act.headliner
                        ? "font-display text-2xl text-acid"
                        : "text-lg"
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
          )}

          {tab === "promos" && (
            <EventPromos title={l.promos} codeLabel={l.code} promos={promos} />
          )}

          {tab === "info" && (
            <div className="grid gap-4">
              <DetailList
                rows={[
                  [l.venue, info.common.address],
                  [l.age, info.common.age],
                  [l.dress, info.common.dress],
                  [l.ticket, shown.ticket],
                ]}
              />
              <ul className="space-y-2 text-sm text-white/60">
                {notes.map((note) => (
                  <li key={note} className="flex gap-3">
                    <span
                      aria-hidden
                      className="mt-2 h-1 w-1 shrink-0 bg-acid"
                    />
                    {note}
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                <PhotoCredit event={shown} />
                <PhotoAccess event={shown} />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
