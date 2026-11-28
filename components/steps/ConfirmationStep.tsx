import { formatCurrency, formatLongDate } from "@/lib/format";
import type { BookingSummary } from "@/lib/types";
import Timeline from "../ui/Timeline";

interface ConfirmationStepProps {
  summary: BookingSummary;
  code: string;
  onReset: () => void;
}

export default function ConfirmationStep({
  summary,
  code,
  onReset,
}: ConfirmationStepProps) {
  const { event, table, guests, arrival, lines, totals } = summary;

  return (
    <section className="mx-auto max-w-xl border border-acid p-8 text-center">
      <p className="label !text-acid">Reservation confirmed</p>
      <h2 className="mt-3 font-display text-7xl">{code}</h2>
      <p className="mt-4 text-white/60">
        {event.title} · {formatLongDate(event.date)}
      </p>
      <p className="text-white/60">
        Table {table.name} ({table.zone}) · {guests} guests · arriving {arrival}
      </p>
      <div className="mt-6 text-left">
        <p className="label mb-3">Serving timeline</p>
        <Timeline lines={lines} />
      </div>
      <p className="mt-6 text-sm">
        Estimated total{" "}
        <span className="text-acid">{formatCurrency(totals.estimate)}</span>
      </p>
      <button onClick={onReset} className="btn btn-ghost mt-8">
        Book another night
      </button>
    </section>
  );
}
