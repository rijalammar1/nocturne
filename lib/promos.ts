import { EVENTS } from "./data";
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

/** Every event promo, in date order. */
export function buildSpecials(locale: Locale): SpecialPromo[] {
  const info = EVENT_INFO[locale].events;
  return EVENTS.flatMap((event) =>
    (info[event.id]?.promos ?? []).map((promo, i) => ({
      key: `${event.id}:${i}`,
      event,
      ...promo,
    })),
  );
}
