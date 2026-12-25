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

/** One menu item as a compact card: picture on the left, details and controls on the right. */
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
      className={`group flex gap-3 border p-3 transition-colors duration-300 ${
        entry
          ? "border-acid bg-acid/5"
          : "border-white/10 bg-ink/70 hover:border-white/30"
      }`}
    >
      <div className="h-24 w-24 shrink-0 overflow-hidden">
        <MenuImage
          src={item.image}
          emoji={item.emoji}
          className="h-full w-full transition duration-700 ease-out group-hover:scale-110"
        />
      </div>

      <div className="flex min-w-0 flex-1 flex-col">
        <p className="font-display text-xl leading-tight">
          {text.name.toUpperCase()}
        </p>
        <p className="mt-0.5 line-clamp-2 text-xs text-white/50">{text.desc}</p>

        <div className="mt-auto flex items-center justify-between gap-2 pt-2">
          <span className="text-sm text-acid">
            {formatCurrency(item.price)}
          </span>
          <div className="flex items-center gap-2">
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

        {entry && (
          <label className="mt-2 flex items-center gap-2">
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
        )}
      </div>
    </li>
  );
}
