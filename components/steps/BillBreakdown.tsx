"use client";
import { Plus } from "lucide-react";
import type { ReactNode } from "react";
import { DEPOSIT_RATE, SERVICE_RATE, TAX_RATE } from "@/lib/billing";
import type { Bill } from "@/lib/billing";
import { formatCurrency } from "@/lib/format";
import { useI18n } from "@/lib/i18n";
import { BILLING } from "@/lib/i18n/billing";
import { RECEIPT } from "@/lib/i18n/receipt";

const PAPER = "#f1ece1";
/** Sawtooth tear-off edge under the receipt. */
const ZIGZAG = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' width='16' height='8'><polygon points='0,0 16,0 8,8' fill='${PAPER}'/></svg>`,
)}")`;
/** The accent darkened so it stays readable on cream paper. */
const ACCENT_ON_PAPER = "color-mix(in srgb, var(--color-acid) 62%, #000)";

interface PaperRowProps {
  label: ReactNode;
  value: string;
  hint?: string;
  accent?: boolean;
}

function PaperRow({ label, value, hint, accent }: PaperRowProps) {
  return (
    <div className="flex justify-between gap-4">
      <span className="text-black/65">
        {label}
        {hint && (
          <span className="block text-[11px] leading-snug text-black/45">
            {hint}
          </span>
        )}
      </span>
      <span
        className="shrink-0 tabular-nums"
        style={accent ? { color: ACCENT_ON_PAPER, fontWeight: 600 } : undefined}
      >
        {value}
      </span>
    </div>
  );
}

export default function BillBreakdown({ bill }: { bill: Bill }) {
  const { locale } = useI18n();
  const b = BILLING[locale];
  const r = RECEIPT[locale];
  const extras = bill.serviceCharge + bill.tax + bill.bookingFee;

  return (
    <div>
      {/* Receipt */}
      <div className="shadow-[0_12px_30px_rgb(0_0_0/.45)]">
        <div
          className="p-5 font-mono text-[13px] text-[#151515]"
          style={{ background: PAPER }}
        >
          <div className="flex items-center justify-between border-b border-dashed border-black/30 pb-3">
            <span className="font-display text-2xl tracking-wider">
              NOCTURNE.
            </span>
            <span className="border border-black/60 px-2 py-0.5 text-[10px] uppercase tracking-[.2em]">
              {r.stamp}
            </span>
          </div>

          <div className="mt-3 space-y-2">
            <PaperRow
              label={b.bill.orders}
              value={formatCurrency(bill.orders)}
            />
            {bill.topUp > 0 && (
              <PaperRow
                label={b.bill.topUp}
                hint={b.bill.topUpHint}
                value={formatCurrency(bill.topUp)}
              />
            )}
            {bill.discounts.map((d) => (
              <PaperRow
                key={d.code}
                accent
                label={`${b.bill.discount} · ${d.code}`}
                value={`−${formatCurrency(d.amount)}`}
              />
            ))}

            <details className="group">
              <summary className="flex list-none justify-between gap-4">
                <span className="flex items-center gap-1.5 text-black/65">
                  {r.fees}
                  <Plus size={12} className="transition group-open:rotate-45" />
                </span>
                <span className="tabular-nums">{formatCurrency(extras)}</span>
              </summary>
              <div className="mt-2 space-y-1.5 border-l border-dashed border-black/30 pl-3 text-[12px]">
                <PaperRow
                  label={b.bill.service(SERVICE_RATE * 100)}
                  value={formatCurrency(bill.serviceCharge)}
                />
                <PaperRow
                  label={b.bill.tax(TAX_RATE * 100)}
                  value={formatCurrency(bill.tax)}
                />
                <PaperRow
                  label={b.bill.bookingFee}
                  value={formatCurrency(bill.bookingFee)}
                />
              </div>
            </details>
          </div>

          <div className="mt-4 flex items-end justify-between gap-4 border-t border-dashed border-black/30 pt-3">
            <span className="font-display text-lg uppercase leading-tight tracking-wide">
              {b.bill.total}
            </span>
            <span className="font-display text-3xl tabular-nums">
              {formatCurrency(bill.total)}
            </span>
          </div>
        </div>
        <div
          aria-hidden
          className="h-2"
          style={{ backgroundImage: ZIGZAG, backgroundRepeat: "repeat-x" }}
        />
      </div>

      {/* Pay now */}
      <div className="mt-4 border border-acid bg-acid/10 p-4">
        <div className="flex items-end justify-between gap-4">
          <span className="label !text-acid">{b.now.payNow}</span>
          <span className="font-display text-4xl tabular-nums text-acid">
            {formatCurrency(bill.payNow)}
          </span>
        </div>
        <div className="mt-2 flex justify-between gap-4 text-sm text-white/60">
          <span>{b.now.atVenue}</span>
          <span className="tabular-nums">
            {formatCurrency(bill.payAtVenue)}
          </span>
        </div>

        <details className="group mt-3 border-t border-white/10 pt-3 text-sm">
          <summary className="label flex list-none items-center justify-between gap-3">
            <span>{r.how}</span>
            <Plus
              size={12}
              className="text-acid transition group-open:rotate-45"
            />
          </summary>
          <dl className="mt-3 space-y-1.5 text-white/60">
            <div className="flex justify-between gap-4">
              <dt>{b.now.deposit(DEPOSIT_RATE * 100)}</dt>
              <dd className="tabular-nums">{formatCurrency(bill.deposit)}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt>{b.now.bookingFee}</dt>
              <dd className="tabular-nums">
                {formatCurrency(bill.bookingFee)}
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt>{b.now.paymentFee}</dt>
              <dd className="tabular-nums">
                {formatCurrency(bill.paymentFee)}
              </dd>
            </div>
          </dl>
          <p className="mt-2 text-xs text-white/40">{b.now.atVenueHint}</p>
        </details>
      </div>
    </div>
  );
}
