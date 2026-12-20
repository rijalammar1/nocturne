export type Zone = "VIP" | "Stage" | "Floor" | "Bar";
export type TableStatus = "available" | "reserved" | "selected" | "small";
export type MenuCategory =
  | "Food"
  | "Cocktails"
  | "Bottles"
  | "Dessert"
  | "Celebration";
export type EventKind = "weekly" | "special";

export interface Table {
  id: string;
  name: string;
  zone: Zone;
  x: number;
  z: number;
  capacity: number;
  minSpend: number;
}

export interface Act {
  dj: string;
  start: string;
  end: string;
  headliner?: boolean;
}

export interface Photographer {
  name: string;
  /** Instagram handle without the @, optional. */
  instagram?: string;
}

export interface NightEvent {
  id: string;
  date: string; // ISO yyyy-mm-dd
  /** Regular weekly night or a one-off special event. */
  kind: EventKind;
  title: string;
  theme: string;
  ticket: string;
  lineup: Act[];
  reserved: string[]; // table ids already taken
  photographer: Photographer;
  /** Google Drive folder with the event documentation. */
  photosUrl: string;
  /** Cover photo for the gallery. Comes from the backend later; a generated cover is drawn when it is missing. */
  cover?: string;
}

export interface MenuItem {
  id: string;
  name: string;
  desc: string;
  price: number;
  cat: MenuCategory;
  /** Shown big when there is no photo, or when the photo fails to load. */
  emoji: string;
  /** Photo URL (online link or a local path like /menu/burger.jpg). Optional. */
  image?: string;
}

export interface CartEntry {
  qty: number;
  time: string;
}
export type Cart = Record<string, CartEntry>;
export type TimelineLine = MenuItem & CartEntry;

export interface Totals {
  minSpend: number;
  orders: number;
  remaining: number;
  estimate: number;
}

export interface BookingSummary {
  event: NightEvent;
  table: Table;
  guests: number;
  arrival: string;
  lines: TimelineLine[];
  totals: Totals;
  /** Name the booking is under and whether the bill is split. Not set on invite pages. */
  name?: string;
  splitBill?: boolean;
}
