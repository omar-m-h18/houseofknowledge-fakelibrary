import { SITE, HOURS } from "../data/venue.js";

function cityParts() {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: SITE.timeZone,
    weekday: "long",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false
  }).formatToParts(new Date());
  const get = (type) => (parts.find((p) => p.type === type) || {}).value;
  return { day: get("weekday"), hour: Number(get("hour")), minute: Number(get("minute")) };
}

function toMinutes(hhmm) {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

export function now() {
  return cityParts();
}

export function openState() {
  const { day, hour, minute } = cityParts();
  const today = HOURS.find((h) => h.day === day) || null;
  if (!today) {
    return { open: false, today: null, label: "Closed today", detail: "" };
  }
  const current = hour * 60 + minute;
  const opens = toMinutes(today.open);
  const closes = toMinutes(today.close);
  if (current < opens) {
    return { open: false, today, label: `Closed · opens ${today.open}`, detail: today.day };
  }
  if (current >= closes) {
    return { open: false, today, label: `Closed · closed at ${today.close}`, detail: today.day };
  }
  return { open: true, today, label: `Open until ${today.close}`, detail: today.day };
}

export function clock() {
  const { hour, minute } = cityParts();
  return `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
}

export function todayName() {
  return cityParts().day;
}
