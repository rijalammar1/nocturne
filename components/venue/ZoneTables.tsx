"use client";
import { TABLES } from "@/lib/data";
import { formatCurrency } from "@/lib/format";
import { useI18n } from "@/lib/i18n";
import { TABLE_INFO } from "@/lib/i18n/tables";
import type { Zone } from "@/lib/types";

interface ZoneTablesProps {
  zone: Zone;
  /** Hide the heading when a parent already shows one (e.g. an expandable summary). */
  showTitle?: boolean;
}

export default function ZoneTables({
  zone,
  showTitle = true,
}: ZoneTablesProps) {
  const { locale } = useI18n();
  const info = TABLE_INFO[locale];
  const tables = TABLES.filter((table) => table.zone === zone);

  return (
    <div className={showTitle ? "mt-8 max-w-md" : "mt-3"}>
      {showTitle && <p className="label">{info.labels.inZone}</p>}
      <ul
        className={`divide-y divide-white/10 border-y border-white/10 ${showTitle ? "mt-3" : ""}`}
      >
        {tables.map((table) => (
          <li key={table.id} className="py-3">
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
