"use client";
import Link from "next/link";
import type { CSSProperties } from "react";
import ScrambleText from "@/components/ui/ScrambleText";
import { useI18n } from "@/lib/i18n";
import { HOME } from "@/lib/i18n/home";
import HeroVisual from "./HeroVisual";
import SoundVisualizer from "./SoundVisualizer";

const stagger = (i: number) => ({ "--i": i }) as CSSProperties;

export default function Hero() {
  const { locale } = useI18n();
  const h = HOME[locale].hero;

  return (
    <section className="relative">
      {/* No photo behind the text: the page backdrop is the atmosphere. Text on the left, one big photo on the right. */}
      <div className="mx-auto grid min-h-[calc(100svh-4.5rem)] max-w-7xl items-center gap-12 px-5 py-14 md:px-10 lg:grid-cols-[1.4fr_1fr] lg:gap-10">
        <div>
          <p className="rise label !text-acid" style={stagger(0)}>
            {h.eyebrow}
          </p>
          <h1 className="mt-6 font-display leading-[.9]">
            <span
              className="rise block text-3xl md:text-5xl"
              style={stagger(1)}
            >
              {h.welcome}
            </span>
            <span
              className="rise mt-2 block text-6xl text-acid sm:text-8xl lg:text-[8rem] xl:text-[10rem]"
              style={stagger(2)}
            >
              <ScrambleText text={h.name} />
            </span>
          </h1>
          <p
            className="rise mt-8 max-w-lg text-lg text-white/70"
            style={stagger(3)}
          >
            {h.body}
          </p>

          <ul className="rise mt-6 flex flex-wrap gap-2" style={stagger(4)}>
            {h.tags.map((tag) => (
              <li
                key={tag}
                className="label border border-white/25 bg-ink/40 px-3 py-1.5"
              >
                {tag}
              </li>
            ))}
          </ul>

          <div className="rise mt-8 flex flex-wrap gap-3" style={stagger(5)}>
            <Link href="/book" className="btn btn-acid">
              {h.reserve}
            </Link>
            <Link href="/venue" className="btn btn-ghost">
              {h.explore}
            </Link>
          </div>

          <div className="rise mt-6" style={stagger(6)}>
            <SoundVisualizer />
          </div>
        </div>

        <HeroVisual />
      </div>
    </section>
  );
}
