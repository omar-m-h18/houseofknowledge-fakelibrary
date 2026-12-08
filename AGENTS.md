# House of Knowledge — Agents Quickstart

## Local dev
- `./serve.sh` or `npm run serve` starts `python http.server 4321` on `127.0.0.1`.
- Open http://127.0.0.1:4321. All 6 pages (home, catalogue, book, about, translators, my-shelf) return 200.
- Validate: `npm run validate` → `node scripts/validate.mjs` (0 blocking/0 content defects).
- Full smoke test: `node scripts/smoke.mjs` → 2483 checks green, 54 internal links verified.

## Data structure
- 10 collections: adab(40), tarikh(30), tabia(28), falsafa(24), imara(20), hiyal(30), akhbar(24), rihla(16), nashaa(16), makhtutat(14). Total 242.
- Books live under `js/data/`. Each collection has a default export `{ id, ar, en, books: [...] }`.
- Every row fields: id, title, author, year, language, collection, era, tags[], pages, publisher, shelf, status, acquired, blurb, arabicTitle?, translationOf?, provenance?.
- Shelf codes: format `COL-###`; first 3 letters match collection short name (adab/tabia/hiyal etc.). Zone: A–I + V(vault).
- Collection pages link via `?collection=<id>`. URL syncs with filters.

## Architecture
- Zero build, zero dependencies. Stack: plain HTML + ES modules.
- `type:module` in package.json; browser renders 242 titles + covers after JS loads.
- Covers generated in-browser via girih.js (deterministic from book id, 6 seed compositions, zero image assets).
- ⌘K overlay search; alphabet/collection/era/status filters; sort (relevance/title/year/acquired); view toggle (grid/list); URL-synced state.
- Floor-plan SVG in js/ui/plan.js: zone highlights per shelf code.
- Arabic strings: `lang="ar" dir="rtl"`; Amiri Naskh body, Reem Kufi display. Consistency enforced.

## Design tokens
- Palette: plaster #F3ECDF / #EFE5D2, ink #17201C, lapis #1E3A6B, verdigris #2C6A5C, brick #9E4F35, palm #5E4630, gold leaf #A9853F.
- Type: Cormorant Garamond display, Inter UI, Amiri Arabic body, Reem Kufi Arabic display. System fallbacks: Georgia, system-ui.

## Accessibility
- Skip link to `#main` on every page.
- Visible focus rings; all interactive keyboard-navigable.
- WCAG AA contrast (brass/gold hairlines only, never body text below 18px).
- Body measure 60–72ch; ornament never behind text.
- prefers-reduced-motion respected; no parallax or auto-animation.
- Drawer focus-trap on mobile; Esc closes overlay and drawer.

## File layout
- `css/tokens.css` → palette, type scale, ornament rules.
- `css/base.css` → reset, typography, form controls.
- `css/layout.css` → 12-col grid, max-width 1200px, section rhythm (96–128px), breakpoints 520/760/1024/1280.
- `css/components.css` → hero iwān arch, riwāq masthead, mashrabīya lattice, overlay, drawer, book cards.
- `css/pages.css` → page-specific overrides (home, catalogue, book, about, translators, shelf).
- `js/lib/search.js` → BOOKS filter/search, era/year consistency helpers.
- `js/lib/girih.js` → deterministic cover tiles, 6 seed compositions.
- `js/lib/store.js` → localStorage persist for My Shelf.
- `js/lib/hijri.js` → live Hijri/Gregorian colophon.
- `js/lib/hours.js` → today’s open/closed badge, rooms, events.
- `js/lib/format.js` → escaping, date formatting.
- `js/lib/format.js` → escaping, date formatting.
- `js/ui/chrome.js` → initChrome(): markActiveNav, initDrawer, initSearch, initReveal, initDates.
- `js/ui/search-overlay.js` → ⌕, keyboard arrows, Esc, ⌘K toggle.
- `js/ui/book-card.js` → book card + cover HTML.
- `js/ui/fihrist-view.js` → grid ↔ list toggle, Arabic-style catalogue list.
- `js/ui/blocks.js` → rooms, hours, events, notes rendering.
- `js/ui/plan.js` → floor-plan SVG with zone highlighting.
- `js/data/{adab,tarikh,tabia,falsafa,imara,hiyal,akhbar,rihla,nashaa,makhtutat}.js` → each: `{ id, ar, en, books: [...] }`.
- `index.html` → masthead, stats strip, collection cards, new acquisitions, rooms/hours/events, keeper’s note, floor plan, plan SVG, footer.
- `catalogue.html` → search field, collection chips, era/lang/status filters, sort, view toggle, pagination, pills, empty state.
- `book.html` → breadcrumb, cover, metadata table, blurb, shelf+floor locator, reserve (localStorage), copy citation, 4 related.
- `my-shelf.html` → saved/reserved books, recently viewed, clear-all.
- `about.html` → timeline 830→2026, architecture note, rooms table, visit block, footer colophon.
- `translators.html` → 750–1000 routes Hunayn/Thabit/Ibn al-Muqaffa etc.
- `scripts/validate.mjs` → gate before any commit.
- `scripts/smoke.mjs` → full verification suite (2483 checks, 54 internal links).

## Validation gates
- Pass `npm run validate` before committing.
- Exactly 10 collections at or above quota, ≥242 total records.
- Unique ids, unique title+author pairs, no duplicate blurbs.
- Blurbs 120–220 characters, zero Lorem/TBD/placeholder text.
- Shelf codes follow `COL-###`; years sane range (c. 750–1950 classical, 1950–2027 contemporary).
- Status ∈ {available, on-loan, reference, restricted}.
- Arabic strings: correct `lang="ar" dir="rtl"`; match English beside them.

## How to investigate
1. Read `README.md` first — project overview, goals, validation gates.
2. Check `package.json` scripts, then `js/data/` for shape of each collection.
3. Inspect `js/ui/chrome.js` to understand init order and DOM mounts.
4. If architecture still unclear, read `js/lib/girih.js` and `js/ui/plan.js` — they are the real entrypoints for cover generation and floor-plan zone mapping.
5. Never assume `file://` works — all ES modules require a local server (`python http.server` or `./serve.sh`).

## Questions
If the repo cannot answer something important (branch/PR expectations, deployment prerequisites, testing quirks), ask via the `question` tool — one short batch only.

## What to omit
- Generic software advice.
- Long tutorials or exhaustive file trees.
- Obvious language conventions.
- Speculative claims you could not verify.
- Content better stored in another file referenced via `opencode.json` instructions.