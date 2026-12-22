"use client";
import { Check } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import BackdropImage from "@/components/ui/BackdropImage";
import { TABLES } from "@/lib/data";
import { ZONE_IMAGES } from "@/lib/data/zone-images";
import { formatCurrency } from "@/lib/format";
import { useI18n } from "@/lib/i18n";
import { VENUE_PAGE } from "@/lib/i18n/venue-page";
import { ZONES, zoneStats } from "@/lib/zones";
import type { ZoneInfo } from "@/lib/zones";
import SectionHead from "./SectionHead";

type Vibe = "dance" | "mix" | "talk";
interface Answers {
  group: number | null;
  vibe: Vibe | null;
  budget: number | null;
}

const GROUPS = [
  { label: "1–4", value: 4 },
  { label: "5–8", value: 8 },
  { label: "9–10", value: 10 },
];
const BUDGET_LIMITS = [3_000_000, 6_000_000, Infinity];

const rating = (zone: ZoneInfo, label: string) =>
  zone.ratings.find((r) => r.label === label)?.value ?? 0;

function vibeScore(zone: ZoneInfo, vibe: Vibe) {
  const energy = rating(zone, "Energy");
  const sound = rating(zone, "Sound");
  const view = rating(zone, "View");
  const privacy = rating(zone, "Privacy");
  if (vibe === "dance") return energy * 2 + sound;
  if (vibe === "mix") return energy + view + privacy;
  return privacy * 2 + (5 - energy) + (5 - sound);
}

function recommend(group: number, vibe: Vibe, budget: number) {
  const fitting = ZONES.filter(
    (z) => zoneStats(z.id, TABLES).maxSeats >= group,
  );
  const pool = fitting.length ? fitting : ZONES;
  return pool
    .map((zone) => {
      const fromSpend = zoneStats(zone.id, TABLES).fromSpend;
      const overBudget = fromSpend > budget;
      return {
        zone,
        fromSpend,
        overBudget,
        score: vibeScore(zone, vibe) - (overBudget ? 6 : 0),
      };
    })
    .sort((a, b) => b.score - a.score)[0];
}

interface QuestionProps<T> {
  title: string;
  options: { label: string; value: T }[];
  value: T | null;
  onChange: (value: T) => void;
}

function Question<T>({ title, options, value, onChange }: QuestionProps<T>) {
  return (
    <div>
      <p className="label mb-2">{title}</p>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <button
            key={o.label}
            aria-pressed={o.value === value}
            onClick={() => onChange(o.value)}
            className={`btn !px-4 !py-2 ${o.value === value ? "btn-acid" : "btn-ghost"}`}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function VibeMatcher() {
  const { t, locale } = useI18n();
  const [answers, setAnswers] = useState<Answers>({
    group: null,
    vibe: null,
    budget: null,
  });
  const set =
    <K extends keyof Answers>(key: K) =>
    (value: Answers[K]) =>
      setAnswers((a) => ({ ...a, [key]: value }));

  const vibes: { label: string; value: Vibe }[] = [
    { label: t.vibe.vibes.dance, value: "dance" },
    { label: t.vibe.vibes.mix, value: "mix" },
    { label: t.vibe.vibes.talk, value: "talk" },
  ];
  const budgets = BUDGET_LIMITS.map((value, i) => ({
    label: t.vibe.budgets[i],
    value,
  }));

  const { group, vibe, budget } = answers;
  const result =
    group !== null && vibe !== null && budget !== null
      ? recommend(group, vibe, budget)
      : null;
  const text = result ? t.zones[result.zone.id] : null;

  // Progress shown while the answer is not ready yet
  const steps = [
    {
      question: t.vibe.qGroup,
      answer: GROUPS.find((g) => g.value === group)?.label,
    },
    {
      question: t.vibe.qVibe,
      answer: vibes.find((v) => v.value === vibe)?.label,
    },
    {
      question: t.vibe.qBudget,
      answer: budgets.find((b) => b.value === budget)?.label,
    },
  ];

  return (
    <section className="mx-auto max-w-7xl px-5 py-16 md:px-10 md:py-20">
      <SectionHead
        eyebrow={VENUE_PAGE[locale].match.eyebrow}
        first={t.vibe.title1}
        accent={t.vibe.title2}
        body={t.vibe.intro}
      />

      {/* One box, two equal panels: questions on the left, the answer on the right */}
      <div className="grid gap-px border border-white/10 bg-white/10 lg:grid-cols-2">
        <div className="grid content-start gap-6 bg-ink/85 p-6 backdrop-blur-md md:p-8">
          <Question
            title={t.vibe.qGroup}
            options={GROUPS}
            value={group}
            onChange={set("group")}
          />
          <Question
            title={t.vibe.qVibe}
            options={vibes}
            value={vibe}
            onChange={set("vibe")}
          />
          <Question
            title={t.vibe.qBudget}
            options={budgets}
            value={budget}
            onChange={set("budget")}
          />
        </div>

        <div className="relative flex min-h-72 flex-col justify-center overflow-hidden bg-ink/85 p-6 backdrop-blur-md md:p-8">
          {result && text ? (
            <>
              <BackdropImage
                src={ZONE_IMAGES[result.zone.id].src}
                className="photo-grade opacity-35"
              />
              <div
                aria-hidden
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(90deg, #070707 8%, rgb(7 7 7 / .55) 70%, rgb(7 7 7 / .35))",
                }}
              />
              <div key={result.zone.id} className="rise relative">
                <p className="label !text-acid">{t.vibe.wePut}</p>
                <h3 className="mt-2 font-display text-5xl leading-[.95] md:text-6xl">
                  {text.name.toUpperCase()}
                </h3>
                <p className="mt-2 text-acid">{text.tagline}</p>
                <p className="mt-3 text-sm text-white/70">
                  {t.common.bestFor}: {text.bestFor}
                </p>
                {result.overBudget && (
                  <p className="mt-3 text-sm text-red-300">
                    {t.vibe.over(formatCurrency(result.fromSpend))}
                  </p>
                )}
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link href="/book" className="btn btn-acid">
                    {t.common.bookZone}
                  </Link>
                  <button
                    onClick={() =>
                      setAnswers({ group: null, vibe: null, budget: null })
                    }
                    className="btn btn-ghost"
                  >
                    {t.vibe.startOver}
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div>
              <p className="label mb-6 text-center">{t.vibe.placeholder}</p>
              <ul className="mx-auto max-w-xs space-y-4">
                {steps.map((step, i) => (
                  <li key={step.question} className="flex items-center gap-4">
                    <span
                      className={`grid h-8 w-8 shrink-0 place-items-center border text-xs tabular-nums transition-colors duration-300 ${
                        step.answer
                          ? "border-acid bg-acid text-black"
                          : "border-white/20 text-white/40"
                      }`}
                    >
                      {step.answer ? (
                        <Check size={14} strokeWidth={3} />
                      ) : (
                        i + 1
                      )}
                    </span>
                    <span className="min-w-0">
                      <span className="label block !text-[9px]">
                        {step.question}
                      </span>
                      <span
                        className={`block text-sm ${step.answer ? "text-white" : "text-white/25"}`}
                      >
                        {step.answer ?? "—"}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
