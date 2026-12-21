"use client";
import { Maximize2 } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { PROMO_POSTERS } from "@/lib/data/promo-posters";
import { useI18n } from "@/lib/i18n";
import { SPECIALS } from "@/lib/i18n/specials";
import { drawPromoPoster } from "@/lib/promo-poster";
import type { SpecialPromo } from "@/lib/promos";

export interface PosterView {
  src: string;
  alt: string;
  filename: string;
}

interface SpecialPosterProps {
  promo: SpecialPromo;
  index: number;
  onOpen: (view: PosterView) => void;
}

/** One promo card: the poster (registered image or generated) with a caption strip underneath. */
export default function SpecialPoster({
  promo,
  index,
  onOpen,
}: SpecialPosterProps) {
  const { locale } = useI18n();
  const s = SPECIALS[locale];
  const canvas = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  const url = PROMO_POSTERS[promo.key];
  const showImage = !!url && !failed;
  const alt = `${promo.title} · ${promo.event.title}`;
  const options = useMemo(
    () => ({ locale, codeLabel: s.codeLabel, bookLabel: s.bookLabel }),
    [locale, s],
  );

  useEffect(() => {
    const el = canvas.current;
    if (showImage || !el) return;
    let alive = true;
    setReady(false);
    void drawPromoPoster(el, promo, index, options).then(() => {
      if (alive) setReady(true);
    });
    return () => {
      alive = false;
    };
  }, [showImage, promo, index, options]);

  const open = () => {
    if (showImage) {
      onOpen({ src: url, alt, filename: url.split("/").pop() ?? "poster.jpg" });
    } else if (canvas.current && ready) {
      onOpen({
        src: canvas.current.toDataURL("image/png"),
        alt,
        filename: `nocturne-${promo.code ?? promo.key.replace(":", "-")}.png`,
      });
    }
  };

  return (
    <button
      onClick={open}
      disabled={!showImage && !ready}
      aria-label={`${s.open}: ${alt}`}
      className="card-surface group block w-full text-left"
    >
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-ink">
        {showImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={url}
            alt=""
            onError={() => setFailed(true)}
            className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
          />
        ) : (
          <canvas
            ref={canvas}
            aria-hidden
            className="h-full w-full transition duration-700 group-hover:scale-[1.04]"
          />
        )}
      </div>
      <div className="flex items-center justify-between gap-3 border-t border-white/10 px-4 py-3">
        <span className="min-w-0">
          <span className="label block truncate">{promo.event.title}</span>
          <span className="block truncate font-display text-lg">
            {promo.title.toUpperCase()}
          </span>
        </span>
        {promo.code ? (
          <span className="label shrink-0 border border-acid/60 px-1.5 py-0.5 !text-acid">
            {promo.code}
          </span>
        ) : (
          <Maximize2
            size={14}
            className="shrink-0 text-white/50 transition group-hover:text-acid"
          />
        )}
      </div>
    </button>
  );
}
