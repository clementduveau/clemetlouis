# Build review — Clémentine & Louis wedding page

**Verdict: FIX** (no BLOCK). Page renders, axe is clean, no console errors, no third-party traffic before consent. A handful of concrete defects remain; none break the page or the WCAG 2.2 AA promise, but several should be fixed before going live.

**Scope / method.** Reviewed `index.html`, `css/styles.css`, `js/main.js`, `design/spec.md`. Ran `tools/qa/shoot.mjs` (390 / 768 / 1440 px), `tools/qa/check-french.mjs index.html`, computed all contrast pairs from the CSS tokens, and ran additional headless DOM checks (360 px overflow, computed font sizes, real Tab walk, JS-disabled pass, network request log).

**Vision limitation.** I could not see the screenshots or any images. Everything about layout, spacing, balance, the ornament, and the visual result of the gradient/hatch is judged from CSS/DOM only. Items needing a sighted check are marked **UNVERIFIED**.

---

## Passing checks (verified)

| Check | Result |
|---|---|
| axe-core | `axe-{mobile,tablet,desktop}.json` are `[]` — zero violations of any impact at 390 / 768 / 1440 px |
| Console / requests | `console.txt`: clean; no errors, warnings, failed requests |
| Structure | One `h1`; order `h1 → h2 → h3` with no skips; `header`, `nav[aria-label]`, `main`, `footer` landmarks; `<address>`, `<ol>` timeline, `<dl>` access, native `<details>/<summary>`; skip link first in DOM |
| Contrast (computed, matches spec) | ink/paper 12.64, sage-deep/paper 5.22, sage/ink 4.98, orange-deep/paper 4.51, orange/paper 3.10 (large only), orange/ink 4.08 (large only). All used in compliance with the spec's colour roles |
| No third-party request before consent | Request log before map click: only index, css, js, favicon, four local WOFF2 files. OSM requested only after clicking *Afficher la carte* |
| Map iframe | `title="Carte de Talcy"`, `loading=lazy`, `referrerPolicy=no-referrer`, focus moved to iframe after insertion (`main.js:68–79`) |
| Reduced motion | Reveal opacity rule is inside `prefers-reduced-motion: no-preference` (`styles.css:417–420`); JS falls back to `.is-visible` when reduced (`main.js:46,60`); `scroll-behavior` disabled under reduce (`styles.css:78–80`) |
| Focus order (real Tab walk) | skip → monogram → Menu → Répondre → map button → OSM links → FAQ summaries → footer → top. Closed `<details>` links are **not** tabbable; hidden sticky bar is **not** tabbable (`visibility:hidden`) |
| Menu | `aria-expanded` toggles correctly; Escape closes and restores focus to the button (`main.js:25–27`) |
| 360 px overflow | `scrollWidth === clientWidth === 360` at 360/390/768/1440; no element bounding boxes outside viewport |
| French typography | `check-french.mjs`: no errors. `’`, U+00A0, `&nbsp;` before `: ! ?`, `1<sup>er</sup>`, en-dashes all correct |
| Budget | HTML+CSS+JS = 28,256 B (<120 KB); fonts ≈272 KB (<280 KB); two preloads with `crossorigin`; `noindex` present; `font-display: swap` on all faces |

---

## Findings

### FIX 1 — Dead “Afficher la carte” button with JS disabled (accessibility / progressive enhancement)
`index.html:127`, `styles.css:311–324`, `js/main.js:64–66`. The map button is a plain `<button>` with no no-JS fallback. Verified with JavaScript disabled: `menu-btn:display:none` (correct) but `mapBtn:display:inline-flex` — a visible, focusable control that does nothing. The accompanying sentence (`index.html:126`) promises “ne s'affiche qu'au clic”, which is then false. The persistent *Ouvrir l'itinéraire* link does work without JS, so the page is still usable — not a BLOCK.
**Fix:** hide the consent sentence + button unless `html.js` (e.g. `html.js .map-consent, html.js [data-map-show] { display:… }`, with the inverse for `html:not(.js)`), keeping only address + attribution + fallback link in the no-JS case.

### FIX 2 — Skip link does not move focus into main
`index.html:34` (`<main id="contenu">`). Verified: activate the skip link and `document.activeElement` becomes `BODY`, not `#contenu`. Focus is lost at the document start, so the bypass block is unreliable for keyboard users (axe cannot detect this).
**Fix:** add `tabindex="-1"` to `<main id="contenu">`.

### FIX 3 — 15:00 is a placeholder presented as a confirmed fact
`index.html:79–86`. The only marker that the hour is provisional is the `TODO(couple)` code comment; guests see `15 H 00` with a `<time datetime="2027-07-17T15:00">` and a definite address, while the next row says “À suivre”. Honest placeholders are required (spec §10), but this one reads as confirmed.
**Fix:** add a visible qualifier next to the time, e.g. `<span class="time-note">horaire à confirmer</span>` styled as small sage-deep text.

### FIX 4 — Two prose strings at 12 px on mobile, below the project's own 14 px minimum
`styles.css:306` (`.map-attribution`) and `styles.css:395–398` (`.footer-note`) use `--step--2`, measured at **12.0 px** at 360 px width (13 px at 1440). Spec §3 states “Minimum body size 14 px”. These are sentences, not eyebrow labels, so the 12 px label token is the wrong role. WCAG has no numeric font-size minimum, so this is a spec/quality issue, not an AA failure.
**Fix:** set both to `var(--step--1)` (14→15 px).

### FIX 5 — Sticky bar has no clearance at page bottom
`styles.css:401–414`, `index.html:192–195`. The fixed bar becomes visible once the hero is scrolled past, including at the very bottom of the page. Footer bottom padding is `3rem` (48 px) versus a bar height of ~50 px (34 px monogram + 2×0.5rem padding), so the last footer line may be covered. **UNVERIFIED** without vision — needs a sighted check at 390 px scrolled to the end.
**Fix:** add `body { padding-bottom: 4rem; }` gated to `html.js`, or add the same to `.site-footer`.

---

## Nits / lower priority

- **N1 — TODO comments in served HTML.** Six `TODO(couple)` comments are present (`index.html:56,79,119,143,166,175`). Not visible to guests, so review item 6 passes, but spec §10 line 153 says “served HTML must contain zero `TODO` strings”. Either strip comments in the deploy step or amend the spec to say “zero visible TODO”.
- **N2 — Missing spec elements.** No hero scroll hint (`spec.md:87,96`) and no reserved photo-slot frame in *Notre histoire* (`spec.md:97`); only the ornament SVG exists (`index.html:62`). Deliberate minimalism is defensible, but these are written requirements.
- **N3 — Desktop nav targets under the 44 px goal.** `.menu-list a` at ≥720 px (`styles.css:151–156`) measures roughly 33 px tall (12 px text × 1.55 + 0.8rem padding). This passes WCAG 2.2 AA 2.5.8 (24×24) but misses the spec's self-imposed 44×44 rule (AAA). Touch widths are correctly 44 px on mobile (`styles.css:168`).
- **N4 — Ampersand in the monogram.** `.monogram .amp` uses `--orange` at ~18 px on paper (`styles.css:136`, also `.monogram-small .amp` at 16 px:394) — 3.10:1, below 4.5:1 for normal text. Exempt as a logotype under WCAG 1.4.3, so acceptable; flag only if the monogram is ever reused as body copy.
- **N5 — Non-gated transitions.** Skip-link `top` (`styles.css:119`), FAQ `+` rotation (`styles.css:351`), button colours (`styles.css:317`) and sticky transform (`styles.css:410`) are not disabled under `prefers-reduced-motion: reduce`. All short and low-risk; the additive reveal animation is correctly gated.
- **N6 — Dead CSS.** `.btn-solid` / `.btn-solid:hover` (`styles.css:325–326`) are never used in the HTML. No RSVP button exists because the form is not configured — correct per spec, but the unused rule can be removed until the form arrives.
- **N7 — No print stylesheet.** Not required by the spec; the dark RSVP section would print as a full ink background. Nice-to-have only.
- **N8 — Factual addresses/coordinates UNVERIFIED.** “4 place Cassandre-Salviati”, OSM coords `47.77005, 1.44522`, and route details (`index.html:84,105–115,124`) cannot be confirmed from code. Spec §5.5 also asks to confirm the pin against the couple's own.

---

## JS quality

`main.js` is clean vanilla JS in an IIFE with `'use strict'`, `defer` loaded. All entry points are null-guarded (`menu`, `sticky`, `hero`, `map`, `mapShow`), so a missing element cannot throw. `IntersectionObserver` is feature-detected. Reveal observers `unobserve` after firing (no leak), the menu listener set is static, and clicking the map button removes the old node before inserting the iframe — no duplicated handlers or orphans. No errors in `console.txt`. Two small notes: the reveal/hidden logic is correct but depends on the inline `classList.add('js')` in `<head>` (`index.html:14`) — keep that inline script synchronous or the no-JS CSS will briefly apply. No memory concerns at this scale.

## Design quality (inferred from CSS)

Strong, coherent hierarchy: editorial display serif names, tracked Work Sans eyebrows, precise orange/sage accents, and a full-bleed dark forest finale that creates a clear narrative close. Colour roles are disciplined and the tokens are consistently applied; specificity is low and breakpoints simple. Warmth comes from the paper tone and copy rather than decoration, which matches the “sober, never cute” brief.

**Improvements I would make first, in order:** (1) fix the no-JS map button; (2) make the 15:00 placeholder visible; (3) give the skip link a focus target; (4) raise the two 12 px prose strings to 14 px; (5) add a visible hero scroll hint and the reserved photo frame so the page matches the spec rather than falling short of it. Before launch, a sighted reviewer must still confirm the visual items below.

## What I could not verify without vision — UNVERIFIED

- Overall visual composition, balance, and whether the hero names feel “designed, not template” at 390/768/1440 px.
- The sage-to-paper hero wash and the map hatch: whether they read as intentional texture or as noise, and whether the gradient affects legibility of the sage-deep kicker (computed contrast on flat paper is 5.22:1; on the tinted top it is slightly lower but still ≈4.9:1 — estimate only).
- Wrapping/kerning of `Clémentine`, `Répondez-nous`, `Cassandre-Salviati` and the tracked uppercase labels — DOM shows no overflow, but visual awkwardness cannot be judged.
- Whether the ornament SVG and section numerals actually add memorability.
- Sticky-bar overlap with the footer (Finding 5) and any visual jump when the sticky bar appears/disappears.
- 200% zoom layout and real screen-reader output (ARIA naming, `&` announcement, French accents) — axe only covers machine-checkable rules.
