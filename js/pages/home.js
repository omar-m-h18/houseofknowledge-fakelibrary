import { COLLECTIONS, BOOKS, STATS, ROOMS, EVENTS, NOTES } from "../data/index.js";
import { collectionCard, bookCard } from "../ui/cards.js";
import { coverHTML } from "../lib/girih.js";
import { planSVG } from "../ui/plan.js";
import { hoursHTML, roomsHTML, eventsHTML } from "../ui/blocks.js";
import { openState, todayName } from "../lib/hours.js";
import { initChrome } from "../ui/chrome.js";
import { esc } from "../lib/format.js";

initChrome();

const $ = (selector) => document.querySelector(selector);

$("#statsMount").innerHTML = STATS.map(
  (stat) => `<div class="stat">
    <span class="stat__num">${stat.num}</span>
    <span class="stat__label">${esc(stat.label)}</span>
  </div>`
).join("");

$("#collectionsGrid").innerHTML = COLLECTIONS.map(collectionCard).join("");

const fresh = BOOKS.filter((book) => book.acquired >= 2019)
  .sort((a, b) => b.acquired - a.acquired || a.title.localeCompare(b.title))
  .slice(0, 4);

$("#newGrid").innerHTML = fresh.map(bookCard).join("");

const featureMount = $("#featureBook");
const feature = BOOKS.find((book) => book.id === "hiyal-002") || BOOKS[0];
if (featureMount) {
  featureMount.innerHTML = `<div class="feature-book">
  <a href="book.html?id=${encodeURIComponent(feature.id)}" aria-label="${esc(feature.title)}">${coverHTML(feature)}</a>
  <div>
    <p class="eyebrow">From the workshop room</p>
    <h3 class="feature-book__title">${esc(feature.title)}</h3>
    <p class="feature-book__author">${esc(feature.author)} · ${feature.year} · shelf ${esc(feature.shelf)}</p>
    <p class="feature-book__blurb">${esc(feature.blurb)}</p>
    <a class="link-arrow" href="book.html?id=${encodeURIComponent(feature.id)}">Read the record <span aria-hidden="true">→</span></a>
  </div>
</div>`;
}

const note = NOTES[new Date().getDate() % NOTES.length];
$("#keeperNote").innerHTML = `<p class="eyebrow">Keeper's note · ${esc(note.title)}</p>
  <p class="note__body">${esc(note.body)}</p>
  <p class="note__sig">${esc(note.sig)}</p>
  <p class="keeper__ar" lang="ar" dir="rtl">مَا كُتِبَ بَقِيَ</p>
  <p class="small muted" style="margin:0">What is written, remains.</p>`;

$("#roomsList").innerHTML = roomsHTML(ROOMS);
$("#hoursList").innerHTML = hoursHTML(todayName());
$("#eventsList").innerHTML = eventsHTML(EVENTS.slice(0, 4));
$("#planMount").innerHTML = planSVG();

const status = openState();
const badge = $("#openState");
badge.dataset.open = String(status.open);
badge.textContent = status.label;
