import type { Table, TableStatus } from "@/lib/types";

export interface VenueViewProps {
  tables: Table[];
  statusOf: (table: Table) => TableStatus;
  onPick: (tableId: string) => void;
}

export type LightMode = "house" | "peak";
