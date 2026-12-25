import { useEffect, useRef, useState } from "react";
import { useNow } from "@/hooks/useNow";
import { FIRST_EVENT_MONTH } from "@/lib/constants";
import { EVENTS, TABLES } from "@/lib/data";
import { countAvailableTables } from "@/lib/booking";
import { upcomingEvents } from "@/lib/events";
import { useI18n } from "@/lib/i18n";
import { ENDED } from "@/lib/i18n/ended";
import type { NightEvent } from "@/lib/types";
import Calendar from "./Calendar";
import EventDetails from "./EventDetails";

interface DateStepProps {
  event: NightEvent | null;
  onSelectEvent: (eventId: string) => void;
}

/** First day of the month the event falls in. */
const monthOf = (event: NightEvent) => {
  const date = new Date(`${event.date}T12:00:00`);
  return new Date(date.getFullYear(), date.getMonth(), 1);
};

export default function DateStep({ event, onSelectEvent }: DateStepProps) {
  const { t, locale } = useI18n();
  const now = useNow();
  // Open on the month of a preselected event so its date is visible right away.
  const [month, setMonth] = useState(() =>
    event ? monthOf(event) : FIRST_EVENT_MONTH,
  );
  const noneLeft = now !== null && upcomingEvents(EVENTS, now).length === 0;

  // Once, after mount: without a preselected event, jump to the month of the next night still to come.
  const jumped = useRef(false);
  useEffect(() => {
    if (jumped.current || now === null) return;
    jumped.current = true;
    if (event) return;
    const first = upcomingEvents(EVENTS, now)[0];
    if (first) setMonth(monthOf(first));
  }, [now, event]);

  return (
    <section className="grid gap-12 lg:grid-cols-[1fr_1.25fr]">
      <div>
        <h1 className="font-display text-6xl leading-[.95] md:text-7xl">
          {t.date.pickA}
          <br />
          <span className="text-acid">{t.date.night}</span>
        </h1>
        <p className="mt-6 max-w-md text-white/55">{t.date.intro}</p>
        {noneLeft && (
          <p className="mt-6 border border-dashed border-white/20 px-4 py-3 text-sm text-white/60">
            {ENDED[locale].noUpcoming}
          </p>
        )}
        <div className="mt-10">
          <Calendar
            month={month}
            events={EVENTS}
            selectedId={event?.id ?? null}
            now={now}
            onMonthChange={setMonth}
            onSelect={onSelectEvent}
          />
        </div>
      </div>

      {event ? (
        <div key={event.id} className="rise border border-white/10 p-6">
          <EventDetails
            event={event}
            availableTables={countAvailableTables(event, TABLES)}
            totalTables={TABLES.length}
          />
        </div>
      ) : (
        <div className="grid min-h-72 place-items-center border border-dashed border-white/15 p-10 text-center">
          <p className="label">{t.date.empty}</p>
        </div>
      )}
    </section>
  );
}
