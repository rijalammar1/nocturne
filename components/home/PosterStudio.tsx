"use client";
import { Maximize2 } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import Reveal from "@/components/ui/Reveal";
import { EVENTS } from "@/lib/data";
import { formatDayMonth } from "@/lib/format";
import { useI18n } from "@/lib/i18n";
import { localizeEvent } from "@/lib/i18n/localize";
import { VIEWER } from "@/lib/i18n/viewer";
import { downloadPoster, drawPoster } from "@/lib/poster";
import PosterViewer from "./PosterViewer";

export default function PosterStudio() {
  const { t, locale } = useI18n();
  const [eventId, setEventId] = useState(EVENTS[0].id);
  const [ready, setReady] = useState(false);
  const [viewerSrc, setViewerSrc] = useState<string | null>(null);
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
    const el = canvas.current;
    if (!el) return;
    let alive = true;
    setReady(false);
    void drawPoster(el, event, options).then(() => {
      if (alive) setReady(true);
    });
    return () => {
      alive = false;
    };
  }, [event, options]);

  const openViewer = () => {
    if (canvas.current && ready)
      setViewerSrc(canvas.current.toDataURL("image/png"));
  };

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
        </Reveal>

        <Reveal delay={150}>
          <button
            onClick={openViewer}
            disabled={!ready}
            aria-label={`${VIEWER[locale].open}: ${t.posters.alt(event.title)}`}
            className="group relative block w-full max-w-sm"
          >
            <canvas
              ref={canvas}
              aria-hidden
              className="aspect-[1080/1350] w-full border border-white/10 bg-ink transition group-hover:border-acid"
            />
            <span className="label absolute bottom-3 left-3 flex items-center gap-2 bg-ink/85 px-3 py-2 transition group-hover:!text-acid">
              <Maximize2 size={12} /> {VIEWER[locale].open}
            </span>
          </button>
        </Reveal>
      </div>

      {viewerSrc && (
        <PosterViewer
          src={viewerSrc}
          alt={t.posters.alt(event.title)}
          onClose={() => setViewerSrc(null)}
          onDownload={() => void downloadPoster(event, options)}
        />
      )}
    </section>
  );
}
