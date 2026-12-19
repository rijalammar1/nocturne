"use client";
import { Lock } from "lucide-react";
import BackdropImage from "@/components/ui/BackdropImage";
import Heading from "@/components/ui/Heading";
import PhotoAccess from "@/components/ui/PhotoAccess";
import PhotoCredit from "@/components/ui/PhotoCredit";
import Reveal from "@/components/ui/Reveal";
import { useNow } from "@/hooks/useNow";
import { EVENTS } from "@/lib/data";
import { EVENT_PHOTOS } from "@/lib/data/poster-photos";
import { hasPhotos } from "@/lib/events";
import { formatDayMonth } from "@/lib/format";
import { useI18n } from "@/lib/i18n";
import { PHOTOS } from "@/lib/i18n/photos";
import type { NightEvent } from "@/lib/types";

interface TileProps {
  event: NightEvent;
  index: number;
  big: boolean;
}

/** One event as a photo tile. Events that are not over yet are greyed out and locked. */
function Tile({ event, index, big }: TileProps) {
  const { locale } = useI18n();
  const text = PHOTOS[locale];
  const now = useNow();
  const ready = now !== null && hasPhotos(event, now);
  const photo = EVENT_PHOTOS[event.id]?.src;
  const { day, month } = formatDayMonth(event.date, locale);

  return (
    <Reveal
      delay={index * 80}
      className={`h-full ${big ? "sm:col-span-2 md:col-span-2 md:row-span-2" : ""}`}
    >
      <article
        className={`group relative flex h-full flex-col justify-between overflow-hidden border border-white/10 bg-steel p-5 ${
          big ? "min-h-[22rem] md:min-h-[32rem]" : "min-h-64"
        }`}
      >
        {photo && (
          <div
            aria-hidden
            className={`absolute inset-0 ${ready ? "" : "grayscale"}`}
          >
            <BackdropImage
              src={photo}
              className={`photo-grade transition duration-700 group-hover:scale-105 ${ready ? "opacity-80" : "opacity-40"}`}
            />
          </div>
        )}
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, #070707 6%, rgb(7 7 7 / .35) 55%, rgb(7 7 7 / .55))",
          }}
        />

        <div className="relative flex items-start justify-between gap-3">
          <p className="flex items-baseline gap-2">
            <span
              className={`font-display leading-none text-acid ${big ? "text-7xl" : "text-5xl"}`}
            >
              {day}
            </span>
            <span className="label">{month}</span>
          </p>
          {!ready && (
            <span className="grid h-9 w-9 place-items-center border border-white/25 bg-ink/70">
              <Lock size={14} aria-hidden />
            </span>
          )}
        </div>

        <div className="relative">
          <h3
            className={`font-display leading-[.95] ${big ? "text-5xl" : "text-3xl"}`}
          >
            {event.title.toUpperCase()}
          </h3>
          <div className="mt-4 flex flex-wrap items-end justify-between gap-3">
            <PhotoCredit event={event} />
            {ready ? (
              <PhotoAccess event={event} primary />
            ) : (
              <span className="label">{text.soon}</span>
            )}
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export default function EventPhotos() {
  const { locale } = useI18n();
  const text = PHOTOS[locale];

  return (
    <section
      id="photos"
      className="scroll-mt-20 border-t border-white/10 px-5 py-20 md:px-10"
    >
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <p className="label !text-acid">{text.eyebrow}</p>
        </Reveal>
        <Heading
          first={text.title1}
          accent={text.title2}
          className="mt-4 font-display text-5xl md:text-6xl"
        />
        <Reveal delay={150}>
          <p className="mt-4 max-w-lg text-white/55">{text.body}</p>
        </Reveal>

        <div className="mt-10 grid gap-3 sm:grid-cols-2 md:grid-cols-4 md:grid-rows-2">
          {EVENTS.map((event, i) => (
            <Tile key={event.id} event={event} index={i} big={i === 0} />
          ))}
        </div>
      </div>
    </section>
  );
}
