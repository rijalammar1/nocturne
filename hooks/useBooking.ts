import { useCallback, useMemo, useState } from "react";
import {
  DEFAULT_ARRIVAL,
  DEFAULT_GUESTS,
  HOLD_SECONDS,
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
import { demandFor, priceFor } from "@/lib/pricing";
import type { BookingSummary, Cart, Table } from "@/lib/types";

const STEP_ORDER = WIZARD_STEPS.map((s) => s.id);

/** All reservation state and actions. Components stay presentational. */
export function useBooking(initialEventId: string | null = null) {
  const [step, setStep] = useState<StepId>("night");
  const [eventId, setEventId] = useState<string | null>(initialEventId);
  const [tableId, setTableId] = useState<string | null>(null);
  const [guests, setGuestsState] = useState(DEFAULT_GUESTS);
  const [arrival, setArrival] = useState(DEFAULT_ARRIVAL);
  const [cart, setCart] = useState<Cart>({});
  const [code, setCode] = useState<string | null>(null);
  const [holdUntil, setHoldUntil] = useState<number | null>(null);
  const [holdExpired, setHoldExpired] = useState(false);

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

  const summary: BookingSummary | null =
    event && table ? { event, table, guests, arrival, lines, totals } : null;

  const statusOf = useCallback(
    (t: Table) => getTableStatus(t, event, guests, tableId),
    [event, guests, tableId],
  );

  const selectEvent = (id: string) => {
    setEventId(id);
    setTableId(null);
    setHoldUntil(null);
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
    setGuestsState(count);
    setTableId((current) => {
      const selected = TABLES.find((t) => t.id === current);
      return selected && selected.capacity >= count ? current : null;
    });
  };

  const stepIndex = STEP_ORDER.indexOf(step as (typeof STEP_ORDER)[number]);
  const canContinue =
    step === "night" ? !!event : step === "table" ? !!table : true;
  const next = () =>
    stepIndex >= 0 &&
    stepIndex < STEP_ORDER.length - 1 &&
    setStep(STEP_ORDER[stepIndex + 1]);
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
    code,
    cart,
    canContinue,
    holdUntil: table ? holdUntil : null,
    holdExpired,
    statusOf,
    selectEvent,
    selectTable,
    setGuests,
    setArrival,
    changeQuantity: (itemId: string, delta: number) =>
      setCart((c) => changeQuantity(c, itemId, delta, arrival)),
    changeServingTime: (itemId: string, time: string) =>
      setCart((c) => setServingTime(c, itemId, time)),
    goTo: setStep,
    next,
    back,
    confirm,
    reset,
    expireHold,
  };
}
