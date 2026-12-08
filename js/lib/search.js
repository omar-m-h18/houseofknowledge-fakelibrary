// Token search over the catalogue, tolerant of diacritics and Arabic variants.

export function normalise(value) {
  return String(value)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[\u064b-\u0652\u0670]/g, "")
    .replace(/[أإآٱ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/[ʿʾ'’`]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function tokens(query) {
  return normalise(query).split(/[^\p{L}\p{N}]+/u).filter(Boolean);
}

function fields(book) {
  return [
    [book.title, 10],
    [book.arabicTitle || "", 8],
    [book.author, 6],
    [book.tags.join(" "), 4],
    [book.collection, 3],
    [book.collectionEn, 3],
    [book.collectionAr, 2],
    [String(book.year), 2],
    [book.blurb, 1]
  ];
}

export function scoreBook(book, queryTokens) {
  if (!queryTokens.length) return 0;
  const prepared = fields(book).map(([text, weight]) => [normalise(text), weight]);
  let total = 0;
  for (const token of queryTokens) {
    let best = 0;
    for (const [text, weight] of prepared) {
      if (!text) continue;
      if (text === token) best = Math.max(best, weight * 2);
      else if (text.startsWith(token)) best = Math.max(best, weight * 1.5);
      else if (text.includes(token)) best = Math.max(best, weight);
    }
    if (!best) return 0;
    total += best;
  }
  return total;
}

export function searchBooks(books, query, limit = 0) {
  const queryTokens = tokens(query);
  if (!queryTokens.length) {
    const list = books.slice();
    return limit ? list.slice(0, limit) : list;
  }
  const scored = [];
  for (const book of books) {
    const score = scoreBook(book, queryTokens);
    if (score) scored.push({ book, score });
  }
  scored.sort((a, b) => b.score - a.score || a.book.title.localeCompare(b.book.title));
  const list = scored.map((item) => item.book);
  return limit ? list.slice(0, limit) : list;
}
