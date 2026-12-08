import { bookById } from "../data/index.js";
import { bookCard, fihristRow } from "../ui/cards.js";
import { getShelf, getRecent, clearShelf } from "../lib/store.js";
import { initChrome } from "../ui/chrome.js";
import { esc } from "../lib/format.js";

initChrome();

const $ = (selector) => document.querySelector(selector);

function renderShelf() {
  const ids = getShelf();
  const books = ids.map(bookById).filter(Boolean);

  const count = $("#shelfCount");
  const mount = $("#shelfMount");
  const actions = $("#shelfActions");

  count.textContent = `${books.length} ${books.length === 1 ? "record" : "records"}`;
  actions.hidden = books.length === 0;

  if (!books.length) {
    mount.innerHTML = `<div class="empty">
      <h3>Your shelf is empty</h3>
      <p>Keep a record here and it stays in this browser, on this device. Nothing is sent anywhere; there is no account to make.</p>
      <a class="btn btn--small" href="catalogue.html">Browse the fihrist</a>
    </div>`;
    return;
  }

  mount.innerHTML = `<div class="books-grid">${books.map(bookCard).join("")}</div>`;
}

function renderRecent() {
  const ids = getRecent();
  const books = ids.map(bookById).filter(Boolean).slice(0, 6);
  const mount = $("#recentMount");
  if (!books.length) {
    mount.innerHTML = `<p class="muted small" style="margin:0">Nothing yet. Records you open will be listed here for the rest of your visit.</p>`;
    return;
  }
  mount.innerHTML = `<div class="fihrist">${books.map(fihristRow).join("")}</div>`;
}

renderShelf();
renderRecent();

const clear = $("#clearShelf");
if (clear) {
  clear.addEventListener("click", () => {
    clearShelf();
    renderShelf();
  });
}
