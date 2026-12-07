"use client";
import type { ReactNode } from "react";
import { DEPOSIT_RATE, SERVICE_RATE, TAX_RATE } from "@/lib/billing";
import type { Bill } from "@/lib/billing";
import { formatCurrency } from "@/lib/format";
import { useI18n } from "@/lib/i18n";
import { BILLING } from "@/lib/i18n/billing";

interface RowProps {
  label: ReactNode;
  value: string;
  hint?: string;
  accent?: boolean;
  strong?: boolean;
}

function Row({ label, value, hint, accent, strong }: RowProps) {
  return (
    <div
      className={`flex justify-between gap-4 ${strong ? "border-t border-white/10 pt-3" : ""}`}
    >
      <span className={strong ? "font-display text-xl" : "text-white/55"}>
        {label}
        {hint && (
          <span className="mt-0.5 block text-xs text-white/35">{hint}</span>
        )}
      </span>
      <span
        className={`shrink-0 tabular-nums ${accent ? "text-acid" : ""} ${strong ? "font-display text-2xl" : ""}`}
      >
        {value}
      </span>
    </div>
  );
}

export default function BillBreakdown({ bill }: { bill: Bill }) {
  const { locale } = useI18n();
  const b = BILLING[locale];

  return (
    <div className="grid gap-6">
      <section>
        <h3 className="label mb-3">{b.bill.title}</h3>
        <div className="space-y-2 text-sm">
          <Row label={b.bill.orders} value={formatCurrency(bill.orders)} />
          {bill.topUp > 0 && (
            <Row
              label={b.bill.topUp}
              hint={b.bill.topUpHint}
              value={formatCurrency(bill.topUp)}
            />
          )}
          {bill.discounts.map((d) => (
            <Row
              key={d.code}
              label={`${b.bill.discount} · ${d.code}`}
              value={`−${formatCurrency(d.amount)}`}
              accent
            />
          ))}
          <Row label={b.bill.subtotal} value={formatCurrency(bill.netSpend)} />
          <Row
            label={b.bill.service(SERVICE_RATE * 100)}
            value={formatCurrency(bill.serviceCharge)}
          />
          <Row
            label={b.bill.tax(TAX_RATE * 100)}
            value={formatCurrency(bill.tax)}
          />
          <Row
            label={b.bill.bookingFee}
            value={formatCurrency(bill.bookingFee)}
          />
          <Row
            strong
            accent
            label={b.bill.total}
            value={formatCurrency(bill.total)}
          />
        </div>
      </section>

      <section>
        <h3 className="label mb-3">{b.now.title}</h3>
        <div className="space-y-2 text-sm">
          <Row
            label={b.now.deposit(DEPOSIT_RATE * 100)}
            value={formatCurrency(bill.deposit)}
          />
          <Row
            label={b.now.bookingFee}
            value={formatCurrency(bill.bookingFee)}
          />
          <Row
            label={b.now.paymentFee}
            value={formatCurrency(bill.paymentFee)}
          />
          <Row
            strong
            accent
            label={b.now.payNow}
            value={formatCurrency(bill.payNow)}
          />
          <Row
            label={b.now.atVenue}
            hint={b.now.atVenueHint}
            value={formatCurrency(bill.payAtVenue)}
          />
        </div>
      </section>
    </div>
  );
}
