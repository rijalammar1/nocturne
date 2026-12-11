import type { Zone } from "../types";

/** Unsplash CDN link from a photo id, e.g. "photo-1547210841-2ceb0c5f0679". */
const unsplash = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=70`;

export interface ZoneImage {
  src: string;
  /** Photographer name and the photo page, shown in the credits line. Leave out for your own photos. */
  author?: string;
  page?: string;
}

/**
 * Photo per zone. To use your own file instead, put it in public/spaces/ and write
 *   { src: '/spaces/vip.jpg' }
 */
export const ZONE_IMAGES: Record<Zone, ZoneImage> = {
  VIP: {
    src: unsplash("photo-1657208441550-0d2f172ceb3c"),
    author: "Scarlett Alt",
    page: "https://unsplash.com/photos/MWQORgyKBH8",
  },
  Stage: {
    src: unsplash("photo-1547210841-2ceb0c5f0679"),
    author: "Krys Amon",
    page: "https://unsplash.com/photos/person-using-dj-mixer-CfBlMP12zT8",
  },
  Floor: {
    src: unsplash("photo-1578736641330-3155e606cd40"),
    author: "A J.",
    page: "https://unsplash.com/photos/people-dancing-inside-room-with-green-lights-A_0C42zmz1Q",
  },
  Bar: {
    src: unsplash("photo-1760982192590-de2b005bb4d5"),
    author: "Jazmin Wong",
    page: "https://unsplash.com/photos/bar-with-rows-of-liquor-bottles-and-stools-aHDZ3pzo3S0",
  },
};
