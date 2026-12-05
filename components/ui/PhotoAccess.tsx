"use client";
import { ExternalLink } from "lucide-react";
import { useNow } from "@/hooks/useNow";
import { hasPhotos } from "@/lib/events";
import { useI18n } from "@/lib/i18n";
import { PHOTOS } from "@/lib/i18n/photos";
import type { NightEvent } from "@/lib/types";

interface PhotoAccessProps {
  event: NightEvent;
  primary?: boolean;
}

/** Google Drive link once the event is over, otherwise a note that photos are coming. */
export default function PhotoAccess({
  event,
  primary = false,
}: PhotoAccessProps) {
  const { locale } = useI18n();
  const text = PHOTOS[locale];
  const now = useNow();
  const ready = now !== null && hasPhotos(event, now);

  if (!ready) return <span className="label">{text.soon}</span>;

  return (
    <a
      href={event.photosUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn !py-2.5 ${primary ? "btn-acid" : "btn-ghost"}`}
    >
      {text.view} <ExternalLink size={14} />
    </a>
  );
}
