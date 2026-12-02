"use client";
import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import { EVENTS, TABLES } from "@/lib/data";
import { formatDayMonth } from "@/lib/format";
import { useI18n } from "@/lib/i18n";
import { localizeEvent } from "@/lib/i18n/localize";

export default function UpcomingNights() {
  const { t, locale } = useI18n();

  const availability = (left: number) => {
    if (left === 0) return { text: t.nights.soldOut, urgent: true };
    if (left <= 4) return { text: t.nights.onlyLeft(left), urgent: true };
    return { text: t.nights.open(left), urgent: false };
  };

  return (
    <section
      id="nights"
      className="mx-auto max-w-7xl scroll-mt-20 px-5 py-20 md:px-10"
    >
      <Reveal>
        <h2 className="font-display text-5xl md:text-6xl">{t.nights.title}</h2>
      </Reveal>
      <ul className="mt-10 divide-y divide-white/10 border-y border-white/10">
        {EVENTS.map((base, i) => {
          const event = localizeEvent(base, t);
          const { day, month } = formatDayMonth(event.date, locale);
          const headliner = event.lineup.find((a) => a.headliner)?.dj;
          const { text, urgent } = availability(
            TABLES.length - event.reserved.length,
          );
          return (
            <li key={event.id}>
              <Reveal delay={i * 80}>
                <Link
                  href={`/book?event=${event.id}`}
                  className="group grid items-center gap-4 py-6 md:grid-cols-[110px_1.4fr_1fr_auto]"
                >
                  <span className="flex items-baseline gap-2">
                    <span className="font-display text-5xl text-acid">
                      {day}
                    </span>
                    <span className="label">{month}</span>
                  </span>
                  <span>
                    <span className="block font-display text-3xl transition group-hover:text-acid">
                      {event.title.toUpperCase()}
                    </span>
                    <span className="text-sm text-white/50">{event.theme}</span>
                  </span>
                  <span className="text-sm text-white/60">
                    <span className="label block">{t.nights.headliner}</span>
                    {headliner}
                  </span>
                  <span className="md:text-right">
                    <span
                      className={`label block ${urgent ? "!text-red-400" : ""}`}
                    >
                      {text}
                    </span>
                    <span className="label mt-1 block transition group-hover:!text-acid">
                      {t.nights.book}
                    </span>
                  </span>

                  <div className="col-span-full grid grid-rows-[0fr] transition-[grid-template-rows] duration-500 ease-out group-hover:grid-rows-[1fr] group-focus-visible:grid-rows-[1fr]">
                    <div className="overflow-hidden">
                      <div className="flex flex-wrap gap-x-8 gap-y-2 pt-1 text-sm">
                        {event.lineup.map((act) => (
                          <span
                            key={act.dj}
                            className={
                              act.headliner ? "text-acid" : "text-white/60"
                            }
                          >
                            {act.dj}{" "}
                            <span className="tabular-nums text-white/40">
                              {act.start}–{act.end}
                            </span>
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </Link>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
