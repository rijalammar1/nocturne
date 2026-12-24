import type { NightEvent } from "./types";

const DOORS_HOUR = 21;
const NIGHT_HOURS = 8; // doors 21:00 → roughly 05:00 the next morning

export const eventEndsAt = (event: NightEvent) =>
  new Date(
    `${event.date}T${String(DOORS_HOUR).padStart(2, "0")}:00:00`,
  ).getTime() +
  NIGHT_HOURS * 36e5;

/** A night is over once its window has closed. */
export const isPast = (event: NightEvent, now: number) =>
  now >= eventEndsAt(event);

/** Events that have not ended yet, in the order given. */
export const upcomingEvents = (events: NightEvent[], now: number) =>
  events.filter((event) => !isPast(event, now));

/** Photos are only shared once the event is over. */
export const hasPhotos = (event: NightEvent, now: number) => isPast(event, now);

/** False while the Drive link is still the placeholder from lib/data/events.ts. */
export const hasPhotoLink = (event: NightEvent) =>
  !event.photosUrl.includes("REPLACE_WITH_FOLDER_ID");
