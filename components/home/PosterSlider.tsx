"use client";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

const GAP = 20;

const arrow =
  "absolute top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center border border-white/25 bg-ink/90 backdrop-blur transition hover:border-acid hover:text-acid disabled:pointer-events-none disabled:opacity-0";

interface PosterSliderProps {
  items: { key: string; node: ReactNode }[];
  prev: string;
  next: string;
}

/** Row of posters with scroll-snap, swipe on touch and arrow buttons on the sides. */
export default function PosterSlider({ items, prev, next }: PosterSliderProps) {
  const track = useRef<HTMLUListElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const sync = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setAtStart(el.scrollLeft <= 4);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    sync();
    window.addEventListener("resize", sync);
    return () => window.removeEventListener("resize", sync);
  }, [sync]);

  const go = (direction: number) => {
    const slide = track.current?.querySelector("li");
    const step = slide ? slide.getBoundingClientRect().width + GAP : 0;
    track.current?.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  return (
    <div className="relative">
      <ul
        ref={track}
        onScroll={sync}
        className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto -my-4 py-4"
      >
        {items.map(({ key, node }) => (
          <li key={key} className="w-[min(78vw,340px)] shrink-0 snap-start">
            {node}
          </li>
        ))}
      </ul>
      <button
        onClick={() => go(-1)}
        disabled={atStart}
        aria-label={prev}
        className={`${arrow} left-2`}
      >
        <ChevronLeft size={18} />
      </button>
      <button
        onClick={() => go(1)}
        disabled={atEnd}
        aria-label={next}
        className={`${arrow} right-2`}
      >
        <ChevronRight size={18} />
      </button>
    </div>
  );
}
