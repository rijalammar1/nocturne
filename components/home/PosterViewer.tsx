"use client";
import { Download, X, ZoomIn, ZoomOut } from "lucide-react";
import { useEffect, useState } from "react";
import { useI18n } from "@/lib/i18n";
import { VIEWER } from "@/lib/i18n/viewer";

const MIN_ZOOM = 0.5;
const MAX_ZOOM = 3;
const STEP = 0.25;
const BASE_HEIGHT_VH = 78;

const clamp = (value: number) =>
  Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, Math.round(value * 100) / 100));

const controlClass =
  "grid h-10 shrink-0 place-items-center border border-white/15 transition hover:border-acid hover:text-acid disabled:opacity-30";

interface PosterViewerProps {
  src: string;
  alt: string;
  onClose: () => void;
  onDownload: () => void;
}

/** Full-screen poster viewer with zoom and download. Opened by clicking the poster. */
export default function PosterViewer({
  src,
  alt,
  onClose,
  onDownload,
}: PosterViewerProps) {
  const { t, locale } = useI18n();
  const v = VIEWER[locale];
  const [zoom, setZoom] = useState(1);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "+" || e.key === "=") setZoom((z) => clamp(z + STEP));
      else if (e.key === "-") setZoom((z) => clamp(z - STEP));
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={alt}
      className="fixed inset-0 z-50 flex flex-col bg-ink/95 backdrop-blur"
    >
      <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3 md:px-8">
        <p className="label hidden truncate sm:block">{alt}</p>
        <div className="ml-auto flex items-center gap-2">
          <button
            onClick={() => setZoom((z) => clamp(z - STEP))}
            disabled={zoom <= MIN_ZOOM}
            aria-label={v.zoomOut}
            className={`${controlClass} w-10`}
          >
            <ZoomOut size={16} />
          </button>
          <button
            onClick={() => setZoom(1)}
            aria-label={v.reset}
            className={`${controlClass} min-w-16 px-2 text-sm tabular-nums`}
          >
            {Math.round(zoom * 100)}%
          </button>
          <button
            onClick={() => setZoom((z) => clamp(z + STEP))}
            disabled={zoom >= MAX_ZOOM}
            aria-label={v.zoomIn}
            className={`${controlClass} w-10`}
          >
            <ZoomIn size={16} />
          </button>
          <button onClick={onDownload} className="btn btn-acid !py-2.5">
            <Download size={14} />{" "}
            <span className="hidden sm:inline">{t.posters.download}</span>
          </button>
          <button
            onClick={onClose}
            aria-label={v.close}
            autoFocus
            className={`${controlClass} w-10`}
          >
            <X size={16} />
          </button>
        </div>
      </div>

      {/* m-auto centres the poster when it fits and lets it scroll from the edge when zoomed in */}
      <div onClick={onClose} className="flex flex-1 overflow-auto p-6">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={alt}
          onClick={(e) => e.stopPropagation()}
          draggable={false}
          className="m-auto shrink-0 select-none border border-white/10"
          style={{
            height: `${BASE_HEIGHT_VH * zoom}vh`,
            width: "auto",
            maxWidth: "none",
          }}
        />
      </div>
    </div>
  );
}
