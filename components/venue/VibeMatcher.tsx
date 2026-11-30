"use client";
import Link from "next/link";
import { useState } from "react";
import { TABLES } from "@/lib/data";
import { formatCurrency } from "@/lib/format";
import { useI18n } from "@/lib/i18n";
import type { RatingKey } from "@/lib/i18n/en";
import { ZONES, zoneStats } from "@/lib/zones";
import type { ZoneInfo } from "@/lib/zones";
import RatingBar from "../ui/RatingBar";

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
            className={`btn !py-2.5 ${o.value === value ? "btn-acid" : "btn-ghost"}`}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function VibeMatcher() {
  const { t } = useI18n();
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

  return (
    <section className="border-t border-white/10 px-5 py-20 md:px-10">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <h2 className="font-display text-5xl md:text-6xl">
            {t.vibe.title1}
            <span className="text-acid">{t.vibe.title2}</span>
          </h2>
          <p className="mt-4 max-w-md text-white/55">{t.vibe.intro}</p>
          <div className="mt-8 grid gap-6">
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
        </div>

        {result && text ? (
          <div className="h-fit border border-acid p-6">
            <p className="label !text-acid">{t.vibe.wePut}</p>
            <h3 className="mt-2 font-display text-6xl">
              {text.name.toUpperCase()}
            </h3>
            <p className="mt-2 text-acid">{text.tagline}</p>
            <p className="mt-4 text-white/60">
              {t.common.bestFor}: {text.bestFor}
            </p>
            {result.overBudget && (
              <p className="mt-3 text-sm text-red-300">
                {t.vibe.over(formatCurrency(result.fromSpend))}
              </p>
            )}
            <div className="mt-5 grid gap-3">
              {result.zone.ratings.map((r) => (
                <RatingBar
                  key={r.label}
                  label={t.ratings[r.label as RatingKey]}
                  value={r.value}
                />
              ))}
            </div>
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
        ) : (
          <div className="grid min-h-64 place-items-center border border-dashed border-white/15 p-10 text-center">
            <p className="label">{t.vibe.placeholder}</p>
          </div>
        )}
      </div>
    </section>
  );
}
