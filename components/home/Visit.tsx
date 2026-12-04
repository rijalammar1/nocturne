"use client";
import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import DetailList from "@/components/ui/DetailList";
import { useI18n } from "@/lib/i18n";
import { HOME } from "@/lib/i18n/home";

const FACTS_SHOWN = 5;

export default function Visit() {
  const { t, locale } = useI18n();
  const v = HOME[locale].visit;
  const facts = t.info.facts
    .slice(0, FACTS_SHOWN)
    .map((f): [string, string] => [f.label, f.value]);

  return (
    <section className="border-t border-white/10 px-5 py-20 md:px-10">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2">
        <Reveal>
          <h2 className="font-display text-5xl leading-[.95] md:text-6xl">
            {v.title1}
            <span className="text-acid">{v.title2}</span>
          </h2>
          <p className="mt-4 max-w-md text-white/55">{v.body}</p>
          <Link href="/venue" className="btn btn-ghost mt-6">
            {v.cta}
          </Link>
        </Reveal>
        <Reveal delay={150}>
          <DetailList rows={facts} />
        </Reveal>
      </div>
    </section>
  );
}
