"use client";
import type { Bill } from "@/lib/billing";
import { formatCurrency } from "@/lib/format";
import { useI18n } from "@/lib/i18n";
import { BILLING } from "@/lib/i18n/billing";
import { RECEIPT } from "@/lib/i18n/receipt";

/** One-line payment summary for the ticket: stamp, what was paid, what is left. */
export default function PaidSummary({
  bill,
  code,
}: {
  bill: Bill;
  code: string;
}) {
  const { t, locale } = useI18n();
  const b = BILLING[locale];
  const r = RECEIPT[locale];

  return (
    <div>
      <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
        <span className="-rotate-6 border-2 border-acid px-2 py-0.5 font-display text-lg uppercase tracking-widest text-acid">
          {r.paidStamp}
        </span>
        <div>
          <p className="label">{b.receipt.paidNow}</p>
          <p className="font-display text-3xl tabular-nums text-acid">
            {formatCurrency(bill.payNow)}
          </p>
        </div>
        <div>
          <p className="label">{b.receipt.atVenue}</p>
          <p className="font-display text-3xl tabular-nums">
            {formatCurrency(bill.payAtVenue)}
          </p>
        </div>
      </div>
      <p className="label mt-3">
        {t.common.estimatedTotal} {formatCurrency(bill.total)} ·{" "}
        {b.methods[bill.method].name} · {code}
      </p>
    </div>
  );
}
