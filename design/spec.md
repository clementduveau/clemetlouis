# Design spec: Clémentine & Louis wedding page

Version 2, revised after two independent reviews (`reviews/03-spec-muse-ember-1.1-free.md`, `reviews/03-spec-mimo-v2.6-flash-free.md`).
Direction chosen by the couple: **C, « Loire moderne »**, with a readable ampersand (Bodoni Moda).
Sources: `design/moodboards/c-loire-moderne.html`, `research/02-typography-french.md`, `research/03-technical-playbook.md`, `design/copy-fr.md`.

## 1. Concept

An architectural editorial page: a strict grid, generous margins, a humanist Garamond, and widely tracked sans-serif labels. Orange and sage are precise graphic signs, not ambience. A single dark forest section (RSVP) breaks the light rhythm and raises the attention at the end of the page.

Tone: sober, confident, warm through the palette and the words, never cute. It must feel designed for this couple, not bought as a template.

## 2. Colour system

| Token | Hex | Role | Contrast checks |
|---|---|---|---|
| `--paper` | `#F7F5F0` | Page background, text on dark | ink 12,64:1 AAA |
| `--ink` | `#26301F` | All body text, dark-section background | on paper 12,64:1 AAA |
| `--sage` | `#8FA183` | Hairlines, ornaments, fills, secondary text on dark only | on paper 2,54:1 **decor only** · on ink 4,98:1 AA |
| `--sage-deep` | `#5D6B52` | Labels, eyebrows, small section labels on paper | on paper 5,22:1 AA |
| `--orange` | `#D4704A` | Large accents only (≥ 24 px), italic words at display size, timeline dots, graphic marks | on paper 3,10:1 **large text / graphics only** · on ink 4,08:1 large text only |
| `--orange-deep` | `#B5542F` | Small orange text, links, RSVP button on light sections | on paper 4,51:1 AA · paper on it 4,51:1 AA |

Rules:
- `--orange` never carries text below 24 px, and never on paper for anything but large headings, large italic words and non-text graphics (dots ≥ 3:1).
- `--sage` never carries text on paper. It is decoration there, and AA text on `--ink`.
- `--sage-deep` is never used on the dark section (2,42:1 on ink).
- On the dark section: body text `--paper`, secondary text `--sage`, links `--paper` underlined, large display words may be `--orange` (4,08:1, large only).
- The RSVP button is `--orange-deep` with a `--paper` label on light backgrounds (4,51:1), and `--paper` with an `--ink` label on the dark section (12,64:1). Never small text on `--orange`.
- Focus ring, contextual: 3 px `--ink` with 2 px `--paper` offset on light backgrounds; 3 px `--paper` with 2 px `--ink` offset on the dark section. Never ink-on-ink.
- Section numerals (`01`, `02`…) are decorative (`aria-hidden="true"`), in `--sage-deep` at label size, never orange.

## 3. Typography

Families:
- **EB Garamond** (variable `wght` 400–800): titles and body.
- **Work Sans** (variable): uppercase labels, nav, buttons, footer.
- **Ampersand face**: Bodoni Moda, `unicode-range: U+26`, first in the stack of the element containing `&`. Rules: upright, never italic, never below 36 px in the hero, `font-optical-sizing: auto`, optically centred between the two names. Used in the hero names and the `C&L` monogram only; in the monogram it follows the monogram size.

Scale (fluid, 360 → 1280 px, root 16 px):

```css
--step-display: clamp(2.75rem, 1.283rem + 6.522vw, 6.5rem);   /* hero names 44 → 104 px */
--step-2:       clamp(1.875rem, 1.435rem + 1.957vw, 3rem);    /* section titles 30 → 48 px */
--step-1:       clamp(1.375rem, 1.228rem + 0.652vw, 1.75rem); /* subtitles 22 → 28 px */
--step-0:       clamp(1.0625rem, 1.014rem + 0.217vw, 1.1875rem); /* body 17 → 19 px */
--step--1:      clamp(0.875rem, 0.851rem + 0.109vw, 0.9375rem);  /* small print 14 → 15 px */
--step--2:      clamp(0.75rem, 0.726rem + 0.109vw, 0.8125rem);   /* labels 12 → 13 px */
```

Metrics:
- Hero names: line-height 1.03, letter-spacing −0.015em. Deliberate breaks: `Clémentine` on the first line, `& Louis` on the second at every width ≥ 360 px; NBSP between `&` and `Louis`. Never let the browser break the names alone.
- h2: line-height 1.15, `text-wrap: balance`, ≤ 6 words.
- Labels: uppercase, tracking +0.12em, `--step--2`, `--sage-deep` on paper.
- Body: line-height 1.6 on phone, 1.55 on desktop, `max-width: 62ch`, `hyphens: auto` in prose (`lang="fr"` inherited), `overflow-wrap: break-word` as a guard.
- Dates and hours: `font-variant-numeric: lining-nums tabular-nums`; the subsetting keeps `lnum, tnum, onum, pnum`.
- Minimum body size 14 px; RSVP label ≥ 16 px.
- `1<sup>er</sup>` for first; `15 h 00` for times; `17 juillet 2027` never broken across lines (NBSP).

French typography applies to every string: `’` apostrophe, `«` NBSP … NBSP `»`, NBSP before `; : ! ?`, U+00A0 only (never U+202F). `tools/qa/check-french.mjs` must pass on the served HTML.

Font files to ship (`assets/fonts/woff2/`): `ebgaramond.woff2`, `ebgaramond-italic.woff2`, `worksans.woff2`, `bodonimoda-amp.woff2` (1,8 KB), plus `assets/fonts/licenses/OFL-*.txt` copied to `/fonts/licenses/` in the deploy. Every face declares `font-display: swap`. Preload only `ebgaramond.woff2` and `worksans.woff2` with `crossorigin`.

Metric-matched fallbacks (computed with fontaine/capsize, 2026-12-17; recompute if a font changes):

```css
@font-face { font-family: "TimesNewRoman-fallback"; src: local("Times New Roman"), local("TimesNewRomanPSMT");
  size-adjust: 94.7692%; ascent-override: 106.2581%; descent-override: 31.4448%; line-gap-override: 0%; }
@font-face { font-family: "Georgia-fallback"; src: local("Georgia"), local("Georgia Regular");
  size-adjust: 86.3614%; ascent-override: 116.603%; descent-override: 34.5061%; line-gap-override: 0%; }
@font-face { font-family: "Arial-fallback"; src: local("Arial"), local("ArialMT");
  size-adjust: 111.9334%; ascent-override: 83.0851%; descent-override: 21.7093%; line-gap-override: 0%; }
@font-face { font-family: "Roboto-fallback"; src: local("Roboto"), local("Roboto Regular");
  size-adjust: 112.1791%; ascent-override: 82.9031%; descent-override: 21.6618%; line-gap-override: 0%; }
/* usage */
body { font-family: "EB Garamond", "TimesNewRoman-fallback", "Georgia-fallback", serif; }
.label, nav, button { font-family: "Work Sans", "Arial-fallback", "Roboto-fallback", sans-serif; }
```

## 4. Layout

Breakpoints: base from 360 px, `@media (min-width: 720px)` for tablet, `@media (min-width: 1024px)` for desktop. Content container `max-width: 1280px`; gutters `1.25rem` on phone, `clamp(1.5rem, 4vw, 3rem)` above.

- 12-column grid with `1.5rem` gap on desktop; single column on phone.
- Section rhythm: `padding-block: clamp(3.5rem, 10vw, 7.5rem)`.
- Every section with an id gets `scroll-margin-top: 5rem`.
- Hero: `min-height: 100svh` (with a `100vh` fallback), content centred vertically, names, meta block, RSVP link, scroll hint.
- Prose `max-width: 62ch`; two-column blocks `72ch` total.
- Hairlines: 1 px `--sage` at 60 % opacity for separators. Any rule that carries meaning (focus, section boundary of the nav) uses `--ink` or `--sage-deep`.
- The dark RSVP section is full-bleed `--ink`; its content stays on the same grid.

## 5. Page structure

1. **Skip link + header.** Monogram left; anchor links right: `Notre histoire · Le jour J · Lieu et accès · Infos pratiques · FAQ · RSVP`. No-JS default: the links are always visible in the header (wrapped on phone). With JS on phone (< 720 px): a `Menu` button (`aria-expanded`, `aria-controls`) toggles a panel; Escape closes it and returns focus to the button; a link click closes it. The header is not sticky.
   A slim sticky bar (`C&L` monogram + `RSVP` link) appears after the hero via IntersectionObserver, only when `html.js`; when hidden it is `visibility: hidden` so it leaves the tab order.
2. **Hero.** `h1` `Clémentine & Louis` (two lines, ampersand rules §3), then `Samedi 17 juillet 2027` and `Mairie de Talcy · 41370 Talcy` in tracked caps (`--sage-deep`), one warm sentence in Garamond, a text link `Répondre` to the RSVP anchor, and a scroll hint. No photo: type is the image. A very light sage-to-paper wash at the top only.
3. **Notre histoire.** Letter-voice paragraphs, two columns on desktop, one orange italic pull quote at ≥ 24 px, and one reserved photo slot: a sage hairline frame with a decorative `aria-hidden` engraving, no visible "TODO".
4. **Le jour J.** Vertical timeline on a sage hairline: orange dots (7 px, non-text graphics, not the only signal), hour in Work Sans caps `15 H 00` in an 6ch tabular column, event title in Garamond, note in small text. Unknown places render as `Lieu à confirmer`.
5. **Lieu et accès.** Address block (Mairie de Talcy, 4 place Cassandre-Salviati), road directions, train notes, then the map:
   - Facade: bordered block, sage hatch, address, sentence « La carte OpenStreetMap ne s’affiche qu’au clic : aucun cookie n’est déposé avant. », button `Afficher la carte`.
   - On click: inject `<iframe src="https://www.openstreetmap.org/export/embed.html?bbox=…&layer=mapnik&marker=47.77005,1.44522" title="Carte de Talcy" loading="lazy">` and move focus to it.
   - Attribution `© OpenStreetMap contributors` with a link, always visible.
   - Persistent fallback link `Ouvrir l’itinéraire` (google maps search URL) that works without JS.
   - Coordinates 47.77005, 1.44522 are the mairie per OSM; to confirm against the couple's pin.
6. **Infos pratiques.** Grid of blocks: Dress code, Hébergement, Enfants, Cadeaux. A block with no confirmed content is omitted, never shown empty.
7. **FAQ.** Native `<details>/<summary>` accordions (no ARIA needed), question in Garamond, hairline between items. Unanswered questions are omitted.
8. **RSVP (dark section).** Large italic `Répondez-nous` (`--orange` allowed at this size on dark), deadline, then:
   - If a Google Form URL is configured: `--paper` button with `--ink` label, `href` to the form.
   - If not: the line « Le formulaire de réponse ouvrira bientôt. » and no button, no dead link.
   - Contact email line only if an address is configured.
   - Closing thanks line.
9. **Footer.** Monogram `C&L`, `17 juillet 2027 · Talcy`, back-to-top link, and the privacy line « Cette page ne dépose aucun cookie et ne charge aucun service extérieur avant votre accord. » plus the OSM credit.

## 6. Components

- **Button (light):** Work Sans 600, 16 px, uppercase, tracking 0.08em, padding 0.9em 1.6em, background `--orange-deep`, label `--paper`, radius 2 px, hover #9E4524, focus ring per §2.
- **Button (dark):** background `--paper`, label `--ink`, 2 px transparent border, hover background #EDE9E0.
- **Link (light):** `--orange-deep`, underlined, offset 3 px, hover `--ink`.
- **Link (dark):** `--paper`, underlined, hover `--sage`.
- **Timeline item:** grid `6ch 1fr`, 7 px orange dot, hour tabular.
- **Accordion:** `summary` marker removed, CSS plus/minus, 0.2 s rotation, summary min-height 44 px.
- **Monogram:** `C&L` with the Ampersand face on `&`, 1 px circle.
- **Map facade:** as §5.5.
- **Sticky bar:** 44 px tall, monogram + RSVP link, paper background, 1 px sage bottom rule.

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
- Budget: HTML + CSS + JS < 120 KB uncompressed; fonts < 280 KB (current subsets ≈ 272 KB); images responsive AVIF/WebP when real photos arrive.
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
