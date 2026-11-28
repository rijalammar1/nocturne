import { useCallback, useMemo, useState } from "react";
import { WIZARD_STEPS, DEFAULT_ARRIVAL, DEFAULT_GUESTS } from "@/lib/constants";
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
import type { BookingSummary, Cart, Table } from "@/lib/types";

const STEP_ORDER = WIZARD_STEPS.map((s) => s.id);

/** All reservation state and actions. Components stay presentational. */
export function useBooking() {
  const [step, setStep] = useState<StepId>("night");
  const [eventId, setEventId] = useState<string | null>(null);
  const [tableId, setTableId] = useState<string | null>(null);
  const [guests, setGuestsState] = useState(DEFAULT_GUESTS);
  const [arrival, setArrival] = useState(DEFAULT_ARRIVAL);
  const [cart, setCart] = useState<Cart>({});
  const [code, setCode] = useState<string | null>(null);

  const event = useMemo(
    () => EVENTS.find((e) => e.id === eventId) ?? null,
    [eventId],
  );
  const table = useMemo(
    () => TABLES.find((t) => t.id === tableId) ?? null,
    [tableId],
  );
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
  };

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
    setStep("confirmed");
  };
  const reset = () => {
    setStep("night");
    setEventId(null);
    setTableId(null);
    setCart({});
    setCode(null);
  };

  return {
    step,
    stepIndex,
    event,
    table,
    guests,
    arrival,
    lines,
    totals,
    summary,
    code,
    cart,
    canContinue,
    statusOf,
    selectEvent,
    selectTable: setTableId,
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
  };
}
