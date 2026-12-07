import type { DiscountRule } from "../billing";

/** Referral codes belong to people; promo codes belong to the club. Sample data for the prototype. */
export const DISCOUNTS: DiscountRule[] = [
  {
    code: "RAKA10",
    kind: "referral",
    referrer: "Raka Pratama",
    effect: { type: "percent", percent: 10, cap: 200_000 },
  },
  {
    code: "NADIA10",
    kind: "referral",
    referrer: "Nadia Putri",
    effect: { type: "percent", percent: 10, cap: 200_000 },
  },
  {
    code: "WELCOME",
    kind: "promo",
    effect: { type: "percent", percent: 10, cap: 150_000 },
    minOrders: 300_000,
  },
  {
    code: "EARLY",
    kind: "promo",
    effect: { type: "fixed", amount: 100_000 },
    eventIds: ["e1"],
    arrivalBefore: "22:00",
  },
  {
    code: "BDAY",
    kind: "promo",
    effect: { type: "free-one", itemId: "m11" },
    eventIds: ["e2"],
  },
  {
    code: "BUDDY",
    kind: "promo",
    effect: { type: "bogo", itemId: "m4" },
    eventIds: ["e3"],
  },
  {
    code: "BUBBLES",
    kind: "promo",
    effect: { type: "percent", percent: 15, itemIds: ["m8"] },
    eventIds: ["e4"],
  },
];
