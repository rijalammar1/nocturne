"use client";
import CountUp from "@/components/ui/CountUp";
import Reveal from "@/components/ui/Reveal";
import { useInView } from "@/hooks/useInView";
import { TABLES } from "@/lib/data";
import { useI18n } from "@/lib/i18n";
import { HOME } from "@/lib/i18n/home";
import { ZONES } from "@/lib/zones";
import StatVisual from "./StatVisual";
import type { StatKind } from "./StatVisual";

export default function Stats() {
  const { locale } = useI18n();
  const labels = HOME[locale].stats;
  const { ref, inView } = useInView<HTMLUListElement>(0.3);

  const stats: { kind: StatKind; value: number; suffix?: string }[] = [
    { kind: "zones", value: ZONES.length },
    { kind: "tables", value: TABLES.length },
    { kind: "capacity", value: 600 },
    { kind: "hours", value: 6, suffix: "h" },
  ];

  return (
    <section className="mx-auto max-w-7xl px-5 py-16 md:px-10 md:py-24">
      <ul
        ref={ref}
        data-in={inView}
        className="stats-grid grid grid-cols-2 gap-4 lg:grid-cols-4"
      >
        {stats.map(({ kind, value, suffix }, i) => (
          <li key={kind}>
            <Reveal delay={i * 100} className="h-full">
              <div className="card-surface flex h-full min-h-56 flex-col gap-6 p-5 md:p-6">
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <p className="label">{labels[i]}</p>
                    <span className="label !text-[9px]">0{i + 1}</span>
                  </div>
                  <p className="mt-3 font-display text-6xl leading-none text-acid md:text-7xl">
                    <CountUp value={value} suffix={suffix} />
                  </p>
                </div>
                <div className="mt-auto">
                  <StatVisual kind={kind} count={value} />
                </div>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
