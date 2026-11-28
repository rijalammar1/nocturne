import { Check } from "lucide-react";
import { formatCurrency, formatLongDate } from "@/lib/format";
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
  const { event, table, guests, arrival, lines, totals } = summary;
  const headliner = event.lineup.find((a) => a.headliner)?.dj ?? "—";

  return (
    <section className="grid gap-8 lg:grid-cols-2">
      <div className="border border-white/10 p-6">
        <p className="label">{formatLongDate(event.date)}</p>
        <h2 className="font-display text-5xl">{event.title.toUpperCase()}</h2>
        <div className="mt-6">
          <DetailList
            rows={[
              ["Table", `${table.name} · ${table.zone}`],
              ["Guests", String(guests)],
              ["Arrival", arrival],
              ["Headliner", headliner],
            ]}
          />
        </div>
        <p className="label mb-3 mt-6">Serving timeline</p>
        <Timeline lines={lines} />
        <button onClick={onEditOrders} className="btn btn-ghost mt-4">
          Edit orders
        </button>
      </div>

      <div className="h-fit border border-white/10 p-6">
        <p className="label mb-4">Cost</p>
        <div className="space-y-3 text-sm">
          <div className="flex justify-between">
            <span className="text-white/50">Minimum spend</span>
            <span>{formatCurrency(totals.minSpend)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-white/50">Pre-ordered</span>
            <span>{formatCurrency(totals.orders)}</span>
          </div>
          <div className="flex justify-between border-t border-white/10 pt-4">
            <span>Estimated total</span>
            <span className="font-display text-3xl text-acid">
              {formatCurrency(totals.estimate)}
            </span>
          </div>
        </div>
        <p className="mt-4 text-xs text-white/45">
          Prototype checkout — no payment is taken. The final bill is settled at
          the venue.
        </p>
        <button
          onClick={onConfirm}
          className="btn btn-acid mt-6 w-full justify-center"
        >
          <Check size={14} /> Confirm reservation
        </button>
      </div>
    </section>
  );
}
