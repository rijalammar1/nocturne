"use client";
import { useMemo, useState } from "react";
import Heading from "@/components/ui/Heading";
import Reveal from "@/components/ui/Reveal";
import { useNow } from "@/hooks/useNow";
import { isPast } from "@/lib/events";
import { useI18n } from "@/lib/i18n";
import { ENDED } from "@/lib/i18n/ended";
import { SPECIALS } from "@/lib/i18n/specials";
import { buildSpecials } from "@/lib/promos";
import PosterSlider from "./PosterSlider";
import PosterViewer from "./PosterViewer";
import SpecialPoster from "./SpecialPoster";
import type { PosterView } from "./SpecialPoster";

export default function Specials() {
  const { locale } = useI18n();
  const s = SPECIALS[locale];
  const now = useNow();
  const ready = now !== null;
  // Promos of nights still to come come first; the rest stay visible after them, marked as ended.
  const specials = useMemo(
    () => buildSpecials(locale, ready ? Date.now() : null),
    [locale, ready],
  );
  const [view, setView] = useState<PosterView | null>(null);

  const download = (v: PosterView) => {
    const link = document.createElement("a");
    link.href = v.src;
    link.download = v.filename;
    link.click();
  };

  if (specials.length === 0) return null;

  return (
    <section
      id="specials"
      className="mx-auto max-w-7xl scroll-mt-20 px-5 py-20 md:px-10"
    >
      <Reveal>
        <p className="label !text-acid">{s.eyebrow}</p>
      </Reveal>
      <Heading
        first={s.title1}
        accent={s.title2}
        className="mt-4 font-display text-5xl md:text-6xl"
      />
      <Reveal delay={150}>
        <p className="mt-4 max-w-lg text-white/55">{s.body}</p>
      </Reveal>

      <div className="mt-10">
        {/* The list is re-ordered once the time is known; a new key restarts the slider from the first poster */}
        <PosterSlider
          key={ready ? "ordered" : "initial"}
          prev={s.prev}
          next={s.next}
          items={specials.map((promo, i) => {
            const over = now !== null && isPast(promo.event, now);
            return {
              key: promo.key,
              node: (
                <div className={`relative ${over ? "opacity-60" : ""}`}>
                  <SpecialPoster promo={promo} index={i} onOpen={setView} />
                  {over && (
                    <span className="label pointer-events-none absolute right-3 top-3 z-10 bg-ink/85 px-2 py-1">
                      {ENDED[locale].ended}
                    </span>
                  )}
                </div>
              ),
            };
          })}
        />
      </div>

      {view && (
        <PosterViewer
          src={view.src}
          alt={view.alt}
          onClose={() => setView(null)}
          onDownload={() => download(view)}
        />
      )}
    </section>
  );
}
