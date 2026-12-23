"use client";
import { Armchair, Layers, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import BackdropImage from "@/components/ui/BackdropImage";
import CountUp from "@/components/ui/CountUp";
import Heading from "@/components/ui/Heading";
import Reveal from "@/components/ui/Reveal";
import { TABLES } from "@/lib/data";
import { ZONE_IMAGES } from "@/lib/data/zone-images";
import { useI18n } from "@/lib/i18n";
import { HOME } from "@/lib/i18n/home";
import { VISIT } from "@/lib/i18n/visit";
import { ZONES } from "@/lib/zones";

const FADE = "linear-gradient(to bottom, #000 60%, transparent 100%)";
const ICONS: LucideIcon[] = [Layers, Armchair, Users];

export default function VenueHero() {
  const { t, locale } = useI18n();
  const labels = HOME[locale].stats; // zones, tables to book, guest capacity, ...
  const values = [ZONES.length, TABLES.length, 600];

  return (
    <section className="relative overflow-hidden">
      {/* The photo fades out at the bottom so it melts into the page background */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{ maskImage: FADE, WebkitMaskImage: FADE }}
      >
        <BackdropImage
          src={ZONE_IMAGES.Floor.src}
          className="kenburns photo-grade opacity-45"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, #070707 6%, rgb(7 7 7 / .5) 60%, rgb(7 7 7 / .15))",
          }}
        />
      </div>

      {/* items-stretch: the stat column is exactly as tall as the text block, so top and bottom edges line up */}
      <div className="relative mx-auto grid max-w-7xl gap-10 px-5 pb-14 pt-14 md:px-10 md:pb-20 md:pt-20 lg:grid-cols-[1.25fr_1fr] lg:items-stretch">
        <div>
          <Reveal>
            <p className="label !text-acid">{t.venue.eyebrow}</p>
          </Reveal>
          <Heading
            first={t.venue.title1}
            accent={t.venue.title2}
            className="mt-4 font-display text-7xl leading-[.9] md:text-9xl"
          />
          <Reveal delay={200}>
            <p className="mt-5 max-w-md text-white/70">{t.venue.body}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/book" className="btn btn-acid">
                {t.nav.book}
              </Link>
              <a href="#zones" className="btn btn-ghost">
                {VISIT[locale].zones}
              </a>
            </div>
          </Reveal>
        </div>

        {/* A row of three on small screens; three equal cards filling the column height on large screens */}
        <ul className="grid grid-cols-3 gap-3 lg:w-full lg:max-w-sm lg:grid-cols-1 lg:grid-rows-3 lg:justify-self-end">
          {values.map((value, i) => {
            const Icon = ICONS[i];
            return (
              <li key={labels[i]} className="min-h-0">
                <Reveal delay={350 + i * 120} className="h-full">
                  <div className="card-surface flex h-full items-center justify-between gap-3 p-4 lg:px-6">
                    <div>
                      <p className="font-display text-5xl leading-none text-acid lg:text-6xl">
                        <CountUp value={value} />
                      </p>
                      <p className="label mt-2">{labels[i]}</p>
                    </div>
                    <span className="hidden h-11 w-11 shrink-0 place-items-center border border-acid text-acid sm:grid">
                      <Icon size={20} />
                    </span>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
