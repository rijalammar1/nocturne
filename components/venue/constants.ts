import { Vector3 } from "three";
import type { TableStatus } from "@/lib/types";

export const ACCENT = "#c6ff00";
export const accentRgba = (opacity: number) => {
  return `rgba(198, 255, 0, ${opacity})`;
};

export const STATUS_COLORS: Record<TableStatus, string> = {
  available: "#e6e6e6",
  reserved: "#2b2b2b",
  small: "#4a4a4a",
  selected: ACCENT,
};

export const STATUS_LABEL_COLORS: Record<TableStatus, string> = {
  available: "#ffffff",
  reserved: "#666666",
  small: "#666666",
  selected: ACCENT,
};

export const EYE_HEIGHT = 1.9;
export const STAGE_FOCUS = new Vector3(0, 2.4, -10.5);
export const OVERVIEW_POSITION = new Vector3(0, 17, 19);
export const OVERVIEW_TARGET = new Vector3(0, 0, 0);
export const FLY_SPEED = 0.08;
export const ARRIVE_DISTANCE = 0.03;

export const FLIGHT_LIMITS = {
  minDistance: 0.001,
  maxDistance: 200,
  minPolarAngle: 0,
  maxPolarAngle: Math.PI,
} as const;

export const OVERVIEW_LIMITS = {
  minDistance: 8,
  maxDistance: 40,
  minPolarAngle: 0,
  maxPolarAngle: Math.PI / 2.1,
  enableZoom: true,
  enablePan: true,
  rotateSpeed: 1,
} as const;

export const SEAT_LIMITS = {
  minDistance: 0.01,
  maxDistance: 0.01,
  minPolarAngle: Math.PI * 0.3,
  maxPolarAngle: Math.PI * 0.72,
  enableZoom: false,
  enablePan: false,
  rotateSpeed: -0.35,
} as const;

export const LEGEND: { status: TableStatus; label: string }[] = [
  { status: "available", label: "Available" },
  { status: "selected", label: "Selected" },
  { status: "reserved", label: "Reserved" },
];

/* ---------- Guided tour ---------- */
export interface TourStop {
  title: string;
  text: string;
  position: Vector3;
  target: Vector3;
}

export const TOUR_STOPS: TourStop[] = [
  {
    title: "Entrance",
    text: "Step in from the street. The whole room opens up in front of you.",
    position: new Vector3(0, 2.2, 15),
    target: new Vector3(0, 1.5, -4),
  },
  {
    title: "The bar",
    text: "Fourteen metres of bar on the right: quick top-ups, no queue back to your table.",
    position: new Vector3(5, 2.4, 7),
    target: new Vector3(12.3, 1, 0),
  },
  {
    title: "Dance floor",
    text: "The grid lights up with the crowd. Tables sit around it, not on it.",
    position: new Vector3(0, 6, 8),
    target: new Vector3(0, 0, -2),
  },
  {
    title: "VIP deck",
    text: "Raised on the left: the best sightline across the whole room.",
    position: new Vector3(-5, 3.2, 6),
    target: new Vector3(-11.3, 0.8, -1),
  },
  {
    title: "Stage",
    text: "Front row to the booth. This is where the headliner lives.",
    position: new Vector3(0, 3, -3),
    target: new Vector3(0, 2, -10.5),
  },
];

export const TOUR_RATE = 2.5; // higher = snappier camera
export const TOUR_ARRIVE = 0.5;
export const TOUR_DWELL_SECONDS = 2.4;
