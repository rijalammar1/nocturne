import type { NightEvent } from "../types";

const drive = (folderId: string) =>
  `https://drive.google.com/drive/folders/${folderId}`;

export const EVENTS: NightEvent[] = [
  {
    id: "e1",
    date: "2026-12-04",
    kind: "weekly",
    title: "Low Frequency",
    theme: "Dub techno & deep warehouse",
    ticket: "Free entry before 23:00 · Rp 150.000 after",
    lineup: [
      { dj: "Mara Veil", start: "21:00", end: "23:00" },
      { dj: "Kōsei", start: "23:00", end: "01:00", headliner: true },
      { dj: "Tidal Room", start: "01:00", end: "03:00" },
    ],
    reserved: ["V1", "S2", "F2"],
    photographer: { name: "Raka Pratama" },
    photosUrl: drive("REPLACE_WITH_FOLDER_ID_E1"),
  },
  {
    id: "e2",
    date: "2026-12-05",
    kind: "weekly",
    title: "Acid Saturday",
    theme: "303 squelch, all night",
    ticket: "Rp 250.000 · includes one drink",
    lineup: [
      { dj: "Juno B", start: "21:00", end: "22:30" },
      { dj: "Pale Static", start: "22:30", end: "00:30" },
      { dj: "NØRA", start: "00:30", end: "03:00", headliner: true },
    ],
    reserved: ["V1", "V2", "S1", "S2", "F1", "B1"],
    photographer: { name: "Nadia Putri" },
    photosUrl: drive("REPLACE_WITH_FOLDER_ID_E2"),
  },
  {
    id: "e3",
    date: "2026-12-11",
    kind: "weekly",
    title: "Underground Social",
    theme: "House, garage & breaks",
    ticket: "Rp 100.000",
    lineup: [
      { dj: "Ciel", start: "21:00", end: "23:00" },
      { dj: "Dom Rivera", start: "23:00", end: "03:00", headliner: true },
    ],
    reserved: ["V3", "B2"],
    photographer: { name: "Dimas Arya" },
    photosUrl: drive("REPLACE_WITH_FOLDER_ID_E3"),
  },
  {
    id: "e4",
    date: "2026-12-12",
    kind: "weekly",
    title: "Hardgroove",
    theme: "Peak-time techno",
    ticket: "Rp 300.000",
    lineup: [
      { dj: "Arc/Light", start: "21:30", end: "23:30" },
      { dj: "Vanta", start: "23:30", end: "01:30", headliner: true },
      { dj: "Hex", start: "01:30", end: "03:30" },
    ],
    reserved: ["V1", "V2", "V3", "S1", "F3"],
    photographer: { name: "Salsa Wijaya" },
    photosUrl: drive("REPLACE_WITH_FOLDER_ID_E4"),
  },
  {
    id: "e5",
    date: "2026-12-31",
    kind: "special",
    title: "Year Zero",
    theme: "New Year's Eve countdown",
    ticket: "Rp 750.000 · tables only",
    lineup: [
      { dj: "Mara Veil", start: "21:00", end: "23:00" },
      { dj: "NØRA", start: "23:00", end: "01:00", headliner: true },
      { dj: "Kōsei", start: "01:00", end: "04:00" },
    ],
    reserved: ["V1", "V2", "S1", "S2", "F1", "F2", "B3"],
    photographer: { name: "Raka Pratama" },
    photosUrl: drive("REPLACE_WITH_FOLDER_ID_E5"),
  },
];
