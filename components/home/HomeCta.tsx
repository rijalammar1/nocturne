"use client";
import Link from "next/link";
import BackdropImage from "@/components/ui/BackdropImage";
import { CTA_IMAGE } from "@/lib/data/section-images";
import { useI18n } from "@/lib/i18n";
import { HOME } from "@/lib/i18n/home";

export default function HomeCta() {
  const { locale } = useI18n();
  const c = HOME[locale].cta;

  return (
    <section className="relative overflow-hidden border-t border-white/10 px-5 py-28 text-center md:px-10 md:py-44">
      <BackdropImage
        src={CTA_IMAGE.src}
        className="kenburns duotone-img opacity-70"
      />
      <span aria-hidden className="duotone-tint absolute inset-0" />
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, rgb(7 7 7 / .35), #070707 85%)",
        }}
      />

      <div className="relative">
        <h2 className="font-display text-5xl md:text-8xl">
          {c.title1}
          <span className="text-acid">{c.title2}</span>
        </h2>
        <Link href="/book" className="btn btn-acid mt-8">
          {c.button}
        </Link>
      </div>
    </section>
  );
}
