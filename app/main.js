// DealHound — renders the deal list, search, filters and sorting.
// All prices come from deals.js; discounts are computed here from the two
// prices so the numbers on every card always add up.
import { DEALS, CATEGORIES, STORES, CHECKED_AT } from "./deals.js";

const grid = document.getElementById("grid");
const searchInput = document.getElementById("search");
const sortSelect = document.getElementById("sort");
const resultLine = document.getElementById("result-line");
const emptyNote = document.getElementById("empty");
const catRow = document.getElementById("cat-filters");
const storeRow = document.getElementById("store-filters");
const dealRow = document.getElementById("deal-filters");

const state = { query: "", cat: "all", store: "all", deal: "all", sort: "discount" };

function money(n) {
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}
function pctOff(d) {
  return Math.round((1 - d.sale / d.usual) * 100);
}
function saved(d) {
  return d.usual - d.sale;
}
function verdictClass(v) {
  if (v === "NEW LOW") return "newlow";
  if (v === "STRONG PRICE") return "strong";
  return "routine";
}

function buildChips(row, items, key, labelAll) {
  const all = document.createElement("button");
  all.type = "button";
  all.className = "chip active";
  all.textContent = labelAll;
  all.dataset[key] = "all";
  row.appendChild(all);
  for (const item of items) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "chip";
    b.textContent = item;
    b.dataset[key] = item;
    row.appendChild(b);
  }
  row.addEventListener("click", (ev) => {
    const btn = ev.target.closest("button");
    if (!btn) return;
    state[key] = btn.dataset[key];
    row.querySelectorAll(".chip").forEach((c) => c.classList.toggle("active", c === btn));
    render();
  });
}

buildChips(catRow, CATEGORIES, "cat", "All categories");
buildChips(storeRow, STORES, "store", "All stores");
dealRow.addEventListener("click", (ev) => {
  const btn = ev.target.closest("button");
  if (!btn) return;
  state.deal = btn.dataset.deal;
  dealRow.querySelectorAll(".chip").forEach((c) => c.classList.toggle("active", c === btn));
  render();
});

function matches(d) {
  if (state.cat !== "all" && d.cat !== state.cat) return false;
  if (state.store !== "all" && d.store !== state.store) return false;
  if (state.deal === "NEW LOW" && d.verdict !== "NEW LOW") return false;
  if (state.deal === "STRONG PRICE" && d.verdict !== "STRONG PRICE") return false;
  if (state.deal === "40" && pctOff(d) < 40) return false;
  if (state.deal === "50" && pctOff(d) < 50) return false;
  if (state.query) {
    const q = state.query.toLowerCase();
    const hay = (d.product + " " + d.store + " " + d.cat).toLowerCase();
    if (!hay.includes(q)) return false;
  }
  return true;
}

const verdictRank = { "NEW LOW": 0, "STRONG PRICE": 1, "ROUTINE SALE": 2 };

function sortDeals(list) {
  const arr = list.slice();
  if (state.sort === "discount") arr.sort((a, b) => pctOff(b) - pctOff(a) || saved(b) - saved(a));
  else if (state.sort === "saved") arr.sort((a, b) => saved(b) - saved(a));
  else if (state.sort === "price-asc") arr.sort((a, b) => a.sale - b.sale);
  else if (state.sort === "price-desc") arr.sort((a, b) => b.sale - a.sale);
  else if (state.sort === "verdict") arr.sort((a, b) => verdictRank[a.verdict] - verdictRank[b.verdict] || pctOff(b) - pctOff(a));
  return arr;
}

function cardHtml(d) {
  const off = pctOff(d);
  return `<article class="card">
    <div class="card-top"><span class="store">${d.store}</span><span class="cat">${d.cat}</span></div>
    <h3>${d.product}</h3>
    <div class="price-row">
      <span class="sale">${money(d.sale)}</span>
      <span class="usual">${money(d.usual)}</span>
      <span class="off">${off}% off</span>
      <span class="saved">save ${money(saved(d))}</span>
    </div>
    <p><span class="badge ${verdictClass(d.verdict)}">${d.verdict}</span></p>
    <p class="why">${d.why}</p>
    <p class="meta">Checked ${CHECKED_AT} &middot; source: ${d.source}</p>
    <a class="store-link" href="${d.link}" target="_blank" rel="noopener">View at ${d.store} &rarr;</a>
  </article>`;
}

function render() {
  const list = sortDeals(DEALS.filter(matches));
  grid.innerHTML = list.map(cardHtml).join("");
  emptyNote.hidden = list.length !== 0;
  const total = DEALS.length;
  resultLine.textContent = list.length === total
    ? `Showing all ${total} deals, sorted by ${sortSelect.options[sortSelect.selectedIndex].text.toLowerCase()}.`
    : `Showing ${list.length} of ${total} deals.`;
}

searchInput.addEventListener("input", () => {
  state.query = searchInput.value.trim();
  render();
});
sortSelect.addEventListener("change", () => {
  state.sort = sortSelect.value;
  render();
});

document.getElementById("checked-at").textContent = CHECKED_AT;

// Header stats: deals counted, new lows, total dollars saved.
document.getElementById("stat-count").textContent = DEALS.length;
document.getElementById("stat-newlow").textContent = DEALS.filter((d) => d.verdict === "NEW LOW").length;
const totalSaved = DEALS.reduce((s, d) => s + saved(d), 0);
document.getElementById("stat-saved").textContent = "$" + Math.round(totalSaved).toLocaleString("en-US");

render();
