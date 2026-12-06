"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { FLYERS } from "@/lib/data/flyers";
import { useI18n } from "@/lib/i18n";
import { drawPoster } from "@/lib/poster";
import type { NightEvent } from "@/lib/types";

interface EventFlyerProps {
  /** Pass a memoised (already localised) event so the flyer is not redrawn on every render. */
  event: NightEvent;
  alt: string;
}

const FRAME = "aspect-[4/5] w-full border border-white/10 bg-ink";

/** Real flyer image when one is registered, otherwise the flyer generated from the lineup. */
export default function EventFlyer({ event, alt }: EventFlyerProps) {
  const { t, locale } = useI18n();
  const canvas = useRef<HTMLCanvasElement>(null);
  const [failedFor, setFailedFor] = useState<string | null>(null);

  const url = FLYERS[event.id];
  const showImage = !!url && failedFor !== event.id;
  const options = useMemo(
    () => ({ locale, doors: t.intro.doors, headliner: t.common.headliner }),
    [locale, t],
  );

  useEffect(() => {
    if (showImage || !canvas.current) return;
    void drawPoster(canvas.current, event, options);
  }, [showImage, event, options]);

  if (showImage) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={url}
        alt={alt}
        onError={() => setFailedFor(event.id)}
        className={`${FRAME} object-cover`}
      />
    );
  }

  return <canvas ref={canvas} role="img" aria-label={alt} className={FRAME} />;
}
