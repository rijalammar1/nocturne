"use client";
import { PAYMENT_METHODS } from "@/lib/billing";
import type { PaymentMethod } from "@/lib/billing";
import { useI18n } from "@/lib/i18n";
import { BILLING } from "@/lib/i18n/billing";

interface PaymentMethodsProps {
  value: PaymentMethod;
  onChange: (method: PaymentMethod) => void;
}

export default function PaymentMethods({
  value,
  onChange,
}: PaymentMethodsProps) {
  const { locale } = useI18n();
  const b = BILLING[locale];

  return (
    <fieldset>
      <legend className="label mb-3">{b.methodsTitle}</legend>
      <div role="radiogroup" className="grid gap-2">
        {PAYMENT_METHODS.map(({ id }) => {
          const m = b.methods[id];
          const selected = value === id;
          return (
            <button
              key={id}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => onChange(id)}
              className={`flex items-start gap-3 border p-3 text-left transition ${selected ? "border-acid bg-steel" : "border-white/15 hover:border-acid"}`}
            >
              <span
                aria-hidden
                className={`mt-1 h-3 w-3 shrink-0 rounded-full border ${selected ? "border-acid bg-acid" : "border-white/40"}`}
              />
              <span className="min-w-0 flex-1">
                <span className="block font-display text-lg">
                  {m.name.toUpperCase()}
                </span>
                <span className="block text-xs text-white/50">{m.text}</span>
              </span>
              <span className="label shrink-0">{m.fee}</span>
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
