import { ARRIVAL_SLOTS, MAX_GUESTS } from "./constants";
import { EVENTS, TABLES } from "./data";
import type { NightEvent, Table } from "./types";

export type RawParams = Record<string, string | string[] | undefined>;

export interface InviteData {
  code: string;
  event: NightEvent;
  table: Table;
  guests: number;
  arrival: string;
  total: number;
  share: number;
}

interface InviteSource {
  eventId: string;
  tableId: string;
  guests: number;
  arrival: string;
  total: number;
}

const MAX_TOTAL = 1_000_000_000;
const first = (value: string | string[] | undefined) =>
  Array.isArray(value) ? value[0] : value;

export function buildInviteUrl(
  origin: string,
  code: string,
  source: InviteSource,
) {
  const query = new URLSearchParams({
    e: source.eventId,
    t: source.tableId,
    g: String(source.guests),
    a: source.arrival,
    s: String(source.total),
  });
  return `${origin}/join/${encodeURIComponent(code)}?${query}`;
}

/** Returns null for anything that does not look like a link we generated. */
export function parseInvite(
  code: string,
  params: RawParams,
): InviteData | null {
  const event = EVENTS.find((e) => e.id === first(params.e));
  const table = TABLES.find((t) => t.id === first(params.t));
  const guests = Number(first(params.g));
  const total = Number(first(params.s));
  const arrival = first(params.a) ?? "";

  if (!event || !table) return null;
  if (!/^NCT-[A-Z0-9]{1,8}$/.test(code)) return null;
  if (!Number.isInteger(guests) || guests < 1 || guests > MAX_GUESTS)
    return null;
  if (!ARRIVAL_SLOTS.includes(arrival)) return null;
  if (!Number.isFinite(total) || total <= 0 || total > MAX_TOTAL) return null;

  return {
    code,
    event,
    table,
    guests,
    arrival,
    total,
    share: Math.ceil(total / guests),
  };
}
