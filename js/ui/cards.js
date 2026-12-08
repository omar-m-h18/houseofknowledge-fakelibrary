import { coverHTML } from "../lib/girih.js";
import { esc } from "../lib/format.js";

const STATUS_LABEL = {
  available: "On shelf",
  "on-loan": "On loan",
  reference: "Reference",
  restricted: "By appointment"
};

export function statusBadge(status) {
  return `<span class="badge badge--${status}">${STATUS_LABEL[status] || status}</span>`;
}

export function bookCard(book) {
  return `<a class="book-card" href="book.html?id=${encodeURIComponent(book.id)}">
    ${coverHTML(book)}
    <span class="book-card__meta">
      <span class="book-card__title">${esc(book.title)}</span>
      <span class="book-card__author">${esc(book.author)}</span>
      <span class="book-card__line">${book.year} · ${esc(book.language)}</span>
    </span>
  </a>`;
}

export function fihristRow(book) {
  return `<a class="fihrist__row" href="book.html?id=${encodeURIComponent(book.id)}">
    <span class="fihrist__main">
      <span class="fihrist__title">${esc(book.title)}</span>
      <span class="fihrist__author">${esc(book.author)} · ${book.year}</span>
    </span>
    <span class="fihrist__side">
      <span class="shelf">${esc(book.shelf)}</span>
      <span>${esc(book.language)}</span>
      <span>${STATUS_LABEL[book.status] || book.status}</span>
    </span>
  </a>`;
}

export function collectionCard(c) {
  return `<a class="collection-card cornered" href="catalogue.html?collection=${encodeURIComponent(c.id)}">
    <span class="collection-card__ar" lang="ar" dir="rtl">${esc(c.ar)}</span>
    <span class="collection-card__en">${esc(c.en)}</span>
    <span class="collection-card__meta">
      <span>${c.count} titles · ${esc(c.floor)}</span>
      <span class="collection-card__arrow" aria-hidden="true">→</span>
    </span>
  </a>`;
}
