"use client";
import Link from "next/link";
import { useI18n } from "@/lib/i18n";
import { HOME } from "@/lib/i18n/home";

export default function HomeCta() {
  const { locale } = useI18n();
  const c = HOME[locale].cta;

  return (
    <section className="border-t border-white/10 px-5 py-24 text-center md:px-10">
      <h2 className="font-display text-5xl md:text-8xl">
        {c.title1}
        <span className="text-acid">{c.title2}</span>
      </h2>
      <Link href="/book" className="btn btn-acid mt-8">
        {c.button}
      </Link>
    </section>
  );
}
