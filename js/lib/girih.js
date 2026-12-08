// Girih cover generator.
// Six tile archetypes, seeded by book id, drawn as linework over a material
// ground. No image assets, no two covers identical in every respect.

import { hashString, esc } from "./format.js";

const PALETTES = [
  { bg: "#1e3a6b", ink: "#f3ecdf", line: "#c9a45e" },
  { bg: "#2c6a5c", ink: "#f3ecdf", line: "#d9c79b" },
  { bg: "#9e4f35", ink: "#f7efdf", line: "#e8c98d" },
  { bg: "#e8decb", ink: "#17201c", line: "#96742f" },
  { bg: "#17201c", ink: "#efe5d2", line: "#a9853f" },
  { bg: "#5e4630", ink: "#f6efdf", line: "#c9a45e" }
];

function octagon(cx, cy, r) {
  const pts = [];
  for (let k = 0; k < 8; k += 1) {
    const a = (Math.PI / 4) * k + Math.PI / 8;
    pts.push(`${(cx + Math.cos(a) * r).toFixed(2)},${(cy + Math.sin(a) * r).toFixed(2)}`);
  }
  return `M${pts.join("L")}Z`;
}

function spokes(cx, cy, r, count) {
  let out = "";
  for (let k = 0; k < count; k += 1) {
    const a = ((Math.PI * 2) / count) * k;
    out += `<line x1="${cx}" y1="${cy}" x2="${(cx + Math.cos(a) * r).toFixed(2)}" y2="${(cy + Math.sin(a) * r).toFixed(2)}"/>`;
  }
  return out;
}

function patternFor(variant, id, line) {
  const g = `fill="none" stroke="${line}" stroke-width="0.9" stroke-opacity="0.6"`;

  if (variant === 0) {
    return `<pattern id="${id}" width="74" height="74" patternUnits="userSpaceOnUse">
      <g ${g}>
        <g transform="translate(37 37)">
          <rect x="-27" y="-27" width="54" height="54"/>
          <rect x="-27" y="-27" width="54" height="54" transform="rotate(45)"/>
          <circle r="10.5"/>
        </g>
        <path d="M0 0 L74 74 M74 0 L0 74" stroke-opacity="0.14"/>
      </g>
    </pattern>`;
  }

  if (variant === 1) {
    return `<pattern id="${id}" width="96" height="96" patternUnits="userSpaceOnUse">
      <g ${g}>
        <g transform="translate(48 48)">
          <circle r="32"/>
          <circle r="21"/>
          <circle r="9"/>
          ${spokes(0, 0, 32, 12)}
        </g>
        <path d="M48 0 V12 M48 84 V96 M0 48 H12 M84 48 H96" stroke-opacity="0.35"/>
      </g>
    </pattern>`;
  }

  if (variant === 2) {
    return `<pattern id="${id}" width="44" height="44" patternUnits="userSpaceOnUse">
      <g ${g}>
        <path d="M0 33 L22 11 L44 33"/>
        <path d="M0 44 L22 22 L44 44"/>
        <path d="M0 22 L22 0 L44 22" stroke-opacity="0.35"/>
      </g>
    </pattern>`;
  }

  if (variant === 3) {
    return `<pattern id="${id}" width="120" height="120" patternUnits="userSpaceOnUse">
      <g ${g}>
        <path d="${octagon(60, 60, 52)}"/>
        <path d="${octagon(60, 60, 34)}"/>
        <path d="${octagon(60, 60, 16)}"/>
        <path d="M8 8 L112 112 M112 8 L8 112" stroke-opacity="0.16"/>
      </g>
    </pattern>`;
  }

  if (variant === 4) {
    return `<pattern id="${id}" width="64" height="64" patternUnits="userSpaceOnUse">
      <g ${g} stroke-linecap="square">
        <path d="M8 8 h20 v12 h-8"/>
        <path d="M36 8 h20 v20 h-6"/>
        <path d="M8 40 v16 h20"/>
        <path d="M36 44 h20 v12 h-12"/>
        <path d="M22 26 v10 h10" stroke-opacity="0.4"/>
      </g>
    </pattern>`;
  }

  return `<pattern id="${id}" width="52" height="52" patternUnits="userSpaceOnUse">
    <g ${g}>
      <path d="M0 0 L52 52 M52 0 L0 52" stroke-opacity="0.45"/>
      <circle cx="26" cy="26" r="4.5"/>
      <circle cx="0" cy="0" r="3" stroke-opacity="0.5"/>
      <circle cx="52" cy="0" r="3" stroke-opacity="0.5"/>
      <circle cx="0" cy="52" r="3" stroke-opacity="0.5"/>
      <circle cx="52" cy="52" r="3" stroke-opacity="0.5"/>
    </g>
  </pattern>`;
}

export function paletteFor(id) {
  return PALETTES[hashString(id) % PALETTES.length];
}

export function coverArt(book) {
  const seed = hashString(book.id);
  const p = paletteFor(book.id);
  const variant = seed % 6;
  const rot = (seed % 4) * 15;
  const pid = `girih-${book.id.replace(/[^a-z0-9]/gi, "")}`;

  return `<svg class="cover__art" viewBox="0 0 200 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
    <defs>
      ${patternFor(variant, pid, p.line).replace("<pattern ", `<pattern patternTransform="rotate(${rot})" `)}
    </defs>
    <rect width="200" height="300" fill="${p.bg}"/>
    <rect width="200" height="300" fill="url(#${pid})"/>
    <ellipse cx="100" cy="150" rx="58" ry="84" fill="none" stroke="${p.line}" stroke-opacity="0.4" stroke-width="0.8"/>
    <ellipse cx="100" cy="150" rx="52" ry="77" fill="none" stroke="${p.line}" stroke-opacity="0.22" stroke-width="0.6"/>
    <rect x="7" y="7" width="186" height="286" fill="none" stroke="${p.line}" stroke-opacity="0.55" stroke-width="1"/>
    <rect x="11" y="11" width="178" height="278" fill="none" stroke="${p.line}" stroke-opacity="0.3" stroke-width="0.6"/>
  </svg>`;
}

export function coverHTML(book) {
  const p = paletteFor(book.id);
  return `<div class="cover" style="--cover-bg:${p.bg};--cover-ink:${p.ink}">
    ${coverArt(book)}
    <div class="cover__inner">
      <div class="cover__top"><span>${esc(book.collectionAr)}</span><span>${book.year}</span></div>
      <div class="cover__title">${esc(book.title)}</div>
      <div class="cover__rule"></div>
      <div class="cover__author">${esc(book.author)}</div>
      <div class="cover__shelf">${esc(book.shelf)} · ${esc(book.collectionEn)}</div>
    </div>
  </div>`;
}
