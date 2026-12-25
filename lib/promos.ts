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

/**
 * Every event promo, in date order. Pass `now` to put the promos of nights still to come first
 * and those of nights that are over after them (they stay in the list).
 */
export function buildSpecials(
  locale: Locale,
  now: number | null = null,
): SpecialPromo[] {
  const info = EVENT_INFO[locale].events;
  const all = EVENTS.flatMap((event) =>
    (info[event.id]?.promos ?? []).map((promo, i) => ({
      key: `${event.id}:${i}`,
      event,
      ...promo,
    })),
  );
  if (now === null) return all;
  return [
    ...all.filter((promo) => !isPast(promo.event, now)),
    ...all.filter((promo) => isPast(promo.event, now)),
  ];
}
