import adab from "./adab.js";
import tarikh from "./tarikh.js";
import tabia from "./tabia.js";
import falsafa from "./falsafa.js";
import imara from "./imara.js";
import hiyal from "./hiyal.js";
import akhbar from "./akhbar.js";
import rihla from "./rihla.js";
import nashaa from "./nashaa.js";
import makhtutat from "./makhtutat.js";

export {
  SITE,
  STATS,
  HOURS,
  ROOMS,
  EVENTS,
  NOTES,
  TIMELINE,
  ARCHITECTURE,
  TRANSLATION_TIMELINE,
  TRANSLATION_SOURCES
} from "./venue.js";

const SOURCES = [adab, tarikh, tabia, falsafa, imara, hiyal, akhbar, rihla, nashaa, makhtutat];

export const COLLECTIONS = SOURCES.map((c) => ({
  id: c.id,
  ar: c.ar,
  en: c.en,
  floor: c.floor,
  zone: c.zone,
  room: c.room,
  note: c.note,
  count: c.books.length
}));

export const ERAS = [
  { id: "classical", label: "Classical", note: "before 1000 CE" },
  { id: "medieval", label: "Medieval", note: "1000–1500" },
  { id: "early-modern", label: "Early modern", note: "1500–1800" },
  { id: "modern", label: "Modern", note: "1800–1950" },
  { id: "contemporary", label: "Contemporary", note: "1950–" }
];

export const STATUSES = [
  { id: "available", label: "On shelf" },
  { id: "on-loan", label: "On loan" },
  { id: "reference", label: "Reference only" },
  { id: "restricted", label: "By appointment" }
];

export const BOOKS = [];

for (const source of SOURCES) {
  source.books.forEach((row, index) => {
    const [title, author, year, language, era, pages, status, acquired, blurb, tags, arabicTitle, provenance] = row;
    const n = String(index + 1).padStart(3, "0");
    BOOKS.push({
      id: `${source.id}-${n}`,
      shelf: `${source.zone}-${n}`,
      collection: source.id,
      collectionAr: source.ar,
      collectionEn: source.en,
      zone: source.zone,
      floor: source.floor,
      room: source.room,
      title,
      author,
      year,
      language,
      era,
      pages,
      status,
      acquired,
      blurb,
      tags: tags || [],
      arabicTitle: arabicTitle || null,
      provenance: provenance || null
    });
  });
}

export const LANGS = [...new Set(BOOKS.map((b) => b.language))].sort();

export function bookById(id) {
  return BOOKS.find((b) => b.id === id) || null;
}

export function collectionById(id) {
  return COLLECTIONS.find((c) => c.id === id) || null;
}

export function relatedBooks(book, limit = 4) {
  return BOOKS.filter((b) => b.collection === book.collection && b.id !== book.id).slice(0, limit);
}
