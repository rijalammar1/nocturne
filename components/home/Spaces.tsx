"use client";
import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import { TABLES } from "@/lib/data";
import { formatCurrency } from "@/lib/format";
import { useI18n } from "@/lib/i18n";
import { HOME } from "@/lib/i18n/home";
import { ZONES, zoneStats } from "@/lib/zones";

export default function Spaces() {
  const { t, locale } = useI18n();
  const s = HOME[locale].spaces;

  return (
    <section className="mx-auto max-w-7xl px-5 py-20 md:px-10">
      <Reveal>
        <p className="label !text-acid">{s.eyebrow}</p>
        <h2 className="mt-4 font-display text-5xl md:text-6xl">
          {s.title1}
          <span className="text-acid">{s.title2}</span>
        </h2>
        <p className="mt-4 max-w-lg text-white/55">{s.body}</p>
      </Reveal>

      <ul className="mt-10 grid gap-px border border-white/10 bg-white/10 md:grid-cols-2 lg:grid-cols-4">
        {ZONES.map((zone, i) => {
          const text = t.zones[zone.id];
          return (
            <li key={zone.id} className="bg-ink">
              <Reveal delay={i * 100} className="h-full">
                <Link
                  href="/venue"
                  className="group flex h-full min-h-72 flex-col justify-between p-6 transition hover:bg-steel"
                >
                  <span className="font-display text-3xl text-acid">
                    0{i + 1}
                  </span>
                  <span>
                    <span className="block font-display text-4xl transition group-hover:text-acid">
                      {text.name.toUpperCase()}
                    </span>
                    <span className="mt-2 block text-sm text-white/55">
                      {text.tagline}
                    </span>
                    <span className="label mt-4 block">
                      {t.common.from}{" "}
                      {formatCurrency(zoneStats(zone.id, TABLES).fromSpend)}
                    </span>
                  </span>
                </Link>
              </Reveal>
            </li>
          );
        })}
      </ul>

      <Link href="/venue" className="btn btn-ghost mt-8">
        {s.explore}
      </Link>
    </section>
  );
}
