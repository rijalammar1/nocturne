"use client";
import { Plus } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import DetailList from "../ui/DetailList";

export default function VenueInfo() {
  const { t } = useI18n();
  const facts = t.info.facts.map((f): [string, string] => [f.label, f.value]);

  return (
    <section className="border-t border-white/10 px-5 py-20 md:px-10">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2">
        <div>
          <h2 className="font-display text-5xl md:text-6xl">
            {t.info.goodToKnow}
          </h2>
          <div className="mt-8">
            <DetailList rows={facts} />
          </div>
        </div>

        <div>
          <h2 className="font-display text-5xl md:text-6xl">
            {t.info.faqTitle}
          </h2>
          <div className="mt-8 divide-y divide-white/10 border-y border-white/10">
            {t.info.faq.map(({ q, a }) => (
              <details key={q} className="group py-4">
                <summary className="flex list-none items-center justify-between gap-4">
                  <span>{q}</span>
                  <Plus
                    size={16}
                    className="shrink-0 text-acid transition group-open:rotate-45"
                  />
                </summary>
                <p className="mt-3 max-w-md text-sm text-white/55">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
