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

const FRAME = "aspect-[4/5] w-full border border-white/10 bg-ink";

/** One promo poster: the registered image, or a poster generated from the promo text. */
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
      className="group relative block w-full text-left"
    >
      {showImage ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={url}
          alt=""
          onError={() => setFailed(true)}
          className={`${FRAME} object-cover transition group-hover:border-acid`}
        />
      ) : (
        <canvas
          ref={canvas}
          aria-hidden
          className={`${FRAME} transition group-hover:border-acid`}
        />
      )}
      <span className="label absolute bottom-3 left-3 flex items-center gap-2 bg-ink/85 px-3 py-2 transition group-hover:!text-acid">
        <Maximize2 size={12} /> {s.open}
      </span>
    </button>
  );
}
