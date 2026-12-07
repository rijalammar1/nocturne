"use client";
import Reveal from "@/components/ui/Reveal";
import { EVENTS } from "@/lib/data";
import { useI18n } from "@/lib/i18n";
import EventSlider from "./EventSlider";

export default function UpcomingNights() {
  const { t } = useI18n();

  return (
    <section
      id="nights"
      className="mx-auto max-w-7xl scroll-mt-20 px-5 py-20 md:px-10"
    >
      <Reveal>
        <h2 className="font-display text-5xl md:text-6xl">{t.nights.title}</h2>
      </Reveal>
      <div className="mt-10">
        <EventSlider events={EVENTS} />
      </div>
    </section>
  );
}
