import { CalendarPlus, Download, Plus } from "lucide-react";
import type { Bill } from "@/lib/billing";
import { downloadIcs } from "@/lib/calendar-export";
import { EVENT_PHOTOS } from "@/lib/data/poster-photos";
import { formatLongDate } from "@/lib/format";
import { useI18n } from "@/lib/i18n";
import { DETAILS } from "@/lib/i18n/details";
import { localizeEvent, localizeLine } from "@/lib/i18n/localize";
import { downloadPoster } from "@/lib/poster";
import type { BookingSummary } from "@/lib/types";
import BackdropImage from "../ui/BackdropImage";
import ConfettiBurst from "../ui/ConfettiBurst";
import ScrambleText from "../ui/ScrambleText";
import Timeline from "../ui/Timeline";
import PaidSummary from "./PaidSummary";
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
  const { table, guests, arrival, lines, name, splitBill } = summary;

  // Same booking, with the current language applied to event and menu text.
  const localized: BookingSummary = {
    ...summary,
    event: localizeEvent(summary.event, t),
    lines: lines.map((line) => localizeLine(line, t)),
  };
  const { event } = localized;
  const photo = EVENT_PHOTOS[event.id]?.src;

  const facts: [label: string, value: string][] = [
    [t.review.table, `${table.name} · ${t.zoneShort[table.zone]}`],
    [t.common.guests, String(guests)],
    [t.common.arrival, arrival],
    [d.bookedUnder, name || "—"],
  ];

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
      <ConfettiBurst />

      <div className="flex items-center gap-5">
        <svg
          viewBox="0 0 52 52"
          aria-hidden
          fill="none"
          stroke="var(--color-acid)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-14 w-14 shrink-0"
        >
          <circle className="check-circle" cx="26" cy="26" r="24" />
          <path className="check-mark" d="M15 27l8 8 14-16" />
        </svg>
        <div>
          <p className="label !text-acid">{t.confirmed.badge}</p>
          <h2 className="mt-1 font-display text-5xl leading-[.95] md:text-6xl">
            {t.confirmed.heading}
          </h2>
        </div>
      </div>

      {/* Boarding-pass style ticket: main part on the left, tear-off stub with the QR on the right */}
      <div className="ticket-in relative mt-8 grid border border-acid bg-ink md:grid-cols-[1fr_15rem]">
        <span aria-hidden className="ticket-notch ticket-notch-top" />
        <span aria-hidden className="ticket-notch ticket-notch-bottom" />

        <div className="min-w-0">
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
            <div className="relative p-6 pb-5 md:p-8 md:pb-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="label !text-white/70">
                  {formatLongDate(event.date, locale)}
                </p>
                <span className="label border border-white/30 bg-ink/60 px-2 py-1">
                  {splitBill ? d.splitYesShort : d.splitNoShort}
                </span>
              </div>
              <h3 className="mt-3 font-display text-5xl leading-[.95] md:text-6xl">
                {event.title.toUpperCase()}
              </h3>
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

          <div className="px-6 py-4 md:px-8">
            <PaidSummary bill={bill} code={code} />
          </div>

          {lines.length > 0 && (
            <details className="group border-t border-white/10 px-6 py-3 md:px-8">
              <summary className="label flex list-none items-center justify-between gap-3">
                <span>
                  {t.common.servingTimeline} · {lines.length}
                </span>
                <Plus
                  size={14}
                  className="text-acid transition group-open:rotate-45"
                />
              </summary>
              <div className="pt-3">
                <Timeline lines={lines} />
              </div>
            </details>
          )}
        </div>

        <div className="flex flex-col items-center justify-center gap-3 border-t border-dashed border-acid/60 p-6 md:border-l md:border-t-0">
          <TicketQr code={code} />
          <span className="font-display text-3xl tracking-wider">
            <ScrambleText text={code} />
          </span>
          <span className="label">{t.confirmed.showAtDoor}</span>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button
          onClick={() => downloadIcs(localized, code)}
          className="btn btn-acid"
        >
          <CalendarPlus size={14} /> {t.confirmed.addCalendar}
        </button>
        <button onClick={savePoster} className="btn btn-ghost">
          <Download size={14} /> {t.confirmed.poster}
        </button>
        <button
          onClick={onReset}
          className="label ml-auto underline-offset-4 transition hover:!text-acid hover:underline"
        >
          {t.confirmed.bookAnother}
        </button>
      </div>

      {splitBill && (
        <SplitBill summary={summary} code={code} total={bill.total} />
      )}
    </section>
  );
}
