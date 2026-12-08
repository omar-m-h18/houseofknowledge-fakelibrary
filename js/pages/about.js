import { TIMELINE, ARCHITECTURE, ROOMS, EVENTS } from "../data/index.js";
import { planSVG } from "../ui/plan.js";
import { hoursHTML, roomsHTML, eventsHTML } from "../ui/blocks.js";
import { openState, todayName } from "../lib/hours.js";
import { initChrome } from "../ui/chrome.js";
import { esc } from "../lib/format.js";

initChrome();

const $ = (selector) => document.querySelector(selector);

$("#timelineMount").innerHTML = TIMELINE.map(
  (entry) => `<div class="timeline__item">
    <p class="timeline__year">${esc(entry.year)}</p>
    <h3 class="timeline__title">${esc(entry.title)}</h3>
    <p class="timeline__text">${esc(entry.text)}</p>
  </div>`
).join("");

$("#archMount").innerHTML = ARCHITECTURE.map(
  (item) => `<div class="timeline__item">
    <p class="timeline__year"><span class="arabic" lang="ar" dir="rtl" style="font-size:1rem;color:var(--lapis)">${esc(item.ar)}</span></p>
    <h3 class="timeline__title">${esc(item.term)}</h3>
    <p class="timeline__text">${esc(item.text)}</p>
  </div>`
).join("");

$("#roomsList").innerHTML = roomsHTML(ROOMS);
$("#hoursList").innerHTML = hoursHTML(todayName());
$("#eventsList").innerHTML = eventsHTML(EVENTS);
$("#planMount").innerHTML = planSVG();

const status = openState();
const badge = $("#openState");
badge.dataset.open = String(status.open);
badge.textContent = status.label;
