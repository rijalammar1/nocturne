import { Bell, Check } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import type { Table } from "@/lib/types";

interface WaitingListProps {
  tables: Table[];
  notified: string[];
  onToggle: (tableId: string) => void;
}

export default function WaitingList({
  tables,
  notified,
  onToggle,
}: WaitingListProps) {
  const { t } = useI18n();
  if (!tables.length) return null;

  return (
    <section className="border border-white/10 p-6">
      <h3 className="font-display text-2xl">{t.waiting.title}</h3>
      <p className="mt-1 text-sm text-white/50">{t.waiting.text}</p>
      <ul className="mt-4 divide-y divide-white/10 border-y border-white/10">
        {tables.map((table) => {
          const on = notified.includes(table.id);
          return (
            <li
              key={table.id}
              className="flex items-center justify-between gap-3 py-3"
            >
              <span className="text-sm">
                <span className="font-display text-lg">{table.name}</span>
                <span className="ml-2 text-white/50">
                  {t.zoneShort[table.zone]} · {table.capacity} pax
                </span>
              </span>
              <button
                onClick={() => onToggle(table.id)}
                aria-pressed={on}
                className={`btn !px-3 !py-2 ${on ? "btn-acid" : "btn-ghost"}`}
              >
                {on ? <Check size={13} /> : <Bell size={13} />}{" "}
                {on ? t.waiting.notifying : t.waiting.notify}
              </button>
            </li>
          );
        })}
      </ul>
      <p className="mt-3 text-xs text-white/40">{t.waiting.note}</p>
    </section>
  );
}
