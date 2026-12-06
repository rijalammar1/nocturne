import { Check } from "lucide-react";
import { formatCurrency, formatLongDate } from "@/lib/format";
import { useI18n } from "@/lib/i18n";
import { DETAILS } from "@/lib/i18n/details";
import { localizeEvent } from "@/lib/i18n/localize";
import type { BookingSummary } from "@/lib/types";
import DetailList from "../ui/DetailList";
import Timeline from "../ui/Timeline";

interface ReviewStepProps {
  summary: BookingSummary;
  onEditOrders: () => void;
  onConfirm: () => void;
}

export default function ReviewStep({
  summary,
  onEditOrders,
  onConfirm,
}: ReviewStepProps) {
  const { t, locale } = useI18n();
  const d = DETAILS[locale];
  const { table, guests, arrival, lines, totals, name, splitBill } = summary;
  const event = localizeEvent(summary.event, t);
  const headliner = event.lineup.find((a) => a.headliner)?.dj ?? "—";

  return (
    <section className="grid gap-8 lg:grid-cols-2">
      <div className="border border-white/10 p-6">
        <p className="label">{formatLongDate(event.date, locale)}</p>
        <h2 className="font-display text-5xl">{event.title.toUpperCase()}</h2>
        <div className="mt-6">
          <DetailList
            rows={[
              [t.review.table, `${table.name} · ${t.zoneShort[table.zone]}`],
              [d.bookedUnder, name || "—"],
              [t.common.guests, String(guests)],
              [t.common.arrival, arrival],
              [d.bill, splitBill ? d.splitYesShort : d.splitNoShort],
              [t.common.headliner, headliner],
            ]}
          />
        </div>
        <p className="label mb-3 mt-6">{t.common.servingTimeline}</p>
        <Timeline lines={lines} />
        <button onClick={onEditOrders} className="btn btn-ghost mt-4">
          {t.review.editOrders}
        </button>
      </div>

      <div className="h-fit border border-white/10 p-6">
        <p className="label mb-4">{t.review.cost}</p>
        <div className="space-y-3 text-sm">
          <div className="flex justify-between">
            <span className="text-white/50">{t.common.minimumSpend}</span>
            <span>{formatCurrency(totals.minSpend)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-white/50">{t.review.preOrdered}</span>
            <span>{formatCurrency(totals.orders)}</span>
          </div>
          <div className="flex justify-between border-t border-white/10 pt-4">
            <span>{t.common.estimatedTotal}</span>
            <span className="font-display text-3xl text-acid">
              {formatCurrency(totals.estimate)}
            </span>
          </div>
        </div>
        <p className="mt-4 text-xs text-white/45">{t.review.note}</p>
        <button
          onClick={onConfirm}
          className="btn btn-acid mt-6 w-full justify-center"
        >
          <Check size={14} /> {t.review.confirm}
        </button>
      </div>
    </section>
  );
}
