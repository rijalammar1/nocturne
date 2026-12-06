import type { MenuCategory } from "./types";

const SLOT_START_MINUTES = 20 * 60;
const SLOT_STEP_MINUTES = 30;
const SLOT_COUNT = 14;

const toClock = (minutes: number) =>
  `${String(Math.floor(minutes / 60) % 24).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;

/** 20:00 → 02:30 in 30-minute steps. */
export const SERVING_SLOTS: string[] = Array.from(
  { length: SLOT_COUNT },
  (_, i) => toClock(SLOT_START_MINUTES + i * SLOT_STEP_MINUTES),
);
export const ARRIVAL_SLOTS = SERVING_SLOTS.slice(0, 8);

/** Fallbacks used downstream while the details form is still empty. */
export const DEFAULT_GUESTS = 4;
export const DEFAULT_ARRIVAL = "21:00";
export const MAX_GUESTS = 10;
export const MIN_NAME_LENGTH = 2;
export const FIRST_EVENT_MONTH = new Date(2026, 11, 1);
export const HOLD_SECONDS = 10 * 60;

export const MENU_CATEGORIES: MenuCategory[] = [
  "Food",
  "Cocktails",
  "Bottles",
  "Dessert",
  "Celebration",
];

export const WIZARD_STEPS = [
  { id: "night", label: "Night" },
  { id: "details", label: "Details" },
  { id: "table", label: "Table" },
  { id: "menu", label: "Menu" },
  { id: "review", label: "Review" },
] as const;

export type WizardStepId = (typeof WIZARD_STEPS)[number]["id"];
export type StepId = WizardStepId | "confirmed";
