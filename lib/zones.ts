import type { Table, Zone } from "./types";

export interface Rating {
  label: string;
  value: number;
} // 1–5

export interface ZoneInfo {
  id: Zone;
  name: string;
  tagline: string;
  description: string;
  ratings: Rating[];
  bestFor: string;
  skipIf: string;
  /** Highlight rectangle on the floor plan (plan units). Regions never overlap. */
  region: { x: number; y: number; width: number; height: number };
  /** Label anchor and optional rotation. */
  labelAt: [x: number, y: number, rotate?: number];
}

export const ZONES: ZoneInfo[] = [
  {
    id: "VIP",
    name: "VIP Deck",
    tagline: "Above the room, away from the crush.",
    description:
      "A raised deck on the left with sofa seating for big groups. The best sightline across the whole floor, with room to actually hear each other.",
    ratings: [
      { label: "Energy", value: 3 },
      { label: "Sound", value: 3 },
      { label: "View", value: 5 },
      { label: "Privacy", value: 5 },
    ],
    bestFor: "Birthdays and big groups who want their own space.",
    skipIf: "You want to be in the middle of the crowd.",
    region: { x: -12.6, y: -8, width: 5.4, height: 16 },
    labelAt: [-9.9, 0.25],
  },
  {
    id: "Stage",
    name: "Stage Front",
    tagline: "Arm’s length from the booth.",
    description:
      "Tables right in front of the DJ booth. Loudest, closest, most intense: you watch the set from the front row.",
    ratings: [
      { label: "Energy", value: 5 },
      { label: "Sound", value: 5 },
      { label: "View", value: 4 },
      { label: "Privacy", value: 1 },
    ],
    bestFor: "Superfans of the headliner and loud, late nights.",
    skipIf: "You plan to have long conversations.",
    region: { x: -6.8, y: -9, width: 13.6, height: 3.4 },
    labelAt: [0, -7.1],
  },
  {
    id: "Floor",
    name: "Dance Floor",
    tagline: "See everything, step in anytime.",
    description:
      "Tables at the back of the dance floor. You see the whole room and you are in the crowd within seconds.",
    ratings: [
      { label: "Energy", value: 4 },
      { label: "Sound", value: 4 },
      { label: "View", value: 4 },
      { label: "Privacy", value: 2 },
    ],
    bestFor: "Groups who want to dance and still have a home base.",
    skipIf: "You want a quiet corner.",
    region: { x: -6.8, y: -5.2, width: 13.6, height: 14 },
    labelAt: [0, -0.4],
  },
  {
    id: "Bar",
    name: "Bar Side",
    tagline: "Short walk to the next round.",
    description:
      "Compact tables along the bar for quick top-ups and easy mingling. A good middle ground between the floor and a chat.",
    ratings: [
      { label: "Energy", value: 3 },
      { label: "Sound", value: 2 },
      { label: "View", value: 2 },
      { label: "Privacy", value: 3 },
    ],
    bestFor: "Small groups and drink-first evenings.",
    skipIf: "You want a clear view of the stage.",
    region: { x: 7.2, y: -7, width: 5.7, height: 14 },
    labelAt: [9.1, 0, -90],
  },
];

export function zoneStats(zone: Zone, tables: Table[]) {
  const inZone = tables.filter((t) => t.zone === zone);
  const seats = inZone.map((t) => t.capacity);
  return {
    tables: inZone.length,
    minSeats: Math.min(...seats),
    maxSeats: Math.max(...seats),
    fromSpend: Math.min(...inZone.map((t) => t.minSpend)),
  };
}
