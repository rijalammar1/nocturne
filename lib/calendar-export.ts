import type { BookingSummary } from "./types";

const pad = (n: number) => String(n).padStart(2, "0");

/** Floating local time (no timezone), e.g. 20261204T210000. */
function local(date: string, time: string, addHours = 0) {
  const d = new Date(`${date}T${time}:00`);
  d.setHours(d.getHours() + addHours);
  return `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(d.getHours())}${pad(d.getMinutes())}00`;
}

const escapeText = (s: string) =>
  s.replace(/[\\,;]/g, (m) => `\\${m}`).replace(/\n/g, "\\n");

export function buildIcs(
  { event, table, guests, arrival, lines }: BookingSummary,
  code: string,
) {
  const orders = lines.map((l) => `${l.time} ${l.qty}x ${l.name}`).join("\n");
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//NOCTURNE//Reservations//EN",
    "BEGIN:VEVENT",
    `UID:${code}@nocturne`,
    `DTSTAMP:${new Date().toISOString().replace(/[-:]|\.\d{3}/g, "")}`,
    `DTSTART:${local(event.date, arrival)}`,
    `DTEND:${local(event.date, arrival, 5)}`,
    `SUMMARY:${escapeText(`${event.title} · Table ${table.name}`)}`,
    `DESCRIPTION:${escapeText(`Booking ${code}\n${guests} guests\n${orders}`)}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}

export function downloadIcs(summary: BookingSummary, code: string) {
  const blob = new Blob([buildIcs(summary, code)], {
    type: "text/calendar;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `nocturne-${code}.ics`;
  link.click();
  URL.revokeObjectURL(url);
}
