import type { Locale } from "./locale";

interface ViewerText {
  open: string;
  zoomIn: string;
  zoomOut: string;
  reset: string;
  close: string;
}

export const VIEWER: Record<Locale, ViewerText> = {
  en: {
    open: "Click to view",
    zoomIn: "Zoom in",
    zoomOut: "Zoom out",
    reset: "Reset zoom",
    close: "Close",
  },
  id: {
    open: "Klik untuk melihat",
    zoomIn: "Perbesar",
    zoomOut: "Perkecil",
    reset: "Atur ulang zoom",
    close: "Tutup",
  },
};
