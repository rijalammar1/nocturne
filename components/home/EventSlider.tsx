"use client";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import Reveal from "@/components/ui/Reveal";
import { useI18n } from "@/lib/i18n";
import { CARD } from "@/lib/i18n/event-card";
import type { NightEvent } from "@/lib/types";
import EventCard from "./EventCard";

const GAP = 20;

const arrowClass =
  "grid h-10 w-10 place-items-center border border-white/15 transition hover:border-acid hover:text-acid disabled:opacity-30";

/** Horizontal slider of event cards: native scroll-snap, swipe on touch, arrows on desktop. */
export default function EventSlider({ events }: { events: NightEvent[] }) {
  const { locale } = useI18n();
  const c = CARD[locale];
  const track = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);
  const [atEnd, setAtEnd] = useState(false);
  // With a single card there is nothing to slide: centre it and drop the controls.
  const multiple = events.length > 1;

  const stepWidth = () => {
    const slide = track.current?.querySelector("li");
    return slide ? slide.getBoundingClientRect().width + GAP : 0;
  };

  const sync = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const end = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
    const step = stepWidth();
    setAtEnd(end);
    setIndex(
      end ? events.length - 1 : step ? Math.round(el.scrollLeft / step) : 0,
    );
  }, [events.length]);

  useEffect(() => {
    sync();
    window.addEventListener("resize", sync);
    return () => window.removeEventListener("resize", sync);
  }, [sync]);

  // The list can be re-ordered once the page knows the time (upcoming nights first): always start from the first card.
  const firstId = events[0]?.id;
  useEffect(() => {
    track.current?.scrollTo({ left: 0, behavior: "auto" });
  }, [firstId]);

  const go = (delta: number) =>
    track.current?.scrollBy({ left: delta * stepWidth(), behavior: "smooth" });
  const goTo = (i: number) =>
    track.current?.scrollTo({ left: i * stepWidth(), behavior: "smooth" });

  return (
    <div>
      <ul
        ref={track}
        onScroll={sync}
        className={`no-scrollbar -mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-5 px-5 py-4 [overflow-anchor:none] md:-mx-10 md:scroll-px-10 md:px-10 ${multiple ? "" : "justify-center"}`}
      >
        {events.map((event, i) => (
          <li
            key={event.id}
            className="w-[min(86vw,380px)] shrink-0 snap-start"
          >
            <Reveal delay={i * 80} className="h-full">
              <EventCard event={event} />
            </Reveal>
          </li>
        ))}
      </ul>

      {multiple && (
        <div className="mt-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <span className="font-display text-2xl tabular-nums">
              {String(index + 1).padStart(2, "0")}
              <span className="text-white/35">
                {" "}
                / {String(events.length).padStart(2, "0")}
              </span>
            </span>
            <div className="flex gap-1.5">
              {events.map((event, i) => (
                <button
                  key={event.id}
                  onClick={() => goTo(i)}
                  aria-label={`${i + 1} / ${events.length}`}
                  aria-current={i === index}
                  className={`h-1.5 transition-all ${i === index ? "w-8 bg-acid" : "w-3 bg-white/20 hover:bg-white/40"}`}
                />
              ))}
            </div>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => go(-1)}
              disabled={index === 0}
              aria-label={c.prev}
              className={arrowClass}
            >
              <ChevronLeft size={16} />
            </button>
            <button
              onClick={() => go(1)}
              disabled={atEnd}
              aria-label={c.next}
              className={arrowClass}
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
