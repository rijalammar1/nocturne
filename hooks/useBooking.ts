import { useCallback, useEffect, useMemo, useState } from "react";
import {
  DEFAULT_ARRIVAL,
  DEFAULT_GUESTS,
  HOLD_SECONDS,
  MIN_NAME_LENGTH,
  WIZARD_STEPS,
} from "@/lib/constants";
import type { StepId } from "@/lib/constants";
import { EVENTS, TABLES } from "@/lib/data";
import {
  buildTimeline,
  calculateTotals,
  changeQuantity,
  createBookingCode,
  getTableStatus,
  setServingTime,
} from "@/lib/booking";
import { computeBill, evaluateDiscount, findDiscount } from "@/lib/billing";
import type { ApplyResult, PaymentMethod } from "@/lib/billing";
import { isPast } from "@/lib/events";
import { demandFor, priceFor } from "@/lib/pricing";
import type { BookingSummary, Cart, Table } from "@/lib/types";

const STEP_ORDER = WIZARD_STEPS.map((s) => s.id);
const NEEDS_DETAILS: StepId[] = ["table", "menu", "review"];

/** All reservation state and actions. Components stay presentational. */
export function useBooking(initialEventId: string | null = null) {
  const [step, setStep] = useState<StepId>("night");
  const [eventId, setEventId] = useState<string | null>(initialEventId);
  const [tableId, setTableId] = useState<string | null>(null);
  // Details form: starts empty so the visitor has to fill everything in.
  const [guestsInput, setGuestsInput] = useState<number | null>(null);
  const [arrivalInput, setArrivalInput] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [splitBill, setSplitBill] = useState<boolean | null>(null);
  const [cart, setCart] = useState<Cart>({});
  const [codes, setCodes] = useState<string[]>([]);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("qris");
  const [code, setCode] = useState<string | null>(null);
  const [holdUntil, setHoldUntil] = useState<number | null>(null);
  const [holdExpired, setHoldExpired] = useState(false);

  /** A night that is already over cannot be booked (e.g. an old /book?event=… link). */
  useEffect(() => {
    if (!eventId) return;
    const picked = EVENTS.find((e) => e.id === eventId);
    if (picked && isPast(picked, Date.now())) {
      setEventId(null);
      setTableId(null);
      setHoldUntil(null);
      setCodes([]);
    }
  }, [eventId]);

  const guests = guestsInput ?? DEFAULT_GUESTS;
  const arrival = arrivalInput ?? DEFAULT_ARRIVAL;
  const detailsComplete =
    guestsInput !== null &&
    arrivalInput !== null &&
    splitBill !== null &&
    name.trim().length >= MIN_NAME_LENGTH;

  const event = useMemo(
    () => EVENTS.find((e) => e.id === eventId) ?? null,
    [eventId],
  );
  const demand = useMemo(() => (event ? demandFor(event) : null), [event]);

  /** The selected table with demand pricing applied to its minimum spend. */
  const table = useMemo(() => {
    const base = TABLES.find((t) => t.id === tableId);
    return base ? { ...base, minSpend: priceFor(base, demand) } : null;
  }, [tableId, demand]);

  const lines = useMemo(() => buildTimeline(cart), [cart]);
  const totals = useMemo(() => calculateTotals(table, lines), [table, lines]);

  const bill = useMemo(
    () =>
      event && table
        ? computeBill({
            table,
            lines,
            event,
            arrival,
            codes,
            method: paymentMethod,
          })
        : null,
    [event, table, lines, arrival, codes, paymentMethod],
  );

  const summary: BookingSummary | null =
    event && table
      ? {
          event,
          table,
          guests,
          arrival,
          lines,
          totals,
          name: name.trim(),
          splitBill: splitBill ?? false,
        }
      : null;

  const statusOf = useCallback(
    (t: Table) => getTableStatus(t, event, guests, tableId),
    [event, guests, tableId],
  );

  const selectEvent = (id: string) => {
    const picked = EVENTS.find((e) => e.id === id);
    if (!picked || isPast(picked, Date.now())) return;
    setEventId(id);
    setTableId(null);
    setHoldUntil(null);
    setCodes([]);
  };

  /** The hold starts with the first table pick and keeps running while the user switches tables. */
  const selectTable = (id: string) => {
    if (!tableId) setHoldUntil(Date.now() + HOLD_SECONDS * 1000);
    setHoldExpired(false);
    setTableId(id);
  };

  const expireHold = useCallback(() => {
    setTableId(null);
    setHoldUntil(null);
    setHoldExpired(true);
    setStep("table");
  }, []);

  const setGuests = (count: number) => {
    setGuestsInput(count);
    setTableId((current) => {
      const selected = TABLES.find((t) => t.id === current);
      return selected && selected.capacity >= count ? current : null;
    });
  };

  /** One referral code and one promo code can be active at the same time; a new code replaces the same kind. */
  const applyCode = (raw: string): ApplyResult => {
    const value = raw.trim().toUpperCase();
    if (!event) return { ok: false, reason: "unknown" };
    if (codes.includes(value)) return { ok: false, reason: "duplicate" };
    const result = evaluateDiscount(value, {
      eventId: event.id,
      arrival,
      lines,
      orders: totals.orders,
    });
    if (!result.ok)
      return { ok: false, reason: result.reason, detail: result.detail };
    setCodes((current) => [
      ...current.filter((c) => findDiscount(c)?.kind !== result.rule.kind),
      value,
    ]);
    return { ok: true };
  };
  const removeCode = (value: string) =>
    setCodes((current) => current.filter((c) => c !== value));

  const stepIndex = STEP_ORDER.indexOf(step as (typeof STEP_ORDER)[number]);
  const canContinue =
    step === "night"
      ? !!event
      : step === "details"
        ? detailsComplete
        : step === "table"
          ? !!table
          : true;

  /** Table, menu and review stay locked until the details are complete. */
  const goTo = (id: StepId) =>
    setStep(NEEDS_DETAILS.includes(id) && !detailsComplete ? "details" : id);
  const next = () => {
    if (!canContinue) return;
    if (stepIndex >= 0 && stepIndex < STEP_ORDER.length - 1)
      setStep(STEP_ORDER[stepIndex + 1]);
  };
  const back = () => stepIndex > 0 && setStep(STEP_ORDER[stepIndex - 1]);

  const confirm = () => {
    setCode(createBookingCode());
    setHoldUntil(null);
    setStep("confirmed");
  };
  const reset = () => {
    setStep("night");
    setEventId(null);
    setTableId(null);
    setCart({});
    setCode(null);
    setGuestsInput(null);
    setArrivalInput(null);
    setName("");
    setSplitBill(null);
    setCodes([]);
    setPaymentMethod("qris");
    setHoldUntil(null);
    setHoldExpired(false);
  };

  return {
    step,
    stepIndex,
    event,
    table,
    demand,
    guests,
    arrival,
    lines,
    totals,
    summary,
    bill,
    code,
    cart,
    canContinue,
    guestsInput,
    arrivalInput,
    name,
    splitBill,
    detailsComplete,
    paymentMethod,
    holdUntil: table ? holdUntil : null,
    holdExpired,
    statusOf,
    selectEvent,
    selectTable,
    setGuests,
    setName,
    setSplitBill,
    setPaymentMethod,
    applyCode,
    removeCode,
    setArrival: setArrivalInput,
    changeQuantity: (itemId: string, delta: number) =>
      setCart((c) => changeQuantity(c, itemId, delta, arrival)),
    changeServingTime: (itemId: string, time: string) =>
      setCart((c) => setServingTime(c, itemId, time)),
    goTo,
    next,
    back,
    confirm,
    reset,
    expireHold,
  };
}
