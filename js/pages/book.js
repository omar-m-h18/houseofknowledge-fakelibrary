import { bookById, relatedBooks } from "../data/index.js";
import { coverHTML } from "../lib/girih.js";
import { statusBadge } from "../ui/cards.js";
import { planSVG } from "../ui/plan.js";
import { pushRecent, isSaved, toggleSaved } from "../lib/store.js";
import { initChrome } from "../ui/chrome.js";
import { esc } from "../lib/format.js";

initChrome();

const mount = document.querySelector("#bookMount");
const id = new URLSearchParams(location.search).get("id");
const book = bookById(id);

if (!book) {
  document.title = "Record not found — House of Knowledge";
  mount.innerHTML = `<div class="wrap" style="padding-block:clamp(3rem,8vw,6rem)">
    <div class="empty">
      <h3>No such record</h3>
      <p>The fihrist has no work under that number. It may have been re-shelved, or the link may have lost a digit.</p>
      <a class="btn btn--small" href="catalogue.html">Return to the fihrist</a>
    </div>
  </div>`;
} else {
  renderBook(book);
}

function metaRow(key, value) {
  return `<li><span class="k">${esc(key)}</span><span>${value}</span></li>`;
}

function renderBook(item) {
  document.title = `${item.title} — House of Knowledge`;

  const saved = isSaved(item.id);
  const related = relatedBooks(item, 4);
  const citation = `${item.author}. ${item.title} (${item.year}). Shelf ${item.shelf}, House of Knowledge, Madīnat al-ʿIlm.`;

  mount.innerHTML = `<div class="wrap">
    <nav class="breadcrumb" aria-label="Breadcrumb">
      <a href="catalogue.html">Fihrist</a>
      <span aria-hidden="true">/</span>
      <a href="catalogue.html?collection=${encodeURIComponent(item.collection)}">${esc(item.collectionEn)}</a>
      <span aria-hidden="true">/</span>
      <span>${esc(item.title)}</span>
    </nav>

    <article class="book">
      <div class="book__cover">${coverHTML(item)}</div>
      <div class="book__body">
        <p class="eyebrow">${esc(item.collectionEn)} · ${esc(item.floor)} · ${esc(item.room)}</p>
        ${item.arabicTitle ? `<p class="book__ar" lang="ar" dir="rtl">${esc(item.arabicTitle)}</p>` : ""}
        <h1 class="book__title">${esc(item.title)}</h1>
        <p class="book__byline"><strong>${esc(item.author)}</strong> · ${item.year}</p>

        <div style="display:flex;gap:.6rem;flex-wrap:wrap;align-items:center">
          ${statusBadge(item.status)}
          <span class="small muted mono">Shelf ${esc(item.shelf)}</span>
        </div>

        <p class="book__blurb">${esc(item.blurb)}</p>

        ${item.provenance ? `<div class="shelf-note">
          <span class="small muted" style="letter-spacing:.14em;text-transform:uppercase">Copy in this library</span>
          <span style="font-family:var(--serif);font-size:1.05rem">${esc(item.provenance)}</span>
        </div>` : ""}

        <div class="book__actions">
          <button class="btn btn--primary" type="button" id="saveBtn">${saved ? "On my shelf" : "Add to my shelf"}</button>
          <button class="btn" type="button" id="copyBtn">Copy citation</button>
        </div>
        <p class="book__note" id="saveNote">${
          item.status === "restricted"
            ? "Vault material is consulted on site, by appointment. The record can still be kept."
            : item.status === "reference"
            ? "Reference copies do not circulate. Ask at the desk and it will be brought to your table."
            : item.status === "on-loan"
            ? "On loan. Joining the queue takes a word at the desk; we do not take reservations by telephone."
            : "On the shelf now. Take the slip to the desk on the ground floor."
        }</p>

        <div class="subjects">
          ${item.tags.map((tag) => `<span class="subject">${esc(tag.replace(/_/g, " "))}</span>`).join("")}
        </div>
      </div>
    </article>

    <section class="section">
      <div class="split split--wide-left">
        <div class="stack">
          <div>
            <p class="eyebrow">Where it is</p>
            <h2 class="section__title" style="font-size:clamp(1.7rem,3vw,2.4rem)">Shelf <span class="mono" style="color:var(--lapis)">${esc(item.shelf)}</span></h2>
            <p class="section__intro">${esc(item.floor)}, ${esc(item.room)}. The plan marks the zone in lapis; the shelf number runs from the courtyard outward.</p>
          </div>
          <ul class="visit-list" style="margin-top:.5rem">
            ${metaRow("Catalogue no.", `<span class="mono">${esc(item.id)}</span>`)}
            ${metaRow("Collection", `${esc(item.collectionEn)} · <span class="arabic" lang="ar" dir="rtl">${esc(item.collectionAr)}</span>`)}
            ${metaRow("Language", esc(item.language))}
            ${metaRow("Era", esc(item.era.replace("-", " ")))}
            ${metaRow("Extent", `${item.pages} pages`)}
            ${metaRow("Acquired", String(item.acquired))}
            ${metaRow("Status", esc(item.status.replace("-", " ")))}
          </ul>
        </div>
        <div>
          ${planSVG(item.zone)}
        </div>
      </div>
    </section>

    <section class="section">
      <div class="section__head section__head--split">
        <div class="stack" style="gap:.6rem">
          <p class="eyebrow">Nearby</p>
          <h2 class="section__title">Also in ${esc(item.collectionEn)}</h2>
        </div>
        <a class="link-arrow" href="catalogue.html?collection=${encodeURIComponent(item.collection)}">All ${esc(item.collectionEn)} <span aria-hidden="true">→</span></a>
      </div>
      <div class="books-grid">
        ${related
          .map(
            (other) => `<a class="book-card" href="book.html?id=${encodeURIComponent(other.id)}">
              ${coverHTML(other)}
              <span class="book-card__meta">
                <span class="book-card__title">${esc(other.title)}</span>
                <span class="book-card__author">${esc(other.author)}</span>
                <span class="book-card__line">${other.year} · ${esc(other.language)}</span>
              </span>
            </a>`
          )
          .join("")}
      </div>
    </section>
  </div>`;

  const saveBtn = document.querySelector("#saveBtn");
  saveBtn.addEventListener("click", () => {
    const nowSaved = toggleSaved(item.id);
    saveBtn.textContent = nowSaved ? "On my shelf" : "Add to my shelf";
  });

  const copyBtn = document.querySelector("#copyBtn");
  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(citation);
      copyBtn.textContent = "Citation copied";
    } catch {
      copyBtn.textContent = "Press ⌘C";
      const temp = document.createElement("textarea");
      temp.value = citation;
      document.body.appendChild(temp);
      temp.select();
      document.execCommand("copy");
      temp.remove();
      copyBtn.textContent = "Citation copied";
    }
    setTimeout(() => {
      copyBtn.textContent = "Copy citation";
    }, 2200);
  });

  pushRecent(item.id);
}
