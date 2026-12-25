"use client";
import { useMemo } from "react";
import Heading from "@/components/ui/Heading";
import { useNow } from "@/hooks/useNow";
import { EVENTS } from "@/lib/data";
import { isPast, upcomingEvents } from "@/lib/events";
import { useI18n } from "@/lib/i18n";
import EventSlider from "./EventSlider";

export default function UpcomingNights() {
  const { t } = useI18n();
  const now = useNow();
  const ready = now !== null;
  // Nights still to come first; the ones that are over stay in the slider after them, marked as ended.
  const events = useMemo(() => {
    if (!ready) return EVENTS;
    const at = Date.now();
    return [
      ...upcomingEvents(EVENTS, at),
      ...EVENTS.filter((event) => isPast(event, at)),
    ];
  }, [ready]);

  return (
    <section
      id="nights"
      className="mx-auto max-w-7xl scroll-mt-20 px-5 py-20 md:px-10"
    >
      <Heading
        first={t.nights.title}
        className="font-display text-5xl md:text-6xl"
      />
      <div className="mt-10">
        <EventSlider events={events} />
      </div>
    </section>
  );
}
