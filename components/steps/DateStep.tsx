import { useState } from "react";
import { FIRST_EVENT_MONTH } from "@/lib/constants";
import { EVENTS, TABLES } from "@/lib/data";
import { countAvailableTables } from "@/lib/booking";
import type { NightEvent } from "@/lib/types";
import Calendar from "./Calendar";
import EventDetails from "./EventDetails";
import PartyControls from "./PartyControls";

interface DateStepProps {
  event: NightEvent | null;
  guests: number;
  arrival: string;
  onSelectEvent: (eventId: string) => void;
  onGuestsChange: (guests: number) => void;
  onArrivalChange: (arrival: string) => void;
}

export default function DateStep({
  event,
  guests,
  arrival,
  onSelectEvent,
  onGuestsChange,
  onArrivalChange,
}: DateStepProps) {
  const [month, setMonth] = useState(FIRST_EVENT_MONTH);

  return (
    <section className="grid gap-12 lg:grid-cols-[1fr_1.1fr]">
      <div>
        <h1 className="font-display text-6xl leading-[.95] md:text-8xl">
          YOUR TABLE.
          <br />
          <span className="text-acid">YOUR NIGHT.</span>
        </h1>
        <p className="mt-6 max-w-md text-white/55">
          Pick a night, walk the room in 3D, choose where you stand when the
          drop hits — and schedule every order before you arrive.
        </p>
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
        <div className="border border-white/10 p-6">
          <EventDetails
            event={event}
            availableTables={countAvailableTables(event, TABLES)}
            totalTables={TABLES.length}
          />
          <PartyControls
            guests={guests}
            arrival={arrival}
            onGuestsChange={onGuestsChange}
            onArrivalChange={onArrivalChange}
          />
        </div>
      ) : (
        <div className="grid min-h-72 place-items-center border border-dashed border-white/15 p-10 text-center">
          <p className="label">Select a highlighted date to see the lineup</p>
        </div>
      )}
    </section>
  );
}
