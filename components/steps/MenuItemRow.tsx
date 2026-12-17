import { Clock, Minus, Plus } from "lucide-react";
import { SERVING_SLOTS } from "@/lib/constants";
import { formatCurrency } from "@/lib/format";
import { useI18n } from "@/lib/i18n";
import type { CartEntry, MenuItem } from "@/lib/types";
import MenuImage from "../ui/MenuImage";

interface MenuItemRowProps {
  item: MenuItem;
  entry?: CartEntry;
  onQuantityChange: (itemId: string, delta: number) => void;
  onTimeChange: (itemId: string, time: string) => void;
}

export default function MenuItemRow({
  item,
  entry,
  onQuantityChange,
  onTimeChange,
}: MenuItemRowProps) {
  const { t } = useI18n();
  const text = t.menu[item.id] ?? { name: item.name, desc: item.desc };

  return (
    <li
      className={`group flex flex-col bg-ink transition-shadow duration-300 ${
        entry
          ? "shadow-[inset_0_0_0_1px_var(--color-acid)]"
          : "hover:shadow-[inset_0_0_0_1px_rgb(255_255_255/.25)]"
      }`}
    >
      <div className="overflow-hidden">
        <MenuImage
          src={item.image}
          emoji={item.emoji}
          className="aspect-[4/3] w-full transition duration-700 ease-out group-hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col gap-4 p-4">
        <div>
          <p className="font-display text-2xl leading-tight">
            {text.name.toUpperCase()}
          </p>
          <p className="mt-1 text-sm text-white/50">{text.desc}</p>
          <p className="mt-2 text-sm text-acid">{formatCurrency(item.price)}</p>
        </div>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-3">
          {entry ? (
            <label className="flex items-center gap-2">
              <Clock size={13} className="text-white/45" />
              <select
                value={entry.time}
                onChange={(e) => onTimeChange(item.id, e.target.value)}
              >
                {SERVING_SLOTS.map((slot) => (
                  <option key={slot}>{slot}</option>
                ))}
              </select>
            </label>
          ) : (
            <span />
          )}
          <div className="flex items-center gap-3">
            {entry && (
              <>
                <button
                  aria-label={t.menuStep.removeOne}
                  className="btn btn-ghost !p-2"
                  onClick={() => onQuantityChange(item.id, -1)}
                >
                  <Minus size={14} />
                </button>
                <span
                  key={entry.qty}
                  className="tick w-4 text-center tabular-nums"
                >
                  {entry.qty}
                </span>
              </>
            )}
            <button
              aria-label={t.menuStep.addOne}
              className="btn btn-acid !p-2"
              onClick={() => onQuantityChange(item.id, 1)}
            >
              <Plus size={14} />
            </button>
          </div>
        </div>
      </div>
    </li>
  );
}
