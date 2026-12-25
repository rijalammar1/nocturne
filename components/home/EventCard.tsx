"use client";
import { Download, RotateCcw, RotateCw } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useNow } from "@/hooks/useNow";
import { TABLES } from "@/lib/data";
import { FLYERS } from "@/lib/data/flyers";
import { isPast } from "@/lib/events";
import { formatDayMonth } from "@/lib/format";
import { useI18n } from "@/lib/i18n";
import { CALENDAR } from "@/lib/i18n/calendar";
import { ENDED } from "@/lib/i18n/ended";
import { CARD } from "@/lib/i18n/event-card";
import { EVENT_INFO } from "@/lib/i18n/event-info";
import { localizeEvent } from "@/lib/i18n/localize";
import { downloadPoster } from "@/lib/poster";
import type { NightEvent } from "@/lib/types";
import EventFlyer from "../steps/EventFlyer";
import PhotoAccess from "../ui/PhotoAccess";

/** Poster on the front; click to flip it and read the details on the back. Both faces share one grid cell, so the card is as tall as its taller face and never needs to scroll. */
export default function EventCard({ event }: { event: NightEvent }) {
  const { t, locale } = useI18n();
  const c = CARD[locale];
  const info = EVENT_INFO[locale];
  const [flipped, setFlipped] = useState(false);
  const now = useNow();
  // A night that is over keeps its card, but cannot be booked any more.
  const over = now !== null && isPast(event, now);

  const shown = useMemo(() => localizeEvent(event, t), [event, t]);
  const options = useMemo(
    () => ({ locale, doors: t.intro.doors, headliner: t.common.headliner }),
    [locale, t],
  );
  const extra = info.events[event.id];
  const { day, month } = formatDayMonth(event.date, locale);
  const special = event.kind === "special";

  const left = TABLES.length - event.reserved.length;
  const availability = over
    ? { text: ENDED[locale].ended, urgent: false }
    : left === 0
      ? { text: t.nights.soldOut, urgent: true }
      : left <= 4
        ? { text: t.nights.onlyLeft(left), urgent: true }
        : { text: t.nights.open(left), urgent: false };

  /** The registered flyer file when there is one, otherwise the poster generated from the lineup. */
  const download = () => {
    const flyerUrl = FLYERS[event.id];
    if (flyerUrl) {
      const link = document.createElement("a");
      link.href = flyerUrl;
      link.download = flyerUrl.split("/").pop() ?? `nocturne-${event.date}.jpg`;
      link.click();
    } else {
      void downloadPoster(shown, options);
    }
  };

  return (
    <div className="flip" data-flipped={flipped}>
      <div className="flip-inner">
        {/* Front: the poster edge to edge. Status, hint and date sit in the strip below, so nothing covers the poster's own text. */}
        <div className="flip-face" inert={flipped}>
          <button
            onClick={() => setFlipped(true)}
            aria-label={`${c.flip}: ${shown.title}`}
            className="card-surface card-flat group flex h-full w-full flex-col text-left"
          >
            <div
              className={`relative flex-1 overflow-hidden [&>*]:!border-0 ${over ? "[&_canvas]:grayscale [&_img]:grayscale" : ""}`}
            >
              <EventFlyer
                event={shown}
                alt={info.labels.flyerAlt(shown.title)}
              />
            </div>
            <div className="flex items-center justify-between gap-3 border-t border-white/10 px-4 py-3">
              <span className="min-w-0">
                <span
                  className={`label block truncate ${availability.urgent ? "!text-red-400" : ""}`}
                >
                  {availability.text}
                </span>
                <span className="label mt-1 flex items-center gap-2 transition group-hover:!text-acid">
                  <RotateCw size={12} /> {c.flip}
                </span>
              </span>
              <span className="shrink-0 font-display text-lg">
                {day} {month}
              </span>
            </div>
          </button>
        </div>

        {/* Back: details */}
        <div
          className="flip-face flip-back"
          inert={!flipped}
          aria-hidden={!flipped}
        >
          <div className="flex h-full flex-col border border-acid/50 bg-ink p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="flex items-baseline gap-2">
                  <span className="font-display text-4xl leading-none text-acid">
                    {day}
                  </span>
                  <span className="label">{month}</span>
                </p>
                <p
                  className={`label mt-1 ${special ? "!text-amber-300" : "!text-acid"}`}
                >
                  {CALENDAR[locale][event.kind]}
                  {special && " ✦"}
                </p>
              </div>
              <button
                onClick={() => setFlipped(false)}
                aria-label={c.unflip}
                className="grid h-9 w-9 shrink-0 place-items-center border border-white/15 transition hover:border-acid hover:text-acid"
              >
                <RotateCcw size={14} />
              </button>
            </div>

            <h3 className="mt-3 font-display text-3xl leading-[.95]">
              {shown.title.toUpperCase()}
            </h3>
            <p className="mt-1 text-sm text-white/55">{shown.theme}</p>

            <p className="label mt-4">{info.labels.lineup}</p>
            <ul className="mt-1.5 divide-y divide-white/10 border-y border-white/10 text-sm">
              {shown.lineup.map((act) => (
                <li
                  key={act.dj}
                  className="flex items-center justify-between gap-3 py-1.5"
                >
                  <span
                    className={
                      act.headliner
                        ? "font-display text-lg leading-tight text-acid"
                        : ""
                    }
                  >
                    {act.dj}
                  </span>
                  <span className="shrink-0 text-xs tabular-nums text-white/50">
                    {act.start}–{act.end}
                  </span>
                </li>
              ))}
            </ul>

            <dl className="mt-3 space-y-1 text-sm">
              <div className="flex justify-between gap-3">
                <dt className="text-white/50">{info.labels.doors}</dt>
                <dd>{info.common.doors}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="shrink-0 text-white/50">{info.labels.ticket}</dt>
                <dd className="text-right">{shown.ticket}</dd>
              </div>
            </dl>

            {extra && extra.promos.length > 0 && (
              <div className="mt-3">
                <p className="label">{info.labels.promos}</p>
                <ul className="mt-1.5 space-y-1.5 text-sm">
                  {extra.promos.map((promo) => (
                    <li
                      key={promo.title}
                      className="flex items-center justify-between gap-2"
                    >
                      <span className="text-white/70">{promo.title}</span>
                      {promo.code && (
                        <span className="label shrink-0 border border-acid/60 px-1.5 py-0.5 !text-acid">
                          {promo.code}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-auto pt-4">
              <p
                className={`label mb-2 ${availability.urgent ? "!text-red-400" : ""}`}
              >
                {availability.text}
              </p>
              <div className="flex gap-2">
                {over ? (
                  <div className="flex flex-1 [&>*]:flex-1 [&>*]:justify-center [&>span]:border [&>span]:border-white/10 [&>span]:py-3 [&>span]:text-center">
                    <PhotoAccess event={shown} primary />
                  </div>
                ) : (
                  <Link
                    href={`/book?event=${event.id}`}
                    className="btn btn-acid flex-1 justify-center"
                  >
                    {t.nights.book}
                  </Link>
                )}
                <button
                  onClick={download}
                  aria-label={t.posters.download}
                  title={t.posters.download}
                  className="btn btn-ghost !px-4"
                >
                  <Download size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
