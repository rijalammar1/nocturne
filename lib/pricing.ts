import { TABLES } from "./data";
import type { NightEvent, Table } from "./types";

export interface Demand {
  multiplier: number;
  level: "peak" | "high";
}

const ROUND_TO = 50_000;

/** Nights where many tables are already taken cost more. */
export function demandFor(event: NightEvent): Demand | null {
  const taken = event.reserved.length / TABLES.length;
  if (taken >= 0.6) return { multiplier: 1.25, level: "peak" };
  if (taken >= 0.4) return { multiplier: 1.1, level: "high" };
  return null;
}

export const priceFor = (table: Table, demand: Demand | null) =>
  demand
    ? Math.round((table.minSpend * demand.multiplier) / ROUND_TO) * ROUND_TO
    : table.minSpend;

export const surchargePercent = (demand: Demand) =>
  Math.round((demand.multiplier - 1) * 100);
