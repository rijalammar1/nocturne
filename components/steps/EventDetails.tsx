import { formatLongDate } from "@/lib/format";
import { useI18n } from "@/lib/i18n";
import { CALENDAR } from "@/lib/i18n/calendar";
import { localizeEvent } from "@/lib/i18n/localize";
import type { NightEvent } from "@/lib/types";
import PhotoAccess from "../ui/PhotoAccess";
import PhotoCredit from "../ui/PhotoCredit";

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
  const shown = localizeEvent(event, t);
  const special = event.kind === "special";

  return (
    <>
      <p className="label">
        {formatLongDate(event.date, locale)}
        <span className={`ml-3 ${special ? "!text-amber-300" : "!text-acid"}`}>
          {CALENDAR[locale][event.kind]}
          {special && " ✦"}
        </span>
      </p>
      <h2 className="mt-2 font-display text-5xl">
        {shown.title.toUpperCase()}
      </h2>
      <p className="mt-1 text-white/55">{shown.theme}</p>
      <ul className="mt-6 divide-y divide-white/10 border-y border-white/10">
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
      <p className="mt-4 text-sm text-white/55">
        {t.date.ticket} · {shown.ticket}
      </p>
      <p className="mt-1 text-sm text-white/55">
        {t.date.tablesAvailable(availableTables, totalTables)}
      </p>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
        <PhotoCredit event={shown} />
        <PhotoAccess event={shown} />
      </div>
    </>
  );
}
