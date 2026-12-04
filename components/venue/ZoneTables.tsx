"use client";
import { TABLES } from "@/lib/data";
import { formatCurrency } from "@/lib/format";
import { useI18n } from "@/lib/i18n";
import { TABLE_INFO } from "@/lib/i18n/tables";
import type { Zone } from "@/lib/types";

export default function ZoneTables({ zone }: { zone: Zone }) {
  const { locale } = useI18n();
  const info = TABLE_INFO[locale];
  const tables = TABLES.filter((table) => table.zone === zone);

  return (
    <div className="mt-8 max-w-md">
      <p className="label">{info.labels.inZone}</p>
      <ul className="mt-3 divide-y divide-white/10 border-y border-white/10">
        {tables.map((table) => (
          <li key={table.id} className="py-4">
            <div className="flex items-baseline justify-between gap-4">
              <span className="font-display text-2xl text-acid">
                {table.name}
              </span>
              <span className="label">
                {table.capacity} pax · {formatCurrency(table.minSpend)}
              </span>
            </div>
            <p className="mt-1 text-sm text-white/60">
              {info.tables[table.id]?.summary}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
