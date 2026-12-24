"use client";
import { useMemo } from "react";
import Heading from "@/components/ui/Heading";
import Reveal from "@/components/ui/Reveal";
import { useNow } from "@/hooks/useNow";
import { EVENTS } from "@/lib/data";
import { upcomingEvents } from "@/lib/events";
import { useI18n } from "@/lib/i18n";
import { ENDED } from "@/lib/i18n/ended";
import EventSlider from "./EventSlider";

export default function UpcomingNights() {
  const { t, locale } = useI18n();
  const now = useNow();
  const ready = now !== null;
  // Before mount every night is listed (matches the server markup); after mount only the ones still to come.
  const events = useMemo(
    () => (ready ? upcomingEvents(EVENTS, Date.now()) : EVENTS),
    [ready],
  );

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
        {events.length > 0 ? (
          <EventSlider events={events} />
        ) : (
          <Reveal>
            <p className="border border-dashed border-white/20 p-8 text-center text-white/60">
              {ENDED[locale].noUpcoming}
            </p>
          </Reveal>
        )}
      </div>
    </section>
  );
}
