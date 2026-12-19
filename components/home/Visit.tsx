"use client";
import {
  Clock,
  MapPin,
  Navigation,
  ShieldCheck,
  Shirt,
  Users,
  Volume2,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import BackdropImage from "@/components/ui/BackdropImage";
import Heading from "@/components/ui/Heading";
import Reveal from "@/components/ui/Reveal";
import { NEON } from "@/lib/data/section-images";
import { useI18n } from "@/lib/i18n";
import { HOME } from "@/lib/i18n/home";
import { VISIT } from "@/lib/i18n/visit";

/** One icon per fact, in the order of t.info.facts: address, open, capacity, age, dress code, sound. */
const ICONS: LucideIcon[] = [MapPin, Clock, Users, ShieldCheck, Shirt, Volume2];

export default function Visit() {
  const { t, locale } = useI18n();
  const v = HOME[locale].visit;
  const facts = t.info.facts;
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(facts[0]?.value ?? "")}`;

  return (
    <section className="relative overflow-hidden border-t border-white/10 px-5 py-20 md:px-10 md:py-28">
      <BackdropImage src={NEON.src} className="photo-grade opacity-40" />
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, #070707 10%, rgb(7 7 7 / .55) 60%, rgb(7 7 7 / .7))",
        }}
      />

      <div className="relative mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_1.3fr] lg:items-center">
        <div>
          <Heading
            first={v.title1}
            accent={v.title2}
            className="font-display text-5xl leading-[.95] md:text-6xl"
          />
          <Reveal delay={150}>
            <p className="mt-4 max-w-md text-white/70">{v.body}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-acid"
              >
                <Navigation size={14} /> {VISIT[locale].directions}
              </a>
              <Link href="/venue" className="btn btn-ghost">
                {v.cta}
              </Link>
            </div>
          </Reveal>
        </div>

        <ul className="grid grid-cols-2 gap-px border border-white/15 bg-white/15 sm:grid-cols-3">
          {facts.map((fact, i) => {
            const Icon = ICONS[i] ?? MapPin;
            return (
              <li key={fact.label}>
                <Reveal
                  delay={i * 80}
                  className="h-full bg-ink/70 p-4 backdrop-blur-sm md:p-5"
                >
                  <Icon size={18} className="text-acid" />
                  <p className="label mt-3">{fact.label}</p>
                  <p className="mt-1 text-sm">{fact.value}</p>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
