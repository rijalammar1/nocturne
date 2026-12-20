"use client";
import Link from "next/link";
import Heading from "@/components/ui/Heading";
import { useI18n } from "@/lib/i18n";
import { HOME } from "@/lib/i18n/home";

export default function HomeCta() {
  const { locale } = useI18n();
  const c = HOME[locale].cta;

  return (
    <section className="px-5 py-28 text-center md:px-10 md:py-44">
      <Heading
        first={c.title1}
        accent={c.title2}
        className="font-display text-5xl md:text-8xl"
      />
      <Link href="/book" className="btn btn-acid mt-8">
        {c.button}
      </Link>
    </section>
  );
}
