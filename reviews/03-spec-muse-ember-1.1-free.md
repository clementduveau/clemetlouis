# Design spec review — Clémentine & Louis wedding page

Reviewer: Muse Ember 1.1 Free (front-end / design review). Date: 2026-12-17.
Subject: `design/spec.md` (direction C, « Loire moderne »), against `design/brief.md`,
`design/copy-fr.md`, `research/02-typography-french.md`, `research/03-technical-playbook.md`.

Verdict: **FIX** — the direction is sound and buildable, but do not build from the spec
as written. Five fixes below (marked ▲) are spec-level contradictions that would ship
WCAG failures or dead interactive elements. Everything else is additive specification.

Contrast values below were computed with a WCAG relative-luminance script
(`/tmp/opencode/contrast.py`); type-scale values likewise (`/tmp/opencode/contrast.py`,
same script run). Anything I could not verify from the files given is marked **UNVERIFIED**.

---

## 1. Completeness — what a developer still has to guess

### ▲ 1. Dark RSVP section is underspecified where it matters most (§5.8, §6)
The button component is defined once, for a light background. In the dark section the
same button needs different treatment (see §4 below: invisible focus ring, button
boundary at 2.80:1). Also undefined for §5.8:
- Colour/size of « Répondez-nous » (large italic in what colour? paper, sage or orange?).
  Orange on ink is 4.08:1 — legal only at large size (≥ 24 px regular). If set at
  `--step-1` (22 px, §3) it fails. State e.g. paper, `--step-2` or larger.
- The fallback email line: colour, size, underline. If it inherits the §6 link style
  (`--orange-deep`) it fails on ink at 2.80:1 — see §4. Define a dark-section link style
  (paper, underlined offset, hover sage or orange-deep-hover is still failing — hover
  paper/sage only).
- Deadline line (« Merci de nous répondre avant le 1er mai 2027 », copy-fr RSVP):
  size and colour unstated. Sage at `--step--1` (14 px) passes at 4.98:1; say so explicitly.
- External-link behaviour: research §4d requires `target="_blank" rel="noopener"` and a
  warning that the form opens elsewhere. Spec must state link text for screen readers,
  e.g. « Répondre au formulaire (s'ouvre dans un nouvel onglet) », and the placeholder
  state: until the form exists the href must not be `#` (dead jump to top). Gate in §11:
  click the built button, confirm the form is published and reachable (research §4d).
- Post-deadline / post-event states: after 1 May 2027 the button still invites a form
  answer; after 17 July 2027 the whole section is stale. Decide now: at minimum, after
  the deadline make the email line the primary contact. **UNVERIFIED** whether the couple
  wants any date-based behaviour — but the spec, not the developer, should decide.

### ▲ 2. Nav behaviour (§5.1) cannot be built as written
- « No sticky bar beyond the first screen; the nav returns as a discreet sticky
  monogram + RSVP after the hero » — the trigger is undefined (scroll past hero?
  IntersectionObserver on a sentinel? header hides/shows?). State the mechanism,
  and the no-JS default (recommendation: the simple header is always present without JS;
  the compact bar is a JS enhancement).
- Hidden-state rule missing: when the compact bar is « away », its links must be removed
  from the tab order (`display: none` or `visibility: hidden` + `inert`). A bar hidden
  with only `opacity`/`transform` leaves invisible focusable links — a WCAG 2.4.7 failure.
- `scroll-margin-top` per anchored section is never mentioned. A sticky bar will cover
  section headings on anchor jump and focus targets (WCAG 2.4.11, research §1). Specify
  e.g. `section[id] { scroll-margin-top: 4rem }`, sized to the compact bar height (44 px
  targets + padding).
- Mobile `Menu` panel: specify `aria-expanded`, `aria-controls`, a `<button>` (not a div),
  Esc closes and returns focus to the button, choosing a link closes it (already stated),
  resizing to desktop closes/resets it. Decide whether the panel is a non-modal disclosure
  (recommended — no focus trap needed) or a full-screen modal (then trap + `inert`
  background are required). As written a developer could reasonably build either.
- No-JS mobile: if the panel is toggled only by JS, a no-JS phone visitor gets no nav at
  all. Either render the links visible by default and let JS collapse them, or accept and
  document the limitation. (Compare the FAQ, which correctly uses native `<details>`.)
- Two nav bars → duplicate landmarks/links. Use one `<nav aria-label="Navigation principale">`
  restyled, or label the second distinctly; do not ship two unlabelled `<nav>`s.
- Nav omits FAQ and Dress code anchors although both sections exist (brief §Sections,
  copy-fr). §5.6 folds Dress code into Infos pratiques — then FAQ is unreachable from nav.
  Add « FAQ » (6 links; on phone they already sit in a panel, so width is not an issue).

### ▲ 3. Map consent block (§5.5, §6) is legally and functionally incomplete
Research §4c is explicit: the facade *button text informs, the click consents*. The spec
keeps only the button (« Afficher la carte »). Missing:
- The information sentence: provider name (OpenStreetMap or Google — §6 says OSM iframe,
  §5.5 does not name a provider), that the visitor's IP is transmitted, and a link to the
  provider's privacy policy. For OSM, the © OpenStreetMap contributors attribution is a
  licence obligation, not optional (research §4c).
- A persistent fallback link (« Ouvrir l'itinéraire » / directions link to the maps app)
  visible before *and* after loading. This covers: no-JS (button does nothing), ad-blockers
  blocking OSM, OSM outage. Without it, a no-JS guest or a blocked iframe gets a dead box.
- Coordinates/bbox: research §4c gives an approximate marker explicitly flagged
  « confirm against the couple's own pin » — **UNVERIFIED**. Spec needs a verification gate
  (check the pin drops on the Mairie de Talcy, 4 place Cassandre-Salviati) before launch.
- Post-click focus: research §4c calls `iframe.focus()`, which drops keyboard/screen-reader
  users inside a third-party map with dozens of tab stops. Safer specified behaviour: move
  focus to a wrapper with `tabindex="-1"` and an aria-label giving the address, and let the
  user Tab into the map deliberately. (Exact OSM embed keyboard behaviour **UNVERIFIED** —
  test with keyboard only; see §8.)
- Height/aspect of the loaded iframe on a 360 px phone, and whether the address text
  remains visible after injection (research replaces the whole facade). Keep the address
  as plain text outside/above the injected frame so it never disappears.
- Error/loading state if the iframe fails to load (blank box). State the fallback copy.

### 4. Placeholder / TODO handling (§5.3, §5.6, §10) — the launch gate is missing
- §10 says TODOs « must be visibly replaceable in the code with `TODO(couple)` comments ».
  Clarify: comments in code only. The rendered page must never show the literal text
  « TODO(couple) ». Right now most of Infos pratiques, FAQ answers, dress code, contact,
  timeline venues/times render as TODOs in copy-fr. The spec needs a pre-launch rule:
  every `TODO(couple)` either resolved or its block hidden/replaced with finished French
  copy. Add to §11 Definition of done: `grep -r "TODO(couple)" index.html` returns nothing
  in *visible text* (code comments excepted), plus a checklist item in the README.
- Photo placeholder (§5.3): reserve a fixed slot now — `aspect-ratio: 4/3` (decision needed),
  `width`/`height` attributes when the photo arrives, `<picture>` AVIF→WebP→JPEG with
  `srcset`/`sizes` (research §3 gives the pattern). « Label hidden from screen readers »:
  specify mechanism (`aria-hidden="true"` on the placeholder frame) and what replaces it.
  A visible label that AT cannot read is acceptable only because it is a temporary
  placeholder; state that it is removed, not carried over, at launch.
- Timeline venues (« TODO(couple) » for vin d'honneur, dîner, bal): decide the rendered
  fallback now — omit the lieu line, or show « Lieu à confirmer »? Omitting is cleaner and
  avoids guests screenshotting a TODO.

### 5. Component states (§6) — only the happy path is defined
Define, per component, default / hover / `:focus-visible` / active:
- Button: active (`:active`) state missing; hover colour given (#9E4524, verified 5.79:1
  with paper label — fine on light) but on the dark section hover moves the button
  *closer* to the background (boundary 2.18:1, §4). With the paper border recommended in
  §4 below, hover darkening is safe; say so.
- Link: light-section style only. Dark-section style missing (see ▲1).
- Accordion (§5.7, §6): summary padding to reach a 44 px target (unstated — a bare text
  line in Garamond at `--step-1` is ~35 px tall); `:focus-visible` style for `summary`;
  the « plus/minus drawn in CSS, rotation 0.2 s » — rotating a plus 45° makes an ×, which
  reads as « close »; define the icon as plus → minus (horizontal bar collapses) or state
  the rotation target. Icon must be `aria-hidden`. Multiple panels open simultaneously is
  the native behaviour — state it (no JS accordion logic). Heading: put an `<h3>` inside
  `<summary>` so questions appear in heading navigation (valid HTML; verify in validator).
  Removal of the native marker needs `-webkit-details-marker` handling cross-browser —
  one line worth adding. FAQ + no-JS already works natively — keep, and say so in spec.
- Skip link (§5.1, §8): target id (`#contenu` on `<main>`), `tabindex="-1"` on main so
  focus actually moves (not just scrolls), and its focused styling (paper bg / ink text,
  position above the sticky bar, `z-index`). A skip link styled with the ink focus ring
  on … itself is fine, but specify colours as for any component.

### 6. Hero (§5.2) details that will bite on phones
- « Full viewport height minimum »: use `min-height: 100svh` (with `100vh` fallback line
  before it) or the mobile browser chrome will clip/overflow. Also specify behaviour at
  200% zoom and in landscape short viewports: hero must grow, not clip (`min-height`, never
  `height` + `overflow: hidden`).
- Scroll hint: is it a link (to `#notre-histoire`, keyboard-focusable, labelled) or a
  decorative chevron (`aria-hidden`)? Unstated. If decorative, say so; if a link, give it
  44 px target (WCAG 2.5.8) and a French accessible name (« Aller à Notre histoire »).
- Gradient wash « soft sage-to-paper at the top only »: direction, stops and extent are
  undefined, and text contrast then varies along the wash. Either delete it (the flat
  editorial system does not need it — see §6 design) or define stops and verify text
  contrast at the darkest point of the wash.
- Date/venue line under the names: size/colour unstated. If set in tracked caps at
  `--step--2` (12 px) it is both hard to read for older guests and, in `--orange` or
  `--sage` on paper, failing (3.10 / 2.54). Specify `--step--1` minimum, `--sage-deep`
  or `--ink`, and keep `<p>` (not a second heading — §8's single-h1/ordered-headings rule).

### 7. Features the research already solved, absent from the spec (§5, §8, §9)
- Countdown: §8 mentions it conditionally (« if added ») but §5 gives it no slot. Decide
  now: in v1 or out. If in: placement (hero under the date), static fallback text in HTML
  for no-JS, `role="timer"` + `aria-live="off"` (research §4a), and the « C'est le grand
  jour ! » post-target state. Retrofitting into a 100svh hero later reflows the first screen.
- Add-to-calendar (Google link + `.ics`, research §4b, code provided and checked there):
  genuinely useful for guests and zero-risk. Either add two links under Le jour J or
  explicitly defer. Same single-source-of-truth `EVENT` object note.
- Privacy notice: research §4c requires a short legal page/section (controller = the couple,
  no analytics cookies of its own, map provider after click, contact). The spec's footer
  (§5.9) has no legal/privacy link. Add a Mentions légales/Confidentialité line (can be a
  small section or a linked page; on S3 it is one more static file).
- 404 page: research §5 provides `error.html` and the CloudFront custom-error mapping.
  Spec §9/§11 never mention it. A guest mistyping the URL currently gets a raw S3 XML error.
- Favicon, `theme-color`, share preview (Open Graph): a noindexed page still gets
  unfurled by iMessage/WhatsApp when the couple sends the link — that preview is most
  guests' first impression. Decide: og:title/description (noindex-compatible) and which
  image, if any (privacy: a couple photo here is a *sharing* decision, not a page asset).
  `noindex` robots meta (§9) is correct and consistent with the brief; note *not* to add
  `Disallow` in robots.txt, which would stop crawlers seeing the noindex. Keep §9's
  « no structured data ».

### 8. Hosting/deployment (§9, §11) — spec delegates its hardest part to a README
§11 promises README deployment steps, but the spec itself should pin the values a mistake
in which breaks the page silently:
- `Content-Type: font/woff2` for fonts (wrong type = fonts refused), `text/html; charset=utf-8`,
  JS/AVIF/WebP types (research §5 table).
- Cache: HTML `no-cache`; versioned assets `public, max-age=31536000, immutable`;
  CloudFront compression (the managed CachingOptimized policy or equivalent) — without it
  the §9 budget is fiction on the wire.
- Budget metric: « < 120 KB uncompressed » mixes units. Restate as transferred (brotli/gzip)
  bytes, and state whether fonts count inside the 180 KB or separately. Research §3 gives
  the fuller budget (total ≤ 500 KB, LCP ≤ 2.5 s, CLS ≤ 0.1) — adopt it by reference.
- Error mapping 404 → `/error.html`; invalidation step on deploy.

---

## 2. Feasibility

Nothing in the spec is impossible in plain HTML/CSS/JS. Friction points, all fixable:

- **Ampersand via `unicode-range` (§3):** feasible and correctly specified (face first in
  stack; research §3.11). Two refinements: (a) subset Bodoni Moda to U+0026 only (a
  ~1-point micro-subset — **UNVERIFIED** exact bytes, but a single-glyph WOFF2 is tiny),
  which makes preloading it essentially free; (b) decide weight/optical size for the `&`:
  Bodoni at `opsz` 11 default with thin hairlines will look fragile at hero size unless
  `font-optical-sizing: auto` drives it (max 96) — and at monogram size (~16–20 px in the
  header circle, §6) the same hairlines may nearly vanish. Specify `font-weight` and
  `font-variation-settings: "opsz" …` for the ampersand element, or pin it via the instancer
  before subsetting (research §5.2). Fallback if Bodoni fails: EB Garamond's own `&` —
  acceptable.
- **Sticky bar that « returns » (§5.1):** feasible with an IntersectionObserver sentinel,
  but it is the most JS-fragile item on the page. Simpler equivalent many editorial wedding
  sites use: `position: sticky` header from the start (it sticks after scrolling past it
  naturally). If the couple wants it to appear only after the hero, spec the IO pattern
  and the no-JS state (▲2). Do not animate it with transform-only hiding (tabbable links).
- **Native accordion (§5.7):** fully feasible cross-browser; marker removal and the
  CSS plus icon are standard. Do not add JS height animation — native open/close is
  instant and robust, and works without JS.
- **Reveal animation (§7):** feasible per research §4e pattern (see ▲5 in §3). `text-wrap: balance`
  on h2 (§3) is progressive enhancement — unsupported engines simply don't balance it;
  **UNVERIFIED** Safari version floor, low risk either way.
- **Self-hosted variable fonts (§3, §9):** feasible. Enumerate the files (see §3 below):
  EB Garamond upright + italic, Work Sans upright (italic appears unused anywhere in the
  spec — labels/nav/buttons/footer are upright caps; drop the italic file and save the
  bytes), Bodoni micro-subset. Subsetting with `pyftsubset` keeps the `wght` axis
  (research §5.2); keep `kern,liga,calt,case,locl,onum,lnum,tnum,pnum` in
  `--layout-features` or the figure alternates the spec relies on (§3, §6 timeline) are lost.
- **Conflicts with research (by omission):** spec omits research's `<ol>`+`<time datetime>`
  timeline (§5.4), `scroll-margin-top` (§5.1), `html.js` reveal guard (§7), map consent
  copy + fallback link (§5.5), form `target=_blank` guidance (§5.8), font `font-display`
  and `size-adjust` fallbacks (§9), and the hosting specifics (§9). None conflict in
  intent; all are one-line-to-one-paragraph additions.

---

## 3. Accessibility — will it reach WCAG 2.2 AA?

Not as written. The checklist in §8 is a good intent statement, but four specified
components fail AA on their own terms, and several required behaviours are missing.

### ▲ 4. Failures built into the spec text
1. **§4 indexed headers:** « Work Sans labels with `--orange` numbers » at label size
   (`--step--2`, 12–13 px). Orange on paper = **3.10:1** — large-text/UI threshold only;
   at 12 px regular this is normal text needing 4.5:1. This also violates the spec's own
   rule in §2 (« Never set small text in `--orange` … on `--paper` »). Fix: numbers in
   `--orange-deep` (4.51:1, passes) *or* numbers ≥ 24 px decorative. Also mark the numbers
   `aria-hidden` — otherwise screen readers announce « zéro un, Notre histoire ».
2. **§6 Button focus ring:** « 3 px `--ink` offset 3 px ». On light sections this is fine
   (12.64:1 against paper). The RSVP button sits on the `--ink` dark section: the ring is
   ink-on-ink = **1.00:1**, invisible (WCAG 2.4.7 / 1.4.11). Fix: dark-section focus style
   in `--paper` (12.64:1 on ink), and give the button a 2 px `--paper` border in the dark
   section — that simultaneously fixes the button boundary against ink (2.80:1 < 3:1
   required for UI components, §4 below).
3. **§5.3 pull quote:** « one orange italic pull quote » with no size assigned. `--orange`
   passes only for large text. At `--step-1` (22 px regular Garamond) it is *not* large
   (large = ≥ 24 px regular, or ≥ 18.66 px bold) and 3.10:1 fails. Fix: bind the pull quote
   to `--step-2` (30→48 px) italic in `--orange`, or set it in `--orange-deep` at `--step-1`.
   Same binding needed for « Répondez-nous » (§5.8) and any orange italic word in body
   copy (§2 role « italic words »): italic emphasis words inside 17 px body text in
   `--orange` would fail — the spec's colour-role table invites exactly that misuse.
   Restrict `--orange` text to elements ≥ `--step-2`, and say so in §2, not just « large ».
4. **§6 Link colour in the dark section:** undefined; the only defined link style
   (`--orange-deep`) is 2.80:1 on ink. Defining paper links there (▲1) closes this.

### 5. Missing behaviours (specify, then §8's claim becomes true)
- **Focus management:** menu open/close (§5.1, ▲2); skip link target + `tabindex="-1"`
  (§5 above); focus after map injection (▲3); `:focus-visible` styles for links, summary,
  back-to-top, scroll hint — §6 defines a focus style only for the button. Global rule to
  add: every interactive element gets a ≥ 3:1, ≥ 2 px indicator; never `outline: none`
  without replacement (research §2).
- **Accordion semantics:** native `<details>` exposes expanded state in modern browsers —
  state that no `aria-expanded` will be added by hand (duplicate state is a common bug).
  Ensure the visible question is a heading (`<h3>` in `<summary>`) per §8's heading order.
- **Map iframe:** `title="Carte de Talcy"` (§6) is thin; use
  « Carte d'accès — Mairie de Talcy, 4 place Cassandre-Salviati, 41370 Talcy »
  (cf. research §4c). The iframe itself is third-party content; the address must also exist
  as page text (▲3) so the information survives iframe failure.
- **Countdown if added:** `aria-live="off"`, static server-rendered fallback text,
  throttled updates at most — research §4a pattern. §8's « not announced intrusively » is
  the right instinct but needs these specifics to be buildable.
- **Reduced motion (§7):** good as stated for the reveal, but extend the rule explicitly to
  smooth scrolling (research §1 CSS-only pattern: `@media (prefers-reduced-motion:
  no-preference) { html { scroll-behavior: smooth } }` — never JS scrolling), the accordion
  icon transition, any scroll-hint animation, and hover transitions (state
  `transition: none` under `reduce`, not merely « no animation »). Also honour the preference
  if the user toggles it mid-session — CSS guards do this; a one-time JS `matchMedia` check
  alone (research §4e warns) does not.
- **Reflow & resize:** §11 tests 390/768/1440. WCAG 1.4.10 needs 320 px (and 400% zoom at
  desktop width); 1.4.4 needs a 200% text-resize pass. Add 320 px to the screenshot/axe set.
  Risk spots at 320: hero name with a forced break (§3 below), timeline `5.5ch` column with
  « 19 h 30 » plus NBSPs (7 glyphs in tabular Work Sans at 12–13 px will overflow 5.5ch —
  widen the column or drop NBSP *inside* the time cell and use `white-space: nowrap` on a
  shorter cell; test, don't guess), and two-column story text if built with CSS columns.
- **Text spacing (1.4.12):** body uses fluid `rem` sizes — good. Just don't set
  `overflow: hidden` on text containers (hero min-height, ▲ hero note above).
- **Colour alone:** timeline dots/line are decorative (time text carries the info) — fine,
  mark dots `aria-hidden`. Section numbers: colour + numeral, but after the ▲4 fix the
  numeral is real text — keep it `aria-hidden` (decorative counter) so colour never carries
  meaning alone. No scroll-spy is specified — good; if added later, `aria-current` required
  (research §1).
- **Language/name details:** `lang="fr"` ✓. « RSVP » in nav/back-to-top contexts will be
  read letter-by-letter by some screen readers; the button's accessible name should spell
  the action out (« Répondre au formulaire ») even if the visual label stays short.
  « Dress code » is an established anglicism in French — acceptable, but the *heading*
  could be « Tenue » with « dress code » in body text for older guests; couple's call.
- **Images:** §8's alt rule is right; add the future-photo slot contract (§4 above:
  dimensions reserved, AVIF/WebP, `alt=""` only if truly decorative).

### ▲ 6. No-JS is invisible content risk (§7)
§7 defines reveal as « opacity 0 → 1 … via IntersectionObserver » but never states the
guard that makes this safe: the hidden state must exist *only* under a JS-added class
(`html.js .reveal { opacity: 0 … }`, research §4e first-statement pattern). As literally
specified, a developer can ship `.reveal { opacity: 0 }` and every no-JS / JS-error guest
sees a blank page. Add the guard, the `IntersectionObserver` threshold/rootMargin
(research suggests 0.15 / `-10%`), reveal-once (`unobserve`), and a no-IO fallback
(fallback: show everything). Same class of problem: menu and map are JS-only without the
fallbacks in ▲2/▲3; FAQ and anchor nav already degrade correctly.

---

## 4. Colour and contrast — verification

Computed with the WCAG formula (script in /tmp/opencode). **Every ratio printed in §2 of
the spec is arithmetically correct.** The problems are in *uses the spec itself mandates*
but does not price in.

### Stated values — all verified ✓

| Pair (spec §2) | Spec claims | Computed | Verdict for stated use |
|---|---|---|---|
| `--ink` on `--paper` | 12.64 AAA | 12.64:1 | ✓ Passes AA/AAA normal |
| `--sage` on `--paper` | 2.54 decor only | 2.54:1 | ✓ Decor only — correct |
| `--sage` on `--ink` | 4.98 AA | 4.98:1 | ✓ Passes AA normal (thin margin, see note) |
| `--sage-deep` on `--paper` | 5.22 AA | 5.22:1 | ✓ Passes AA normal |
| `--orange` on `--paper` | 3.10 large/UI only | 3.10:1 | ✓ Large/UI — but see failures below |
| `--orange-deep` on `--paper` | 4.51 AA | 4.51:1 | ✓ Passes AA normal — by 0.01 (see note) |
| `--paper` on `--orange-deep` | 4.51 AA | 4.51:1 | ✓ Same (button label, 16 px 600 — not « large », needs 4.5) |
| `--orange` on `--ink` | 4.08 large only | 4.08:1 | ✓ Large only — if actually set large |

### Failures in uses the spec mandates or leaves open ✗

| Pair | Computed | Where | Why it fails / fix |
|---|---|---|---|
| `--orange` numbers, 12–13 px, on paper (§4) | 3.10:1 | §4 section headers | Normal text needs 4.5:1. Use `--orange-deep` numbers (4.51) + `aria-hidden`. |
| `--orange` italic pull quote at `--step-1` 22 px (§5.3) | 3.10:1 | Notre histoire | 22 px regular is not « large ». Bind to `--step-2` or use `--orange-deep`. |
| `--ink` focus ring on `--ink` section bg (§6) | **1.00:1** | RSVP button, dark links | Invisible focus. Dark-section ring in `--paper` (12.64:1). |
| `--orange-deep` button boundary on `--ink` (§5.8/§6) | 2.80:1 (< 3:1) | RSVP button edge | WCAG 1.4.11 UI-boundary minimum. Add 2 px `--paper` border (12.64:1 vs ink). |
| `--orange-deep` as link text on `--ink` (§6 default, if reused in §5.8) | 2.80:1 | Fallback email line | Text needs 4.5:1. Dark links in `--paper` underlined. |
| `--orange-deep` hover #9E4524 boundary on `--ink` | 2.18:1 | Button hover, dark section | Worse on hover; paper border (above) makes it moot. |
| `--sage-deep` on `--ink` (if labels reused in dark section) | 2.42:1 | §5.8 labels, if any | Never use sage-deep on dark; secondary text is `--sage` (4.98) only. State it. |
| `--paper` text on `--sage` fill (§2 role « fills ») | 2.54:1 | Any filled badge/chip on sage | If sage is a fill behind text, text must be `--ink` (4.98:1). State the pairing. |
| Sage hairline at 60 % on paper (§4) | effective #B9C3AF ≈ 1.68:1 | Section separators | OK *only* as pure decoration (no information carried). Timeline line likewise. Keep them non-informational; don't rely on them as the sole separator semantics (headings already separate sections). |

Notes:
- `--orange-deep` at **4.51:1** passes AA by one hundredth. It is legal but fragile —
  any future « slightly lighter for hover » or use on the sage wash (§5.2 gradient) breaks
  it. Consider darkening the token one step for text/link use (e.g. #9E4524, the current
  hover colour = 5.79:1 on paper) and keeping #B5542F only for the button fill. On the
  dark section darkening *hurts* (boundary falls to 2.18:1) — hence the paper-border fix
  rather than a token change there. Two tokens, two jobs: say which is used where.
- `--sage` on `--ink` at 4.98:1 similarly has real but modest margin; fine for secondary
  text at ≥ 14 px, keep it out of the smallest label size in the dark section.
- « Orange ↔ sage never touch as text » (§2) is good — computed orange-on-sage is 1.22:1,
  the worst pair in the system. Keep the rule and extend it to fills.

---

## 5. Typography

### Scale at the four requested widths (computed from §3 clamps, root 16 px)

| Viewport | display | h2 (`--step-2`) | subtitle | body | small | labels |
|---|---|---|---|---|---|---|
| 360 px | 44.0 | 30.0 | 22.0 | 17.0 | 14.0 | 12.0 |
| 390 px | 46.0 | 30.6 | 22.2 | 17.1 | 14.0 | 12.0 |
| 768 px | 70.6 | 38.0 | 24.7 | 17.9 | 14.5 | 12.5 |
| 1280 px | 104.0 | 48.0 | 28.0 | 19.0 | 15.0 | 13.0 |

(html-verified arithmetic; 320 px clamps to the 360 column, 1440 px to the 1280 column.)

Assessment: the scale is sensible and matches research §4 exactly. Body 17 px minimum on
phone is right for an all-ages guest list; display jumping 44 → 104 px across the range is
dramatic but it is a *display* face in an editorial hero — acceptable, provided the
two-line hero break is robust: at 44 px in a 320 px content box (360 − gutters),
« Clémentine » (~10 glyphs, EB Garamond ≈ 0.45 em avg — **UNVERIFIED**, not rendered)
should fit on one line; but a hard `<br>` plus 200% zoom or a 320 px viewport can still
orphan the ampersand. Specify the break as two block spans (`display: block`) rather than
`<br>`, never `nowrap` on the whole name line, and test at 320 px / 200% (§3 above).
28 px `--step-1` subtitle at desktop is generous for h3s — fine.

Friction points:
- **Labels at 12 px** (`--step--2`), uppercase, +0.12em: legal and passes contrast in
  `--sage-deep`, but it is the smallest text on the page and the hardest for older guests.
  Restrict 12 px to the short section eyebrows; dates/venue/hero meta should be
  `--step--1` (14 px) minimum (see §1.6).
- **§3 vs §6 figure styles conflict:** §3 prescribes `lining-nums` « on dates and hours »;
  §6 prescribes timeline hour « tabular ». Both fonts default to lining (research §2 table:
  EB Garamond and Work Sans lining by default) so `lining-nums` is a no-op safeguard —
  harmless — but the timeline needs `tabular-nums lining-nums` *combined* (research §3.10).
  Write it that way, and keep `tnum` in the subset features list (§2 above).
- **Two-column story text (§5.3):** at desktop a 12-column grid gives each column ~30 ch —
  narrow for French (long words, « hébergement », « renseignements »). The spec never says
  *how* two columns are built (CSS `columns:` vs grid). If grid with DOM order = reading
  order, fine; `columns:` also keeps DOM order for AT but balances oddly. Either way add
  `hyphens: auto` (`lang="fr"` is set) on body text and `hyphens: none` on headings
  (research §3.9) — currently absent from §3, a real readability loss in narrow French
  columns. Also `text-wrap: pretty` on paragraphs (research §3.9) is missing; only h2
  balance is specified.

### French typography rules in the spec (§3, prose)
Correct: `’` U+2019; « » with NBSP inside; NBSP before `; : ! ?`; `14 h 30`; `1 250`
thousands; U+00A0 never U+202F (rooted in research §2 — U+202F is missing from EB
Garamond, Work Sans and Bodoni Moda alike, verified there against the binaries).

Errors / gaps:
1. **§5.4 « 15 H 00 » is wrong.** Uppercase H via `text-transform` on the timeline hour
   contradicts §3's own `14 h 30` rule and copy-fr (`15 h`, `19 h 30`). French time uses
   lowercase `h` with NBSPs: `15&nbsp;h&nbsp;00`. Fix §5.4 to lowercase and add the
   `<time datetime="2027-07-17T15:00+02:00">` machine format from research §1 (offset
   +02:00 is correct for Paris in July; the placeholder 15:00 stays a single token).
2. **Colon:** §3 mandates NBSP before `:` unconditionally. Research §3.2 documents that
   sources disagree (Journal officiel includes the colon; some French references exclude
   it; Québec omits it for `; ? !`). For a France wedding page NBSP before `:` is a
   defensible, JO-aligned choice — but flag it as a *house choice*, not a universal rule,
   so a future copy editor doesn't « correct » it inconsistently. (Research marks the
   Imprimerie nationale Lexique itself **UNVERIFIED** — the book wasn't consulted.)
3. **Missing rules the copy already needs:** decimal comma (3,5 km) and never a separator
   in years/postal codes (2027, 41370) — research §3.5; NBSP between figure and unit
   (`7 €`, `10 %`, `20 °C`) — research §3.7, copy-fr already contains « 7 € »; ordinals
   `1er` (copy-fr RSVP deadline « 1er mai 2027 » already uses superscript markup — decide
   plain vs `<sup>`, one rule); lowercase month/day in the full date (« samedi 17 juillet
   2027 », copy-fr note) — hero tracked-caps styling must not leak into body dates.
   Add these three bullets to §3; the checklist in research §3.12 is 10 lines and can be
   referenced verbatim.
4. **Ampersand in running text:** the Bodoni `&` is correctly scoped to hero + monogram
   (§3). Body copy should read « Clémentine et Louis » (copy-fr does) — state it, so a
   future editor doesn't spread the glyph.

---

## 6. Design quality — will it be beautiful, memorable, appropriate?

Yes, with high probability — Direction C is the right instinct for a civil (mairie)
ceremony in a Loire château town: editorial restraint, Garamond warmth, one dark climax.
The risks are not concept risks; they are « developer improvises the unspecified parts »
risks. Concrete changes, in impact order:

1. **Make the ampersand the motif, systematically.** It is currently hero + monogram only.
   Repeat it as the page's graphic sign: the §4 section-number hairlines could carry a
   small Bodoni `&` at the start of the RSVP section, and the footer monogram (§5.9)
   centred large echoes the hero. One glyph, three appearances = memorable, still sober.
   (Any oversized ghost « & » watermark must be `aria-hidden` and very low contrast —
   decorative exemption; keep it subtle or skip it.)
2. **Delete or define the hero gradient (§5.2).** A soft sage wash fading to paper is the
   one dated, template-y gesture in an otherwise flat system, and it puts tracked-caps
   text on a moving contrast background. The flat `--paper` hero with a Bodoni `&` and a
   sage rule (§5.2 already has the rule) will look more designed. If the couple loves the
   wash, define stops and verify contrast at the darkest point (▲ hero, §1.6).
3. **Story section: one flowing measure beats two newspaper columns.** A single
   `max-width: 62ch` column offset in the grid (e.g. columns 2–8) with the orange italic
   pull-quote breaking wider reads « beautiful French book » (research Pairing D's whole
   character) and is kinder on phones (identical layout, no column reflow). Two columns
   at ~30 ch each will look like a brochure and hyphenate badly. Recommend changing §5.3
   to single-column offset + pull quote; keep the photo slot in the empty columns.
4. **Give the dark RSVP section one warm note besides the button.** Paper italic
   « Répondez-nous » at `--step-2`, deadline in sage, button orange-deep + paper border
   (▲4 fix), fallback email paper-underlined. That stack is already the spec's intent —
   it just needs the colours/sizes pinned (§1.1). A sage hairline, not orange, should
   separate it from FAQ.
5. **Date typography as a keepsake detail.** The hero date in tracked Work Sans caps is
   the modern counterpoint to Garamond names — good. Consider setting the *footer* /
   back-to-top date in EB Garamond old-style figures at large size (research §3.10 notes
   oldstyle is deliberately elegant) as the one place lining-nums is *not* used — a quiet
   period detail. Optional; if kept, it must be ≥ 24 px (large) and aria-hidden-safe
   (footer date duplicated in real text nearby). Low priority, high charm.
6. **Utility is delight for guests:** add the research §4b calendar links (Google + .ics)
   under Le jour J, and the countdown *or* an explicit « pas de compte à rebours » decision
   (§1.7). A wedding page guests can act on (save the date, tap RSVP, open the map app)
   feels more made-for-them than any ornament.
7. **Footer (§5.9):** centre the monogram circle, date + « Talcy » tracked below in
   `--sage-deep` at `--step--1`, credit line `--step--1` sage-deep, back-to-top as a real
   44 px link with a French label (« Retour en haut »). « Fait avec amour… » (copy-fr) is
   exactly the right closing warmth — keep, once the couple confirms it.
8. **Imagery:** « type is the image » (§5.2) is the strongest sentence in the spec. Protect
   it: when the couple's photo arrives, it goes in the reserved story slot (§1.4), never
   as a hero background behind the names (that would wreck the grid, the contrast math,
   and LCP all at once).

Appropriateness for a French wedding: sober mairie register ✓; no script-font cliché ✓;
no church imagery ✓; orange/sage invited in the dress-code suggestion (copy-fr) ties
guests' clothes to the palette — keep that wording when confirmed. The one tone risk is
coldness (strict grid + tracked caps can read corporate); the mitigations are already in
the system — italic Garamond pull quote, warm orange used as *signs* (dots, numbers after
▲4 fix, button), and generous section rhythm (§4). Leaning into those, rather than adding
decoration, is the right call.

---

## 7. Verdict and top five fixes

**Verdict: FIX** — proceed to build only after fixes 1–5 are written into the spec
(they are small, mostly token/word changes; no redesign needed).

1. **Dark-section component styles (§5.8, §6).** Paper `:focus-visible` ring + 2 px paper
   border + paper underlined links in the dark section. (*Currently: ink ring on ink
   1.00:1 invisible; orange-deep boundary/link on ink 2.80:1 fail.*)
2. **Bind every `--orange` text use to large size (§2, §4, §5.3, §5.8).** Section numbers
   → `--orange-deep` (or ≥ 24 px) and `aria-hidden`; pull quote and « Répondez-nous » →
   explicit `--step-2`+ sizes (or `--orange-deep`); forbid orange italic words at body size.
   (*Currently §4 puts 3.10:1 orange at 12 px, violating §2's own rule.*)
3. **Fully specify the nav (§5.1).** Scroll-trigger mechanism + no-JS default, hidden bar
   removed from tab order, `scroll-margin-top` per section, Menu button
   `aria-expanded`/`aria-controls`/Esc/focus-return/non-modal panel decision, FAQ anchor.
4. **Complete the map block (§5.5, §6).** Provider named, IP/consent information sentence,
   OSM attribution, persistent « itinéraire » fallback link (also the no-JS path), pinned
   coordinates verified against the Mairie, non-trapping post-click focus, iframe title.
5. **No-JS & font-loading safety (§3, §7, §9).** `html.js`-guarded reveal (content visible
   without JS), enumerated font files (EB Garamond upright+italic, Work Sans upright only,
   Bodoni U+0026 micro-subset) with `font-display: swap`, recomputed `size-adjust` fallbacks
   for *this* pairing (research's numbers are for Bodoni/Archivo — do not copy), preload
   choice stated (recommend EB Garamond upright + Bodoni micro), OFL.txt files shipped,
   subset `--layout-features` including figure alternates.

### Contrast pairs that failed (computed, /tmp/opencode/contrast.py)
All eight ratios *printed* in spec §2 are correct. Failures are in mandated/left-open uses:
`--orange` on `--paper` at small size **3.10:1** (§4 numbers; §5.3 quote if < 24 px) ·
`--ink` focus ring on `--ink` **1.00:1** (§6 in dark section) · `--orange-deep` on `--ink`
**2.80:1** (button boundary & any dark link) · hover #9E4524 boundary on `--ink` **2.18:1** ·
`--sage-deep` on `--ink` **2.42:1** (if reused on dark) · `--paper` on `--sage` fill
**2.54:1** (if text ever sits on a sage fill) · sage-at-60 % hairline effective **1.68:1**
(decorative only — keep it non-informational).

### Also fix (below the top five, still required for AA/launch)
Timeline `15 H 00` → `15&nbsp;h&nbsp;00` + `<time datetime>` (§5.4) · `tabular-nums
lining-nums` combined (§3/§6) · `hyphens: auto` body / none on headings + `text-wrap:
pretty` (§3) · decimal comma, figure+unit NBSP, ordinal and lowercase-date rules (§3) ·
skip-link target/styling, summary focus + 44 px + `<h3>` (§5.7/§8) · reduced-motion extended
to smooth scroll/icons/hover (§7) · 320 px + 200% checks added to §11 · TODO launch gate,
photo slot aspect-ratio, error.html, favicon/theme-color/OG decision, privacy-notice link,
hosting content-types/cache/compression pinned (§9/§11) · countdown/calendar explicitly
in or out (§5/§8).

### UNVERIFIED (not checked here — verify at build)
Exact OSM pin/bbox for the Mairie de Talcy (research flags its marker approximate) ·
hero name width at 44 px/320 px (estimate only; render-test) · Bodoni `&` legibility at
monogram size · `text-wrap: balance` Safari floor · recomputed `size-adjust` values for
EB Garamond/Work Sans (must be derived from the actual font metrics) · OSM embed keyboard
behaviour after injection · Imprimerie nationale Lexique position on the colon (research
notes sources disagree) · Académie française hour-format position (research: unverified).
