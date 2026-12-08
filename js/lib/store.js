const SHELF = "hok:shelf";
const RECENT = "hok:recent";

function read(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function write(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage may be unavailable; the page still works */
  }
}

export function getShelf() {
  const value = read(SHELF, []);
  return Array.isArray(value) ? value : [];
}

export function isSaved(id) {
  return getShelf().includes(id);
}

export function toggleSaved(id) {
  const shelf = getShelf();
  const at = shelf.indexOf(id);
  if (at > -1) shelf.splice(at, 1);
  else shelf.unshift(id);
  write(SHELF, shelf);
  return shelf.includes(id);
}

export function clearShelf() {
  write(SHELF, []);
}

export function getRecent() {
  const value = read(RECENT, []);
  return Array.isArray(value) ? value : [];
}

export function pushRecent(id) {
  const recent = getRecent().filter((item) => item !== id);
  recent.unshift(id);
  write(RECENT, recent.slice(0, 8));
}
