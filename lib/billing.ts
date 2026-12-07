import { DISCOUNTS } from "./data/discounts";
import type { NightEvent, Table, TimelineLine } from "./types";

/** Sample rates: have the client's accountant confirm the real ones. */
export const SERVICE_RATE = 0.05;
export const TAX_RATE = 0.1; // applied to spend + service charge
export const BOOKING_FEE = 25_000; // non-refundable, paid now
export const DEPOSIT_RATE = 0.3; // share of the bill paid in advance
const DEPOSIT_ROUND_TO = 10_000;

export type PaymentMethod = "qris" | "bank" | "card";

/** Fee charged by the payment provider on what is paid now. Keep in sync with the labels in lib/i18n/billing. */
export const PAYMENT_METHODS: {
  id: PaymentMethod;
  rate: number;
  flat: number;
}[] = [
  { id: "qris", rate: 0.007, flat: 0 },
  { id: "bank", rate: 0, flat: 4_000 },
  { id: "card", rate: 0.029, flat: 2_000 },
];

export type DiscountKind = "referral" | "promo";

export type DiscountEffect =
  | { type: "percent"; percent: number; cap?: number; itemIds?: string[] }
  | { type: "fixed"; amount: number }
  | { type: "free-one"; itemId: string }
  | { type: "bogo"; itemId: string };

export interface DiscountRule {
  code: string;
  kind: DiscountKind;
  effect: DiscountEffect;
  /** Minimum pre-order subtotal needed to use the code. */
  minOrders?: number;
  eventIds?: string[];
  /** Guest must arrive before this time (HH:MM). */
  arrivalBefore?: string;
  referrer?: string;
}

export type DiscountReason =
  | "unknown"
  | "duplicate"
  | "event"
  | "arrival"
  | "minOrders"
  | "noOrders"
  | "needsItem"
  | "needsPair";

export type ApplyResult =
  | { ok: true }
  | { ok: false; reason: DiscountReason; detail?: string | number };

export interface DiscountContext {
  eventId: string;
  arrival: string;
  lines: TimelineLine[];
  orders: number;
}

export type DiscountResult =
  | { ok: true; rule: DiscountRule; amount: number }
  | { ok: false; reason: DiscountReason; detail?: string | number };

export interface AppliedDiscount {
  code: string;
  kind: DiscountKind;
  amount: number;
}
export interface RejectedCode {
  code: string;
  reason: DiscountReason;
  detail?: string | number;
}

export interface Bill {
  orders: number;
  minSpend: number;
  /** Part of the minimum spend not covered by pre-orders; spent at the venue. */
  topUp: number;
  spend: number;
  discounts: AppliedDiscount[];
  rejected: RejectedCode[];
  discountTotal: number;
  netSpend: number;
  serviceCharge: number;
  tax: number;
  bookingFee: number;
  /** Estimated bill: spend after discounts, service, tax and booking fee. */
  total: number;
  deposit: number;
  paymentFee: number;
  payNow: number;
  payAtVenue: number;
  method: PaymentMethod;
}

export const findDiscount = (code: string) =>
  DISCOUNTS.find((rule) => rule.code === code.trim().toUpperCase());

const lineTotal = (line: TimelineLine) => line.price * line.qty;

export function evaluateDiscount(
  code: string,
  ctx: DiscountContext,
): DiscountResult {
  const rule = findDiscount(code);
  if (!rule) return { ok: false, reason: "unknown" };
  if (rule.eventIds && !rule.eventIds.includes(ctx.eventId))
    return { ok: false, reason: "event" };
  if (rule.arrivalBefore && ctx.arrival >= rule.arrivalBefore)
    return { ok: false, reason: "arrival", detail: rule.arrivalBefore };
  if (rule.minOrders && ctx.orders < rule.minOrders)
    return { ok: false, reason: "minOrders", detail: rule.minOrders };

  const { effect } = rule;
  switch (effect.type) {
    case "percent": {
      const base = effect.itemIds
        ? ctx.lines
            .filter((l) => effect.itemIds!.includes(l.id))
            .reduce((sum, l) => sum + lineTotal(l), 0)
        : ctx.orders;
      if (base === 0) {
        return effect.itemIds
          ? { ok: false, reason: "needsItem", detail: effect.itemIds[0] }
          : { ok: false, reason: "noOrders" };
      }
      const raw = Math.round((base * effect.percent) / 100);
      return {
        ok: true,
        rule,
        amount: effect.cap ? Math.min(raw, effect.cap) : raw,
      };
    }
    case "fixed":
      if (ctx.orders === 0) return { ok: false, reason: "noOrders" };
      return { ok: true, rule, amount: Math.min(effect.amount, ctx.orders) };
    case "free-one": {
      const line = ctx.lines.find((l) => l.id === effect.itemId);
      return line
        ? { ok: true, rule, amount: line.price }
        : { ok: false, reason: "needsItem", detail: effect.itemId };
    }
    case "bogo": {
      const line = ctx.lines.find((l) => l.id === effect.itemId);
      if (!line || line.qty < 2)
        return { ok: false, reason: "needsPair", detail: effect.itemId };
      return { ok: true, rule, amount: Math.floor(line.qty / 2) * line.price };
    }
  }
}

interface BillInput {
  table: Table;
  lines: TimelineLine[];
  event: NightEvent;
  arrival: string;
  codes: string[];
  method: PaymentMethod;
}

export function computeBill({
  table,
  lines,
  event,
  arrival,
  codes,
  method,
}: BillInput): Bill {
  const orders = lines.reduce((sum, l) => sum + lineTotal(l), 0);
  const minSpend = table.minSpend;
  const spend = Math.max(minSpend, orders);
  const ctx: DiscountContext = { eventId: event.id, arrival, lines, orders };

  // Discounts apply to pre-orders and can never exceed them. Pre-orders count toward the minimum spend before discounts.
  let remaining = orders;
  const discounts: AppliedDiscount[] = [];
  const rejected: RejectedCode[] = [];
  for (const code of codes) {
    const result = evaluateDiscount(code, ctx);
    if (!result.ok) {
      rejected.push({ code, reason: result.reason, detail: result.detail });
      continue;
    }
    const amount = Math.min(result.amount, remaining);
    remaining -= amount;
    discounts.push({ code, kind: result.rule.kind, amount });
  }
  const discountTotal = orders - remaining;

  const netSpend = spend - discountTotal;
  const serviceCharge = Math.round(netSpend * SERVICE_RATE);
  const tax = Math.round((netSpend + serviceCharge) * TAX_RATE);
  const billable = netSpend + serviceCharge + tax;

  const deposit = Math.min(
    billable,
    Math.ceil((billable * DEPOSIT_RATE) / DEPOSIT_ROUND_TO) * DEPOSIT_ROUND_TO,
  );
  const fees =
    PAYMENT_METHODS.find((m) => m.id === method) ?? PAYMENT_METHODS[0];
  const paymentFee = Math.round(
    (deposit + BOOKING_FEE) * fees.rate + fees.flat,
  );

  return {
    orders,
    minSpend,
    topUp: Math.max(0, minSpend - orders),
    spend,
    discounts,
    rejected,
    discountTotal,
    netSpend,
    serviceCharge,
    tax,
    bookingFee: BOOKING_FEE,
    total: billable + BOOKING_FEE,
    deposit,
    paymentFee,
    payNow: deposit + BOOKING_FEE + paymentFee,
    payAtVenue: billable - deposit,
    method,
  };
}
