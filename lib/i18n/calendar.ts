import type { Locale } from "./locale";

interface CalendarText {
  weekly: string;
  special: string;
}

export const CALENDAR: Record<Locale, CalendarText> = {
  en: { weekly: "Weekly event", special: "Special event" },
  id: { weekly: "Event mingguan", special: "Event spesial" },
};
