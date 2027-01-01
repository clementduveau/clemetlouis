# Design spec: Clémentine & Louis wedding page

Version 3. Supersedes version 2 (direction C, « Loire moderne »).
Direction chosen by the couple: **B, « L'été en Beauce »** (moodboard 2).
Sources: `design/moodboards/b-ete-en-beauce.html`, `research/02-typography-french.md`, `research/03-technical-playbook.md`, `design/copy-fr.md`.

## 1. Concept

A summer letter opened on a kitchen table: the warm orange of July sun, a kitchen-garden sage, and a large script for the names. Cream and sand carry the page, the hero script sits on cream beside an orange-backed arch photo of Talcy, and sand cards carry the practical blocks. A single dark brown section (RSVP) closes the page and raises the attention at the end.

Tone: warm, emotional, confident, never cute. It must feel designed for this couple, not bought as a template.

## 2. Colour system

| Token | Hex | Role | Contrast checks |
|---|---|---|---|
| `--paper` | `#FDF1E3` | Crème solaire: page background, text on dark | ink 11,22:1 AAA |
| `--cream-card` | `#FFF9EF` | Lighter card face | ink 11,92:1 AAA |
| `--sun` | `#F6DFC5` | Sable chaud: secondary blocks, info cards, map facade | ink 9,68:1 AAA · terracotta 4,56:1 AA |
| `--ink` | `#3A3326` | Encre brune: all text, dark-section background | on paper 11,22:1 AAA |
| `--sage` | `#8A9B7D` | Sauge douce: hairlines, ornaments, fills | on paper 2,67:1 **decor only** · on ink 4,20:1 decor only (never text; the RSVP numeral uses `--sun`) |
| `--sage-deep` | `#5F7054` | Deep sage: footer small print, hero hint, ornament | on paper 4,80:1 AA |
| `--orange` | `#D9724A` | Orange chaud: arch backing behind the hero photo, large RSVP title on dark | ink on it 3,84:1 **large text only** · on ink 3,84:1 large only · cream on it 2,92:1 never text |
| `--orange-deep` | `#A64824` | Terracotta: readable accent, small labels, links, buttons | on paper 5,28:1 AA · on sun 4,56:1 AA · paper on it 5,28:1 AA |

Rules:
- `--orange` never carries text below 24 px. It is a graphic fill only in the hero (arch backing); all hero text sits on cream.
- `--sage` never carries text on light backgrounds; it is decoration there. On `--ink` it is 4,20:1, so it never carries text there either; the RSVP numeral uses `--sun`.
- `--sage-deep` is never used on the dark section (2,34:1 on ink) nor as small text on `--sun` (4,14:1). Small text on `--sun` uses `--ink` or `--orange-deep`.
- On the dark section: body text `--paper`, links `--paper` underlined (hover `--sun`), large display title may be `--orange` (3,84:1, large only), closing names in script cream.
- Buttons (pill) are `--orange-deep` with a `--paper` label everywhere (5,28:1; hover `--orange-hover` `#8A3B1D`, 6,93:1). Never text on `--orange` below display size.
- Focus ring, contextual: 3 px `--ink` with 3 px offset on light backgrounds; 3 px `--paper` on the dark section. Never ink-on-ink.
- Section numerals (`01`, `02`…) are decorative (`aria-hidden="true"`), in `--orange-deep` at label size on light sections.

## 3. Typography

Families:
- **Fraunces** (variable `opsz`+`wght`; masters pinned at `SOFT=50`, `WONK=1` by `tools/qa/subset-fonts.sh`): titles and body. Fraunces' default instance is 9pt Black — always declare an explicit weight (body 400, headings 340–400).
- **Great Vibes** (static 400): the hero names and the closing names in the RSVP thanks line only. Never body text.
- **Archivo** (variable `wght`; masters pinned at `wdth=100`): uppercase labels, nav, buttons, footer, meta rows.
- **Ampersand**: upright Fraunces (never italic — the italic amp was hard to recognise; couple's decision). In the hero it is terracotta, ≈0.42em, raised optically between the script names; in the `C&L` monogram and small text it is terracotta upright at text size.

Scale (fluid, 360 → 1280 px, root 16 px):

```css
--step-display: clamp(3rem, 11vw, 7.5rem);                    /* hero script names 48 → 120 px */
--step-2:       clamp(1.875rem, 1.435rem + 1.957vw, 3rem);    /* section titles 30 → 48 px */
--step-1:       clamp(1.375rem, 1.228rem + 0.652vw, 1.75rem); /* subtitles 22 → 28 px */
--step-0:       clamp(1.0625rem, 1.014rem + 0.217vw, 1.1875rem); /* body 17 → 19 px */
--step--1:      clamp(0.875rem, 0.851rem + 0.109vw, 0.9375rem);  /* small print 14 → 15 px */
--step--2:      clamp(0.8125rem, 0.789rem + 0.109vw, 0.875rem);   /* labels 13 → 14 px */
```

Metrics:
- Hero names (Great Vibes): line-height 1.12, left-aligned on cream beside the arch photo. Deliberate breaks: `Clémentine` on the first line, `& Louis` on the second at every width ≥ 360 px; NBSP between `&` and `Louis`. Never let the browser break the names alone.
- h2: Fraunces 340, line-height 1.15, ≤ 6 words; an italic terracotta word is allowed at display size.
- Labels: Archivo uppercase, tracking +0.12em to +0.3em, `--step--2`, `--orange-deep` on cream (5,28:1) or `--ink`.
- Body: Fraunces 400, line-height 1.65 on phone, 1.6 on desktop, `max-width: 62ch`, `hyphens: auto` in prose (`lang="fr"` inherited), `overflow-wrap: break-word` as a guard.
- Dates and hours: `font-variant-numeric: lining-nums tabular-nums`; the subsetting keeps `lnum, tnum, onum, pnum`.
- Minimum body size 14 px; RSVP label ≥ 16 px.
- `1<sup>er</sup>` for first; `15 h 00` for times; `17 juillet 2027` never broken across lines (NBSP).

French typography applies to every string: `’` apostrophe, `«` NBSP … NBSP `»`, NBSP before `; : ! ?`, U+00A0 only (never U+202F). `tools/qa/check-french.mjs` must pass on the served HTML.

Font files to ship (`assets/fonts/woff2/`): `fraunces.woff2` (≈49 KB), `fraunces-italic.woff2` (≈63 KB), `greatvibes.woff2` (≈33 KB), `archivo.woff2` (≈26 KB), plus `assets/fonts/licenses/OFL-*.txt` (served with the fonts). Every face declares `font-display: swap`. Preload only `fraunces.woff2` and `greatvibes.woff2` (the hero) with `crossorigin`. Fallbacks are plain system stacks (`Georgia, "Liberation Serif", serif` / `Arial, "Liberation Sans", sans-serif`); no metric-matched fallback faces are shipped for direction B.

Regenerate with `tools/qa/subset-fonts.sh`, which pins Fraunces `SOFT=50 WONK=1` and Archivo `wdth=100` before subsetting (see the script header).

## 4. Layout

Breakpoints: base from 360 px, `@media (min-width: 720px)` for tablet, `@media (min-width: 1024px)` for desktop. Content container `max-width: 1280px`; gutters `1.25rem` on phone, `clamp(1.5rem, 4vw, 3rem)` above.

- 12-column grid with `1.5rem` gap on desktop; single column on phone.
- Section rhythm: `padding-block: clamp(3.5rem, 10vw, 7.5rem)`.
- Every section with an id gets `scroll-margin-top: 5rem`.
- Hero: `min-height: 100svh` (with a `100vh` fallback), content centred vertically, names, meta block, RSVP link, scroll hint.
- Prose `max-width: 62ch`; two-column blocks `72ch` total.
- Hairlines: 1 px ink at 25 % opacity for section/FAQ separators; sage at 55 % only for the decorative timeline rule. Any rule that carries meaning (focus, nav boundary) uses `--ink`.
- The dark RSVP section is full-bleed `--ink`; its content stays on the same grid.

## 5. Page structure

1. **Skip link + header.** Monogram left; anchor links right: `Notre histoire · Le jour J · Lieu et accès · Infos pratiques · FAQ · RSVP`. No-JS default: the links are always visible in the header (wrapped on phone). With JS on phone (< 720 px): a `Menu` button (`aria-expanded`, `aria-controls`) toggles a panel; Escape closes it and returns focus to the button; a link click closes it. The header is not sticky.
   A slim sticky bar (`C&L` monogram + `RSVP` link) appears after the hero via IntersectionObserver, only when `html.js`; when hidden it is `visibility: hidden` so it leaves the tab order.
2. **Hero (variante 2, arche photo).** Two columns from 720 px, stacked on phones (text first, photo below). Left: kicker `Mariage · Talcy` (Archivo, terracotta), the `h1` script on two lines (ampersand rules §3), a tracked-caps meta block under a hairline — `Samedi 17 juillet 2027` / `Mairie de Talcy · 41370` / `15 h` (Archivo 600, ink) — one warm sentence in Fraunces, a terracotta pill button `Répondre` to the RSVP anchor, and a `Découvrir la suite` hint. Right: the Talcy castle photo in a tall arch (`border-radius` 999 px top) over an orange arch offset by 20 px; the same photo appears again, wide, in `Lieu et accès`. The page background carries the moodboard's two faint radial washes (orange top-right, sage bottom-left).
3. **Notre histoire.** Letter-voice paragraphs, two columns on desktop, and the couple photo (responsive WebP figure, lazy). No invented pull quote: the engraving ornament stays as decoration.
4. **Le jour J.** Vertical timeline on a sage hairline: terracotta dots (7 px, non-text graphics ≥ 3:1, not the only signal), hour in Archivo caps `15 H 00` (terracotta, tabular) in a 7.5ch column, event title in Fraunces, note in small text. Unknown places render as `Lieu à confirmer`.
5. **Lieu et accès.** Address block (Mairie de Talcy, 4 place Cassandre-Salviati), the Talcy castle photo, road directions, train notes, then the map:
   - Facade: bordered rounded block on `--sun` with a faint sage hatch, address, sentence « La carte OpenStreetMap ne s’affiche qu’au clic : aucun cookie n’est déposé avant. », pill button `Afficher la carte`.
   - On click: inject `<iframe src="https://www.openstreetmap.org/export/embed.html?bbox=…&layer=mapnik&marker=47.77005,1.44522" title="Carte de Talcy" loading="lazy">` and move focus to it.
   - Attribution `© OpenStreetMap contributors` with a link, always visible.
   - Persistent fallback link `Ouvrir l’itinéraire` (google maps search URL) that works without JS.
   - Coordinates 47.77005, 1.44522 are the mairie per OSM; to confirm against the couple's pin.
6. **Infos pratiques.** Grid of blocks: Dress code, Hébergement, Enfants, Cadeaux. A block with no confirmed content is omitted, never shown empty.
7. **FAQ.** Native `<details>/<summary>` accordions (no ARIA needed), question in Fraunces, hairline between items. Unanswered questions are omitted.
8. **RSVP (dark brown section).** Large italic Fraunces `Répondez-nous` (`--orange` allowed at this size on `--ink`), deadline, then:
   - If a Google Form URL is configured: `--paper` button with `--ink` label, `href` to the form.
   - If not: the line « Le formulaire de réponse ouvrira bientôt. » and no button, no dead link.
   - Contact email line only if an address is configured.
   - Closing thanks line.
9. **Footer.** Monogram `C&L`, `17 juillet 2027 · Talcy`, back-to-top link, and the privacy line « Cette page ne dépose aucun cookie et ne charge aucun service extérieur avant votre accord. » plus the OSM credit.

## 6. Components

- **Button (pill):** Archivo 600, 16 px, uppercase, tracking 0.08em, padding 0.9em 1.6em, background `--orange-deep`, label `--paper`, radius 999 px, hover `#8A3B1D`, focus ring per §2.
- **Button (dark section):** same pill — `--orange-deep` background, `--paper` label (5,28:1 on the button itself, independent of the section behind it).
- **Link (light):** `--orange-deep`, underlined, offset 3 px, hover `--ink`.
- **Link (dark):** `--paper`, underlined, hover `--sun`.
- **Timeline item:** grid `7.5ch 1fr`, 7 px terracotta dot, hour Archivo tabular.
- **Accordion:** `summary` marker removed, CSS plus/minus, 0.2 s rotation, summary min-height 44 px.
- **Monogram:** `C&L` with the Ampersand face on `&`, 1 px circle.
- **Map facade:** as §5.5.
- **Sticky bar:** 44 px tall, monogram + RSVP link, cream background, 1 px sage top rule. Photos in `Notre histoire`/`Lieu et accès` are framed with the arch shape (moodboard B imagery): top radius ≈180 px, small bottom radius. `Infos pratiques` blocks are `--sun` cards, radius 20 px.

## 7. Motion

- Reveals gated by `html.js`: without JS everything is visible. Inside `@media (prefers-reduced-motion: no-preference)`: opacity 0→1, translateY 12 px→0, 500 ms ease-out, stagger 60 ms via IntersectionObserver. The static final state is the default in CSS; the animation is additive.
- Hover transitions ≤ 200 ms. No parallax, no scroll-jacking.

## 8. Accessibility (WCAG 2.2 AA)

- `lang="fr"`, skip link first in DOM, one `h1`, ordered headings, landmarks (`header`, `nav`, `main`, `footer`).
- Contextual focus rings per §2, logical tab order, no focusable hidden element (menu panel and sticky bar included).
- Touch targets ≥ 44 × 44 px; map iframe has a `title`; SVG ornaments `aria-hidden="true"`; decorative numerals `aria-hidden`.
- Accordions use native `details`. Menu button has `aria-expanded`.
- Checked with axe-core at 390, 768 and 1440 px (zero serious/critical), then a keyboard-only pass and a 200 % zoom pass.

## 9. Performance and hosting

- No third-party request before consent; fonts self-hosted, WOFF2, two preloads.
- Budget: HTML + CSS + JS < 120 KB uncompressed; fonts < 280 KB (current subsets ≈ 171 KB); images responsive AVIF/WebP when real photos arrive.
- Vanilla JS only, `defer`, no framework. `noindex` robots meta, no structured data.
- Deploy target: S3 + CloudFront per the technical research; `index.html` at the root.

## 10. Content and placeholder policy

All copy lives in `design/copy-fr.md`. Facts confirmed: names, date, venue, 15:00 (placeholder time).

- Code placeholders are marked `TODO(couple)` in HTML comments only.
- Guest-visible placeholders are real French sentences, never "TODO": `Lieu à confirmer`, `Le formulaire de réponse ouvrira bientôt.`
- Missing content means the block is omitted: no empty section, no dead link, no "coming soon" card for every item.
- The served HTML must contain zero `TODO` visible to a guest: `TODO(couple)` markers exist only inside HTML comments, never as text.

## 11. Definition of done

- `tools/qa/check-french.mjs index.html` passes.
- axe-core: zero serious or critical violations at 390 / 768 / 1440 px.
- No console error; no network request before the map consent click.
- Zero `TODO` visible to a guest (HTML comments only).
- Screenshots at three widths reviewed by a vision-capable model and by the couple.
- `README.md` with S3 deployment steps, the list of placeholder assets and the OFL licence note.
- Git history: one commit per step.
