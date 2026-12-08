import { BOOKS, TRANSLATION_TIMELINE, TRANSLATION_SOURCES } from "../data/index.js";
import { bookCard } from "../ui/cards.js";
import { initChrome } from "../ui/chrome.js";
import { esc } from "../lib/format.js";

initChrome();

const $ = (selector) => document.querySelector(selector);

$("#tlMount").innerHTML = TRANSLATION_TIMELINE.map(
  (entry) => `<div class="timeline__item">
    <p class="timeline__year">${esc(entry.year)}</p>
    <p class="timeline__text" style="margin-top:.2rem">${esc(entry.text)}</p>
  </div>`
).join("");

$("#sourcesMount").innerHTML = TRANSLATION_SOURCES.map(
  (source) => `<div class="lang-row">
    <span class="lang-row__lang">${esc(source.lang)}</span>
    <span class="lang-row__note">${esc(source.note)}</span>
  </div>`
).join("");

const related = BOOKS.filter((book) => book.tags.includes("translation")).slice(0, 4);
$("#translationBooks").innerHTML = related.map(bookCard).join("");
