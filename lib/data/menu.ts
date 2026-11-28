import type { MenuItem } from '../types';

export const MENU: MenuItem[] = [
  { id: 'm1', cat: 'Food', name: 'Wagyu Smash Burger', desc: 'Double patty, pickles, burnt onion', price: 145_000 },
  { id: 'm2', cat: 'Food', name: 'Truffle Fries', desc: 'Parmesan, garlic aioli', price: 85_000 },
  { id: 'm3', cat: 'Food', name: 'Sharing Platter', desc: 'Wings, nuggets, dips — serves 4', price: 320_000 },
  { id: 'm4', cat: 'Cocktails', name: 'Acid Negroni', desc: 'Gin, bitter, lime cordial', price: 130_000 },
  { id: 'm5', cat: 'Cocktails', name: 'Lychee Martini', desc: 'Vodka, lychee, yuzu', price: 125_000 },
  { id: 'm6', cat: 'Cocktails', name: 'Smoked Old Fashioned', desc: 'Bourbon, demerara, cedar smoke', price: 140_000 },
  { id: 'm7', cat: 'Bottles', name: 'Vodka Bottle', desc: 'Premium, with mixers', price: 2_400_000 },
  { id: 'm8', cat: 'Bottles', name: 'Champagne Bottle', desc: 'Brut NV', price: 3_800_000 },
  { id: 'm9', cat: 'Dessert', name: 'Molten Chocolate', desc: 'Salted caramel core', price: 95_000 },
  { id: 'm10', cat: 'Dessert', name: 'Matcha Basque Cheesecake', desc: 'Served cold', price: 90_000 },
];
