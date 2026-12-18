import type { Locale } from "./locale";

interface HowText {
  /** Label of the header menu item that jumps to this section. */
  nav: string;
  eyebrow: string;
  title1: string;
  title2: string;
}

export const HOW: Record<Locale, HowText> = {
  en: {
    nav: "Your night",
    eyebrow: "Step by step",
    title1: "FOUR STEPS TO ",
    title2: "YOUR NIGHT.",
  },
  id: {
    nav: "Malammu",
    eyebrow: "Langkah demi langkah",
    title1: "EMPAT LANGKAH KE ",
    title2: "MALAMMU.",
  },
};
