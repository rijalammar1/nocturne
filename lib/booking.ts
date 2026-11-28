import { SERVING_SLOTS } from './constants';
import { MENU } from './data';
import type { Cart, NightEvent, Table, TableStatus, TimelineLine, Totals } from './types';

export function getTableStatus(table: Table, event: NightEvent | null, guests: number, selectedId: string | null): TableStatus {
  if (event?.reserved.includes(table.id)) return 'reserved';
  if (table.capacity < guests) return 'small';
  return table.id === selectedId ? 'selected' : 'available';
}

export const isSelectable = (status: TableStatus) => status === 'available' || status === 'selected';

export const countAvailableTables = (event: NightEvent, tables: Table[]) =>
  tables.filter((t) => !event.reserved.includes(t.id)).length;

/** Cart entries joined with menu data, ordered by serving time. */
export function buildTimeline(cart: Cart): TimelineLine[] {
  return MENU.flatMap((item) => (cart[item.id] ? [{ ...item, ...cart[item.id] }] : [])).sort(
    (a, b) => SERVING_SLOTS.indexOf(a.time) - SERVING_SLOTS.indexOf(b.time),
  );
}

export function calculateTotals(table: Table | null, lines: TimelineLine[]): Totals {
  const orders = lines.reduce((sum, l) => sum + l.price * l.qty, 0);
  const minSpend = table?.minSpend ?? 0;
  return { minSpend, orders, remaining: Math.max(0, minSpend - orders), estimate: Math.max(minSpend, orders) };
}

export function changeQuantity(cart: Cart, itemId: string, delta: number, defaultTime: string): Cart {
  const current = cart[itemId] ?? { qty: 0, time: defaultTime };
  const qty = current.qty + delta;
  if (qty > 0) return { ...cart, [itemId]: { ...current, qty } };
  const { [itemId]: _removed, ...rest } = cart;
  return rest;
}

export const setServingTime = (cart: Cart, itemId: string, time: string): Cart =>
  cart[itemId] ? { ...cart, [itemId]: { ...cart[itemId], time } } : cart;

export const createBookingCode = () => `NCT-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
