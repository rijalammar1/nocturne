import {
  ABOUT_IMAGES,
  CTA_IMAGE,
  HERO_IMAGE,
  NEON,
  REDBLUE,
  STATS_IMAGE,
} from "./section-images";
import type { SectionImage } from "./section-images";
import { ZONE_IMAGES } from "./zone-images";

/**
 * Photo behind each event poster. A real flyer registered in lib/data/flyers.ts always wins.
 * Use your own file with { src: '/posters/e1.jpg' } (put it in public/posters/).
 */
export const EVENT_PHOTOS: Record<string, SectionImage> = {
  e1: ZONE_IMAGES.Floor,
  e2: NEON,
  e3: ABOUT_IMAGES.large,
  e4: STATS_IMAGE,
  e5: CTA_IMAGE,
  e6: ABOUT_IMAGES.small,
  e7: ZONE_IMAGES.Stage,
  e8: REDBLUE,
  e9: HERO_IMAGE,
  e10: ZONE_IMAGES.Bar,
  e11: ZONE_IMAGES.VIP,
};

/** Optional different photo for one promo poster ("<eventId>:<index>"); the others use their event's photo. */
export const PROMO_PHOTOS: Record<string, SectionImage> = {
  "e1:0": HERO_IMAGE,
  "e1:1": ZONE_IMAGES.VIP,
  "e2:0": ZONE_IMAGES.Bar,
  "e2:1": REDBLUE,
  "e3:1": ZONE_IMAGES.Bar,
  "e4:0": ZONE_IMAGES.VIP,
  "e5:0": ZONE_IMAGES.VIP,
};

export const promoPhoto = (key: string, eventId: string) =>
  (PROMO_PHOTOS[key] ?? EVENT_PHOTOS[eventId])?.src;
