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
    <section className="mt-10 border border-white/10 p-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h3 className="font-display text-3xl">{t.split.title}</h3>
          <p className="mt-1 text-sm text-white/55">
            {t.split.each(formatCurrency(share), guests)}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button onClick={copyLink} className="btn btn-ghost !py-2.5">
            {copied ? <Check size={14} /> : <Copy size={14} />}{" "}
            {copied ? t.split.copied : t.split.copyLink}
          </button>
          <button
            onClick={() => window.open(inviteUrl(), "_blank", "noopener")}
            className="btn btn-ghost !py-2.5"
          >
            <ExternalLink size={14} /> {JOIN[locale].previewInvite}
          </button>
        </div>
      </div>

      <div className="mt-5">
        <div className="h-1.5 bg-white/10">
          <div
            className="h-full bg-acid transition-[width] duration-500"
            style={{ width: `${(paidCount / members.length) * 100}%` }}
          />
        </div>
        <p className="label mt-2">
          {t.split.collected(formatCurrency(collected), formatCurrency(total))}
        </p>
      </div>

      <ul className="mt-4 divide-y divide-white/10 border-y border-white/10">
        {members.map((member, i) => (
          <li key={i} className="flex items-center gap-3 py-3">
            <input
              aria-label={t.split.nameLabel(i + 1)}
              value={displayName(member, i)}
              onChange={(e) => update(i, { name: e.target.value })}
              className="min-w-0 flex-1"
            />
            <span className="hidden text-sm tabular-nums text-white/55 sm:block">
              {formatCurrency(share)}
            </span>
            <button
              onClick={() => update(i, { paid: !member.paid })}
              aria-pressed={member.paid}
              className={`btn !px-3 !py-2 ${member.paid ? "btn-acid" : "btn-ghost"}`}
            >
              {member.paid ? t.split.paid : t.split.pending}
            </button>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-xs text-white/40">{t.split.note}</p>
    </section>
  );
}
