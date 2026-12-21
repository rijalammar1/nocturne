"use client";
import Link from "next/link";
import type { CSSProperties } from "react";
import BackdropImage from "@/components/ui/BackdropImage";
import Parallax from "@/components/ui/Parallax";
import ScrambleText from "@/components/ui/ScrambleText";
import { HERO_IMAGE } from "@/lib/data/section-images";
import { useI18n } from "@/lib/i18n";
import { HOME } from "@/lib/i18n/home";
import Countdown from "./Countdown";
import SoundVisualizer from "./SoundVisualizer";

const stagger = (i: number) => ({ "--i": i }) as CSSProperties;

export default function Hero() {
  const { locale } = useI18n();
  const h = HOME[locale].hero;

  return (
    <section className="relative overflow-hidden">
      {/* The photo fades out at the top and bottom, so there is no hard edge under the header or above the ticker */}
      <div aria-hidden className="fade-hero absolute inset-0">
        <BackdropImage
          src={HERO_IMAGE.src}
          className="kenburns hero-recolor opacity-80"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, #070707 12%, rgb(7 7 7 / .6) 55%, rgb(7 7 7 / .2)), linear-gradient(to top, #070707 2%, transparent 40%)",
          }}
        />
      </div>

      <Parallax
        className="pointer-events-none absolute -bottom-10 right-0 select-none font-display text-[18vw] leading-none text-transparent"
        style={{ WebkitTextStroke: "1px rgb(255 255 255 / .12)" }}
      >
        NOCTURNE
      </Parallax>

      <div className="relative mx-auto max-w-7xl px-5 pb-20 pt-12 md:px-10 md:pb-28 md:pt-20">
        <p className="rise label !text-acid" style={stagger(0)}>
          {h.eyebrow}
        </p>
        <h1 className="mt-6 font-display leading-[.9]">
          <span className="rise block text-3xl md:text-5xl" style={stagger(1)}>
            {h.welcome}
          </span>
          <span
            className="rise mt-2 block text-6xl text-acid sm:text-8xl md:text-[10rem]"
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

        <div className="rise" style={stagger(7)}>
          <Countdown />
        </div>
      </div>
    </section>
  );
}
