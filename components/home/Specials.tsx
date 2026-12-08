"use client";
import { useMemo, useState } from "react";
import Reveal from "@/components/ui/Reveal";
import { useI18n } from "@/lib/i18n";
import { SPECIALS } from "@/lib/i18n/specials";
import { buildSpecials } from "@/lib/promos";
import PosterSlider from "./PosterSlider";
import PosterViewer from "./PosterViewer";
import SpecialPoster from "./SpecialPoster";
import type { PosterView } from "./SpecialPoster";

export default function Specials() {
  const { locale } = useI18n();
  const s = SPECIALS[locale];
  const specials = useMemo(() => buildSpecials(locale), [locale]);
  const [view, setView] = useState<PosterView | null>(null);

  const download = (v: PosterView) => {
    const link = document.createElement("a");
    link.href = v.src;
    link.download = v.filename;
    link.click();
  };

  return (
    <section
      id="specials"
      className="mx-auto max-w-7xl scroll-mt-20 px-5 py-20 md:px-10"
    >
      <Reveal>
        <p className="label !text-acid">{s.eyebrow}</p>
        <h2 className="mt-4 font-display text-5xl md:text-6xl">
          {s.title1}
          <span className="text-acid">{s.title2}</span>
        </h2>
        <p className="mt-4 max-w-lg text-white/55">{s.body}</p>
      </Reveal>

      <div className="mt-10">
        <PosterSlider
          prev={s.prev}
          next={s.next}
          items={specials.map((promo, i) => ({
            key: promo.key,
            node: <SpecialPoster promo={promo} index={i} onOpen={setView} />,
          }))}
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
