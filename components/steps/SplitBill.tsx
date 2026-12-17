"use client";
import { Check, Copy, ExternalLink } from "lucide-react";
import { useState } from "react";
import { formatCurrency } from "@/lib/format";
import { useI18n } from "@/lib/i18n";
import { JOIN } from "@/lib/i18n/join";
import { buildInviteUrl } from "@/lib/invite";
import type { BookingSummary } from "@/lib/types";

interface Member {
  name: string;
  paid: boolean;
}

interface SplitBillProps {
  summary: BookingSummary;
  code: string;
  /** Estimated bill including discounts, service charge, tax and fees. */
  total: number;
}

export default function SplitBill({ summary, code, total }: SplitBillProps) {
  const { t, locale } = useI18n();
  const { guests } = summary;

  const [members, setMembers] = useState<Member[]>(() =>
    Array.from({ length: guests }, (_, i) => ({ name: "", paid: i === 0 })),
  );
  const [copied, setCopied] = useState(false);

  const share = Math.ceil(total / guests);
  const paidCount = members.filter((m) => m.paid).length;
  const collected = Math.min(total, paidCount * share);

  // Names stay empty until edited, so defaults follow the language; the first guest is the booker.
  const displayName = (member: Member, index: number) =>
    member.name ||
    (index === 0 ? summary.name || t.split.you : t.split.guest(index));

  const update = (index: number, patch: Partial<Member>) =>
    setMembers((all) =>
      all.map((m, i) => (i === index ? { ...m, ...patch } : m)),
    );

  const inviteUrl = () =>
    buildInviteUrl(window.location.origin, code, {
      eventId: summary.event.id,
      tableId: summary.table.id,
      guests,
      arrival: summary.arrival,
      total,
    });

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(inviteUrl());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <section className="mt-8 border border-white/10 p-5 md:p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h3 className="font-display text-3xl leading-none">
            {t.split.title}
          </h3>
          <p className="mt-2 text-sm text-white/55">
            {t.split.each(formatCurrency(share), guests)}
          </p>
        </div>
        <div className="flex gap-2">
          <button onClick={copyLink} className="btn btn-ghost !py-2.5">
            {copied ? <Check size={14} /> : <Copy size={14} />}{" "}
            {copied ? t.split.copied : t.split.copyLink}
          </button>
          <button
            onClick={() => window.open(inviteUrl(), "_blank", "noopener")}
            aria-label={JOIN[locale].previewInvite}
            title={JOIN[locale].previewInvite}
            className="btn btn-ghost !px-3 !py-2.5"
          >
            <ExternalLink size={14} />
          </button>
        </div>
      </div>

      {/* One segment per guest; it lights up when that person has paid */}
      <div className="mt-5 flex gap-1" aria-hidden>
        {members.map((member, i) => (
          <span
            key={i}
            className={`h-2 flex-1 transition-colors duration-300 ${member.paid ? "bg-acid" : "bg-white/15"}`}
          />
        ))}
      </div>
      <p className="label mt-2">
        {t.split.collected(formatCurrency(collected), formatCurrency(total))}
      </p>

      <ul className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
        {members.map((member, i) => {
          const name = displayName(member, i);
          return (
            <li
              key={i}
              className={`flex items-center gap-2 border p-1.5 transition-colors ${
                member.paid ? "border-acid/60 bg-acid/10" : "border-white/15"
              }`}
            >
              <button
                onClick={() => update(i, { paid: !member.paid })}
                aria-pressed={member.paid}
                aria-label={`${name}: ${member.paid ? t.split.paid : t.split.pending}`}
                className={`grid h-8 w-8 shrink-0 place-items-center border text-xs tabular-nums transition ${
                  member.paid
                    ? "border-acid bg-acid text-black"
                    : "border-white/25 text-white/45 hover:border-acid hover:text-acid"
                }`}
              >
                {member.paid ? <Check size={14} strokeWidth={3} /> : i + 1}
              </button>
              <input
                aria-label={t.split.nameLabel(i + 1)}
                value={name}
                maxLength={30}
                onChange={(e) => update(i, { name: e.target.value })}
                className="min-w-0 flex-1 !border-0 !bg-transparent !px-1 !py-1 text-sm"
              />
            </li>
          );
        })}
      </ul>

      <p className="mt-3 text-xs text-white/40">{t.split.note}</p>
    </section>
  );
}
