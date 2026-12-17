# Build review — Clémentine & Louis wedding page

Reviewer: Big Pickle (senior front-end / accessibility reviewer)
Scope: `index.html`, `css/styles.css`, `js/main.js`, checked against `design/spec.md`, `design/brief.md`, `design/copy-fr.md`.
Method: source review + axe-core at 390 / 768 / 1440 (`tools/qa/shoot.mjs`), `check-french.mjs`, WCAG contrast math, and DOM/geometry probes in headless Chrome.
**Vision limitation: I cannot see images. All screenshots are UNVERIFIED visually; every statement below is from code, computed styles, or rendered geometry/text only.**

## Verdict: FIX

No page-breaking defect. All axe JSON files (`axe-mobile.json`, `axe-tablet.json`, `axe-desktop.json`) are `[]`, console is clean, French checker passes, one `h1`, no duplicate IDs, no horizontal overflow at 360 px, no third-party request before consent. But there is **one real WCAG AA contrast miss on the largest text** that axe cannot detect because of the gradient, plus a fixed-bar overlap, a DoD mismatch, and several spec deviations. The contrast item is the closest thing to a blocker and should be fixed before go-live.

---

## 1. Semantics and structure — OK (minor notes)

- `lang="fr"` (:2), skip link first in body (:17), landmarks `header` / `nav[aria-label="Sommaire"]` / `main#contenu` / `footer` (:19–34, :183). Correct.
- One `h1` (hero, :38). `h2` per section, `h3` only inside `.timeline` and `.info-block` — clean outline, no skipped levels.
- `ol.timeline` (:78), `dl.access` with `div` wrappers (:108), `address.venue` (:103), `details/summary` FAQ (:154–165): all appropriate.
- Decorative SVG and section numerals `aria-hidden="true"` (:52, :62, :172) — correct.
- Nav `display: contents` on `.menu` (:139): modern Chrome/Firefox keep the `<nav>` landmark, but WebKit historically dropped semantics for `display: contents` on semantic elements. **UNVERIFIED** on real Safari/VoiceOver; if Safari is a target, replace with a real flex wrapper or test with VoiceOver.
- Spec §5.2 asks for a scroll hint in the hero; none exists. Minor.

## 2. Accessibility — FIX

### 2.1 Hero names fail large-text contrast (highest priority)

`css/styles.css:181` paints a sage wash `rgba(143,161,131,0.14)` fading over the first 55 % of the hero; `:195–198` sets the name ampersand `--orange`, and the rest of the name text is `--ink`. The **orange ampersand** sits inside the wash.

Measured alpha at the name block and resulting ratio (`--orange` #D4704A on blended background):

| Viewport | Alpha at `.names` | Contrast | Required |
|---|---|---|---|
| 390×844 | 0.049 | 2.99:1 | 3:1 (large text) |
| 1440×900 | 0.045 | 2.99:1 | 3:1 |
| 1280×600 | 0.059 | 2.96:1 | 3:1 |
| 360×640 | 0.062 | 2.96:1 | 3:1 |

That is a genuine **WCAG 1.4.3 AA failure** on the page's largest glyph, and it varies with viewport height. axe reports it as *incomplete* ("background color could not be determined due to a background gradient"), which is why `axe-*.json` is empty — do not treat the clean axe run as coverage here.
Fix: reduce the wash start alpha from `0.14` to `≤ 0.08`, or end the gradient at ~30 % instead of 55 % so the names sit on plain paper, or darken the display orange slightly (e.g. use `--orange-deep` for the ampersand, which is 4.51:1 on paper). Re-measure at short landscape heights after the change.

Other contrast pairs verified from CSS tokens (all pass):

| Pair | Ratio | Verdict |
|---|---|---|
| ink / paper | 12.64:1 | AAA |
| sage-deep / paper | 5.22:1 | AA |
| orange-deep / paper; paper / orange-deep | 4.51:1 | AA |
| sage / ink (`--rsvp-soon`, `--sec-num-dark`) | 4.98:1 | AA |
| orange / ink (`--rsvp-title`, large) | 4.08:1 | AA large |
| orange / paper (`--pull-quote`, 24–28 px) | 3.10:1 | AA large, marginal |
| ink / #EDE9E0 (button hover on dark) | 11.37:1 | AAA |

Worst-case hero kicker (`--sage-deep` at alpha 0.121 in a 1280×600 window) = 4.74:1 — passes. Hero RSVP link sits past the wash (alpha 0) at 4.51:1 — passes.

### 2.2 Sticky bar covers footer text

`css/styles.css:381–385` gives `.site-footer` 3 rem (48 px) bottom padding; the fixed `.sticky-bar` (`:400–414`) is **61 px** tall and is always visible after the hero. Measured at 360 / 390 / 768 / 1440, scrolled to the document bottom: the bar's top is 13 px above the bottom of `.footer-note`, obscuring the lower part of its last line (the OSM credit). Fix: `padding-bottom: max(3rem, 5rem)` on `.site-footer`, or reserve 61 px at the end of `body`.

### 2.3 Touch targets below spec

Spec §8 requires ≥44×44 px. Measured visible targets:

- `css/styles.css:151–156` desktop nav links: 32–33 px tall (768 and 1440).
- `css/styles.css:128,306` `.map-attribution` links: 15 px tall ("OpenStreetMap contributors", "Ouvrir l'itinéraire").
- `css/styles.css:386–392` "Haut de page ↑": 19–20 px tall.

axe `target-size` passes via the spacing/inline exceptions, so these are not WCAG 2.5.8 violations, but they breach the project's own 44 px rule and are hard to tap. Fix: `min-height: 44px` (inline-flex/align-items center) on `.menu-list a`, and vertical padding on the attribution/footer links. FAQ in-text links (23–25 px) are covered by the inline exception — lower priority.

### 2.4 Other accessibility notes

- Focus ring `:103–107` uses 3 px ink with 3 px offset; spec §2 asks for 3 px ink + 2 px **paper** offset, and contextual paper ring on dark (`:378` handles the ring colour but not the offset colour). Cosmetic; ring contrast itself passes.
- `js/main.js:24` — clicking a menu link calls `closeMenu()` which sets the focused anchor to `display:none`; focus can drop to `<body>` for keyboard users before fragment navigation. Fix: leave focus on the section target explicitly, or defer closing until after the default navigation.
- `js/main.js:67–80` — map `<iframe>` gets `title`, `loading="lazy"`, `referrerPolicy="no-referrer"`, and `focus()`. Correct.
- Focus order probe: hidden menu links and hidden sticky bar are correctly out of the tab order (`display:none` / `visibility:hidden`). Menu button `aria-expanded` toggles correctly; Escape returns focus (`js/main.js:25–27`).
- Reduced motion: `html{scroll-behavior:smooth}` is neutralised under `prefers-reduced-motion: reduce` (`:78–80`); reveal animation is gated by `no-preference` and JS adds `is-visible` in the reduced/no-IO branch (`js/main.js:42–61`). Correct, including runtime preference toggles.
- Small hover transitions on `.skip-link`, `.btn`, `summary::after`, `.sticky-bar` (0.15–0.25 s) are not disabled under reduced motion. Minor.

## 3. CSS quality — FIX (minor)

- Token system (`:47–68`), fluid scale, metric-matched fallbacks (`:37–44`) and `font-display: swap` on every face are well structured. Specificity is low and consistent; no `!important` in production CSS.
- Breakpoints: spec §4 calls for `min-width: 720px` **and** `1024px` plus a 12-column grid; only 720 / 719 / 380 exist, and layout is a max-width flow with simple grids. Not a functional problem, but the "architectural grid" intent is only partially implemented.
- `text-wrap: balance` is applied to `.names` (`:192`) but not to `h2` as spec §3 requires (`:235`).
- No `@media print`. With JS and motion allowed, un-revealed `.reveal` blocks can print invisible, and the fixed sticky bar prints over content. Fix: add a print block resetting `.reveal` to opacity 1 / transform none and hiding `.sticky-bar`.
- 360 px probe: `document.scrollWidth === innerWidth === 360`, no overflowing elements. `Clémentine` fits; `.names .name{display:block}` (`:194`) plus the ≤380 px size step (`:424–426`) protect the hero. Prose `hyphens:auto` only on `.story` (`:246`), but the longest words elsewhere ("Vendôme–Villiers-sur-Loir", "Cassandre-Salviati") measure < 200 px — safe at 360 px.
- Ampersand rules broken in monograms: `css/styles.css:136,393–394,414` use the Ampersand face at 18.4 / 16 / 15.2 px, but spec §3 says "never below 36 px"; the orange fill also breaches §2's "never carries text below 24 px" (3.10:1 on paper). A logo exception may excuse contrast, but the size rule is a clear deviation. Fix: use the Garamond `&` in monograms, or raise the size/change the colour.
- Focus ring offset mismatch noted in §2.4.

## 4. JS quality — OK

`js/main.js` is a single IIFE with `'use strict'`, `defer` loaded, all queries null-guarded (`:12–13,19,33,66`), no errors in console, no leaks that matter on a static page. Progressive enhancement is correct: without JS, nav links, all content, FAQ, address, and the "Ouvrir l'itinéraire" fallback remain usable; the map facade is the only weak spot (below). Static `NodeList` for menu links is fine for this fixed DOM.

- `index.html:127` + `js/main.js:66–81`: "Afficher la carte" is a real button but with JS disabled does nothing. Spec §5.5 requires the fallback link to work without JS (it does), but a dead control remains. Fix: hide the button unless `html.js` (mirror `html.js .menu-btn`), e.g. `html:not(.js) [data-map-show]{display:none}`.

## 5. French typography — OK

`node tools/qa/check-french.mjs index.html`: "No French typography error found." Manual spot-check confirms `’` apostrophes (`d’été`, `l’eau`), U+00A0 before `:` (`Orléans&nbsp;:`, `clic&nbsp;:`), en dashes (`Paris–Tours`, `Vendôme–Villiers-sur-Loir`), `1<sup>er</sup>&nbsp;mai&nbsp;2027` (:164, :174), `17&nbsp;juillet&nbsp;2027`, `font-variant-numeric: lining-nums tabular-nums` on the timeline (`:276`).
Minor: `15&nbsp;H&nbsp;00` (`index.html:81`) uses uppercase H; spec §3 writes `15 h 00`, while spec §5.4 writes caps `15 H 00`. Internal spec contradiction — pick one, then align.

## 6. Content and placeholders — FIX (DoD), otherwise OK

- No guest-visible "TODO". Honest French placeholders: "La suite de la journée sera précisée prochainement." (:91), "Le formulaire de réponse ouvrira bientôt." (:176), no dead RSVP link. Good.
- **Spec §10 / §11 require zero `TODO` strings in the served HTML, but `curl` shows 6** (comments at `index.html:56,79,119,143,166,175`). The brief (§38) simultaneously requires `TODO(couple)` comments in code — the two documents conflict. Resolve explicitly: strip HTML comments at deploy/build and keep them in source, or amend the DoD wording. Not guest-visible, so not BLOCK.
- Hero meta reads "Mairie de Talcy · 41370" (:44); spec §5.2 and `copy-fr.md:14` say "41370 Talcy". Add the second "Talcy" or align the spec.
- Missing per brief/copy but allowed by spec's "omit unconfirmed blocks" rule: Dress code, Hébergement, Enfants, Cadeaux, contact email, parking/photo FAQs. Consistent with spec §5.6–5.8; just confirm the couple accepts the thinner FAQ/Infos sections.
- OSM coordinates `47.77005,1.44522` (:124) are flagged "to confirm against the couple's pin" in spec §5.5 — **UNVERIFIED** externally.

## 7. Design quality inferred from CSS — OK

Clear hierarchy: fluid display names → tracked sans labels → Garamond body → orange italic pull quote → dark forest RSVP break (`:357–378`). Colour roles follow the spec and pass AA except the wash issue in §2.1. Warmth comes from the paper/sage wash and orange accents rather than imagery — appropriate for "type is the image". Memorability is decent but restrained: the ampersand face at 104 px in the hero is the signature moment; making the monogram ampersands legible (§3) would reinforce it.
Improve first: (1) hero wash contrast, (2) footer/sticky overlap, (3) bigger tap targets on nav/attribution links, (4) a print sheet, (5) restore the missing scroll hint / photo-slot frame if the couple wants the full spec.

## 8. Performance — OK

- `index.html` 9,327 B + `css/styles.css` 15,802 B + `js/main.js` 3,127 B = **28.3 KB** (budget <120 KB). Fonts total **271,660 B ≈ 265 KiB** (budget <280 KB).
- Two `crossorigin` font preloads (`:11–12`), `font-display: swap` on all four faces, no framework, `defer` script. The 113 KB italic face is not preloaded (only used by the pull quote and RSVP title) — acceptable trade-off, but expect a late italic swap.
- `noindex, nofollow` (`:6`), no structured data, no third-party request before the map click. The "Ouvrir l'itinéraire" Google Maps link is user-initiated, so the consent claim holds.
- `text-rendering: optimizeLegibility` and `-webkit-font-smoothing` (`:89–90`) are minor rendering costs; negligible here.

## 9. UNVERIFIED (needs vision or real-device/AT testing)

- All three full-page/fold screenshots: composition, balance of the sage wash, ampersand optical centring, ornament appearance, dark RSVP section, and the actual visibility of the 13 px footer overlap. **Not viewable in this session.**
- Safari/VoiceOver behaviour with `display: contents` on `<nav class="menu">`.
- Real screen-reader announcement of the mobile menu and the injected map iframe.
- 200 % zoom reflow (spec §8) — geometry was checked at 100 % only.
- OSM pin accuracy and French copy approval by the couple.

## Fix list (priority order)

1. `css/styles.css:181,197` — reduce/limit hero wash so the display ampersand reaches ≥3:1 (currently 2.96–2.99:1); re-measure at short viewports.
2. `css/styles.css:381–385,400–414` — reserve ≥61 px below the footer so the sticky bar stops covering the OSM credit.
3. `index.html:56,79,119,143,166,175` — resolve the 6 served `TODO` comments vs the zero-TODO DoD (strip at deploy or amend DoD).
4. `css/styles.css:151–156,128,386–392` — raise nav and standalone link hit areas toward 44 px.
5. `css/styles.css:136,393–394,414` — fix sub-36 px orange Ampersand face in monograms; add `@media print`; hide the no-JS map button (`index.html:127`).
