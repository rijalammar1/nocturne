import { useState } from "react";
import { MENU_CATEGORIES } from "@/lib/constants";
import { MENU } from "@/lib/data";
import { formatCurrency } from "@/lib/format";
import { useI18n } from "@/lib/i18n";
import type { Cart, MenuCategory, TimelineLine, Totals } from "@/lib/types";
import Timeline from "../ui/Timeline";
import MenuItemRow from "./MenuItemRow";

interface MenuStepProps {
  cart: Cart;
  lines: TimelineLine[];
  totals: Totals;
  onQuantityChange: (itemId: string, delta: number) => void;
  onTimeChange: (itemId: string, time: string) => void;
}

export default function MenuStep({
  cart,
  lines,
  totals,
  onQuantityChange,
  onTimeChange,
}: MenuStepProps) {
  const { t } = useI18n();
  const [category, setCategory] = useState<MenuCategory>("Food");

  return (
    <section className="grid gap-8 lg:grid-cols-[1.5fr_1fr]">
      <div>
        <h2 className="font-display text-4xl">{t.menuStep.title}</h2>
        <div className="mt-4 flex flex-wrap gap-5 border-b border-white/10">
          {MENU_CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`label pb-3 ${c === category ? "!text-acid border-b border-acid" : ""}`}
            >
              {t.categories[c]}
            </button>
          ))}
        </div>
        <ul className="mt-6 grid gap-px border border-white/10 bg-white/10 sm:grid-cols-2">
          {MENU.filter((item) => item.cat === category).map((item) => (
            <MenuItemRow
              key={item.id}
              item={item}
              entry={cart[item.id]}
              onQuantityChange={onQuantityChange}
              onTimeChange={onTimeChange}
            />
          ))}
        </ul>
      </div>

      <aside className="h-fit border border-white/10 p-6 lg:sticky lg:top-24">
        <p className="label mb-4">{t.common.servingTimeline}</p>
        <Timeline lines={lines} />
        <div className="mt-5 border-t border-white/10 pt-4 text-sm">
          <div className="flex justify-between">
            <span className="text-white/50">{t.menuStep.orders}</span>
            <span>{formatCurrency(totals.orders)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-white/50">{t.menuStep.minLeft}</span>
            <span>{formatCurrency(totals.remaining)}</span>
          </div>
        </div>
      </aside>
    </section>
  );
}
