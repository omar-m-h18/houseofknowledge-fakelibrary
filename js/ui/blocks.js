import { esc } from "../lib/format.js";
import { HOURS } from "../data/venue.js";

export function hoursHTML(today) {
  return HOURS.map(
    (row) => `<div class="hours__row${row.day === today ? " is-today" : ""}">
      <span class="hours__day">${esc(row.day)}</span>
      <span class="hours__time">${row.open}–${row.close}</span>
    </div>`
  ).join("");
}

export function roomsHTML(rooms) {
  return rooms
    .map(
      (room) => `<div class="room">
        <span class="room__name">${esc(room.name)}</span>
        <span class="room__meta">${room.seats} seats · ${esc(room.note)}</span>
      </div>`
    )
    .join("");
}

export function eventsHTML(events) {
  return events
    .map(
      (event) => `<div class="event">
        <span class="event__date">${esc(event.date)}</span>
        <span class="event__title">${esc(event.title)}</span>
        <span class="event__room">${esc(event.kind)} · ${esc(event.room)}</span>
      </div>`
    )
    .join("");
}
