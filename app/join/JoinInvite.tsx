"use client";
import { CalendarPlus, Check } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { downloadIcs } from "@/lib/calendar-export";
import { formatCurrency, formatLongDate } from "@/lib/format";
import { useI18n } from "@/lib/i18n";
import { JOIN } from "@/lib/i18n/join";
import { localizeEvent } from "@/lib/i18n/localize";
import type { InviteData } from "@/lib/invite";
import type { BookingSummary } from "@/lib/types";
import DetailList from "@/components/ui/DetailList";

type Answer = "pending" | "in" | "out";

export default function JoinInvite({ invite }: { invite: InviteData | null }) {
  const { t, locale } = useI18n();
  const j = JOIN[locale];
  const [name, setName] = useState("");
  const [answer, setAnswer] = useState<Answer>("pending");
  const [paid, setPaid] = useState(false);

  if (!invite) {
    return (
      <section className="border border-red-400/60 p-8 text-center">
        <h1 className="font-display text-4xl">{j.invalidTitle}</h1>
        <p className="mt-3 text-white/55">{j.invalidText}</p>
        <Link href="/" className="btn btn-acid mt-6">
          {j.goHome}
        </Link>
      </section>
    );
  }

  const { code, table, guests, arrival, total, share } = invite;
  const event = localizeEvent(invite.event, t);
  const headliner = event.lineup.find((a) => a.headliner)?.dj ?? "—";
  const displayName = name.trim() || j.friend;

  const summary: BookingSummary = {
    event,
    table,
    guests,
    arrival,
    lines: [],
    totals: {
      minSpend: table.minSpend,
      orders: 0,
      remaining: 0,
      estimate: total,
    },
  };

  return (
    <section>
      <p className="label !text-acid">{j.badge}</p>
      <h1 className="mt-2 font-display text-6xl md:text-7xl">{j.heading}</h1>
      <p className="mt-3 text-white/55">{j.intro}</p>

      <div className="mt-8 border border-acid p-6 md:p-8">
        <p className="label">{formatLongDate(event.date, locale)}</p>
        <h2 className="font-display text-4xl">{event.title.toUpperCase()}</h2>
        <p className="mt-1 text-white/55">{event.theme}</p>
        <div className="mt-5">
          <DetailList
            rows={[
              [t.review.table, `${table.name} · ${t.zoneShort[table.zone]}`],
              [t.common.guests, String(guests)],
              [t.common.arrival, arrival],
              [t.common.headliner, headliner],
            ]}
          />
        </div>
        <div className="mt-6 flex items-end justify-between gap-4 border-t border-white/10 pt-4">
          <div>
            <p className="label">{j.share}</p>
            <p className="font-display text-4xl text-acid">
              {formatCurrency(share)}
            </p>
          </div>
          <p className="max-w-[12rem] text-right text-xs text-white/45">
            {j.shareNote(guests)}
          </p>
        </div>
      </div>

      <div className="mt-6 border border-white/10 p-6">
        {answer === "pending" && (
          <>
            <label className="block">
              <span className="label">{j.nameLabel}</span>
              <input
                value={name}
                maxLength={40}
                placeholder={j.namePlaceholder}
                onChange={(e) => setName(e.target.value)}
                className="mt-2 w-full"
              />
            </label>
            <div className="mt-4 flex flex-wrap gap-3">
              <button onClick={() => setAnswer("in")} className="btn btn-acid">
                <Check size={14} /> {j.imIn}
              </button>
              <button
                onClick={() => setAnswer("out")}
                className="btn btn-ghost"
              >
                {j.cantMake}
              </button>
            </div>
          </>
        )}

        {answer === "in" && (
          <>
            <h3 className="font-display text-3xl">{j.inTitle(displayName)}</h3>
            <p className="mt-2 text-sm text-white/55">{j.inText}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <button
                onClick={() => setPaid((p) => !p)}
                aria-pressed={paid}
                className={`btn ${paid ? "btn-acid" : "btn-ghost"}`}
              >
                {paid && <Check size={14} />}{" "}
                {paid ? j.paid : `${j.payShare} · ${formatCurrency(share)}`}
              </button>
              <button
                onClick={() => downloadIcs(summary, code)}
                className="btn btn-ghost"
              >
                <CalendarPlus size={14} /> {j.addCalendar}
              </button>
            </div>
            <p className="mt-3 text-xs text-white/40">{j.payNote}</p>
          </>
        )}

        {answer === "out" && (
          <>
            <h3 className="font-display text-3xl">{j.outTitle}</h3>
            <p className="mt-2 text-sm text-white/55">{j.outText}</p>
          </>
        )}

        {answer !== "pending" && (
          <button
            onClick={() => {
              setAnswer("pending");
              setPaid(false);
            }}
            className="label mt-5 underline underline-offset-4 hover:!text-white"
          >
            {j.changeAnswer}
          </button>
        )}
      </div>
    </section>
  );
}
