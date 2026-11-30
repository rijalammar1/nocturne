import { Clock, Minus, Plus } from "lucide-react";
import { SERVING_SLOTS } from "@/lib/constants";
import { formatCurrency } from "@/lib/format";
import { useI18n } from "@/lib/i18n";
import type { CartEntry, MenuItem } from "@/lib/types";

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
    <li className="flex flex-wrap items-center gap-4 py-4">
      <div className="min-w-0 flex-1">
        <p className="text-lg">{text.name}</p>
        <p className="text-sm text-white/45">{text.desc}</p>
        <p className="mt-1 text-sm text-acid">{formatCurrency(item.price)}</p>
      </div>
      {entry && (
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
            <span className="w-4 text-center tabular-nums">{entry.qty}</span>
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
    </li>
  );
}
