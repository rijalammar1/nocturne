"use client";
import { ChevronDown } from "lucide-react";
import BackdropImage from "@/components/ui/BackdropImage";
import Heading from "@/components/ui/Heading";
import Reveal from "@/components/ui/Reveal";
import { TABLES } from "@/lib/data";
import { ZONE_IMAGES } from "@/lib/data/zone-images";
import { useI18n } from "@/lib/i18n";
import { HOME } from "@/lib/i18n/home";
import { ZONES } from "@/lib/zones";

const FADE = "linear-gradient(to bottom, #000 55%, transparent 100%)";

export default function VenueHero() {
  const { t, locale } = useI18n();
  const labels = HOME[locale].stats;
  const chips = [String(ZONES.length), String(TABLES.length), "600"];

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
          className="kenburns photo-grade opacity-70"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, #070707 6%, rgb(7 7 7 / .5) 60%, rgb(7 7 7 / .15))",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 pb-20 pt-16 md:px-10 md:pb-28 md:pt-24">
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
        </Reveal>

        <Reveal delay={350}>
          <ul className="mt-8 flex flex-wrap gap-3">
            {chips.map((value, i) => (
              <li
                key={labels[i]}
                className="flex items-baseline gap-2 border border-white/20 bg-ink/50 px-4 py-2 backdrop-blur-sm"
              >
                <span className="font-display text-3xl leading-none text-acid">
                  {value}
                </span>
                <span className="label">{labels[i]}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <ChevronDown
          aria-hidden
          size={22}
          className="mt-12 animate-bounce text-white/40"
        />
      </div>
    </section>
  );
}
