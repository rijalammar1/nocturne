"use client";
import { X } from "lucide-react";
import { useState } from "react";
import type { ApplyResult, Bill } from "@/lib/billing";
import { formatCurrency } from "@/lib/format";
import { useI18n } from "@/lib/i18n";
import { BILLING } from "@/lib/i18n/billing";

interface CodeInputProps {
  bill: Bill;
  onApply: (raw: string) => ApplyResult;
  onRemove: (code: string) => void;
}

export default function CodeInput({ bill, onApply, onRemove }: CodeInputProps) {
  const { locale } = useI18n();
  const b = BILLING[locale];
  const [value, setValue] = useState("");
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(
    null,
  );

  const submit = () => {
    if (!value.trim()) return;
    const result = onApply(value);
    if (result.ok) {
      setValue("");
      setMessage({ ok: true, text: b.appliedOk });
    } else {
      setMessage({ ok: false, text: b.reasons(result.reason, result.detail) });
    }
  };

  return (
    <section>
      <label htmlFor="code-input" className="label mb-2 block">
        {b.codeTitle}
      </label>
      <div className="flex gap-2">
        <input
          id="code-input"
          value={value}
          maxLength={20}
          autoComplete="off"
          placeholder={b.codePlaceholder}
          onChange={(e) => {
            setValue(e.target.value.toUpperCase());
            setMessage(null);
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter") submit();
          }}
          className="min-w-0 flex-1 uppercase tracking-widest"
        />
        <button
          onClick={submit}
          disabled={!value.trim()}
          className="btn btn-ghost !py-2.5"
        >
          {b.apply}
        </button>
      </div>
      {message && (
        <p
          role="status"
          className={`mt-2 text-sm ${message.ok ? "text-acid" : "text-red-300"}`}
        >
          {message.text}
        </p>
      )}

      {(bill.discounts.length > 0 || bill.rejected.length > 0) && (
        <ul className="mt-3 space-y-2">
          {bill.discounts.map((d) => (
            <li
              key={d.code}
              className="flex items-center justify-between gap-3 border border-acid/40 px-3 py-2"
            >
              <span className="min-w-0">
                <span className="font-display text-lg text-acid">{d.code}</span>
                <span className="label ml-2">{b.kinds[d.kind]}</span>
                <span className="block truncate text-xs text-white/50">
                  {b.codes[d.code]?.about}
                </span>
              </span>
              <span className="flex shrink-0 items-center gap-3">
                <span className="tabular-nums text-acid">
                  −{formatCurrency(d.amount)}
                </span>
                <button
                  onClick={() => onRemove(d.code)}
                  aria-label={b.remove}
                  className="text-white/50 hover:text-acid"
                >
                  <X size={14} />
                </button>
              </span>
            </li>
          ))}
          {bill.rejected.map((r) => (
            <li
              key={r.code}
              className="flex items-center justify-between gap-3 border border-red-400/50 px-3 py-2"
            >
              <span className="min-w-0">
                <span className="font-display text-lg text-red-300">
                  {r.code}
                </span>
                <span className="block text-xs text-red-300/80">
                  {b.stale(b.reasons(r.reason, r.detail))}
                </span>
              </span>
              <button
                onClick={() => onRemove(r.code)}
                aria-label={b.remove}
                className="shrink-0 text-white/50 hover:text-acid"
              >
                <X size={14} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
