import { CalendarPlus, Download } from "lucide-react";
import type { Bill } from "@/lib/billing";
import { downloadIcs } from "@/lib/calendar-export";
import { formatCurrency, formatLongDate } from "@/lib/format";
import { useI18n } from "@/lib/i18n";
import { BILLING } from "@/lib/i18n/billing";
import { DETAILS } from "@/lib/i18n/details";
import { localizeEvent, localizeLine } from "@/lib/i18n/localize";
import { downloadPoster } from "@/lib/poster";
import type { BookingSummary } from "@/lib/types";
import DetailList from "../ui/DetailList";
import Timeline from "../ui/Timeline";
import SplitBill from "./SplitBill";
import TicketQr from "./TicketQr";

interface ConfirmationStepProps {
  summary: BookingSummary;
  bill: Bill;
  code: string;
  onReset: () => void;
}

export default function ConfirmationStep({
  summary,
  bill,
  code,
  onReset,
}: ConfirmationStepProps) {
  const { t, locale } = useI18n();
  const d = DETAILS[locale];
  const b = BILLING[locale];
  const { table, guests, arrival, lines, name, splitBill } = summary;

  // Same booking, with the current language applied to event and menu text.
  const localized: BookingSummary = {
    ...summary,
    event: localizeEvent(summary.event, t),
    lines: lines.map((line) => localizeLine(line, t)),
  };
  const { event } = localized;

  const savePoster = () =>
    void downloadPoster(
      event,
      {
        note: t.confirmed.posterNote(table.name, guests, code),
        locale,
        doors: t.intro.doors,
        headliner: t.common.headliner,
      },
      `nocturne-${code}.png`,
    );

  return (
    <section className="mx-auto max-w-4xl">
      <p className="label !text-acid">{t.confirmed.badge}</p>
      <h2 className="mt-2 font-display text-5xl md:text-6xl">
        {t.confirmed.heading}
      </h2>

      <div className="mt-8 grid border border-acid md:grid-cols-[1fr_auto]">
        <div className="p-6 md:p-8">
          <p className="label">{formatLongDate(event.date, locale)}</p>
          <h3 className="font-display text-4xl">{event.title.toUpperCase()}</h3>
          <div className="mt-5">
            <DetailList
              rows={[
                [d.bookedUnder, name || "—"],
                [t.review.table, `${table.name} · ${t.zoneShort[table.zone]}`],
                [t.common.guests, String(guests)],
                [t.common.arrival, arrival],
                [d.bill, splitBill ? d.splitYesShort : d.splitNoShort],
                [t.common.estimatedTotal, formatCurrency(bill.total)],
              ]}
            />
          </div>

          <p className="label mb-3 mt-6">{b.receipt.title}</p>
          <DetailList
            rows={[
              [b.receipt.method, b.methods[bill.method].name],
              [b.receipt.paidNow, formatCurrency(bill.payNow)],
              [b.receipt.atVenue, formatCurrency(bill.payAtVenue)],
              [b.receipt.reference, code],
            ]}
          />

          <p className="label mb-3 mt-6">{t.common.servingTimeline}</p>
          <Timeline lines={lines} />
        </div>

        <div className="flex flex-col items-center justify-center gap-3 border-t border-dashed border-acid/60 p-6 md:border-l md:border-t-0 md:p-8">
          <TicketQr code={code} />
          <span className="font-display text-3xl tracking-wider">{code}</span>
          <span className="label">{t.confirmed.showAtDoor}</span>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-3">
        <button
          onClick={() => downloadIcs(localized, code)}
          className="btn btn-acid"
        >
          <CalendarPlus size={14} /> {t.confirmed.addCalendar}
        </button>
        <button onClick={savePoster} className="btn btn-ghost">
          <Download size={14} /> {t.confirmed.poster}
        </button>
        <button onClick={onReset} className="btn btn-ghost">
          {t.confirmed.bookAnother}
        </button>
      </div>

      {splitBill && (
        <SplitBill summary={summary} code={code} total={bill.total} />
      )}
    </section>
  );
}
