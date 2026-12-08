# House of Knowledge — دار العلم

A fictional waqf library in Madīnat al-ʿIlm, built as a static site: plain HTML,
CSS and ES modules. No framework, no build step, no image assets, no runtime
dependencies. Every cover is generated in the browser from the book's own id.

## Run it

```bash
./serve.sh                 # serves on http://127.0.0.1:4321
# or
python3 -m http.server 4321 --bind 127.0.0.1
# or
npm run serve
```

ES modules require a server; opening `index.html` from disk will not work.

## Expose it

```bash
opentunnel route add 127.0.0.1:4321 --name house-of-knowledge
opentunnel status          # prints the public URL
```

`opentunnel route add` creates the tunnel if needed, brings the service up and
installs it to start at login. The local static server is separate: after a
reboot, run `./serve.sh` again, or add a systemd user unit.

## Pages

| File | Purpose |
|---|---|
| `index.html` | The house: hero, collections, new acquisitions, keeper's note, reading rooms and hours, plan, majālis, visiting |
| `catalogue.html` | The fihrist: search, four filters, sort, grid and typographic list views, paginated, URL-synced state |
| `book.html?id=…` | Record: cover, catalogue metadata, shelf locator with plan, related titles, reserve, copy citation |
| `translators.html` | The translation movement, 750–1000, with the languages carried into Arabic |
| `about.html` | History timeline, architectural elements, reading rooms, hours, visiting |
| `my-shelf.html` | Saved records and recently opened records, stored in `localStorage` |

## Structure

```
css/tokens.css       palette, type scale, spacing, motion
css/base.css         reset, paper ground, typography, ornament primitives
css/components.css   masthead, iwan, covers, cards, catalogue, overlay, plan, footer
css/pages.css        page-level layouts
js/data/*.js         the ten collections plus venue data (hours, events, timeline)
js/lib/              girih covers, search, storage, hours, hijri dates, formatting
js/ui/               chrome, cards, blocks, plan, search overlay
js/pages/            one entry module per page
scripts/validate.mjs catalogue integrity gate
scripts/smoke.mjs    static smoke tests: covers, search, page wiring, links
```

## Book record

Rows in `js/data/*.js` are positional arrays; `js/data/index.js` flattens them:

```js
[title, author, year, language, era, pages, status, acquired, blurb, tags,
 arabicTitle?, provenance?]
```

Derived per record: `id` (`collection-###`), `shelf` (`ZONE-###`), `collection`,
`zone`, `floor`, `room`. Enumerations live in `js/data/index.js`: `ERAS`,
`STATUSES`, `LANGS`.

Collections and their zones: `adab` A, `tarikh` B, `tabia` C, `falsafa` D,
`imara` E, `hiyal` F, `akhbar` G, `rihla` H, `nashaa` I, `makhtutat` V.

## Checks

```bash
node scripts/validate.mjs   # counts, duplicates, enums, shelf codes, placeholders
node scripts/smoke.mjs      # resolves every id, renders every cover, tests search, verifies links
```

Both must pass before a release. `validate.mjs` exits non-zero on any blocking
defect.

## Content rules

- Ten manuscripts in `makhtutat` are **real works with correct attributions**:
  al-Muqaddimah, al-Qānūn fī al-Ṭibb, Maqāmāt al-Ḥarīrī, Ṣuwar al-Kawākib,
  Kitāb al-Manāẓir, Kitāb al-Aghānī, Alf Layla wa Layla, Kitāb al-Ḥiyal,
  al-Jāmiʿ of al-Jazārī, Masālik al-Mamālik, Tārīkh al-Rusul wa-l-Mulūk,
  Riḥlat Ibn Baṭṭūṭa, al-Bayān wa-l-Tabyīn, Kalīla wa Dimna. Copyists and
  copying dates in those entries refer to this library's fictional codices.
- Every other title, author, publisher and copyist is invented. No invented
  work is attributed to a real person.
- Blurbs are one-sentence catalogue notes (40–240 characters), not jacket copy.
  The integrity check enforces length, uniqueness and distinct openings.
- Dates for the manuscripts are conventional dates of composition; several are
  approximate, and the catalogue's numeric year field cannot carry a "c.". The
  provenance lines state the copying date of this library's own codex, which is
  a separate fact from the date of the original work.
- The institution is fictional and the footer says so. Do not cite anything here
  as fact.

## Design notes

Ornament is derived from building elements, not from stock "Middle East"
imagery: the īwān arch frames the hero, the masthead is the riwāq arcade, the
courtyard plan is the ṣaḥn, the search overlay sits behind a mashrabīya lattice,
and every cover is a seeded girih composition. Palette: gypsum plaster, iron-gall
ink, lapis lazuli, verdigris, Samarra brick, gold leaf. Gold is used for hairlines
and ornament only, never for small text.

## Known limits

- `python3 -m http.server` is single-threaded. Fine for demonstration, not for
  traffic.
- Saved records live in the browser's `localStorage`; there is no account and no
  server-side state.
- Fonts load from Google Fonts. Blocked CDN degrades to Georgia / system-ui,
  which is readable but loses the intended typography.

## From the maker (Omar)

> so basically what I wanted was to make a website to try a hosting service but that didnt work, I thought an idea for the website that I can test the service with was a library, I described that to opencode and it spent a while, but the result is more than I expected
