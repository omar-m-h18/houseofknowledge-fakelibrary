#!/usr/bin/env node
// Catalogue integrity gate. Run before any release: node scripts/validate.mjs
import { BOOKS, COLLECTIONS, ERAS, STATUSES } from "../js/data/index.js";

const EXPECTED = {
  adab: 40,
  tarikh: 30,
  tabia: 28,
  falsafa: 24,
  imara: 20,
  hiyal: 30,
  akhbar: 24,
  rihla: 16,
  nashaa: 16,
  makhtutat: 14
};

const ERA_IDS = ERAS.map((e) => e.id);
const STATUS_IDS = STATUSES.map((s) => s.id);
const ZONES = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "V"];
const ERA_BAND = {
  classical: [0, 999],
  medieval: [1000, 1499],
  "early-modern": [1500, 1799],
  modern: [1800, 1950],
  contemporary: [1951, 2027]
};
const REQUIRED = ["id", "title", "author", "year", "language", "era", "pages", "status", "acquired", "blurb", "collection", "shelf"];

const problems = [];
const add = (kind, message) => problems.push({ kind, message });

const MIN_BLURB = 40;
const MAX_BLURB = 240;

for (const [id, n] of Object.entries(EXPECTED)) {
  const collection = COLLECTIONS.find((c) => c.id === id);
  if (!collection) {
    add("blocking", `collection "${id}" is missing`);
    continue;
  }
  if (collection.count !== n) {
    add("blocking", `collection "${id}" has ${collection.count} titles, expected ${n}`);
  }
}

if (BOOKS.length !== 242) add("blocking", `total is ${BOOKS.length}, expected 242`);

const ids = new Set();
const pairs = new Set();
const blurbStarts = new Map();
const blurbs = new Map();

for (const book of BOOKS) {
  const where = `${book.collection} · ${book.title || "(untitled)"}`;

  for (const field of REQUIRED) {
    const value = book[field];
    if (value === null || value === undefined || value === "") {
      add("blocking", `${where}: missing ${field}`);
    }
  }

  if (ids.has(book.id)) add("blocking", `duplicate id ${book.id}`);
  ids.add(book.id);

  const pair = `${book.title}::${book.author}`.toLowerCase();
  if (pairs.has(pair)) add("blocking", `${where}: duplicate title+author pair`);
  pairs.add(pair);

  if (!ERA_IDS.includes(book.era)) add("content", `${where}: invalid era "${book.era}"`);
  if (!STATUS_IDS.includes(book.status)) add("content", `${where}: invalid status "${book.status}"`);

  const band = ERA_BAND[book.era];
  if (band && (book.year < band[0] || book.year > band[1])) {
    add("content", `${where}: year ${book.year} falls outside era "${book.era}" (${band[0]}–${band[1]})`);
  }

  if (!Number.isInteger(book.pages) || book.pages <= 0) add("content", `${where}: bad page count`);
  if (!Number.isInteger(book.year) || book.year < 700 || book.year > 2027) add("content", `${where}: implausible year ${book.year}`);
  if (!Number.isInteger(book.acquired) || book.acquired < 1700 || book.acquired > 2027) {
    add("content", `${where}: implausible acquisition year ${book.acquired}`);
  }
  if (book.acquired < book.year) add("content", `${where}: acquired (${book.acquired}) before publication (${book.year})`);

  const expectedShelfPrefix = `${book.zone}-`;
  if (!book.shelf.startsWith(expectedShelfPrefix)) {
    add("content", `${where}: shelf "${book.shelf}" does not match zone ${book.zone}`);
  }

  if (!ZONES.includes(book.zone)) add("blocking", `${where}: unknown zone ${book.zone}`);

  const len = book.blurb.length;
  if (len < MIN_BLURB || len > MAX_BLURB) {
    add("content", `${where}: blurb is ${len} chars (want ${MIN_BLURB}–${MAX_BLURB})`);
  }

  if (blurbs.has(book.blurb)) add("blocking", `${where}: blurb duplicated with ${blurbs.get(book.blurb)}`);
  blurbs.set(book.blurb, where);

  const start = book.blurb.toLowerCase().split(/\s+/).slice(0, 7).join(" ");
  if (blurbStarts.has(start)) add("content", `${where}: blurb opens identically to ${blurbStarts.get(start)}`);
  blurbStarts.set(start, where);

  if (!Array.isArray(book.tags) || book.tags.length === 0) add("content", `${where}: no tags`);
  if (!Array.isArray(book.tags) || book.tags.length > 3) add("content", `${where}: more than 3 tags`);

  const text = `${book.title} ${book.author} ${book.blurb}`;
  if (/\b(lorem|ipsum|tbd|todo|xxx|placeholder)\b/i.test(text)) {
    add("blocking", `${where}: placeholder text`);
  }
  if (/\b(\w+)\s+\1\b/i.test(book.title)) add("content", `${where}: repeated word in title`);
}

// Collection metadata sanity
const seenZones = new Set();
for (const c of COLLECTIONS) {
  if (!c.ar || !c.en) add("blocking", `collection ${c.id}: missing Arabic or English name`);
  if (!c.floor || !c.room || !c.note) add("content", `collection ${c.id}: missing floor/room/note`);
  if (seenZones.has(c.zone)) add("blocking", `zone ${c.zone} used by more than one collection`);
  seenZones.add(c.zone);
}

// Translation and provenance fields, where present, must be well formed
for (const book of BOOKS) {
  if (book.arabicTitle !== null && typeof book.arabicTitle !== "string") {
    add("content", `${book.id}: arabicTitle must be string or null`);
  }
  if (book.provenance !== null && typeof book.provenance !== "string") {
    add("content", `${book.id}: provenance must be string or null`);
  }
}

const blocking = problems.filter((p) => p.kind === "blocking");
const content = problems.filter((p) => p.kind === "content");

const perCollection = COLLECTIONS.map((c) => `${c.id}=${c.count}`).join(" ");
console.log(`collections: ${perCollection}`);
console.log(`total: ${BOOKS.length}`);
console.log(`blocking: ${blocking.length} · content: ${content.length}`);

for (const problem of problems) {
  console.log(`${problem.kind === "blocking" ? "✗" : "·"} [${problem.kind}] ${problem.message}`);
}

if (blocking.length) {
  console.log("\nFAIL — blocking defects must be fixed.");
  process.exit(1);
}

console.log("\nPASS — catalogue is internally consistent.");
