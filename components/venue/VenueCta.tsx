"use client";
import Link from "next/link";
import { useI18n } from "@/lib/i18n";

export default function VenueCta() {
  const { t } = useI18n();
  return (
    <section className="border-t border-white/10 px-5 py-24 text-center md:px-10">
      <h2 className="font-display text-5xl md:text-7xl">
        {t.venue.ctaTitle1}
        <span className="text-acid">{t.venue.ctaTitle2}</span>
      </h2>
      <Link href="/book" className="btn btn-acid mt-8">
        {t.venue.ctaButton}
      </Link>
    </section>
  );
}
