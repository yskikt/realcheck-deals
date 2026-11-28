// Rendering: the deal card used on the board, and the detail view for one deal.
// Everything is built from the deal's own fields; prices and the discount always come from
// verdict.js so the numbers on the card, the detail page and the verdict can never disagree.

import { discountPercent, formatYen, savingYen, verdictFor } from "./verdict.js";

function esc(s) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

export function verdictChip(deal) {
  const v = verdictFor(deal);
  return `<span class="chip chip-${v.band}">${v.label} · −${v.off}%</span>`;
}

export function dealCard(deal) {
  const off = discountPercent(deal);
  return `<article class="card">
    <div class="card-top">
      <span class="store">${esc(deal.store)}</span>
      ${verdictChip(deal)}
    </div>
    <h3 class="card-title"><a href="#/deal/${deal.id}">${esc(deal.title)}</a></h3>
    <p class="card-title-ja">${esc(deal.titleJa)}</p>
    <p class="price-row">
      <span class="price">${formatYen(deal.price)}</span>
      <span class="was">${formatYen(deal.was)}</span>
      <span class="save">Save ${formatYen(savingYen(deal))}</span>
    </p>
    <p class="note">${esc(deal.note)}</p>
    <p class="meta">Checked ${esc(deal.checked)} · Source: ${esc(deal.source)}</p>
    <p class="card-actions">
      <a class="btn-store" href="${esc(deal.url)}" target="_blank" rel="noopener">View at ${esc(deal.store.split(" — ")[0])} →</a>
      <a class="btn-detail" href="#/deal/${deal.id}">Details</a>
    </p>
  </article>`;
}

export function dealDetail(deal) {
  const off = discountPercent(deal);
  const v = verdictFor(deal);
  return `<article class="detail">
    <p><a class="back" href="#/">← All deals</a></p>
    <div class="card-top">
      <span class="store">${esc(deal.store)}</span>
      ${verdictChip(deal)}
    </div>
    <h2>${esc(deal.title)}</h2>
    <p class="card-title-ja">${esc(deal.titleJa)}</p>
    <div class="detail-prices">
      <div><span class="dp-label">Sale price</span><span class="dp-value price">${formatYen(deal.price)}</span></div>
      <div><span class="dp-label">Usual price</span><span class="dp-value was">${formatYen(deal.was)}</span></div>
      <div><span class="dp-label">You save</span><span class="dp-value save">${formatYen(savingYen(deal))} (−${off}%)</span></div>
    </div>
    <h3>Why this verdict: ${v.label}</h3>
    <p>${esc(deal.note)}</p>
    ${deal.code ? `<p>Code: <code class="code">${esc(deal.code)}</code> (enter it where the note describes).</p>` : ""}
    <h3>Checked</h3>
    <p>Price read on ${esc(deal.checked)}. Source: ${esc(deal.source)}. Category: ${esc(deal.category)}.</p>
    <p><a class="btn-store big" href="${esc(deal.url)}" target="_blank" rel="noopener">View this deal at ${esc(deal.store.split(" — ")[0])} →</a></p>
  </article>`;
}

export function emptyState() {
  return `<div class="empty"><h3>No deals match</h3><p>Loosen a filter — or switch the discount floor off. Every deal on the board was checked on 2026-11-28.</p></div>`;
}
