# Review 03 — design spec, Clémentine & Louis (model: mimo-v2.6-flash-free)

**Reviewed:** `design/spec.md` (119 lines), against `design/brief.md`, `design/copy-fr.md`,
`research/03-technical-playbook.md`, `research/02-typography-french.md`.
**Method:** line-level read of all four documents; contrast values recomputed with a WCAG 2.2
relative-luminance script (`/tmp/opencode/contrast.mjs`, run on this machine). All arithmetic
below comes from that script, not from memory.

**Verdict: FIX.** The direction is sound, the stated contrast numbers are all correct, and nothing
is impossible in plain HTML/CSS/JS. But the spec has one internal colour contradiction, an
invisible focus ring on the dark section, no policy for what ships before the couple confirms
anything, an under-specified mobile menu (WCAG risk), and an incomplete map-consent block.
None of these require a redesign — they require about one page of added specification.

---

## 1. Completeness — what a developer still needs

### 1.1 Placeholder / TODO policy (biggest gap)
- **Location:** §10 ("visibly replaceable in the code with `TODO(couple)` comments") and §5.6
  ("all marked TODO until the couple answers").
- **Gap:** the spec says how TODOs are marked *in code*, never what a **guest sees** when the page
  goes live with unresolved TODOs. Copy `copy-fr.md` ships TODO answers in the FAQ, three timeline
  places (16 h, 19 h 30, 23 h), six Infos pratiques items, the RSVP e-mail, the RSVP link and the
  footer credit. A `href="TODO(couple)"` RSVP button is a dead link; an FAQ item whose answer is
  "TODO(couple)" is worse than no item.
- **Fix:** add a §10 rule: (a) unconfirmed content is **commented out of the HTML**, not rendered;
  (b) an optional `data-todo` preview mode (`?todo=1`) shows a dotted-outline placeholder only in
  development; (c) DoD line: *the served HTML contains no `TODO(couple)` string*; (d) launch gate:
  RSVP e-mail and Google Form link resolved or their lines removed.

### 1.2 RSVP fallback and pre-launch states
- **Location:** §5.8 ("a fallback email line"), §5.9/§6 (button).
- **Gap:** e-mail is `TODO(couple)` (copy line 76); form does not exist (brief line 15). Missing:
  what the fallback renders before confirmation; `target="_blank" rel="noopener"` on the form link
  (research §4d explicitly recommends it so guests keep the page open); "form must be published or
  the button is dead" as a DoD line (research §4d); full-width ≥44 px button on phones (research §4d).
- **Fix:** specify the button as `<a>` with `target="_blank" rel="noopener"`, `min-height: 44px`,
  `width: 100%` under 480 px, and a DoD checkbox "responder link opens the published form".

### 1.3 Mobile menu behaviour
- **Location:** §5.1.
- **Gap:** "a single `Menu` button toggles a full-width panel; links close it" is all. Missing:
  `aria-expanded` on the button (research §2, 4.1.2), Escape closes, focus moves into the panel on
  open and **returns to the button on close**, body scroll lock while open, outside-click/resize
  close, and whether the panel is modal (needs focus trap) or a disclosure (does not). Also missing:
  the breakpoint at which the inline nav becomes a `Menu` button, and distinct `aria-label`s for the
  two navs (`Navigation principale` / `Navigation rapide`) so screen-reader landmark lists make sense.
- **Fix:** write the state machine in 6 lines in §5.1: open → `aria-expanded="true"`, `inert` on
  the rest is *not* required if treated as a disclosure; close → focus back to button.

### 1.4 Sticky bar after the hero
- **Location:** §5.1 ("nav returns as a discreet sticky monogram + RSVP after the hero").
- **Gap:** while invisible the bar must not be tabbable (`visibility: hidden` or `inert`), or keyboard
  users tab into an unseen control — a 2.4.11 failure waiting to happen. Also missing: how it is
  triggered (IntersectionObserver on the hero — fine), and `scroll-margin-top` on every section so
  the bar never covers the focused/anchored element (research §2, 2.4.11). Spec has no
  `scroll-margin-top` anywhere.
- **Fix:** add to §4: `section[id] { scroll-margin-top: 4.5rem; }`; add to §5.1: hidden state uses
  `visibility: hidden` (removes it from tab order).

### 1.5 Breakpoints
- **Location:** §4 ("12-column grid on desktop … single column on phone", "two-column blocks 72ch").
- **Gap:** no breakpoint values. Is 768 px one column or two? When does the two-column story split?
  A developer must invent them, and reviewers then argue about invented numbers.
- **Fix:** state them: single column ≤ 767 px, 12-col ≥ 768 px (or your choice), two-column text
  blocks ≥ 900 px. One sentence.

### 1.6 Dark RSVP section details
- **Location:** §5.8, §6, §2 rules.
- **Gap:** unspecified: colour of the section heading `Répondez-nous` (paper? orange — and at what
  size does "large" start?), the deadline line, any link inside the dark section (e-mail fallback),
  hairline colour on ink, whether the **footer** sits on ink (continuous dark) or back on paper, and
  the button's appearance *inside* the dark section (see §4 below — it fails as specified).
- **Fix:** add a short "dark section" block to §6 listing every element and its token. Decide the
  footer background explicitly.

### 1.7 Map consent block
- **Location:** §5.5, §6.
- **Gap vs research §4c:** (a) **ODbL attribution** — "© OpenStreetMap contributors" is a licence
  obligation, not mentioned in the spec (whether the OSM embed renders it itself should be verified
  in build: **UNVERIFIED** — do not rely on it silently); (b) the consent text — research requires
  the button label / adjacent note to say *what will load* ("En affichant la carte, votre adresse
  IP est transmise à OpenStreetMap"); (c) a **plain fallback link** that opens a map app, because
  embed URLs can break (research §4c); (d) focus moves to the injected iframe (`iframe.focus()`);
  (e) a **privacy notice reachable from the footer** (research §4c and §9 DoD) — the footer in §5.9
  has a credit line but no privacy link; (f) fixed iframe dimensions/aspect ratio to avoid layout shift.
- **Fix:** expand §5.5/§6 with (a)–(f) as a checklist.

### 1.8 Countdown
- **Location:** §5 line 99 ("Countdown (if added)").
- **Gap:** "if added" is not a decision. Either delete the mention or specify it: fixed UTC instant
  `Date.UTC(2027, 6, 17, 13, 0, 0)` (research §4a), `role="timer" aria-live="off"`, update at most
  once per minute (never per second), French plural ("1 jour" / "2 jours"), post-event state
  ("C'est le grand jour !").
- **My recommendation:** add it, minutes-granularity — it is the one genuinely useful JS feature for
  guests, and it gives the dark section a focal figure. But decide now.

### 1.9 Metadata
- **Location:** §9.
- **Gap:** `noindex` ✓ and "no structured data" ✓, but nothing about `<title>`, `meta description`,
  **Open Graph tags** (guests share this link in WhatsApp/iMessage — an `og:image` 1200×630 is the
  page's business card, and OG does not cause indexing), favicons, `robots.txt` with `Disallow: /`
  for a noindex site (research §6), or the styled `error.html` 404 (research §5).
- **Fix:** one new sub-block in §9 with these five items.

### 1.10 Other completeness notes
- **§5.2 hero:** copy has an accroche (« Nous nous marions… », copy line 15) — the spec's hero
  (§5.2) doesn't mention it. Reconcile: include it or consciously drop it from the page.
- **§5.6 Infos pratiques:** spec says **three** blocks (Dress code, Hébergement, Cadeaux/Enfants);
  copy lists **six** items (adds Enfants, Photos, Contact — copy lines 54–59). Pick one.
- **§5.5 Lieu:** copy has an "À voir sur place" château block (copy line 50); the spec's section
  list omits it. Add or drop.
- **§5.3 photo placeholder:** "label `Photo à venir` hidden from screen readers" — mark the whole
  frame `aria-hidden="true"` (a decorative empty box must be silent as a unit), and define the
  `alt` policy when the real photo arrives (research §1: descriptive French `alt`, `alt=""` if
  decorative).
- **§5.10 footer / back to top:** target size and focus style for the back-to-top link; it should
  be a normal link with visible focus, not a JS scroll button (or if JS, it needs the same focus
  rules).
- **§11 DoD:** missing the research's hard checks: **320 px reflow + 400 % zoom** (research §9 —
  the spec only tests 390/768/1440), keyboard walkthrough is mentioned in §8 but not in §11,
  "no third-party request on first load" (network panel check), and "page readable with JS disabled".

---

## 2. Feasibility (plain HTML/CSS/JS, conflicts with research)

1. **Scroll-reveal without a no-JS gate — fragile.** §7 specifies IntersectionObserver reveals but
   not the `html.js` class pattern. If the hidden state (`opacity: 0`) is written unconditionally, a
   JS error or JS-disabled guest sees an empty page. Research §4e makes this a hard rule: hidden
   state scoped to `html.js`, added as the script's first statement. **Add one sentence to §7.**
2. **`100vh` hero on phones.** §5.2 "Full viewport height minimum" — plain `100vh` jumps under
   mobile browser chrome. Use `min-height: 100svh` (with `vh` fallback). One token.
3. **Two navigations = two landmarks.** §5.1 header nav + sticky bar: both need `aria-label`s, and
   the sticky one must be hidden from AT while invisible (see 1.4). Not a conflict, but unspecified.
4. **Ampersand via `unicode-range` — correct but brittle; spec states the rule correctly** (§3:
   face declared with `unicode-range: U+26`, **first in the stack** — matches research §3.11).
   Two additions: (a) the Bodoni `@font-face` used for `&` must carry `unicode-range: U+26` *and*
   the subset must include U+26 (research §5.2 command does not — verify your subset command:
   **UNVERIFIED**); (b) the more robust alternative from research §3.11 — wrapping the glyph in
   `<span class="amp">&</span>` — is immune to stack-order mistakes and I would use it. Also decide
   the `&`'s colour/size (see §6 below).
5. **OFL compliance missing from the spec.** §9 mentions subsetting but not shipping `OFL.txt`
   next to the fonts (research §5.0 — a licence obligation for a public page). Also the subsetting
   trap: `pyftsubset --layout-features` must keep `lnum,tnum,pnum,onum`, or `font-variant-numeric`
   silently dies (research §5.2) — and the spec *uses* lining + tabular figures (§3, §6).
6. **Font preload.** §9 preloads "the two upright faces" but the hero contains a third face (Bodoni
   `&`). Either preload the tiny single-glyph Bodoni subset or accept a swap on the signature glyph.
   Prefer preload — it is the page's signature detail.
7. **Timeline column width.** §6 says grid `5.5ch 1fr` for `15 H 00` (7 characters including two
   spaces and a capital H). In most sans faces that string is ≈ 3.8–4 em while `5.5ch` ≈ 3.3 em —
   tight enough to wrap or overflow. **UNVERIFIED** (depends on Work Sans metrics): measure in
   build; budget 6.5ch or drop the uppercase H.
8. **No conflict otherwise** with the research: the OSM click-facade, `noindex`, no JSON-LD,
   self-hosted WOFF2, `prefers-reduced-motion` gating (§7 puts all animation inside
   `no-preference` — correct and sufficient on the CSS side; no JS-side check is then required),
   NBSP-not-U+202F — all match.

---

## 3. Accessibility — does §8 actually reach WCAG 2.2 AA?

Mostly stated, but four criteria have no concrete requirement yet. axe-core will not catch the
first three; a human/keyboard pass must.

| Item | Where | Status |
|---|---|---|
| Skip link | §8 line 95 | Named, but not specified: must be first focusable, visible on focus, target `<main id="contenu">`, and **`main` needs `tabindex="-1"`** or Safari won't move focus. |
| Menu focus management | §5.1, §8 | **Missing entirely** — `aria-expanded`, Escape, focus return, scroll lock (1.3 above). This is the single most likely AA failure. |
| Focus ring on dark section | §6 line 80 | **Broken as specified:** `3px --ink` ring = **1.00:1 on the `--ink` RSVP section** (§4 below). Need a contextual ring (paper ring, or paper + ink two-tone). |
| Focus not obscured (2.4.11) | — | No `scroll-margin-top`; sticky bar can cover anchors/focus. Missing. |
| Accordion (`<details>`) | §6 line 83 | Native `<details>` exposes open state ✓. Add: CSS plus/minus `aria-hidden="true"`, `:focus-visible` on `summary`, `summary` padding so its target is ≥ 24 px (2.5.8), and keep the default marker removal from also removing the accessible disclosure (native `summary` keeps it — do not replace with a `<div>`). |
| Map iframe | §5.5/§6 | `title` ✓ `loading="lazy"` ✓ (fine post-consent). Missing: focus to iframe after injection, fallback link, consent wording (1.7). |
| Countdown | §8 line 99 | "not announced intrusively" is a wish, not a spec: write `role="timer" aria-live="off"`, minute updates (1.8). |
| Reduced motion | §7 | ✓ Correct (all animation inside `no-preference`). Add: if `scroll-behavior: smooth` is used for anchors, gate it in the same media query. |
| Contrast | §8 | See §4 — two failures and one internal contradiction. |
| Target size | §8 line 97 | 44 px stated for sticky bar ✓; extend to mobile-menu links, `summary`, back-to-top, map button (24 px minimum is the AA floor, 44 px is your stated goal). |
| Reflow | §8/§11 | 390 px only; WCAG 1.4.10 needs **320 px / 400 % zoom** (research §9). Add. |
| `lang`, headings, alt, `aria-hidden` on SVG | §8 | ✓ Correct as written. |

---

## 4. Colour and contrast — every pair recomputed

Script: `/tmp/opencode/contrast.mjs` (WCAG 2.2 formula: (L1+0.05)/(L2+0.05), sRGB linearisation).

| Pair | Computed | Spec claim | Threshold for stated use | Verdict |
|---|---|---|---|---|
| `--ink` on `--paper` | 12.64:1 | 12,64 ✓ | 4.5 (normal) | **PASS** — claim exact |
| `--sage` on `--paper` | 2.54:1 | 2,54 ✓ | 3.0 if it were a meaningful graphic | **PASS only as pure decoration** (see note A) |
| `--sage` on `--ink` (dark body/secondary) | 4.98:1 | 4,98 ✓ | 4.5 (normal) | **PASS** |
| `--sage-deep` on `--paper` (labels) | 5.22:1 | 5,22 ✓ | 4.5 | **PASS** |
| `--orange` on `--paper` (large text) | 3.10:1 | 3,10 ✓ | 3.0 (≥24 px / ≥18.66 px bold) | **PASS for large text only** |
| `--orange` on `--paper` as small text | 3.10:1 | — | 4.5 | **FAIL — and the spec does it:** §4 line 63 puts `--orange` on the section numbers `01`, `02`, which are `--step--2` **labels at 12–13 px**. This directly contradicts §2 line 24 ("never set small text in `--orange`"). Fix: `--orange-deep` (4.51 ✓) for the numerals. |
| `--orange-deep` on `--paper` (links) | 4.51:1 | 4,51 ✓ | 4.5 | **PASS** — but zero margin; do not darken this token later. |
| `--paper` on `--orange-deep` (button label) | 4.51:1 | 4,51 ✓ | 4.5 | **PASS** (hover `#9E4524`: 5.79 ✓) |
| `--orange` on `--ink` (dark large text) | 4.08:1 | 4,08 ✓ | 3.0 large / 4.5 normal | **PASS large; FAIL if ever normal-size on the dark section** — §2 does not define where "large" starts. Add: "large = ≥24 px or ≥18.66 px bold". |
| **Focus ring `--ink` on `--ink` dark section** | **1.00:1** | not stated | 3.0 (1.4.11 / 2.4.7) | **FAIL.** §6 line 80 fixes the ring at `3px --ink`; inside the RSVP section it is invisible. Fix: `--paper` ring on dark, or two-tone (paper outline + ink offset). |
| **`--orange-deep` button vs `--ink` section background** | **2.80:1** | not stated | 3.0 (button boundary) | **FAIL.** The RSVP button's fill barely separates from the dark section; on hover (`#9E4524`) it drops to **2.18:1**. Fix: 1 px `--paper` border on the dark-section button, or a lighter fill there — and on the dark section, hover must *lighten*, not darken. |
| `--orange-deep` link on `--ink` (if used for the e-mail fallback) | 2.80:1 | not stated | 4.5 | **FAIL** — so §6 must state the dark-section link colour: `--paper`, underlined. |
| `--sage` hairline at 60 % on `--paper` | 1.68:1 | not stated | 3.0 only if it carries information | Decorative separators are exempt (1.4.11) — **keep them decorative**; never use sage hairlines as the sole boundary of an input, focused element or state indicator. Same for the map-facade border (§6): decorative, acceptable, but the *button* inside must have its own boundary. |
| `--orange` as a fill behind text (`--paper` on `--orange`) | 3.10:1 | not stated | 4.5 | **FAIL for normal text.** §2 allows orange as "fills" — add the rule: *no normal-size text ever sits on an `--orange` fill.* |

**Summary:** every number the spec states is correct (verified to 2 decimals). The failures are all
in pairs the spec *implies but never checked*: focus ring on dark, button boundary on dark, section
numerals, and any normal-size orange text.

---

## 5. Typography

### 5.1 The scale — arithmetic checked at four widths
All six clamps reproduce their stated endpoints exactly (360 px and 1280 px), and interpolate
sensibly between:

| Token | 360 | 390 | 768 | 1280 | Spec says |
|---|---|---|---|---|---|
| `--step-display` | 44.0 | 46.0 | 70.6 | 104.0 | 44 → 104 ✓ |
| `--step-2` | 30.0 | 30.6 | 38.0 | 48.0 | 30 → 48 ✓ |
| `--step-1` | 22.0 | 22.5 | 24.7 | 28.0 | 22 → 28 ✓ |
| `--step-0` | 17.0 | 17.1 | 17.9 | 19.0 | 17 → 19 ✓ |
| `--step--1` | 14.0 | 14.0 | 14.5 | 15.0 | 14 → 15 ✓ |
| `--step--2` | 12.0 | 12.0 | 12.5 | 13.0 | 12 → 13 ✓ |

Verdict: the scale is sensible. Body floor 17 px on phones is generous for an all-ages guest list;
hero at 44 px on a 360 px phone fits "Clémentine" on its own line with room to spare (Garamond is
narrow — **UNVERIFIED visually**, check the 360 screenshot).

### 5.2 Typography problems found
1. **Hero caps lines will wrap badly at 360 px.** §5.2 puts date *and* venue "in tracked caps
   below" without a size or break strategy. At `--step-1` (22 px) with +0.06 em tracking,
   "Samedi 17 juillet 2027" ≈ 345 px against 320 px of content width — it wraps mid-date, and
   "Mairie de Talcy · 41370 Talcy" (≈ 29 chars) is far worse. Fix: specify the size
   (`--step-1`, tracking +0.06 em per research §4), give **deliberate line breaks** for these two
   lines as you did for the names, and wrap each in `white-space: nowrap` / `&nbsp;` gluing
   (research §3.8: `17&nbsp;juillet&nbsp;2027`).
2. **Timeline hours.** §5.4 renders `15 H 00`, copy writes `15 h` (line 33), research prescribes
   `15 h 00`. Pick one — I would keep the lowercase `h` even inside the caps label (French
   timetable style aside, uppercase `H` risks screen readers saying "aitch"). Either way: NBSP
   gluing and `font-variant-numeric: tabular-nums lining-nums` on the hour (§3 only sets
   `lining-nums`; §6 says "hour tabular" — put `tabular-nums` in the CSS rule for the time column,
   and keep `lnum,tnum` in the subset flags, §2.5 above).
3. **12 px labels vs the research's own floor.** Research §4 states "minimum body size anywhere:
   14 px; never smaller". The spec's labels start at 12 px (`--step--2`). Uppercase tracked labels
   at 12 px are defensible as *decorative* labels, but the spec must then rule: **no information a
   guest needs may live only at `--step--2`** (section numbers, eyebrows = ornament; addresses,
   times, answers ≥ `--step--1`). State it, so the developer doesn't put the RSVP deadline in 12 px.
4. **Missing French/typography rules** (spec §3 vs research §3): NBSP gluing for dates and times
   (`17 juillet 2027`, `15 h 00`, `1er mai 2027` — copy line 80's `1<sup>er</sup> mai` needs it
   too); decimal comma; spaced en dash for incises; `hyphens: auto` on body text (requires
   `lang="fr"` ✓ already) and `hyphens: none` on headings; `text-wrap: pretty` on `p`
   (you already use `balance` on `h2` ✓). The rules the spec *does* state are all correct:
   `’`, `« »` with NBSP inside, NBSP before `; : ! ?`, `14 h 30`, `1 250`, **U+00A0 never U+202F** —
   all match research §3 exactly. No wrong French rule found.
5. **Ampersand face at small size.** Bodoni Moda is a didone: its thin strokes thin out in the
   monogram (§6, inside a 1 px circle, likely 32–44 px). The `&` at hero size will be beautiful;
   at monogram size it may look broken. **UNVERIFIED — render both sizes before shipping.**
   Fallback if it fails: EB Garamond ships a swash `&` (research §2) as the small-size variant.
6. **Copy/spec mismatches to reconcile:** hero accroche (1.10), Infos 3 vs 6 blocks (1.10),
   `C&L` vs `C & L` footer (cosmetic).

---

## 6. Design quality — will it be beautiful?

**Yes, with one risk.** The "Loire moderne" direction is the right register for a French wedding:
editorial, sober, confident — nothing template-y. Strict grid + tracked caps + one dark climax is a
classic French stationery move, and the orange/sage discipline (orange as *sign*, not ambience) is
what will keep it from looking like a harvest festival. The copy's dry footer joke
("beaucoup de thé vert") confirms the tone is right.

**The risk:** nine sections of type on paper with *no photography at all* will read as austere or
unfinished — especially "Notre histoire", which contains an explicitly empty frame. Type-as-image
works for one hero; it rarely carries a whole wedding page for a mixed-age audience expecting to
see the couple's world.

Concrete changes, in order of impact:

1. **Make the ampersand the signature.** The couple asked for a readable `&` — lean into it: set it
   at ~1.5 × the name size, in `--orange` (large text: 3.10 ✓ passes at that size), in the hero and
   the monogram. One distinctive glyph repeated three times is what guests will remember and what
   screenshots will show. (The spec currently never says what colour or size the `&` is.)
2. **Add exactly one image moment.** Research §8 has verified public-domain sources (Loire plates,
   botanical engravings). Use one — e.g. a faint Loire plate behind the dark RSVP section (tinted
   to `--ink`) or a single column-bleed engraving between "Notre histoire" and "Le jour J".
   It breaks the type rhythm once, on purpose, without breaking the grid.
3. **Oversize the section numerals.** `01`–`06` at label size in orange is the contradiction found
   in §4 — but the fix is also a design upgrade: set them at 48–64 px Garamond/Bodoni in
   `--orange-deep`, half-hanging in the margin. Big numerals + hairline = the most memorable
   French-editorial device there is, and it costs nothing.
4. **A date band.** The copy already allows `17 · 07 · 2027` as decorative digits (line 93). A
   full-width band between two sections — huge tracked numerals, sage hairlines above and below —
   gives the page a second "poster" moment and breaks the nine-section sameness.
5. **The dark section needs a figure, not just a button.** Deadline as a large Bodoni date
   (or the countdown, 1.8) gives the climax something to look at. Ensure the footer either
   continues the ink (a strong, confident ending) or snaps back to paper — but state which.
6. **Reconcile the empties before launch** (1.1): an empty photo frame visible to guests is the one
   thing that would make this page feel cheap.

---

## 7. Verdict and top five fixes

**Verdict: FIX** — no redesign, no impossible requirement; roughly one page of added specification
plus two colour-token corrections.

**Top five fixes, ordered:**

1. **Placeholder policy (§10 + §11).** Define guest-visible rendering of every `TODO(couple)`
   (comment out; `?todo=1` preview), decide the RSVP e-mail/link empty states, and add a DoD line:
   *no `TODO(couple)` in served HTML; RSVP link opens a published form.*
2. **Two colour corrections (§2, §4, §6).** Section numerals `01/02` → `--orange-deep`
   (3.10:1 at label size fails 4.5). Focus ring → contextual: `--paper` ring on the dark section
   (current `--ink` ring = 1.00:1). Plus: RSVP button gets a 1 px `--paper` boundary on ink
   (2.80:1 < 3.0) and its hover must lighten there; dark-section links are `--paper` underlined
   (orange-deep on ink = 2.80:1); define "large text = ≥24 px / ≥18.66 px bold".
3. **Mobile behaviour block (§4, §5.1, §7).** Breakpoints; `100svh` hero; menu state machine
   (`aria-expanded`, Escape, focus return, scroll lock); sticky bar `visibility: hidden` when
   off-screen; `scroll-margin-top` on sections; reveal animation gated on `html.js` (no-JS
   content visibility).
4. **Map + privacy completion (§5.5, §5.9, §6).** OSM attribution (ODbL), consent wording on the
   facade, plain map-app fallback link, focus to injected iframe, privacy notice in the footer,
   iframe aspect ratio.
5. **Typography precision (§3, §5.2, §5.4, §6, §9).** Deliberate line breaks + NBSP gluing for the
   hero caps lines (they overflow at 360 px); timeline hour format decided (`15 h 00`, tabular
   nums, column width ≥ 6.5ch verified); `hyphens: auto` / `text-wrap: pretty`; no needed info at
   12 px; ship `OFL.txt`, keep `lnum,tnum` in subset flags, preload the Bodoni `&` subset.

*Also worth doing (not top five):* OG tags + `robots.txt Disallow` + styled 404 (§9); 320 px /
400 % zoom in the DoD (§11); countdown decided and specified (§5.8); Infos pratiques 3-vs-6 blocks
reconciled (§5.6).

---

## UNVERIFIED list
- Whether the OSM embed renders "© OpenStreetMap contributors" itself (attribution must be
  confirmed in build regardless — §1.7).
- Work Sans metrics for `5.5ch` vs the string `15 H 00` (§2.7).
- Visual fit of "Clémentine" at 44 px in 360 px viewport (§5.1) — check screenshot.
- Bodoni Moda `&` legibility at monogram size (§5.5).
- Whether the Bodoni subset command keeps U+26 (must be checked against the actual `pyftsubset`
  invocation used — research §5.2's example does not list it) (§2.4).
- OFL Reserved-Font-Name status of EB Garamond and Work Sans: research §5.0 verified Bodoni Moda
  and Archivo as RFN-free and listed only Playfair/Parisienne/Petit Formal Script as RFN fonts,
  but did not explicitly rule on the two fonts this spec uses. The `OFL.txt` shipping obligation
  applies either way.
