import { BOOKS } from "../data/index.js";
import { searchBooks } from "../lib/search.js";
import { esc } from "../lib/format.js";

let root = null;
let input = null;
let results = null;
let lastFocus = null;
let current = [];
let selected = 0;

const SUGGESTIONS = BOOKS.filter((b) => b.id.endsWith("001"));

function isTyping(target) {
  if (!target) return false;
  const tag = target.tagName;
  return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || target.isContentEditable;
}

function itemHTML(book, index) {
  return `<a class="overlay__item" href="book.html?id=${encodeURIComponent(book.id)}" data-index="${index}" data-selected="${index === selected}">
    <span>
      <strong>${esc(book.title)}</strong>
      <span>${esc(book.author)} · ${book.year}</span>
    </span>
    <span>${esc(book.collectionEn)} · ${esc(book.shelf)}</span>
  </a>`;
}

function render(query) {
  const q = query.trim();
  const list = q ? searchBooks(BOOKS, q, 8) : SUGGESTIONS;
  current = list;
  selected = 0;

  let html = `<div class="overlay__group">${q ? "Results" : "Start here"}</div>`;

  if (!list.length) {
    html += `<div class="overlay__empty">Nothing in the fihrist matches “${esc(q)}”. Try a subject — water, translation, automata — or an author's surname.</div>`;
  } else {
    html += list.map(itemHTML).join("");
  }

  if (q) {
    const total = searchBooks(BOOKS, q).length;
    if (total > list.length) {
      html += `<a class="overlay__item overlay__all" href="catalogue.html?q=${encodeURIComponent(q)}">
        <span><strong>See all ${total} results in the fihrist</strong><span>Filter by collection, era, language or status</span></span>
        <span aria-hidden="true">→</span>
      </a>`;
    }
  }

  results.innerHTML = html;

  const first = results.querySelector(".overlay__item");
  if (first) first.setAttribute("data-selected", "true");
}

function move(delta) {
  const items = [...results.querySelectorAll(".overlay__item")];
  if (!items.length) return;
  selected = (selected + delta + items.length) % items.length;
  items.forEach((item, index) => item.setAttribute("data-selected", String(index === selected)));
  items[selected].scrollIntoView({ block: "nearest" });
}

export function openSearch(prefill = "") {
  if (!root) return;
  lastFocus = document.activeElement;
  root.hidden = false;
  document.documentElement.style.overflow = "hidden";
  input.value = prefill;
  render(prefill);
  input.focus();
  input.select();
}

export function closeSearch() {
  if (!root || root.hidden) return;
  root.hidden = true;
  document.documentElement.style.overflow = "";
  if (lastFocus && lastFocus.focus) lastFocus.focus();
}

export function initSearch() {
  if (root) return;

  root = document.createElement("div");
  root.className = "overlay";
  root.hidden = true;
  root.innerHTML = `<div class="overlay__panel" role="dialog" aria-modal="true" aria-label="Search the fihrist">
    <div class="overlay__head">
      <span aria-hidden="true" style="color:var(--palm)">⌕</span>
      <input id="hokSearch" type="search" placeholder="Search 242 titles, authors, subjects" autocomplete="off" spellcheck="false" aria-label="Search the catalogue">
      <span class="overlay__hint">esc</span>
      <button class="overlay__close" type="button" aria-label="Close search">✕</button>
    </div>
    <div class="overlay__results" id="hokResults"></div>
    <div class="overlay__foot">
      <span>↑↓ move</span><span>↵ open</span><span>⌘K anywhere</span>
    </div>
  </div>`;

  document.body.appendChild(root);
  input = root.querySelector("#hokSearch");
  results = root.querySelector("#hokResults");

  root.addEventListener("click", (event) => {
    if (event.target === root) closeSearch();
  });

  root.querySelector(".overlay__close").addEventListener("click", closeSearch);

  input.addEventListener("input", () => render(input.value));

  input.addEventListener("keydown", (event) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      move(1);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      move(-1);
    } else if (event.key === "Enter") {
      const items = results.querySelectorAll(".overlay__item");
      if (items[selected]) {
        event.preventDefault();
        window.location.href = items[selected].getAttribute("href");
      }
    } else if (event.key === "Escape") {
      closeSearch();
    }
  });

  document.addEventListener("keydown", (event) => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      if (root.hidden) openSearch();
      else closeSearch();
      return;
    }
    if (event.key === "/" && !isTyping(event.target)) {
      event.preventDefault();
      openSearch();
      return;
    }
    if (event.key === "Escape" && !root.hidden) closeSearch();
  });
}
