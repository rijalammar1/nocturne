"use client";
import { Check, Loader2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { ApplyResult, Bill, PaymentMethod } from "@/lib/billing";
import { formatCurrency, formatLongDate } from "@/lib/format";
import { useI18n } from "@/lib/i18n";
import { BILLING } from "@/lib/i18n/billing";
import { DETAILS } from "@/lib/i18n/details";
import { localizeEvent } from "@/lib/i18n/localize";
import type { BookingSummary } from "@/lib/types";
import DetailList from "../ui/DetailList";
import Timeline from "../ui/Timeline";
import BillBreakdown from "./BillBreakdown";
import CodeInput from "./CodeInput";
import PaymentMethods from "./PaymentMethods";

const PROCESSING_MS = 1400;

interface ReviewStepProps {
  summary: BookingSummary;
  bill: Bill;
  onMethod: (method: PaymentMethod) => void;
  onApplyCode: (raw: string) => ApplyResult;
  onRemoveCode: (code: string) => void;
  onEditOrders: () => void;
  onConfirm: () => void;
}

export default function ReviewStep({
  summary,
  bill,
  onMethod,
  onApplyCode,
  onRemoveCode,
  onEditOrders,
  onConfirm,
}: ReviewStepProps) {
  const { t, locale } = useI18n();
  const d = DETAILS[locale];
  const b = BILLING[locale];
  const { table, guests, arrival, lines, name, splitBill } = summary;
  const event = localizeEvent(summary.event, t);
  const headliner = event.lineup.find((a) => a.headliner)?.dj ?? "—";

  const [paying, setPaying] = useState(false);
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);

  // Simulated payment: no gateway yet, so wait briefly and confirm.
  const pay = () => {
    setPaying(true);
    timer.current = window.setTimeout(onConfirm, PROCESSING_MS);
  };

  return (
    <section className="grid gap-8 lg:grid-cols-2">
      <div className="h-fit border border-white/10 p-6">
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
        <button
          onClick={onEditOrders}
          disabled={paying}
          className="btn btn-ghost mt-4"
        >
          {t.review.editOrders}
        </button>
      </div>

      <div className="grid h-fit gap-6 border border-white/10 p-6">
        <CodeInput bill={bill} onApply={onApplyCode} onRemove={onRemoveCode} />
        <BillBreakdown bill={bill} />
        <PaymentMethods value={bill.method} onChange={onMethod} />

        <div>
          <button
            onClick={pay}
            disabled={paying}
            className="btn btn-acid relative w-full justify-center overflow-hidden"
          >
            {paying && (
              <span aria-hidden className="pay-progress absolute inset-0" />
            )}
            <span className="relative flex items-center gap-2">
              {paying ? (
                <>
                  <Loader2 size={14} className="animate-spin" /> {b.processing}
                </>
              ) : (
                <>
                  <Check size={14} /> {b.pay(formatCurrency(bill.payNow))}
                </>
              )}
            </span>
          </button>
          <p className="mt-3 text-xs text-white/45">{b.note}</p>
        </div>
      </div>
    </section>
  );
}
