// Search, filter and sort state for the board. Pure functions over the deals array, so the
// same logic drives the list view and the counts shown on the filter controls.

import { discountPercent, savingYen } from "./verdict.js";

export const emptyFilters = {
  query: "",
  category: "All",
  store: "All",
  minOff: 0,
  realOnly: false,
  sort: "discount",
};

export function categoriesOf(deals) {
  return [...new Set(deals.map((d) => d.category))].sort();
}

export function storesOf(deals) {
  return [...new Set(deals.map((d) => d.store))].sort();
}

export function applyFilters(deals, f) {
  const q = f.query.trim().toLowerCase();
  const out = deals.filter((d) => {
    if (f.category !== "All" && d.category !== f.category) return false;
    if (f.store !== "All" && d.store !== f.store) return false;
    if (discountPercent(d) < f.minOff) return false;
    if (f.realOnly && discountPercent(d) < 50) return false;
    if (q) {
      const hay = (d.title + " " + d.titleJa + " " + d.store + " " + d.category).toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
  const by = {
    discount: (a, b) => discountPercent(b) - discountPercent(a) || savingYen(b) - savingYen(a),
    saving: (a, b) => savingYen(b) - savingYen(a),
    priceAsc: (a, b) => a.price - b.price,
    priceDesc: (a, b) => b.price - a.price,
  }[f.sort];
  return out.sort(by);
}
