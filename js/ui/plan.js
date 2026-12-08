const ZONES = [
  { id: "A", label: "al-Adab", x: 282, y: 100, w: 70, h: 100 },
  { id: "B", label: "al-Taʾrīkh", x: 148, y: 34, w: 104, h: 48 },
  { id: "C", label: "al-Ṭabīʿa", x: 284, y: 34, w: 68, h: 54 },
  { id: "D", label: "al-Falsafa", x: 48, y: 100, w: 70, h: 100 },
  { id: "E", label: "al-ʿImāra", x: 48, y: 212, w: 68, h: 46 },
  { id: "F", label: "al-Ḥiyal", x: 48, y: 34, w: 68, h: 54 },
  { id: "G", label: "al-Akhbār", x: 148, y: 214, w: 104, h: 44 },
  { id: "H", label: "al-Riḥla", x: 284, y: 212, w: 68, h: 46 }
];

export function planSVG(activeZone = null) {
  const zones = ZONES.map((z) => {
    const active = activeZone === z.id ? " is-active" : "";
    return `<g>
      <rect class="plan__zone${active}" x="${z.x}" y="${z.y}" width="${z.w}" height="${z.h}" rx="1"/>
      <text class="plan__label" x="${z.x + z.w / 2}" y="${z.y + z.h / 2 - 2}" text-anchor="middle" style="font-size:11px;fill:#1e3a6b">${z.id}</text>
      <text class="plan__label" x="${z.x + z.w / 2}" y="${z.y + z.h / 2 + 9}" text-anchor="middle">${z.label}</text>
    </g>`;
  }).join("");

  return `<svg class="plan" viewBox="0 0 400 322" role="img" aria-label="Plan of the House of Knowledge: a courtyard with four iwans, collections A to H around the arcade, the children's court and the manuscript vault below.">
    <rect x="30" y="20" width="340" height="250" fill="none" stroke="rgba(23,32,28,.4)"/>
    <rect x="40" y="30" width="320" height="230" fill="none" stroke="rgba(23,32,28,.16)" stroke-dasharray="2 4"/>
    <rect x="130" y="90" width="140" height="120" fill="rgba(44,106,92,.05)" stroke="rgba(23,32,28,.28)"/>
    <circle cx="200" cy="150" r="13" class="plan__water"/>
    <circle cx="200" cy="150" r="3" fill="rgba(44,106,92,.45)"/>
    <text class="plan__label" x="200" y="184" text-anchor="middle" style="font-size:7px;opacity:.75">ṣaḥn</text>
    ${zones}
    <g>
      <rect class="plan__zone${activeZone === "I" ? " is-active" : ""}" x="30" y="282" width="150" height="26" rx="1"/>
      <text class="plan__label" x="105" y="299" text-anchor="middle">I · al-Nashʾa (ground annex)</text>
    </g>
    <g>
      <rect class="plan__zone${activeZone === "V" ? " is-active" : ""}" x="212" y="282" width="158" height="26" rx="1" stroke-dasharray="3 3"/>
      <text class="plan__label" x="291" y="299" text-anchor="middle">V · al-Makhṭūṭāt (vault)</text>
    </g>
    <g stroke="rgba(23,32,28,.35)" fill="none">
      <path d="M366 40 V56 M362 44 L366 40 L370 44"/>
    </g>
    <text class="plan__label" x="366" y="66" text-anchor="middle" style="font-size:7px">N</text>
    <text class="plan__label" x="30" y="316" style="font-size:7px;opacity:.7">Plan, not to scale · 1 bay ≈ 4 m</text>
  </svg>`;
}
