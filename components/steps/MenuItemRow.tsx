import { Clock, Minus, Plus } from "lucide-react";
import { SERVING_SLOTS } from "@/lib/constants";
import { formatCurrency } from "@/lib/format";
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
  return (
    <li className="flex flex-wrap items-center gap-4 py-4">
      <div className="min-w-0 flex-1">
        <p className="text-lg">{item.name}</p>
        <p className="text-sm text-white/45">{item.desc}</p>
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
              aria-label="Remove one"
              className="btn btn-ghost !p-2"
              onClick={() => onQuantityChange(item.id, -1)}
            >
              <Minus size={14} />
            </button>
            <span className="w-4 text-center tabular-nums">{entry.qty}</span>
          </>
        )}
        <button
          aria-label="Add one"
          className="btn btn-acid !p-2"
          onClick={() => onQuantityChange(item.id, 1)}
        >
          <Plus size={14} />
        </button>
      </div>
    </li>
  );
}
