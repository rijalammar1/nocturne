"use client";
import { useI18n } from "@/lib/i18n";
import { PHOTOS } from "@/lib/i18n/photos";
import type { NightEvent } from "@/lib/types";

/** Photographer name for an event; links to Instagram when a handle is set. */
export default function PhotoCredit({ event }: { event: NightEvent }) {
  const { locale } = useI18n();
  const { name, instagram } = event.photographer;

  return (
    <span className="block text-sm text-white/70">
      <span className="label block">{PHOTOS[locale].photographer}</span>
      {instagram ? (
        <a
          href={`https://instagram.com/${instagram}`}
          target="_blank"
          rel="noopener noreferrer"
          className="transition hover:text-acid"
        >
          {name}
        </a>
      ) : (
        name
      )}
    </span>
  );
}
