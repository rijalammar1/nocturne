import { EVENTS } from "./data";
import { isPast } from "./events";
import { EVENT_INFO } from "./i18n/event-info";
import type { Locale } from "./i18n/locale";
import type { NightEvent } from "./types";

export interface SpecialPromo {
  /** "<eventId>:<index>", used to attach a real poster image. */
  key: string;
  event: NightEvent;
  title: string;
  text: string;
  code?: string;
}

/** Every promo of an event that has not ended yet, in date order. Pass now = null to include all events. */
export function buildSpecials(
  locale: Locale,
  now: number | null = null,
): SpecialPromo[] {
  const info = EVENT_INFO[locale].events;
  return EVENTS.filter((event) => now === null || !isPast(event, now)).flatMap(
    (event) =>
      (info[event.id]?.promos ?? []).map((promo, i) => ({
        key: `${event.id}:${i}`,
        event,
        ...promo,
      })),
  );
}
