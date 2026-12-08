#!/usr/bin/env node
// Static smoke tests: catalogue resolution, generated covers, search behaviour,
// page wiring and internal link integrity. No browser required.
import { readFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { BOOKS, COLLECTIONS, bookById, relatedBooks, LANGS } from "../js/data/index.js";
import { coverHTML, coverArt } from "../js/lib/girih.js";
import { searchBooks } from "../js/lib/search.js";
import { planSVG } from "../js/ui/plan.js";
import { bookCard, fihristRow, collectionCard } from "../js/ui/cards.js";
import { hoursHTML, roomsHTML, eventsHTML } from "../js/ui/blocks.js";
import { ROOMS, EVENTS } from "../js/data/venue.js";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const fails = [];
const notes = [];
const check = (ok, message) => {
  if (ok) notes.push(`ok   ${message}`);
  else fails.push(message);
};

// ---------- catalogue ----------
check(BOOKS.length === 242, `242 records (got ${BOOKS.length})`);
for (const book of BOOKS) {
  check(bookById(book.id)?.id === book.id, `bookById resolves ${book.id}`);
  check(relatedBooks(book, 4).length === 4, `4 related records for ${book.id}`);
  check(!relatedBooks(book, 4).some((r) => r.id === book.id), `related excludes self for ${book.id}`);
}
check(LANGS.length >= 3, `languages present (${LANGS.join(", ")})`);

// ---------- covers ----------
const patternIds = new Set();
for (const book of BOOKS) {
  const art = coverArt(book);
  check(art.includes("<svg") && art.includes("viewBox=\"0 0 200 300\""), `cover svg for ${book.id}`);
  check(!art.includes("NaN"), `cover has no NaN for ${book.id}`);
  const id = /<pattern[^>]*id="([^"]+)"/.exec(art)?.[1];
  check(Boolean(id), `cover pattern id for ${book.id}`);
  if (id) {
    check(!patternIds.has(id), `cover pattern id unique (${id})`);
    patternIds.add(id);
    check(art.includes(`url(#${id})`), `cover references its pattern for ${book.id}`);
  }
  const html = coverHTML(book);
  check(html.includes("cover__title") && html.includes(book.shelf), `cover html carries title and shelf for ${book.id}`);
}
check(patternIds.size === BOOKS.length, `242 distinct girih patterns (got ${patternIds.size})`);

// ---------- cards ----------
check(bookCard(BOOKS[0]).includes('href="book.html?id='), "book card links to book.html");
check(fihristRow(BOOKS[0]).includes("fihrist__row"), "fihrist row renders");
check(collectionCard(COLLECTIONS[0]).includes("collection-card"), "collection card renders");
check(hoursHTML("Monday").includes("hours__row"), "hours render");
check(roomsHTML(ROOMS).includes("room__name"), "rooms render");
check(eventsHTML(EVENTS).includes("event__title"), "events render");

// ---------- plan ----------
const plan = planSVG();
for (const zone of ["A", "B", "C", "D", "E", "F", "G", "H", "I", "V"]) {
  check(planSVG(zone).includes("plan__zone is-active"), `plan highlights zone ${zone}`);
}
check(planSVG("F").includes("plan__zone is-active"), "plan highlights an active zone");

// ---------- search ----------
const water = searchBooks(BOOKS, "water");
check(water.length >= 5, `search "water" returns results (${water.length})`);
check(searchBooks(BOOKS, "اتومata".slice(0, 0) || "الحيل").length > 0, "Arabic query resolves");
check(searchBooks(BOOKS, "zhang wei").length === 0, "nonsense query returns nothing");
check(searchBooks(BOOKS, "hīyal").some((b) => b.collection === "hiyal"), "transliterated collection id resolves");
check(searchBooks(BOOKS, "banu musa").length > 0, "diacritic-free author query resolves");
check(searchBooks(BOOKS, "").length === 242, "empty query returns everything");
check(searchBooks(BOOKS, "the").length > 0, "stop-like query still behaves");

// ---------- pages ----------
const PAGES = {
  "index.html": {
    script: "js/pages/home.js",
    ids: ["statsMount", "collectionsGrid", "featureBook", "newGrid", "keeperNote", "roomsList", "hoursList", "eventsList", "planMount", "openState"]
  },
  "catalogue.html": {
    script: "js/pages/catalogue.js",
    ids: ["catTitle", "filtersMount", "filtersToggle", "catSearch", "resultsCount", "sortSelect", "pills", "results", "pager"]
  },
  "book.html": { script: "js/pages/book.js", ids: ["bookMount"] },
  "about.html": {
    script: "js/pages/about.js",
    ids: ["timelineMount", "archMount", "roomsList", "hoursList", "eventsList", "planMount", "openState"]
  },
  "translators.html": { script: "js/pages/translators.js", ids: ["tlMount", "sourcesMount", "translationBooks"] },
  "my-shelf.html": { script: "js/pages/shelf.js", ids: ["shelfCount", "shelfActions", "shelfMount", "recentMount", "clearShelf"] }
};

const htmlFiles = Object.keys(PAGES);
for (const [file, spec] of Object.entries(PAGES)) {
  const path = join(ROOT, file);
  check(existsSync(path), `${file} exists`);
  if (!existsSync(path)) continue;
  const source = readFileSync(path, "utf8");
  check(source.includes(`src="${spec.script}"`), `${file} loads ${spec.script}`);
  check(existsSync(join(ROOT, spec.script)), `${spec.script} exists`);
  for (const id of spec.ids) {
    const hits = source.split(`id="${id}"`).length - 1;
    check(hits === 1, `${file} has exactly one #${id} (got ${hits})`);
  }
  check(source.includes('id="iwanArch"'), `${file} includes the iwan clipPath`);
  check(source.includes('class="skip"'), `${file} has a skip link`);
  check(source.includes("<main id=\"main\""), `${file} has a main landmark`);
  check(!/aria-current="page"/.test(source), `${file} leaves aria-current to JS`);
}

// ---------- every id a page script looks up must exist in its html ----------
const RUNTIME_IDS = new Set(["loadMore", "resetFilters", "emptyReset", "catNote", "saveBtn", "copyBtn", "saveNote"]);
for (const [file, spec] of Object.entries(PAGES)) {
  const html = readFileSync(join(ROOT, file), "utf8");
  const script = readFileSync(join(ROOT, spec.script), "utf8");
  const wanted = new Set();
  for (const m of script.matchAll(/\$\("#([\w-]+)"\)/g)) wanted.add(m[1]);
  for (const m of script.matchAll(/querySelector\("#([\w-]+)"\)/g)) wanted.add(m[1]);
  for (const id of wanted) {
    if (RUNTIME_IDS.has(id)) continue;
    check(html.includes(`id="${id}"`), `${file} provides #${id} that ${spec.script} queries`);
  }
}

// ---------- internal links ----------
const linkTargets = new Set();
for (const file of htmlFiles) {
  const source = readFileSync(join(ROOT, file), "utf8");
  for (const match of source.matchAll(/href="([^"#][^"]*)"/g)) {
    const href = match[1];
    if (/^(https?:|mailto:|data:)/.test(href)) continue;
    const target = href.split("?")[0].split("#")[0];
    if (!target) continue;
    linkTargets.add(`${file} -> ${target}`);
    check(existsSync(join(ROOT, target)), `${file} links to existing ${target}`);
  }
}

// ---------- query strings used in links ----------
for (const match of JSON.stringify(PAGES).matchAll(/"([^"]+)"/g)) {
  /* no-op: query params are exercised in the browser pass */
}

// ---------- stylesheets ----------
for (const css of ["css/tokens.css", "css/base.css", "css/components.css", "css/pages.css"]) {
  check(existsSync(join(ROOT, css)), `${css} exists`);
}
for (const file of htmlFiles) {
  const source = readFileSync(join(ROOT, file), "utf8");
  for (const css of ["tokens", "base", "components", "pages"]) {
    check(source.includes(`css/${css}.css`), `${file} includes ${css}.css`);
  }
}

// ---------- report ----------
console.log(`checks run: ${notes.length + fails.length}`);
if (fails.length) {
  console.log(`\nFAILED (${fails.length})`);
  fails.forEach((f) => console.log("  ✗ " + f));
  process.exit(1);
}
console.log(`\nPASS — ${notes.length} checks green, ${linkTargets.size} internal links verified.`);
