"use client";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import Heading from "@/components/ui/Heading";
import Reveal from "@/components/ui/Reveal";
import { TABLES } from "@/lib/data";
import { ZONE_IMAGES } from "@/lib/data/zone-images";
import { formatCurrency } from "@/lib/format";
import { useI18n } from "@/lib/i18n";
import { HOME } from "@/lib/i18n/home";
import { ZONES, zoneStats } from "@/lib/zones";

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
      className="photo-grade absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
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
      </Reveal>
      <Heading
        first={s.title1}
        accent={s.title2}
        className="mt-4 font-display text-5xl md:text-6xl"
      />
      <Reveal delay={150}>
        <p className="mt-4 max-w-lg text-white/55">{s.body}</p>
      </Reveal>

      <ul className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {ZONES.map((zone, i) => {
          const text = t.zones[zone.id];
          return (
            <li key={zone.id}>
              <Reveal delay={i * 100} className="h-full">
                <Link
                  href="/venue"
                  className="card-surface photo group relative flex h-full min-h-[26rem] flex-col justify-between overflow-hidden p-6"
                >
                  <SpaceImage src={ZONE_IMAGES[zone.id].src} />
                  <span
                    aria-hidden
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(to top, #070707 6%, rgb(7 7 7 / .5) 48%, rgb(7 7 7 / .2))",
                    }}
                  />
                  <span className="relative flex items-start justify-between">
                    <span className="font-display text-3xl text-acid">
                      0{i + 1}
                    </span>
                    <span className="grid h-9 w-9 place-items-center border border-white/25 bg-ink/60 transition group-hover:border-acid group-hover:bg-acid group-hover:text-black">
                      <ArrowUpRight size={16} />
                    </span>
                  </span>
                  <span className="relative">
                    <span className="block font-display text-4xl transition group-hover:text-acid">
                      {text.name.toUpperCase()}
                    </span>
                    <span className="mt-2 block text-sm text-white/75">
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

      <div className="mt-8">
        <Link href="/venue" className="btn btn-ghost">
          {s.explore}
        </Link>
      </div>
    </section>
  );
}
