"use client";
import Link from "next/link";
import type { CSSProperties } from "react";
import Parallax from "@/components/ui/Parallax";
import { EVENTS, TABLES } from "@/lib/data";
import { useI18n } from "@/lib/i18n";
import Countdown from "./Countdown";
import SoundVisualizer from "./SoundVisualizer";

const stagger = (i: number) => ({ "--i": i }) as CSSProperties;

export default function Hero() {
  const { t } = useI18n();
  const stats: [value: string, label: string][] = [
    [String(EVENTS.length), t.hero.nightsOnSale],
    [String(TABLES.length), t.hero.tablesToBook],
    ["3D", t.hero.venuePreview],
  ];

  return (
    <section className="relative overflow-hidden border-b border-white/10">
      <Parallax
        className="pointer-events-none absolute -bottom-10 -right-6 select-none font-display text-[22vw] leading-none text-transparent"
        style={{ WebkitTextStroke: "1px rgb(255 255 255 / .07)" }}
      >
        NOCTURNE
      </Parallax>

      <div className="relative mx-auto max-w-7xl px-5 pb-20 pt-20 md:px-10 md:pb-28 md:pt-32">
        <p className="rise label !text-acid" style={stagger(0)}>
          {t.hero.eyebrow}
        </p>
        <h1 className="mt-6 font-display text-7xl leading-[.9] md:text-[9rem]">
          <span className="rise block" style={stagger(1)}>
            {t.hero.line1}
          </span>
          <span className="rise block text-acid" style={stagger(2)}>
            {t.hero.line2}
          </span>
        </h1>
        <p
          className="rise mt-8 max-w-lg text-lg text-white/55"
          style={stagger(3)}
        >
          {t.hero.body}
        </p>
        <div className="rise mt-10 flex flex-wrap gap-3" style={stagger(4)}>
          <Link href="/book" className="btn btn-acid">
            {t.hero.reserve}
          </Link>
          <Link href="/venue" className="btn btn-ghost">
            {t.hero.explore}
          </Link>
        </div>

        <div className="rise mt-6" style={stagger(5)}>
          <SoundVisualizer />
        </div>

        <div className="rise" style={stagger(6)}>
          <Countdown />
        </div>

        <dl
          className="rise mt-14 grid max-w-xl grid-cols-3 border-t border-white/10 pt-6"
          style={stagger(7)}
        >
          {stats.map(([value, label]) => (
            <div key={label}>
              <dd className="font-display text-4xl text-acid">{value}</dd>
              <dt className="label mt-1">{label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
