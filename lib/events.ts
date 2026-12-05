import type { NightEvent } from "./types";

const DOORS_HOUR = 21;
const NIGHT_HOURS = 8; // doors 21:00 → roughly 05:00 the next morning

export const eventEndsAt = (event: NightEvent) =>
  new Date(
    `${event.date}T${String(DOORS_HOUR).padStart(2, "0")}:00:00`,
  ).getTime() +
  NIGHT_HOURS * 36e5;

/** Photos are only shared once the event is over. */
export const hasPhotos = (event: NightEvent, now: number) =>
  now >= eventEndsAt(event);
