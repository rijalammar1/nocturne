import type { Locale } from "./locale";

interface SoundText {
  label: string;
  play: string;
  pause: string;
  next: string;
  previous: string;
  close: string;
  collapse: string;
  expand: string;
}

export const SOUND: Record<Locale, SoundText> = {
  en: {
    label: "Music player",
    play: "Play",
    pause: "Pause",
    next: "Next track",
    previous: "Previous track",
    close: "Turn sound off",
    collapse: "Minimize player",
    expand: "Expand player",
  },
  id: {
    label: "Pemutar musik",
    play: "Putar",
    pause: "Jeda",
    next: "Lagu berikutnya",
    previous: "Lagu sebelumnya",
    close: "Matikan suara",
    collapse: "Perkecil pemutar",
    expand: "Perbesar pemutar",
  },
};
