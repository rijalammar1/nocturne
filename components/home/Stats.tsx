"use client";
import BackdropImage from "@/components/ui/BackdropImage";
import CountUp from "@/components/ui/CountUp";
import Reveal from "@/components/ui/Reveal";
import { TABLES } from "@/lib/data";
import { STATS_IMAGE } from "@/lib/data/section-images";
import { useI18n } from "@/lib/i18n";
import { HOME } from "@/lib/i18n/home";
import { ZONES } from "@/lib/zones";

export default function Stats() {
  const { locale } = useI18n();
  const labels = HOME[locale].stats;
  const stats: { value: number; suffix?: string }[] = [
    { value: ZONES.length },
    { value: TABLES.length },
    { value: 600 },
    { value: 6, suffix: "h" },
  ];
  const { author, page } = STATS_IMAGE;

  return (
    <section className="relative overflow-hidden">
      {/* Fades out on every side so the band melts into the page instead of ending in hard edges */}
      <div aria-hidden className="fade-y absolute inset-0">
        <BackdropImage src={STATS_IMAGE.src} className="opacity-50" />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, #070707 0%, rgb(7 7 7 / .5) 30%, rgb(7 7 7 / .5) 70%, #070707 100%)",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 py-16 md:px-10 md:py-24">
        <dl className="grid grid-cols-2 gap-px border border-white/15 bg-white/15 md:grid-cols-4">
          {stats.map(({ value, suffix }, i) => (
            <Reveal
              key={labels[i]}
              delay={i * 100}
              className="bg-ink/70 p-6 backdrop-blur-sm md:p-10"
            >
              <dd className="font-display text-5xl text-acid md:text-7xl">
                <CountUp value={value} suffix={suffix} />
              </dd>
              <dt className="label mt-2">{labels[i]}</dt>
            </Reveal>
          ))}
        </dl>

        {author && page && (
          <p className="label mt-4 text-right">
            <a
              href={page}
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:!text-acid hover:underline hover:underline-offset-4"
            >
              {locale === "id" ? "Foto" : "Photo"} · {author} / Unsplash
            </a>
          </p>
        )}
      </div>
    </section>
  );
}
