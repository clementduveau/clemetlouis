# Design spec: Clémentine & Louis wedding page

Direction chosen by the couple: **C, « Loire moderne »**, with one change: a readable ampersand (Bodoni Moda instead of EB Garamond italic).
Sources: `design/moodboards/c-loire-moderne.html`, `research/02-typography-french.md`, `research/03-technical-playbook.md`, `design/copy-fr.md`.

## 1. Concept

An architectural editorial page: a strict grid, generous margins, a humanist Garamond, and widely tracked sans-serif labels. Orange and sage are used as precise graphic signs rather than as ambience. A single dark forest section (RSVP) breaks the light rhythm and raises the attention at the end of the page.

Tone: sober, confident, warm through the palette and the text, never cute. It must feel designed for this couple, not bought as a template.

## 2. Colour system

| Token | Hex | Role | Contrast checks |
|---|---|---|---|
| `--paper` | `#F7F5F0` | Page background | ink 12,64:1 AAA |
| `--ink` | `#26301F` | All text, light-section titles, dark-section background | on paper 12,64:1 AAA |
| `--sage` | `#8FA183` | Hairlines, ornaments, fills, text on the dark section | on paper 2,54:1 **decor only** · on ink 4,98:1 AA |
| `--sage-deep` | `#5D6B52` | Labels, eyebrow text, small section labels | on paper 5,22:1 AA |
| `--orange` | `#D4704A` | Accents, italic words, timeline dots, large headings only | on paper 3,10:1 **large text / UI only** |
| `--orange-deep` | `#B5542F` | RSVP button background, text links | on paper 4,51:1 AA · paper on it 4,51:1 AA |

Rules:
- Never set small text in `--orange` or `--sage` on `--paper`.
- The RSVP button is `--orange-deep` with `--paper` label (4,51:1).
- On the dark section, body text is `--paper` and secondary text is `--sage` (4,98:1). Orange on dark is 4,08:1: large text only.
- Orange ↔ sage never touch as text; they can meet as shapes (a sage rule beside an orange dot).

## 3. Typography

Families:
- **EB Garamond** (variable, `wght` 400–800): titles, body. Self-hosted WOFF2.
- **Work Sans** (variable): uppercase labels, nav, buttons, footer.
- **Ampersand face**: Bodoni Moda, declared with `unicode-range: U+26` and placed first in the stack for the element containing `&`. Used for the hero ampersand and the monogram only.

Scale (fluid, 360 → 1280 px, from the typography research):

```css
--step-display: clamp(2.75rem, 1.283rem + 6.522vw, 6.5rem);   /* hero names 44 → 104 px */
--step-2:       clamp(1.875rem, 1.435rem + 1.957vw, 3rem);    /* section titles 30 → 48 px */
--step-1:       clamp(1.375rem, 1.228rem + 0.652vw, 1.75rem); /* subtitles 22 → 28 px */
--step-0:       clamp(1.0625rem, 1.014rem + 0.217vw, 1.1875rem); /* body 17 → 19 px */
--step--1:      clamp(0.875rem, 0.851rem + 0.109vw, 0.9375rem);  /* small print 14 → 15 px */
--step--2:      clamp(0.75rem, 0.726rem + 0.109vw, 0.8125rem);   /* labels 12 → 13 px */
```

Metrics:
- Hero names: line-height 1.02–1.08, letter-spacing −0.015em, deliberate line breaks.
- h2: line-height 1.15, letter-spacing −0.01em, `text-wrap: balance`.
- Labels: uppercase, letter-spacing +0.12em, `--step--2`.
- Body: line-height 1.6 on phone, 1.55 on desktop, `max-width: 62ch`.
- Minimum body size 14 px; RSVP label ≥ 16 px.
- Figures: `font-variant-numeric: lining-nums` on dates and hours (EB Garamond defaults are verified lining, but set it explicitly).

French typography rules apply to every string: `’` apostrophe, « » guillemets with NBSP inside, NBSP before `; : ! ?`, `14 h 30` format, `1 250` thousands. Use U+00A0, never U+202F (missing from the fonts).

## 4. Layout

- Page container: `max-width: 1280px`, gutters `1.25rem` on phone, `clamp(1.5rem, 4vw, 3rem)` on desktop.
- 12-column grid on desktop (gap `1.5rem`), single column on phone.
- Section rhythm: `padding-block: clamp(3.5rem, 10vw, 7.5rem)`.
- Prose `max-width: 62ch`; two-column blocks `72ch` total.
- Hairlines: 1 px `--sage` at 60 % opacity for section separators; the numbered section headers (`01`, `02`…) are Work Sans labels with `--orange` numbers and a hairline that fills the remaining width.
- The dark RSVP section is full-bleed `--ink`, with the content on the same grid.

## 5. Page structure

1. **Skip link + header nav.** Minimal: monogram on the left, anchor links on the right (Notre histoire · Le jour J · Lieu et accès · Infos pratiques · RSVP). On phone a single `Menu` button toggles a full-width panel; links close it. No sticky bar beyond the first screen; the nav returns as a discreet sticky monogram + RSVP after the hero (small, 44 px targets).
2. **Hero.** Full viewport height minimum. `Clémentine & Louis` on two lines, the `&` in Bodoni, date and venue in tracked caps below, a thin sage rule, and a scroll hint. No photo: type is the image. A soft sage-to-paper gradient wash at the top only.
3. **Notre histoire.** Two text columns on desktop (one on phone), one orange italic pull quote, no photo for now; a framed placeholder block reserves the future photo slot (sage hairline frame, label `Photo à venir` hidden from screen readers).
4. **Le jour J.** Vertical timeline: orange dots on a sage hairline, hour in Work Sans caps (`15 H 00`), event title in Garamond, note in small text. Times come from the copy file.
5. **Lieu et accès.** Address block, road directions, train notes, then the map: a static styled facade (address text + `Afficher la carte` button) that injects the OpenStreetMap iframe on click. No third-party request before consent.
6. **Infos pratiques.** Three blocks in the grid: Dress code, Hébergement, Cadeaux / Enfants (from the copy file, all marked TODO until the couple answers).
7. **FAQ.** Native `<details>/<summary>` accordions, each question in Garamond, plus a hairline between items.
8. **RSVP (dark section).** Large italic `Répondez-nous`, the deadline, the `--orange-deep` button to the Google Form, and a fallback email line. The section is the visual climax.
9. **Footer.** Monogram `C&L`, date, `Talcy`, and a small credit line. Back to top link.

## 6. Components

- **Button:** Work Sans 600, 16 px, letter-spacing 0.08em, uppercase, padding 0.9em 1.6em, background `--orange-deep`, label `--paper`, 2 px radius, hover darkens to #9E4524, focus ring 3 px `--ink` offset 3 px.
- **Link:** underlined, `--orange-deep`, underline offset 3 px, hover `--ink`.
- **Timeline item:** grid `5.5ch 1fr`, dot 7 px orange, hour tabular.
- **Accordion:** `summary` without marker, a plus/minus drawn in CSS, rotation 0.2 s.
- **Monogram:** `C&L` with the Ampersand face on `&`, inside a 1 px circle.
- **Map facade:** bordered block, sage hatch background, address, button, an OSM iframe injected with `loading="lazy"` and `title="Carte de Talcy"`.

## 7. Motion

- Section reveal: opacity 0 → 1 and translateY 12 px → 0, 500 ms ease-out, staggered by 60 ms, via IntersectionObserver.
- All animation inside `@media (prefers-reduced-motion: no-preference)`; no animation otherwise.
- Hover transitions ≤ 200 ms. No parallax, no scroll-jacking.

## 8. Accessibility (target WCAG 2.2 AA)

- `lang="fr"` on `<html>`, skip link first in DOM, one `h1`, ordered `h2`/`h3`.
- Focus visible everywhere, logical order, `:focus-visible` styles.
- Touch targets ≥ 44 × 44 px.
- All images decorative or with meaningful alt; the map iframe has a title; SVG ornaments `aria-hidden`.
- Countdown (if added) and any auto-updating content are not announced intrusively.
- Checked with axe-core at 390, 768 and 1440 px (target: zero serious or critical violations), then keyboard-only walkthrough.

## 9. Performance and hosting

- No third-party requests before consent; fonts self-hosted, WOFF2, preload the two upright faces.
- Budget: HTML + CSS + JS < 120 KB uncompressed; fonts < 180 KB after subsetting; images responsive AVIF/WebP when real photos arrive.
- Vanilla JS only, `defer`, no framework. `noindex` robots meta, no structured data.
- Upload target: S3 bucket behind CloudFront per the technical research.

## 10. Content status

All texts live in `design/copy-fr.md`. Facts confirmed: names, date, venue (Mairie, 41370), 15:00 placeholder. Everything else is `TODO(couple)` and must be visibly replaceable in the code with `TODO(couple)` comments.

## 11. Definition of done

- Page valid HTML, no console errors, axe clean at three viewports.
- French typography checked (apostrophes, NBSP, guillemets).
- Screenshots at 390 / 768 / 1440 reviewed by at least one vision-capable model and by the couple.
- README with S3 deployment steps and the list of placeholder assets.
- Git history: one commit per step.
