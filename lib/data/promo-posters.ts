/**
 * Optional real poster images per promo. Put the files in public/specials/ and list them here, e.g.
 *   'e1:1': '/specials/early-table-deal.jpg',
 * The key is "<eventId>:<position of the promo in that event>" (see lib/i18n/event-info).
 * Promos without an entry, or whose image fails to load, use the poster generated from the promo text.
 */
export const PROMO_POSTERS: Record<string, string> = {};
