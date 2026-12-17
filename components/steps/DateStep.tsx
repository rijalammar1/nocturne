import { useState } from "react";
import { FIRST_EVENT_MONTH } from "@/lib/constants";
import { EVENTS, TABLES } from "@/lib/data";
import { countAvailableTables } from "@/lib/booking";
import { useI18n } from "@/lib/i18n";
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
  const { t } = useI18n();
  // Open on the month of a preselected event so its date is visible right away.
  const [month, setMonth] = useState(() =>
    event ? monthOf(event) : FIRST_EVENT_MONTH,
  );

  return (
    <section className="grid gap-12 lg:grid-cols-[1fr_1.25fr]">
      <div>
        <h1 className="font-display text-6xl leading-[.95] md:text-7xl">
          {t.date.pickA}
          <br />
          <span className="text-acid">{t.date.night}</span>
        </h1>
        <p className="mt-6 max-w-md text-white/55">{t.date.intro}</p>
        <div className="mt-10">
          <Calendar
            month={month}
            events={EVENTS}
            selectedId={event?.id ?? null}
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
