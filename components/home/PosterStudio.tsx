"use client";
import { Download } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import Reveal from "@/components/ui/Reveal";
import { EVENTS } from "@/lib/data";
import { formatDayMonth } from "@/lib/format";
import { useI18n } from "@/lib/i18n";
import { localizeEvent } from "@/lib/i18n/localize";
import { downloadPoster, drawPoster } from "@/lib/poster";

export default function PosterStudio() {
  const { t, locale } = useI18n();
  const [eventId, setEventId] = useState(EVENTS[0].id);
  const canvas = useRef<HTMLCanvasElement>(null);

  const event = useMemo(
    () => localizeEvent(EVENTS.find((e) => e.id === eventId) ?? EVENTS[0], t),
    [eventId, t],
  );
  const options = useMemo(
    () => ({ locale, doors: t.intro.doors, headliner: t.common.headliner }),
    [locale, t],
  );

  useEffect(() => {
    if (canvas.current) void drawPoster(canvas.current, event, options);
  }, [event, options]);

  return (
    <section
      id="posters"
      className="scroll-mt-20 border-t border-white/10 px-5 py-20 md:px-10"
    >
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[1fr_auto]">
        <Reveal>
          <h2 className="font-display text-5xl md:text-6xl">
            {t.posters.title1}
            <span className="text-acid">{t.posters.title2}</span>
          </h2>
          <p className="mt-4 max-w-md text-white/55">{t.posters.body}</p>

          <div
            role="tablist"
            aria-label={t.posters.tabs}
            className="mt-8 grid max-w-md gap-px border border-white/10 bg-white/10"
          >
            {EVENTS.map((e) => {
              const { day, month } = formatDayMonth(e.date, locale);
              const selected = e.id === eventId;
              return (
                <button
                  key={e.id}
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setEventId(e.id)}
                  className={`flex items-baseline gap-3 px-4 py-3 text-left transition ${selected ? "bg-steel text-acid" : "bg-ink hover:text-acid"}`}
                >
                  <span className="font-display text-2xl">{day}</span>
                  <span className="label">{month}</span>
                  <span className="font-display text-xl">
                    {e.title.toUpperCase()}
                  </span>
                </button>
              );
            })}
          </div>

          <button
            onClick={() => void downloadPoster(event, options)}
            className="btn btn-acid mt-6"
          >
            <Download size={14} /> {t.posters.download}
          </button>
        </Reveal>

        <Reveal delay={150}>
          <canvas
            ref={canvas}
            aria-label={t.posters.alt(event.title)}
            className="aspect-[1080/1350] w-full max-w-sm border border-white/10 bg-ink"
          />
        </Reveal>
      </div>
    </section>
  );
}
