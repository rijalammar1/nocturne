"use client";
import {
  Clock,
  MapPin,
  Plus,
  ShieldCheck,
  Shirt,
  Users,
  Volume2,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { useI18n } from "@/lib/i18n";
import { VENUE_PAGE } from "@/lib/i18n/venue-page";
import SectionHead from "./SectionHead";

/** One icon per fact, in the order of t.info.facts: address, open, capacity, age, dress code, sound. */
const ICONS: LucideIcon[] = [MapPin, Clock, Users, ShieldCheck, Shirt, Volume2];

export default function VenueInfo() {
  const { t, locale } = useI18n();

  return (
    <section className="mx-auto max-w-7xl px-5 pb-20 pt-16 md:px-10 md:pb-28 md:pt-20">
      <SectionHead
        eyebrow={VENUE_PAGE[locale].info.eyebrow}
        first={t.info.goodToKnow}
      />

      <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
        <ul className="grid h-fit grid-cols-2 gap-px border border-white/15 bg-white/15 sm:grid-cols-3">
          {t.info.facts.map((fact, i) => {
            const Icon = ICONS[i] ?? MapPin;
            return (
              <li key={fact.label}>
                <Reveal
                  delay={i * 70}
                  className="h-full bg-ink/85 p-4 backdrop-blur-md md:p-5"
                >
                  <Icon size={18} className="text-acid" />
                  <p className="label mt-3">{fact.label}</p>
                  <p className="mt-1 text-sm">{fact.value}</p>
                </Reveal>
              </li>
            );
          })}
        </ul>

        <div>
          <p className="font-display text-3xl">{t.info.faqTitle}</p>
          <Reveal delay={100}>
            <div className="mt-4 divide-y divide-white/10 border-y border-white/10">
              {t.info.faq.map(({ q, a }) => (
                <details key={q} className="group py-3.5">
                  <summary className="flex list-none items-center justify-between gap-4 text-sm">
                    <span>{q}</span>
                    <Plus
                      size={15}
                      className="shrink-0 text-acid transition group-open:rotate-45"
                    />
                  </summary>
                  <p className="mt-2 max-w-md text-sm text-white/55">{a}</p>
                </details>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
