"use client";
import { Plus } from "lucide-react";
import Heading from "@/components/ui/Heading";
import Reveal from "@/components/ui/Reveal";
import { useI18n } from "@/lib/i18n";

export default function VenueInfo() {
  const { t } = useI18n();

  return (
    <section className="border-t border-white/10 px-5 py-14 md:px-10">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2">
        <div>
          <Heading
            first={t.info.goodToKnow}
            className="font-display text-4xl md:text-5xl"
          />
          <Reveal delay={100}>
            <dl className="mt-6 grid grid-cols-2 gap-px border border-white/10 bg-white/10 sm:grid-cols-3">
              {t.info.facts.map((fact) => (
                <div key={fact.label} className="bg-ink p-4">
                  <dt className="label">{fact.label}</dt>
                  <dd className="mt-1 text-sm">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <div>
          <Heading
            first={t.info.faqTitle}
            className="font-display text-4xl md:text-5xl"
          />
          <Reveal delay={100}>
            <div className="mt-6 divide-y divide-white/10 border-y border-white/10">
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
