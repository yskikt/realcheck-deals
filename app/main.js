// REALCHECK board wiring: the filter controls, the hash router (#/ for the board,
// #/deal/<id> for one deal) and the header stats. The board re-renders from the filter
// state on every change; nothing is fetched, all deals ship in data.js.

import { deals } from "./data.js";
import { applyFilters, categoriesOf, emptyFilters, storesOf } from "./filters.js";
import { dealCard, dealDetail, emptyState } from "./render.js";
import { discountPercent } from "./verdict.js";

const state = { ...emptyFilters };
const board = document.getElementById("board");
const detail = document.getElementById("detail");
const count = document.getElementById("result-count");

function fillSelect(id, values) {
  const el = document.getElementById(id);
  el.innerHTML = "";
  for (const v of ["All", ...values]) {
    const o = document.createElement("option");
    o.value = v;
    o.textContent = v;
    el.appendChild(o);
  }
}

function renderBoard() {
  const shown = applyFilters(deals, state);
  count.textContent = `${shown.length} of ${deals.length} deals`;
  board.innerHTML = shown.length ? shown.map(dealCard).join("") : emptyState();
}

function route() {
  const m = location.hash.match(/^#\/deal\/(.+)$/);
  if (m) {
    const deal = deals.find((d) => d.id === m[1]);
    if (deal) {
      detail.innerHTML = dealDetail(deal);
      detail.hidden = false;
      board.hidden = true;
      document.getElementById("controls").hidden = true;
      window.scrollTo(0, 0);
      return;
    }
  }
  detail.hidden = true;
  board.hidden = false;
  document.getElementById("controls").hidden = false;
  renderBoard();
}

function init() {
  fillSelect("f-category", categoriesOf(deals));
  fillSelect("f-store", storesOf(deals));
  // A filtered view can be shared as a link: ?q=, ?category=, ?store=, ?minOff=, ?sort= and
  // ?real=1 set the same controls a visitor would set by hand.
  const params = new URLSearchParams(location.search);
  if (params.get("q")) { state.query = params.get("q"); document.getElementById("f-search").value = state.query; }
  if (params.get("category") && categoriesOf(deals).includes(params.get("category"))) { state.category = params.get("category"); document.getElementById("f-category").value = state.category; }
  if (params.get("store") && storesOf(deals).includes(params.get("store"))) { state.store = params.get("store"); document.getElementById("f-store").value = state.store; }
  if (params.get("minOff")) { state.minOff = Number(params.get("minOff")) || 0; document.getElementById("f-discount").value = String(state.minOff); }
  if (params.get("sort")) { state.sort = params.get("sort"); document.getElementById("f-sort").value = state.sort; }
  if (params.get("real") === "1") { state.realOnly = true; document.getElementById("f-real").checked = true; }
  const top = Math.max(...deals.map(discountPercent));
  document.getElementById("stat-deals").textContent = deals.length;
  document.getElementById("stat-stores").textContent = storesOf(deals).length;
  document.getElementById("stat-top").textContent = `−${top}%`;

  document.getElementById("f-search").addEventListener("input", (e) => { state.query = e.target.value; renderBoard(); });
  document.getElementById("f-category").addEventListener("change", (e) => { state.category = e.target.value; renderBoard(); });
  document.getElementById("f-store").addEventListener("change", (e) => { state.store = e.target.value; renderBoard(); });
  document.getElementById("f-discount").addEventListener("change", (e) => { state.minOff = Number(e.target.value); renderBoard(); });
  document.getElementById("f-sort").addEventListener("change", (e) => { state.sort = e.target.value; renderBoard(); });
  document.getElementById("f-real").addEventListener("change", (e) => { state.realOnly = e.target.checked; renderBoard(); });
  window.addEventListener("hashchange", route);
  route();
}

init();
