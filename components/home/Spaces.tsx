"use client";
import Link from "next/link";
import { useState } from "react";
import Reveal from "@/components/ui/Reveal";
import { TABLES } from "@/lib/data";
import { ZONE_IMAGES } from "@/lib/data/zone-images";
import { formatCurrency } from "@/lib/format";
import { useI18n } from "@/lib/i18n";
import { HOME } from "@/lib/i18n/home";
import { ZONES, zoneStats } from "@/lib/zones";

const CREDIT_LABEL = { en: "Photos", id: "Foto" } as const;

/** Photo that disappears (leaving the dark card) if it fails to load. */
function SpaceImage({ src }: { src: string }) {
  const [failed, setFailed] = useState(false);
  if (failed) return null;

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt=""
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="absolute inset-0 h-full w-full object-cover opacity-70 transition duration-700 group-hover:scale-105 group-hover:opacity-90"
    />
  );
}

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
                  className="group relative flex h-full min-h-[26rem] flex-col justify-between overflow-hidden p-6"
                >
                  <SpaceImage src={ZONE_IMAGES[zone.id].src} />
                  <span
                    aria-hidden
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(to top, #070707 8%, rgb(7 7 7 / .55) 45%, rgb(7 7 7 / .15))",
                    }}
                  />
                  <span className="relative font-display text-3xl text-acid">
                    0{i + 1}
                  </span>
                  <span className="relative">
                    <span className="block font-display text-4xl transition group-hover:text-acid">
                      {text.name.toUpperCase()}
                    </span>
                    <span className="mt-2 block text-sm text-white/70">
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

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <Link href="/venue" className="btn btn-ghost">
          {s.explore}
        </Link>
        <p className="label flex flex-wrap gap-x-4 gap-y-1">
          <span>{CREDIT_LABEL[locale]} · Unsplash</span>
          {ZONES.map((zone) => {
            const { author, page } = ZONE_IMAGES[zone.id];
            return author && page ? (
              <a
                key={zone.id}
                href={page}
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:!text-acid hover:underline hover:underline-offset-4"
              >
                {author}
              </a>
            ) : null;
          })}
        </p>
      </div>
    </section>
  );
}
