"use client";
import { Armchair, Clock, Layers, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import BackdropImage from "@/components/ui/BackdropImage";
import CountUp from "@/components/ui/CountUp";
import Heading from "@/components/ui/Heading";
import Parallax from "@/components/ui/Parallax";
import Reveal from "@/components/ui/Reveal";
import { TABLES } from "@/lib/data";
import { ZONE_IMAGES } from "@/lib/data/zone-images";
import { useI18n } from "@/lib/i18n";
import { HOME } from "@/lib/i18n/home";
import { VISIT } from "@/lib/i18n/visit";
import { ZONES } from "@/lib/zones";

const FADE = "linear-gradient(to bottom, #000 65%, transparent 100%)";

interface Cell {
  icon: LucideIcon;
  /** Big number (counts up) or big text. */
  value: number | string;
  label: string;
}

export default function VenueHero() {
  const { t, locale } = useI18n();
  const labels = HOME[locale].stats; // zones, tables to book, guest capacity, ...
  const open = t.info.facts[1]; // e.g. "Fri & Sat · 21:00 – 04:00"
  const [openDays, openHours] = (open?.value ?? "").split(" · ");

  const cells: Cell[] = [
    { icon: Layers, value: ZONES.length, label: labels[0] },
    { icon: Armchair, value: TABLES.length, label: labels[1] },
    { icon: Users, value: 600, label: labels[2] },
  ];
  if (open)
    cells.push({
      icon: Clock,
      value: openDays,
      label: openHours ?? open.label,
    });

  return (
    <section className="relative flex min-h-[36rem] flex-col overflow-hidden lg:min-h-[min(46rem,calc(100svh-5rem))]">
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
              "linear-gradient(90deg, #070707 6%, rgb(7 7 7 / .5) 55%, rgb(7 7 7 / .1))",
          }}
        />
      </div>

      <Parallax
        className="pointer-events-none absolute right-0 top-8 hidden select-none font-display text-[22vw] leading-none text-transparent md:block"
        style={{ WebkitTextStroke: "1px rgb(255 255 255 / .12)" }}
      >
        CLUB
      </Parallax>

      {/* Title block, centred in the space above the stat bar */}
      <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-5 pt-14 md:px-10 md:pt-16">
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

      {/* Stat bar: as wide as the page container, so its edges line up with everything below */}
      <div className="relative mx-auto w-full max-w-7xl px-5 pb-10 pt-12 md:px-10 md:pb-14">
        <ul className="grid grid-cols-2 gap-px border border-white/15 bg-white/15 lg:grid-cols-4">
          {cells.map(({ icon: Icon, value, label }, i) => (
            <li key={label}>
              <Reveal
                delay={350 + i * 120}
                className="h-full bg-ink/70 backdrop-blur-md"
              >
                <div className="flex h-full items-center justify-between gap-3 p-4 md:p-6">
                  <div className="min-w-0">
                    <p className="font-display text-5xl leading-none text-acid md:text-6xl">
                      {typeof value === "number" ? (
                        <CountUp value={value} />
                      ) : (
                        value
                      )}
                    </p>
                    <p className="label mt-2">{label}</p>
                  </div>
                  <Icon size={20} className="shrink-0 text-acid/70" />
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
