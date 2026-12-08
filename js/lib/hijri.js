export function hijri(date = new Date()) {
  try {
    return new Intl.DateTimeFormat("en-u-ca-islamic-umalqura", {
      day: "numeric",
      month: "long",
      year: "numeric"
    }).format(date);
  } catch {
    return "";
  }
}

export function gregorian(date = new Date()) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric"
  }).format(date);
}

export function fullDate(date = new Date()) {
  const h = hijri(date);
  const g = gregorian(date);
  return h ? `${h} / ${g}` : g;
}
