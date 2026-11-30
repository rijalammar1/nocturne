import type { NightEvent, TimelineLine } from "../types";
import type { Dict } from "./en";

/** Applies translated theme/ticket text to an event (names stay as they are). */
export function localizeEvent(event: NightEvent, t: Dict): NightEvent {
  const text = t.events[event.id];
  return text ? { ...event, theme: text.theme, ticket: text.ticket } : event;
}

export function localizeLine(line: TimelineLine, t: Dict): TimelineLine {
  const text = t.menu[line.id];
  return text ? { ...line, name: text.name, desc: text.desc } : line;
}
