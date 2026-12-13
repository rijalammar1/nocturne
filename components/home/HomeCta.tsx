"use client";
import Link from "next/link";
import BackdropImage from "@/components/ui/BackdropImage";
import Heading from "@/components/ui/Heading";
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
        className="kenburns photo-grade opacity-80"
      />
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, rgb(7 7 7 / .35), #070707 85%)",
        }}
      />

      <div className="relative">
        <Heading
          first={c.title1}
          accent={c.title2}
          className="font-display text-5xl md:text-8xl"
        />
        <Link href="/book" className="btn btn-acid mt-8">
          {c.button}
        </Link>
      </div>
    </section>
  );
}
