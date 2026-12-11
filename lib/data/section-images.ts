/** Unsplash CDN link from a photo id, e.g. "photo-1751922000706-4c19323ea8da". */
const unsplash = (id: string, width = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=70`;

export interface SectionImage {
  src: string;
  /** Photographer and photo page for the credit line. Leave both out for your own photos. */
  author?: string;
  page?: string;
}

/** Background photo of the stats strip. For your own file, use { src: '/sections/crowd.jpg' } from public/sections/. */
export const STATS_IMAGE: SectionImage = {
  src: unsplash("photo-1751922000706-4c19323ea8da"),
  author: "Axel Gallay",
  page: "https://unsplash.com/photos/people-are-dancing-in-a-crowded-club-with-bubbles-psTifTTSsOU",
};
