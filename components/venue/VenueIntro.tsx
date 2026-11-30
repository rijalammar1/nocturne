"use client";
import { useI18n } from "@/lib/i18n";

export default function VenueIntro() {
  const { t } = useI18n();
  return (
    <section className="mx-auto max-w-7xl px-5 pb-10 pt-14 md:px-10 md:pt-20">
      <p className="label !text-acid">{t.venue.eyebrow}</p>
      <h1 className="mt-4 font-display text-7xl leading-[.9] md:text-9xl">
        {t.venue.title1}
        <span className="text-acid">{t.venue.title2}</span>
      </h1>
      <p className="mt-6 max-w-lg text-lg text-white/55">{t.venue.body}</p>
    </section>
  );
}
