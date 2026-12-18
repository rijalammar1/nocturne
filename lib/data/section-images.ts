import { ZONE_IMAGES } from "./zone-images";

/** Unsplash CDN link from a photo id, e.g. "photo-1751922000706-4c19323ea8da". */
const unsplash = (id: string, width: number) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=70`;

export interface SectionImage {
  src: string;
  /** Photographer and photo page for the credit line. Leave both out for your own photos. */
  author?: string;
  page?: string;
}

const photo = (
  id: string,
  author: string,
  page: string,
  width = 1000,
): SectionImage => ({
  src: unsplash(id, width),
  author,
  page,
});

/** For your own file, use { src: '/sections/crowd.jpg' } with the file in public/sections/. */
export const STATS_IMAGE = photo(
  "photo-1751922000706-4c19323ea8da",
  "Axel Gallay",
  "https://unsplash.com/photos/people-are-dancing-in-a-crowded-club-with-bubbles-psTifTTSsOU",
  1600,
);

export const HERO_IMAGE = photo(
  "photo-1570872626485-d8ffea69f463",
  "Valentin bonjour",
  "https://unsplash.com/photos/concert-crowd-under-pink-stage-lights-TIdqm0Cl8UA",
  2000,
);

export const ABOUT_IMAGES = {
  large: photo(
    "photo-1545128485-c400e7702796",
    "Pim Myten",
    "https://unsplash.com/photos/people-partying-inside-room-m41k1lTzjVM",
    1000,
  ),
  small: photo(
    "photo-1657208431551-cbf415b8ef26",
    "Scarlett Alt",
    "https://unsplash.com/photos/teal-and-purple-nightclub-spotlights-QOajY0MNp8Y",
    600,
  ),
};

export const WHY_IMAGE = photo(
  "photo-1486556396467-d83d2b23514b",
  "Raphael Schaller",
  "https://unsplash.com/photos/people-and-smoke-photo-zbUvPw1wUIw",
  1000,
);

export const CTA_IMAGE = photo(
  "photo-1647885672601-da4e2f8eaf94",
  "Jonas Jaeken",
  "https://unsplash.com/photos/red-stage-lights-with-gold-confetti-WY1AqSH4dUQ",
  2000,
);

export const REDBLUE = photo(
  "photo-1550275994-cdc89cd1948f",
  "Bruno Thethe",
  "https://unsplash.com/photos/turned-on-red-and-blue-lights-Evp4iNF3DHQ",
  900,
);
export const NEON = photo(
  "photo-1599739291060-4578e77dac5d",
  "David von Diemar",
  "https://unsplash.com/photos/purple-orange-and-blue-lights-0BZcsD8UVmM",
  900,
);

/** Photos in the moving strip. */
export const STRIP_IMAGES: SectionImage[] = [
  ZONE_IMAGES.Stage,
  STATS_IMAGE,
  REDBLUE,
  ZONE_IMAGES.Floor,
  NEON,
  ZONE_IMAGES.Bar,
  ABOUT_IMAGES.large,
  ZONE_IMAGES.VIP,
];

/** One credit per photographer for every photo on the home page. */
export const HOME_CREDITS: { author: string; page: string }[] = (() => {
  const all: SectionImage[] = [
    HERO_IMAGE,
    ABOUT_IMAGES.large,
    ABOUT_IMAGES.small,
    WHY_IMAGE,
    CTA_IMAGE,
    ...STRIP_IMAGES,
    ...Object.values(ZONE_IMAGES),
  ];
  const seen = new Set<string>();
  const credits: { author: string; page: string }[] = [];
  for (const { author, page } of all) {
    if (author && page && !seen.has(author)) {
      seen.add(author);
      credits.push({ author, page });
    }
  }
  return credits;
})();
