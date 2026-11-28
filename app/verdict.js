// The honest signal on each deal. The verdict is computed from the two prices alone, so it
// can never disagree with them: discount = (was - price) / was, rounded to a whole percent.
// The bands say, in plain words, how that discount usually behaves on Black Friday:
//   50%+  REAL DEAL  - half off a stated usual price is rare and worth acting on
//   30-49 STRONG     - a deep cut, well past a routine sale
//   20-29 GOOD       - a genuine saving over the usual price
//   10-19 MODEST     - something off, nothing to rush for
//   0-9   ROUTINE    - the kind of "sale" the store runs most weeks

export function discountPercent(deal) {
  return Math.round((1 - deal.price / deal.was) * 100);
}

export function savingYen(deal) {
  return deal.was - deal.price;
}

export function verdictFor(deal) {
  const off = discountPercent(deal);
  if (off >= 50) return { band: "real", label: "REAL DEAL", off };
  if (off >= 30) return { band: "strong", label: "STRONG", off };
  if (off >= 20) return { band: "good", label: "GOOD", off };
  if (off >= 10) return { band: "modest", label: "MODEST", off };
  return { band: "routine", label: "ROUTINE SALE", off };
}

export function formatYen(n) {
  return "¥" + n.toLocaleString("en-US");
}
