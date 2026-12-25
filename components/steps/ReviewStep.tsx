"use client";
import { Check, Loader2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { ApplyResult, Bill, PaymentMethod } from "@/lib/billing";
import { EVENT_PHOTOS } from "@/lib/data/poster-photos";
import { formatCurrency, formatLongDate } from "@/lib/format";
import { useI18n } from "@/lib/i18n";
import { BILLING } from "@/lib/i18n/billing";
import { DETAILS } from "@/lib/i18n/details";
import { localizeEvent } from "@/lib/i18n/localize";
import type { BookingSummary } from "@/lib/types";
import BackdropImage from "../ui/BackdropImage";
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
  const photo = EVENT_PHOTOS[summary.event.id]?.src;

  const facts: [label: string, value: string][] = [
    [t.review.table, `${table.name} · ${t.zoneShort[table.zone]}`],
    [t.common.guests, String(guests)],
    [t.common.arrival, arrival],
    [d.bookedUnder, name || "—"],
  ];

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
      {/* Summary, in the same ticket look as the confirmation */}
      <div className="h-fit border border-white/10 bg-ink/70 backdrop-blur-md">
        <div className="relative overflow-hidden">
          {photo && (
            <BackdropImage src={photo} className="photo-grade opacity-50" />
          )}
          <div
            aria-hidden
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to top, #070707 5%, rgb(7 7 7 / .55) 60%, rgb(7 7 7 / .35))",
            }}
          />
          <div className="relative p-6 pb-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="label !text-white/70">
                {formatLongDate(event.date, locale)}
              </p>
              <span className="label border border-white/30 bg-ink/60 px-2 py-1">
                {splitBill ? d.splitYesShort : d.splitNoShort}
              </span>
            </div>
            <h2 className="mt-3 font-display text-5xl leading-[.95]">
              {event.title.toUpperCase()}
            </h2>
            <p className="mt-2 text-sm text-white/70">
              <span className="label mr-2">{t.common.headliner}</span>
              {headliner}
            </p>
          </div>
        </div>

        <dl className="grid grid-cols-2 gap-px border-y border-white/10 bg-white/10 sm:grid-cols-4">
          {facts.map(([label, value]) => (
            <div key={label} className="bg-ink px-4 py-3">
              <dt className="label">{label}</dt>
              <dd className="mt-1 truncate font-display text-xl">{value}</dd>
            </div>
          ))}
        </dl>

        <div className="p-6">
          <p className="label mb-3">{t.common.servingTimeline}</p>
          <Timeline lines={lines} />
          <button
            onClick={onEditOrders}
            disabled={paying}
            className="btn btn-ghost mt-4"
          >
            {t.review.editOrders}
          </button>
        </div>
      </div>

      <div className="grid h-fit gap-6 border border-white/10 bg-ink/70 p-6 backdrop-blur-md">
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
