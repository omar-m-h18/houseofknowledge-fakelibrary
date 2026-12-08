import { BOOKS, COLLECTIONS, ERAS, STATUSES, LANGS } from "../data/index.js";
import { searchBooks } from "../lib/search.js";
import { bookCard, fihristRow } from "../ui/cards.js";
import { initChrome } from "../ui/chrome.js";
import { esc } from "../lib/format.js";

initChrome();

const PAGE = 18;
const $ = (selector) => document.querySelector(selector);
const params = new URLSearchParams(location.search);

const state = {
  q: params.get("q") || "",
  collection: params.get("collection") || "",
  era: params.get("era") || "",
  lang: params.get("lang") || "",
  status: params.get("status") || "",
  sort: params.get("sort") || "relevance",
  view: params.get("view") === "list" ? "list" : "grid",
  shown: PAGE
};

if (state.collection && !COLLECTIONS.some((c) => c.id === state.collection)) state.collection = "";
if (state.era && !ERAS.some((e) => e.id === state.era)) state.era = "";
if (state.status && !STATUSES.some((s) => s.id === state.status)) state.status = "";
if (state.lang && !LANGS.includes(state.lang)) state.lang = "";

const el = {
  filters: $("#filtersMount"),
  search: $("#catSearch"),
  results: $("#results"),
  count: $("#resultsCount"),
  pills: $("#pills"),
  pager: $("#pager"),
  sort: $("#sortSelect"),
  title: $("#catTitle"),
  toggle: $("#filtersToggle")
};

function baseList() {
  return state.q ? searchBooks(BOOKS, state.q) : BOOKS.slice();
}

function filtered() {
  let list = baseList();
  if (state.collection) list = list.filter((b) => b.collection === state.collection);
  if (state.era) list = list.filter((b) => b.era === state.era);
  if (state.lang) list = list.filter((b) => b.language === state.lang);
  if (state.status) list = list.filter((b) => b.status === state.status);

  if (state.sort === "title") list.sort((a, b) => a.title.localeCompare(b.title));
  else if (state.sort === "year") list.sort((a, b) => b.year - a.year);
  else if (state.sort === "acquired") list.sort((a, b) => b.acquired - a.acquired);

  return list;
}

function countsFor(key) {
  const base = baseList();
  const others = base.filter(
    (b) =>
      (key === "collection" || !state.collection || b.collection === state.collection) &&
      (key === "era" || !state.era || b.era === state.era) &&
      (key === "lang" || !state.lang || b.language === state.lang) &&
      (key === "status" || !state.status || b.status === state.status)
  );
  const map = new Map();
  others.forEach((b) => {
    const value = key === "lang" ? b.language : b[key];
    map.set(value, (map.get(value) || 0) + 1);
  });
  return map;
}

function group(title, key, options) {
  const counts = countsFor(key);
  const total = [...counts.values()].reduce((a, b) => a + b, 0);
  const rows = options
    .map((option) => {
      const count = counts.get(option.value) || 0;
      return `<button class="filter-option" type="button" data-key="${key}" data-value="${esc(option.value)}" aria-pressed="${state[key] === option.value}">
        <span>${esc(option.label)}</span><span class="count">${count}</span>
      </button>`;
    })
    .join("");

  return `<div class="filter-group">
    <p class="filter-group__title">${title}</p>
    <button class="filter-option" type="button" data-key="${key}" data-value="" aria-pressed="${!state[key]}">
      <span>All</span><span class="count">${total}</span>
    </button>
    ${rows}
  </div>`;
}

function renderFilters() {
  const collectionOptions = COLLECTIONS.map((c) => ({ value: c.id, label: c.en }));
  const eraOptions = ERAS.map((e) => ({ value: e.id, label: e.label }));
  const langOptions = LANGS.map((l) => ({ value: l, label: l }));
  const statusOptions = STATUSES.map((s) => ({ value: s.id, label: s.label }));

  el.filters.innerHTML =
    group("Collection", "collection", collectionOptions) +
    group("Era", "era", eraOptions) +
    group("Language", "lang", langOptions) +
    group("Status", "status", statusOptions) +
    `<div class="filters__actions">
      <button class="btn btn--small" type="button" id="resetFilters">Clear all filters</button>
    </div>`;
}

function pills() {
  const parts = [];
  if (state.q) parts.push({ key: "q", label: `“${state.q}”` });
  if (state.collection) {
    const c = COLLECTIONS.find((x) => x.id === state.collection);
    if (c) parts.push({ key: "collection", label: c.en });
  }
  if (state.era) {
    const e = ERAS.find((x) => x.id === state.era);
    if (e) parts.push({ key: "era", label: e.label });
  }
  if (state.lang) parts.push({ key: "lang", label: state.lang });
  if (state.status) {
    const s = STATUSES.find((x) => x.id === state.status);
    if (s) parts.push({ key: "status", label: s.label });
  }

  if (!parts.length) {
    el.pills.innerHTML = "";
    return;
  }

  el.pills.innerHTML = parts
    .map(
      (part) => `<span class="pill">${esc(part.label)}
        <button type="button" data-clear="${part.key}" aria-label="Remove filter ${esc(part.label)}">✕</button>
      </span>`
    )
    .join("") +
    `<button class="pill" type="button" data-clear="all" style="border-style:dashed">Clear all</button>`;
}

function renderResults() {
  const list = filtered();
  const visible = list.slice(0, state.shown);

  if (!list.length) {
    el.results.innerHTML = `<div class="empty">
      <h3>Nothing on this shelf</h3>
      <p>No work in the fihrist matches that combination. The catalogue is small enough to browse — try clearing one filter, or search for a subject like “water”, “translation” or “automata”.</p>
      <button class="btn btn--small" type="button" id="emptyReset">Clear the filters</button>
    </div>`;
    el.pager.innerHTML = "";
    return;
  }

  el.results.innerHTML =
    state.view === "list"
      ? `<div class="fihrist">${visible.map(fihristRow).join("")}</div>`
      : `<div class="books-grid">${visible.map(bookCard).join("")}</div>`;

  if (state.shown < list.length) {
    el.pager.innerHTML = `<button class="btn" type="button" id="loadMore">Load ${Math.min(PAGE, list.length - state.shown)} more</button>
      <span class="pager__note">${state.shown} of ${list.length}</span>`;
  } else {
    el.pager.innerHTML = `<span class="pager__note">${list.length} title${list.length === 1 ? "" : "s"} · end of results</span>`;
  }
}

function renderCount(list) {
  const total = list.length;
  const collection = state.collection ? COLLECTIONS.find((c) => c.id === state.collection) : null;
  el.count.innerHTML = `${total} title${total === 1 ? "" : "s"}${
    collection ? ` <span class="muted">· ${esc(collection.en)}</span>` : ""
  }`;
  el.title.textContent = collection ? collection.en : "The fihrist";

  // surface the collection's own catalogue note when one is selected
  let note = document.querySelector("#catNote");
  if (collection && collection.note) {
    if (!note) {
      note = document.createElement("p");
      note.id = "catNote";
      note.className = "section__intro";
      el.title.insertAdjacentElement("afterend", note);
    }
    note.textContent = `${collection.note} Shelved in ${collection.room}, ${collection.floor}.`;
    note.hidden = false;
  } else if (note) {
    note.hidden = true;
  }
}

function syncURL() {
  const next = new URLSearchParams();
  if (state.q) next.set("q", state.q);
  if (state.collection) next.set("collection", state.collection);
  if (state.era) next.set("era", state.era);
  if (state.lang) next.set("lang", state.lang);
  if (state.status) next.set("status", state.status);
  if (state.sort !== "relevance") next.set("sort", state.sort);
  if (state.view !== "grid") next.set("view", state.view);
  const query = next.toString();
  history.replaceState(null, "", query ? `?${query}` : location.pathname);
}

function render() {
  renderFilters();
  pills();
  const list = filtered();
  renderResults();
  renderCount(list);
  syncURL();
  el.search.value = state.q;
  el.sort.value = state.sort;
  document.querySelectorAll("[data-view]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.view === state.view));
  });
}

el.filters.addEventListener("click", (event) => {
  const option = event.target.closest(".filter-option");
  if (option) {
    const { key } = option.dataset;
    const value = option.dataset.value;
    state[key] = state[key] === value ? "" : value;
    state.shown = PAGE;
    render();
    return;
  }
  if (event.target.closest("#resetFilters")) {
    Object.assign(state, { q: "", collection: "", era: "", lang: "", status: "", shown: PAGE });
    render();
  }
});

el.pills.addEventListener("click", (event) => {
  const button = event.target.closest("[data-clear]");
  if (!button) return;
  if (button.dataset.clear === "all") {
    Object.assign(state, { q: "", collection: "", era: "", lang: "", status: "", shown: PAGE });
  } else {
    state[button.dataset.clear] = "";
    state.shown = PAGE;
  }
  render();
});

el.results.addEventListener("click", (event) => {
  if (event.target.closest("#emptyReset")) {
    Object.assign(state, { q: "", collection: "", era: "", lang: "", status: "", shown: PAGE });
    render();
  }
});

el.pager.addEventListener("click", (event) => {
  if (!event.target.closest("#loadMore")) return;
  state.shown += PAGE;
  renderResults();
});

el.search.addEventListener("input", () => {
  state.q = el.search.value;
  state.shown = PAGE;
  render();
});

el.sort.addEventListener("change", () => {
  state.sort = el.sort.value;
  render();
});

document.querySelectorAll("[data-view]").forEach((button) => {
  button.addEventListener("click", () => {
    state.view = button.dataset.view;
    render();
  });
});

if (el.toggle) {
  el.toggle.addEventListener("click", () => {
    const collapsed = el.filters.dataset.collapsed === "true";
    el.filters.dataset.collapsed = String(!collapsed);
    el.toggle.setAttribute("aria-expanded", String(collapsed));
  });
}

if (window.matchMedia("(max-width: 959px)").matches) {
  el.filters.dataset.collapsed = "true";
  if (el.toggle) el.toggle.setAttribute("aria-expanded", "false");
}

render();
