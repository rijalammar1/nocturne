"use client";
import { Camera, Lock } from "lucide-react";
import type { CSSProperties } from "react";
import BackdropImage from "@/components/ui/BackdropImage";
import Heading from "@/components/ui/Heading";
import PhotoAccess from "@/components/ui/PhotoAccess";
import PhotoCredit from "@/components/ui/PhotoCredit";
import Reveal from "@/components/ui/Reveal";
import { useNow } from "@/hooks/useNow";
import { EVENTS } from "@/lib/data";
import { hasPhotos } from "@/lib/events";
import { formatDayMonth } from "@/lib/format";
import { useI18n } from "@/lib/i18n";
import { localizeEvent } from "@/lib/i18n/localize";
import { PHOTOS } from "@/lib/i18n/photos";
import type { NightEvent } from "@/lib/types";
import PosterSlider from "./PosterSlider";

const SLIDER_LABELS = {
  en: { prev: "Previous", next: "Next" },
  id: { prev: "Sebelumnya", next: "Berikutnya" },
} as const;

/** One event's photo album. Uses event.cover when there is one, otherwise a generated cover. */
function AlbumCard({ event, index }: { event: NightEvent; index: number }) {
  const { t, locale } = useI18n();
  const text = PHOTOS[locale];
  const now = useNow();
  const ready = now !== null && hasPhotos(event, now);
  const shown = localizeEvent(event, t);
  const { day, month } = formatDayMonth(event.date, locale);

  return (
    <article className="card-surface group flex h-full flex-col">
      <div className="relative aspect-[16/10] overflow-hidden bg-steel">
        {event.cover ? (
          <BackdropImage
            src={event.cover}
            className={`photo-grade transition duration-700 group-hover:scale-105 ${ready ? "" : "opacity-50 grayscale"}`}
          />
        ) : (
          <>
            <div
              aria-hidden
              className="cover-generated absolute inset-0 transition duration-700 group-hover:scale-105"
              style={{ "--i": index } as CSSProperties}
            />
            <span
              aria-hidden
              className="ghost-num absolute -bottom-8 right-2 select-none font-display text-[9rem] leading-none"
            >
              {day}
            </span>
            <Camera
              aria-hidden
              size={26}
              className="absolute bottom-4 left-4 text-white/25"
            />
          </>
        )}

        <p className="absolute left-4 top-3 flex items-baseline gap-2">
          <span className="font-display text-5xl leading-none text-acid">
            {day}
          </span>
          <span className="label">{month}</span>
        </p>
        {!ready && (
          <span className="absolute right-3 top-3 grid h-8 w-8 place-items-center border border-white/25 bg-ink/70">
            <Lock size={13} aria-hidden />
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-4 p-5">
        <div>
          <h3 className="font-display text-2xl leading-tight">
            {shown.title.toUpperCase()}
          </h3>
          <p className="mt-1 text-sm text-white/50">{shown.theme}</p>
        </div>
        <div className="mt-auto flex flex-wrap items-end justify-between gap-3">
          <PhotoCredit event={shown} />
          {ready ? (
            <PhotoAccess event={shown} primary />
          ) : (
            <span className="label">{text.soon}</span>
          )}
        </div>
      </div>
    </article>
  );
}

export default function EventPhotos() {
  const { locale } = useI18n();
  const text = PHOTOS[locale];

  return (
    <section
      id="photos"
      className="mx-auto max-w-7xl scroll-mt-20 px-5 py-20 md:px-10"
    >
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

      <div className="mt-10">
        <PosterSlider
          prev={SLIDER_LABELS[locale].prev}
          next={SLIDER_LABELS[locale].next}
          items={EVENTS.map((event, i) => ({
            key: event.id,
            node: <AlbumCard event={event} index={i} />,
          }))}
        />
      </div>
    </section>
  );
}
