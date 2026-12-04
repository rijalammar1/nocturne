"use client";
import Reveal from "@/components/ui/Reveal";
import { TABLES } from "@/lib/data";
import { useI18n } from "@/lib/i18n";
import { HOME } from "@/lib/i18n/home";
import { ZONES } from "@/lib/zones";

export default function Stats() {
  const { locale } = useI18n();
  const labels = HOME[locale].stats;
  const values = [String(ZONES.length), String(TABLES.length), "600", "6h"];

  return (
    <section className="border-y border-white/10">
      <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-px bg-white/10 md:grid-cols-4">
        {values.map((value, i) => (
          <Reveal
            key={labels[i]}
            delay={i * 100}
            className="bg-ink p-6 md:p-10"
          >
            <dd className="font-display text-5xl text-acid md:text-7xl">
              {value}
            </dd>
            <dt className="label mt-2">{labels[i]}</dt>
          </Reveal>
        ))}
      </dl>
    </section>
  );
}
