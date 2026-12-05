"use client";
import Reveal from "@/components/ui/Reveal";
import PhotoAccess from "@/components/ui/PhotoAccess";
import PhotoCredit from "@/components/ui/PhotoCredit";
import { EVENTS } from "@/lib/data";
import { formatDayMonth } from "@/lib/format";
import { useI18n } from "@/lib/i18n";
import { PHOTOS } from "@/lib/i18n/photos";
import { localizeEvent } from "@/lib/i18n/localize";

export default function EventPhotos() {
  const { t, locale } = useI18n();
  const text = PHOTOS[locale];

  return (
    <section
      id="photos"
      className="scroll-mt-20 border-t border-white/10 px-5 py-20 md:px-10"
    >
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <p className="label !text-acid">{text.eyebrow}</p>
          <h2 className="mt-4 font-display text-5xl md:text-6xl">
            {text.title1}
            <span className="text-acid">{text.title2}</span>
          </h2>
          <p className="mt-4 max-w-lg text-white/55">{text.body}</p>
        </Reveal>

        <ul className="mt-10 divide-y divide-white/10 border-y border-white/10">
          {EVENTS.map((base, i) => {
            const event = localizeEvent(base, t);
            const { day, month } = formatDayMonth(event.date, locale);
            return (
              <li key={event.id}>
                <Reveal
                  delay={i * 80}
                  className="grid items-center gap-4 py-6 md:grid-cols-[110px_1.4fr_1fr_auto]"
                >
                  <span className="flex items-baseline gap-2">
                    <span className="font-display text-5xl text-acid">
                      {day}
                    </span>
                    <span className="label">{month}</span>
                  </span>
                  <span>
                    <span className="block font-display text-3xl">
                      {event.title.toUpperCase()}
                    </span>
                    <span className="text-sm text-white/50">{event.theme}</span>
                  </span>
                  <PhotoCredit event={event} />
                  <span className="md:text-right">
                    <PhotoAccess event={event} primary />
                  </span>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
