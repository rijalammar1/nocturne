"use client";
import type { Bill } from "@/lib/billing";
import { formatCurrency } from "@/lib/format";
import { useI18n } from "@/lib/i18n";
import { BILLING } from "@/lib/i18n/billing";
import { RECEIPT } from "@/lib/i18n/receipt";

/** Compact payment summary for the confirmation ticket, with a rubber-stamp look. */
export default function PaidSummary({
  bill,
  code,
}: {
  bill: Bill;
  code: string;
}) {
  const { locale } = useI18n();
  const b = BILLING[locale];
  const r = RECEIPT[locale];

  return (
    <div className="border border-white/15 p-4">
      <div className="flex items-center justify-between gap-3">
        <p className="label">{b.receipt.title}</p>
        <span className="-rotate-6 border-2 border-acid px-2 py-0.5 font-display text-lg uppercase tracking-widest text-acid">
          {r.paidStamp}
        </span>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-4">
        <div>
          <p className="label">{b.receipt.paidNow}</p>
          <p className="font-display text-2xl tabular-nums text-acid">
            {formatCurrency(bill.payNow)}
          </p>
        </div>
        <div>
          <p className="label">{b.receipt.atVenue}</p>
          <p className="font-display text-2xl tabular-nums">
            {formatCurrency(bill.payAtVenue)}
          </p>
        </div>
      </div>

      <p className="label mt-3 border-t border-white/10 pt-3">
        {b.methods[bill.method].name} · {code}
      </p>
    </div>
  );
}
