import type { NightEvent, Zone } from "./types";

export const NIGHT_START = 21 * 60;
export const NIGHT_LENGTH = 6 * 60; // 21:00 → 03:00
export const NIGHT_STEP = 30;

const pad = (n: number) => String(n).padStart(2, "0");

/** Minutes since 21:00 → "HH:MM". */
export function formatNightClock(minute: number) {
  const t = (NIGHT_START + minute) % (24 * 60);
  return `${pad(Math.floor(t / 60))}:${pad(t % 60)}`;
}

/** "01:00" → minutes since 21:00 (times after midnight wrap to the next day). */
export function toNightMinutes(hhmm: string) {
  const [h, m] = hhmm.split(":").map(Number);
  let t = h * 60 + m;
  if (t < NIGHT_START) t += 24 * 60;
  return t - NIGHT_START;
}

export const actAt = (event: NightEvent, minute: number) =>
  event.lineup.find(
    (a) => minute >= toNightMinutes(a.start) && minute < toNightMinutes(a.end),
  )?.dj ?? null;

interface Profile {
  peak: number;
  width: number;
  level: number;
  floor: number;
}

/** Hours after 21:00 at which each zone is busiest. */
const PROFILES: Record<Zone, Profile> = {
  VIP: { peak: 3.5, width: 3, level: 0.7, floor: 0.25 },
  Stage: { peak: 4, width: 1.8, level: 1, floor: 0.08 },
  Floor: { peak: 4, width: 2.2, level: 0.95, floor: 0.1 },
  Bar: { peak: 2.5, width: 3, level: 0.75, floor: 0.3 },
};

/** Crowd density 0–1 for a zone at a given minute of the night. */
export function crowdAt(zone: Zone, minute: number) {
  const { peak, width, level, floor } = PROFILES[zone];
  const hours = minute / 60;
  return floor + (level - floor) * Math.exp(-(((hours - peak) / width) ** 2));
}

export type CrowdLevel = "quiet" | "warming" | "busy" | "packed";

export function crowdLevel(density: number): CrowdLevel {
  if (density < 0.25) return "quiet";
  if (density < 0.5) return "warming";
  if (density < 0.8) return "busy";
  return "packed";
}
