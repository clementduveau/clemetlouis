# Technical playbook — Clémentine & Louis wedding site

A single static webpage, in French, for a wedding on **Saturday 17 July 2027** in **Talcy (Loir-et-Cher, France)**. The ceremony is at the **Mairie de Talcy, 4 place Cassandre-Salviati, 41370 Talcy, France** (confirmed by the couple), at **15:00** — a placeholder time that the couple will confirm. Hosted on Amazon S3 (behind CloudFront), plain HTML/CSS + a little vanilla JS, no build step, no framework. Colours: warm orange and sage green. RSVP via a Google Form (placeholder for now).

Research compiled **16 December 2026**, then corrected after two independent reviews (see "Corrections after review (2026-12-16)" at the end of this document). Where a fact depends on a date (pricing, AWS features, train times), the date I checked it is stated. Anything I could not verify is marked **UNVERIFIED**.

---

## Key takeaways

1. **Hosting is effectively free.** A private S3 bucket behind CloudFront with Origin Access Control (OAC) sits inside CloudFront's always-free tier (1 TB egress + 10 M requests/month) for a low-traffic page; you pay only a few cents for S3 storage, plus the domain and Route 53. CloudFront now also sells **flat-rate plans** (Free plan: $0/month, 100 GB transfer + 1 M requests per distribution), and the console asks you to choose a plan when you create a distribution — either path is free for a page this small. The classic public "static website hosting" toggle is **not** formally deprecated but is now discouraged (HTTP-only, public bucket); CloudFront + OAC is the current AWS recommendation.
2. **Privacy drives the map and font decisions.** Under French CNIL/ePrivacy rules a Google Maps iframe that loads on page load transfers the visitor's IP and sets cookies — it needs prior consent. Use a "click-to-load" facade (or a static image + link). OpenStreetMap iframes do not set tracking cookies but still send the IP to third-party servers (OSMF/Fastly), so the same facade pattern is the clean answer either way.
3. **A plain JS feature set is small and safe.** Countdown (store the target as a fixed UTC instant), "add to calendar" (Google Calendar `render?action=TEMPLATE` URL + a `.ics` Blob), scroll-reveal via `IntersectionObserver`, and the map facade are all ~10–40 lines each, all `prefers-reduced-motion` aware. WCAG 2.2 AA is reachable with axe-core from the CLI plus a short manual checklist.

---

## 1. Structure and semantics

Recommended single-page document structure:

```html
<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Mariage de Clémentine & Louis — 17 juillet 2027, Talcy</title>
  <!-- metadata, favicons, styles -->
</head>
<body>
  <a class="skip-link" href="#contenu">Aller au contenu</a>
  <header class="site-header"> … </header>
  <nav aria-label="Navigation principale">
    <ul>
      <li><a href="#notre-histoire">Notre histoire</a></li>
      <li><a href="#le-jour-j">Le jour J</a></li>
      <li><a href="#lieu">Lieu et accès</a></li>
      <li><a href="#infos-pratiques">Infos pratiques</a></li>
      <li><a href="#dress-code">Dress code</a></li>
      <li><a href="#faq">FAQ</a></li>
      <li><a href="#rsvp">RSVP</a></li>
    </ul>
  </nav>
  <main id="contenu">
    <section id="hero" aria-labelledby="hero-title"> … </section>
    <section id="notre-histoire" aria-labelledby="notre-histoire-title"> … </section>
    <section id="le-jour-j" aria-labelledby="le-jour-j-title"> … </section>
    <section id="lieu" aria-labelledby="lieu-title"> … </section>
    <section id="infos-pratiques" aria-labelledby="infos-pratiques-title"> … </section>
    <section id="dress-code" aria-labelledby="dress-code-title"> … </section>
    <section id="faq" aria-labelledby="faq-title"> … </section>
    <section id="rsvp" aria-labelledby="rsvp-title"> … </section>
  </main>
  <footer> … </footer>
</body>
</html>
```

Concrete rules:

- **Landmarks.** Exactly one `<main>`, one `<header>` (can be a `<header>` inside `<body>` or the site banner), one `<nav>` with an `aria-label` (you may have two: a primary nav and a footer nav — label both), one `<footer>`. Screen-reader users jump between these. The hero section can live inside `<main>`; if it is purely decorative and the title is repeated, keep it inside `<main>` anyway for simplicity.
- **Heading order.** One `<h1>` only — the couple's names and date in the hero. Each `<section>` gets an `<h2>`. Any sub-heading inside a section is `<h3>`, never skipping a level. Do not use headings purely for visual size; style them with CSS instead. axe-core's `heading-order` rule will flag skipped levels.
- **Skip link.** First focusable element in `<body>`, visually hidden until focused, pointing at `#contenu` (the `<main id="contenu">`). CSS:
  ```css
  .skip-link {
    position: absolute; left: -9999px; top: 0;
  }
  .skip-link:focus {
    left: 0; top: 0; padding: 0.75rem 1rem;
    background: #fff; color: #000; z-index: 100;
  }
  ```
- **Section ids.** Give every nav target a stable `id` that equals the anchor (`#notre-histoire`, …). The `<a href="#…">` pattern works without JS.
- **Sticky/fixed navigation on mobile.** A `position: sticky; top: 0` header (or `fixed`), but it must not cover content when a user jumps to an anchor: add `scroll-margin-top` to every `section` equal to the header height.
  ```css
  .site-header { position: sticky; top: 0; z-index: 10; }
  section[id] { scroll-margin-top: 4.5rem; }
  ```
  A common mobile pattern is a collapsed menu behind a `<button aria-expanded="false" aria-controls="site-nav">Menu</button>` that toggles the `<ul>`. Keep the toggle a real `<button>`, never a `<div>`. A simple horizontally-scrolling nav (`overflow-x: auto` on the `<ul>`) is an acceptable lower-effort alternative that avoids any JS.
- **Current-section indication.** If you add scroll-spy, mark the active link with `aria-current="true"` (or `aria-current="location"`). Don't rely on colour alone.
- **Smooth scrolling that respects reduced motion.** Use the CSS property only, guarded by a media query — the browser then handles the animation and the OS-level reduced-motion preference:
  ```css
  @media (prefers-reduced-motion: no-preference) {
    html { scroll-behavior: smooth; }
  }
  ```
  Do **not** implement smooth scrolling in JavaScript with `window.scrollTo`/`requestAnimationFrame` — that is harder to cancel and ignores the user's preference unless you re-implement the check yourself. With the CSS approach, users who have "reduce motion" on get instant jumps automatically.

---

## 2. Accessibility — WCAG 2.2 Level AA checklist

WCAG 2.2 is the current W3C Recommendation — first published 5 October 2023, current version **12 December 2024** — source: https://www.w3.org/TR/WCAG22/ (versioned: https://www.w3.org/TR/2024/REC-WCAG22-20241212/). The additions most relevant to this page are **2.4.11 Focus Not Obscured (Minimum)** (AA), **2.5.8 Target Size (Minimum)** (AA) and **3.2.6 Consistent Help** (level A — trivial here). **2.4.12 Focus Not Obscured (Enhanced)** and **2.4.13 Focus Appearance** are **AAA** — optional, not part of an AA checklist. WCAG 2.2 also **removed 4.1.1 Parsing**, so an AA checklist refers to 4.1.2 only (HTML validation is still good practice, but it is no longer a success criterion).

### Checklist

**Perceivable**
- **1.1.1 Non-text content / alt text.** Meaningful images (a photo of the venue, a portrait) get a descriptive `alt` in French. Decorative images (botanical engraving used as background texture, dividers, decorative flourishes) get `alt=""` (empty) so screen readers skip them. Never leave `alt` absent on an `<img>`; never use `alt="image"` or filename. If an image is purely presentational, prefer `<img alt="" loading="lazy" decoding="async">`.
- **1.3.1/1.3.2 Info and relationships / meaningful sequence.** Headings in order, lists as real `<ul>`/`<ol>`, the timeline as a list (see below). DOM order must match visual order (do not use `position: absolute` or `flex order` to reorder content visually).
- **1.4.3 Contrast (minimum).** Text ≥ 4.5:1 against its background; large text (≥ 24 px or ≥ 18.66 px bold) ≥ 3:1. **Watch the fixed colours:** warm orange on white is frequently below 4.5:1 — test it, and if it fails, use orange only for large text/headings, decorative elements and backgrounds behind white text that itself passes, or darken it for small text. Sage green is usually fine on white but test both. Also check the nav over a photo (use a solid/overlay background behind text).
- **1.4.4 Resize text.** At 200% zoom, text must not overlap or be clipped. Use relative units (`rem`/`em`) and `max-width` on text blocks; test in the browser at 200%.
- **1.4.10 Reflow.** At a 320 px viewport (and at 400% zoom on a 1280 px screen), content must remain usable without horizontal scrolling. This is the single most important check for a mobile-first French guest list — test at 320 px wide.
- **1.4.11 Non-text contrast.** UI component boundaries (nav, buttons) and the focus indicator must have ≥ 3:1 contrast.
- **1.4.12 Text spacing.** Don't fix line-height to a value that breaks when the user overrides line-height to 1.5, letter/word spacing, etc. Use sensible defaults and don't set `overflow: hidden` on text containers.
- **1.4.13 Content on hover or focus.** Tooltips/hover content must be dismissible and hoverable.

**Operable**
- **2.1.1 Keyboard.** Every interactive element (nav, accordion FAQ, map facade button, RSVP link) is reachable and operable with Tab/Enter/Space. No keyboard traps.
- **2.4.1 Bypass blocks** — the skip link (above).
- **2.4.4/2.4.6 Link purpose / labels.** Link text must be self-descriptive ("Répondre au RSVP" not "cliquez ici"). Avoid duplicate link text pointing to different destinations.
- **2.4.7 Focus visible.** Never remove the default outline. If you custom-style `:focus-visible`, give it ≥ 3:1 contrast and ≥ 2 px thickness. Rule of thumb: **never write `outline: none` without a replacement.**
- **2.4.11 Focus not obscured (Minimum, AA).** The sticky header must not cover the focused element; this is why `scroll-margin-top` matters.
- **2.5.8 Target size (minimum) — NEW in 2.2, Level AA.** Pointer targets (buttons, nav links, the RSVP button, map facade button, accordion headers) must be **at least 24 × 24 CSS pixels**, or be spaced so a 24 px circle centred on each does not overlap another target. The clickable area includes padding. Practical rule: give nav links and buttons `min-height: 44px` (or at least 24 px) and enough padding/gap. Inline links inside a sentence are exempt; links standing alone in a list are **not**. Sources: https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum and https://www.w3.org/TR/WCAG22/#target-size-minimum.
- **2.4.12/2.4.13** — these are *Focus Not Obscured (Enhanced)* and *Focus Appearance*, both **AAA**, not AA. They are not part of an AA checklist; the 2.4.11 item above is the AA requirement.

**Understandable**
- **3.1.1 Language.** `<html lang="fr">`. If any snippet is in another language (e.g. a Latin engraving caption), mark it with `lang="…"`.
- **3.2.6 Consistent Help — NEW in 2.2.** Help/contact is in a consistent place; trivial on a single page (the RSVP link is one place).
- **3.3.1/3.3.2** — no forms on-page (RSVP is an external link), so N/A.

**Robust**
- **4.1.2/4.1.3.** Valid HTML, correct `name`/`role`/`value`, states exposed (e.g. `aria-expanded` on the menu button and FAQ accordions).

### Screen-reader-friendly timeline

Don't build the "Le jour J" timeline out of absolutely-positioned divs. Use an ordered list so the sequence is exposed, with machine-readable times:

```html
<ol class="timeline">
  <li>
    <time datetime="2027-07-17T15:00:00+02:00">15 h 00</time>
    <h3>Cérémonie</h3>
    <p>…</p>
  </li>
  <li>
    <time datetime="2027-07-17T17:00:00+02:00">17 h 00</time>
    <h3>Vin d'honneur</h3>
  </li>
  <!-- … -->
</ol>
```

The `<time datetime>` gives assistive tech and parsers a precise instant; the visible text is the French wall-clock time. The visual timeline line is CSS (a `::before` border on the list), not part of the content. The times shown (15 h 00 ceremony, 17 h 00 vin d'honneur) are the couple's placeholders — the ceremony starts at 15:00 at the Mairie de Talcy; the other times still have to be confirmed.

### Automated checking from the command line

**axe-core CLI** (Deque's free scanner, runs axe in headless Chrome):

```bash
# install (or run via npx without installing)
npm install -g @axe-core/cli browser-driver-manager
npx browser-driver-manager install chrome

# serve the site locally (either works)
npx serve site -l 8080          # or: python3 -m http.server 8080

# scan against WCAG 2.2 AA tags, fail on any violation
npx axe http://localhost:8080/ \
  --tags wcag2a,wcag2aa,wcag21a,wcag21aa,wcag22aa \
  --chromedriver-path "$(which chromedriver)" \
  --exit
```

Important caveats (from the axe CLI README and practitioner write-ups, https://github.com/dequelabs/axe-core-npm/blob/develop/packages/cli/README.md and https://www.a11yflow.dev/blog/accessibility-testing-github-actions):
- The bundled `chromedriver` must match your installed Chrome's major version (do not hard-code a version number — check your own machine). If you get "session not created: This version of ChromeDriver only supports…", install a matching `chromedriver@<major>` or point `--chromedriver-path` at your system driver.
- `--exit` fails on **any** violation including minor ones; for a threshold, drop `--exit`, save JSON with `--save results.json --dir axe-results`, and count `serious`/`critical` with `jq`.
- The WCAG 2.2 `target-size` rule has existed since **axe-core 4.5** (26 October 2022) and is **off by default**; it runs when you pass the `wcag22aa` tag, as above. Any current axe-core (4.14.x at the time of writing) works. Source: https://www.deque.com/blog/axe-core-4-5-first-wcag-2-2-support-and-more/.
- axe finds only ~20–50% of issues (Deque's own message). It does **not** judge alt-text quality, reading order, or text-spacing correctness — do those manually.

**Other command-line tools** worth running alongside axe:
- **Lighthouse** (includes axe under the hood plus contrast and performance): `npx lighthouse http://localhost:8080/ --chrome-flags="--headless --no-sandbox" --output=json --output-path=lh.json`. Lighthouse's accessibility score is a useful aggregate but less granular than axe's rule list.
- **pa11y-ci** (`npx pa11y-ci`) — an alternative that can run axe-core or HTML_CodeSniffer against a URL list; useful for JSON config and thresholds.
- **HTML validators / markup lint** (`npx html-validate index.html`, or the W3C validator) to catch structural errors that break 4.1.2 Name, Role, Value.
- For the 320 px reflow test and 200% zoom, axe cannot check them; use Chrome DevTools device emulation or a quick manual pass.

---

## 3. Performance

### Budget (mobile, 4G)

Google's Core Web Vitals "good" thresholds (https://web.dev/articles/vitals): **LCP ≤ 2.5 s**, **INP ≤ 200 ms**, **CLS ≤ 0.1**. For a single French wedding page on a mid-range Android on 4G, aim tighter than the headline numbers:

| Metric | Budget |
| --- | --- |
| Total page weight (all resources) | **≤ 500 KB**, hard ceiling ~1 MB |
| HTML | ~15–25 KB |
| CSS | ~10–15 KB |
| JS | ~5–15 KB (no framework) |
| Fonts | ~60–120 KB total (2 WOFF2 weights, latin subset) |
| Hero image (above the fold) | ≤ 150 KB AVIF |
| Other images | lazy-loaded, ≤ 100 KB each |
| Largest Contentful Paint | ≤ 2.5 s on 4G |
| Cumulative Layout Shift | ≤ 0.1 |

Breakdown rationale: on 4G (~5–10 Mbps real-world, ~50–150 ms RTT), every 100 KB ≈ 100–200 ms of transfer. Keeping the critical path (HTML + CSS + hero image + fonts) small is what makes LCP pass; everything else is lazy.

### How to reach it

**Images — AVIF first, WebP fallback, responsive `srcset`/`sizes`.**

```html
<picture>
  <source type="image/avif"
          srcset="hero-480.avif 480w, hero-800.avif 800w, hero-1200.avif 1200w, hero-1600.avif 1600w"
          sizes="100vw">
  <source type="image/webp"
          srcset="hero-480.webp 480w, hero-800.webp 800w, hero-1200.webp 1200w, hero-1600.webp 1600w"
          sizes="100vw">
  <img src="hero-1200.jpg" width="1600" height="1067"
       alt="Description significative"
       fetchpriority="high" decoding="async">
</picture>
```

- **`sizes`** tells the browser how wide the image will render; for a full-bleed hero it's `100vw`. The browser picks the smallest `srcset` candidate that satisfies it on the device's DPR.
- **`width`/`height` attributes** (in CSS pixels, the intrinsic ratio) reserve space so the image doesn't cause layout shift (CLS). Use the *intrinsic* pixel dimensions of the source image; with CSS `width:100%; height:auto;` the browser preserves the ratio.
- **`fetchpriority="high"`** on the hero image only (the LCP element); **`loading="lazy"`** + `decoding="async"` on every below-the-fold image.
- **AVIF vs WebP**: AVIF is ~20–30% smaller than WebP at equal quality but encodes slowly; WebP has universal support since ~2020. Serve AVIF to browsers that accept it (the `<picture>` source order handles this) and keep WebP as fallback; a JPEG `<img>` fallback for very old browsers.

**ImageMagick commands.** First, confirm your build can write both formats (support is compiled in, not a flag):

```bash
magick -list format | grep -iE 'AVIF|WEBP'   # want: AVIF rw+ … WEBP rw+ …
magick -version                              # look at the DELEGATES line for libheif / libwebp
```

- If `AVIF`/`WEBP` do not appear, or appear read-only, your build lacks the `libheif` (AVIF, via aom/rav1e) or `libwebp` delegate — see https://magickcmd.com/errors/imagemagick-no-encode-delegate. On Debian/Ubuntu this often means installing `libheif-dev libwebp-dev` (or `libmagickcore-6.q16-6-extra`) and, if needed, rebuilding; a quicker fallback for AVIF is the `avifenc` binary from `libavif-bin`, and for WebP the `cwebp` binary from the `webp` package.
- ImageMagick 7 renamed the command: use `magick`, not `convert`.

Generate several widths (adjust quality: AVIF's scale is more aggressive, ~55–65 ≈ WebP/JPEG 80):

```bash
# WebP at multiple widths
for w in 480 800 1200 1600; do
  magick hero.jpg -resize "${w}" -quality 78 -strip "hero-${w}.webp"
done

# AVIF at multiple widths (slower encode; -define heic:speed trades size for speed)
for w in 480 800 1200 1600; do
  magick hero.jpg -resize "${w}" -quality 58 -strip -define heic:speed=2 "hero-${w}.avif"
done
```

`-strip` removes metadata (EXIF/GPS) — for a wedding page you almost always want it, both for size and to avoid leaking location data from phone photos. Drop `-strip` only if you intentionally need ICC/EXIF.

**Fonts — self-hosted WOFF2, preloaded, `font-display`.**

- Subset to the characters you actually use (French: latin + accented `àâäçéèêëîïôöùûüÿœæ` and the names). Two weights maximum (e.g. one display serif for headings + one sans for body, each one or two weights). WOFF2 is the modern format; serve only WOFF2 (skip TTF/OTF/WOFF).
- **Subset the fonts with `pyftsubset`** (FontTools) — it also re-encodes to WOFF2 in one pass:

  ```bash
  pip install fonttools brotli
  pyftsubset "Display-Regular.ttf" \
    --unicodes="U+0000-00FF,U+0152,U+0153,U+2019,U+2013,U+2014" \
    --layout-features="kern,liga" --flavor=woff2 \
    --output-file="display.woff2"
  ```

  Repeat for each weight and check the output size (a subset latin WOFF2 usually lands in the 15–40 KB range). Keep the font licence (e.g. the SIL OFL text of a Google Fonts face) with the files.
- Declare `font-display: swap` (or `optional`) so text renders immediately in the fallback font and swaps in when the font loads — no invisible text.
- Preload the primary font so it starts fetching early:

```html
<link rel="preload" href="/fonts/display.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/body.woff2" as="font" type="font/woff2" crossorigin>
```

```css
@font-face {
  font-family: "Display";
  src: url("/fonts/display.woff2") format("woff2");
  font-display: swap;
  font-weight: 400 700;
}
```

`crossorigin` is required on font preloads even for same-origin files. `font-display: optional` is the strongest anti-CLS choice (font only swaps if it arrives within ~100 ms), at the cost of sometimes showing the fallback font — acceptable for a one-day site.

**Deferring below-the-fold images.** `loading="lazy"` on every image except the hero. Do not lazy-load the LCP image — that delays it and hurts LCP. For images that are truly decorative (engravings), lazy-loading + `alt=""` is fine.

**Other cheap wins:** inline the critical CSS (or keep the one stylesheet small and non-blocking is enough at this size); keep JS at the end of `<body>` with `defer`; enable gzip/brotli at the CDN — in CloudFront this is **not** a global default, it comes from the cache policy: the managed `CachingOptimized` policy has compression enabled, otherwise enable "Compress objects automatically" in the distribution's cache behaviour (https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-policy-compressed-objects); no analytics, no third-party scripts, no font CDN.

---

## 4. Features in vanilla JavaScript

All four features are `prefers-reduced-motion` aware where relevant and need no libraries.

### 4a. Countdown to a fixed instant, DST-correct

The trick is to store the target as a **fixed UTC instant** (a number of milliseconds since the Unix epoch), not as a wall-clock string. `Date.UTC(2027, 6, 17, 13, 0, 0)` is the same physical moment for everyone, so daylight saving time cannot break the arithmetic. In July, Europe/Paris is UTC+2 (CEST), so `13:00 UTC` = `15:00` in Talcy — the ceremony at the Mairie de Talcy. (Europe/Paris DST in 2027: starts Sunday 28 March, ends Sunday 31 October — both safely outside 17 July.)

```html
<p id="compte-a-rebours" role="timer" aria-live="off"></p>
```

```js
// Fixed UTC instant — ceremony at the Mairie de Talcy,
// 17 July 2027, 15:00 Europe/Paris = 13:00 UTC (CEST, UTC+2 in July).
// (Adjust the hour once the couple confirms the ceremony time.)
const TARGET = Date.UTC(2027, 6, 17, 13, 0, 0); // month is 0-based: 6 = July

const el = document.getElementById("compte-a-rebours");

function render() {
  const diff = TARGET - Date.now();
  if (diff <= 0) { el.textContent = "C'est le grand jour !"; return; }
  const d = Math.floor(diff / 86_400_000);
  const h = Math.floor(diff / 3_600_000) % 24;
  const m = Math.floor(diff / 60_000) % 60;
  const s = Math.floor(diff / 1_000) % 60;
  el.textContent = `${d} jours ${h} h ${m} min ${s} s`;
}

render();
setInterval(render, 1000);
```

Notes:
- Because `TARGET` is an absolute instant, the interval simply re-diffs against `Date.now()` — no timezone math, correct across DST for every guest worldwide.
- The `zonedTimeToUtc()` helper in §4b derives the same instant from the local string `"2027-07-17T15:00"` (both were checked in Node: `Date.UTC(2027,6,17,13,0,0)` === `zonedTimeToUtc("2027-07-17T15:00","Europe/Paris")`). Keep **one** of the two as the source of truth, not both.
- To display the wall-clock time *in Talcy* elsewhere on the page (e.g. "15 h 00"), format with `Intl.DateTimeFormat`:

```js
new Intl.DateTimeFormat("fr-FR", {
  timeZone: "Europe/Paris", hour: "2-digit", minute: "2-digit",
}).format(TARGET); // → "15:00" in July
```

- For screen readers, `aria-live="off"` (or `polite` throttled) avoids announcing every second. The visible text is self-explanatory.

### 4b. Add to calendar (Google link + `.ics` file)

Two deliverables: a Google Calendar URL and a downloadable `.ics`. Both must express the correct time zone. **In July, Europe/Paris is UTC+2**, so 15:00 local = 13:00 UTC.

**One event definition, two outputs.** Keep the start **and the end** in a single object and derive both links from it — otherwise the Google link and the `.ics` drift apart (a real bug: one ended at 23:59, the other at 22:00, so guests got two different event durations). The end time below (`23:59`, "until the end of the day") is a placeholder: change it in **one** place.

```js
// The wedding event — single source of truth for the countdown, the Google
// Calendar link and the .ics file. Times are LOCAL wall-clock in Europe/Paris.
// The ceremony is at the Mairie de Talcy and starts at 15:00 (couple's placeholder).
const EVENT = {
  title: "Mariage de Clémentine & Louis",
  startLocal: "2027-07-17T15:00",
  endLocal: "2027-07-17T23:59",
  location: "Mairie de Talcy, 4 place Cassandre-Salviati, 41370 Talcy, France",
  details: "Cérémonie à la Mairie de Talcy.\nAccès : voir la section « Lieu et accès ».",
  tz: "Europe/Paris",
};
```

**Local wall-clock → UTC instant.** Never hard-code the `+02:00` offset: it changes with DST. Ask `Intl` for the offset of the zone at that instant (no library needed):

```js
// Offset of `timeZone` (in ms) at a given instant.
function tzOffsetMs(date, timeZone) {
  const dtf = new Intl.DateTimeFormat("en-CA", {
    timeZone, hourCycle: "h23",
    year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", second: "2-digit",
  });
  const p = Object.fromEntries(dtf.formatToParts(date).map((x) => [x.type, x.value]));
  const asUTC = Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour, +p.minute, +p.second);
  return asUTC - date.getTime();
}

// "2027-07-17T15:00" in Europe/Paris -> 2027-07-17T13:00:00Z (CEST, UTC+2)
// "2027-01-17T15:00" in Europe/Paris -> 2027-01-17T14:00:00Z (CET, UTC+1)
function zonedTimeToUtc(localIso, timeZone) {
  const m = /^(\d{4})-(\d{2})-(\d{2})[T ](\d{2}):(\d{2})(?::(\d{2}))?$/.exec(localIso);
  if (!m) throw new Error(`Bad local time: ${localIso}`);
  const [, y, mo, d, hh, mm, ss = "00"] = m;
  const guess = Date.UTC(+y, +mo - 1, +d, +hh, +mm, +ss);
  const off = tzOffsetMs(new Date(guess), timeZone);
  const ts = guess - off;
  const off2 = tzOffsetMs(new Date(ts), timeZone); // DST boundary: re-check
  return off2 === off ? ts : guess - off2;
}
```

**Google Calendar link.** Recommended form: **local time + explicit `ctz`** (this labels the event with the right zone for the guest). Only `action=TEMPLATE`, `text`, and `dates` are required; `ctz`, `details`, `location` are optional. Sources: https://www.maxkohler.com/posts/calendar-links and https://makecalendarlink.com/how-to/google-calendar.

```
https://calendar.google.com/calendar/render
  ?action=TEMPLATE
  &text=Mariage%20de%20Cl%C3%A9mentine%20%26%20Louis
  &dates=20270717T150000/20270717T235900
  &ctz=Europe/Paris
  &location=Mairie%20de%20Talcy%2C%204%20place%20Cassandre-Salviati%2C%2041370%20Talcy%2C%20France
  &details=…
```

The common pitfall: combining a UTC timestamp (with trailing `Z`) **and** `ctz`. Use one or the other — either `dates=…/…&ctz=Europe/Paris` with local times (recommended) or `dates=20270717T130000Z/20270717T215900Z` with no `ctz` (correct instant, but the composer shows UTC). Build it with `URLSearchParams` so values are encoded. The `stamp()` helper must **not** blindly append `"00"`: `"2027-07-17T15:00:30"` would become the invalid `20270717T15003000`. Parse the fields instead, and keep the seconds if there are any:

```js
// "2027-07-17T15:00" -> "20270717T150000"; "…T15:00:30" -> "20270717T150030"
function gcalStamp(iso) {
  const m = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})(?::(\d{2}))?$/.exec(iso);
  if (!m) throw new Error(`Bad local time: ${iso}`);
  const [, y, mo, d, hh, mm, ss = "00"] = m;
  return `${y}${mo}${d}T${hh}${mm}${ss}`;
}

function gcalLink({ title, startLocal, endLocal, location, details, tz = "Europe/Paris" }) {
  const p = new URLSearchParams({
    action: "TEMPLATE",
    text: title,
    dates: `${gcalStamp(startLocal)}/${gcalStamp(endLocal)}`,
    ctz: tz,
  });
  if (location) p.set("location", location);
  if (details) p.set("details", details);
  return `https://calendar.google.com/calendar/render?${p}`;
}
```

Output of `gcalLink(EVENT)` (built and checked in Node):

```
https://calendar.google.com/calendar/render?action=TEMPLATE&text=Mariage+de+Cl%C3%A9mentine+%26+Louis&dates=20270717T150000%2F20270717T235900&ctz=Europe%2FParis&location=Mairie+de+Talcy%2C+4+place+Cassandre-Salviati%2C+41370+Talcy%2C+France&details=C%C3%A9r%C3%A9monie+%C3%A0+la+Mairie+de+Talcy.%0AAcc%C3%A8s+%3A+voir+la+section+%C2%AB+Lieu+et+acc%C3%A8s+%C2%BB.
```

(`URLSearchParams` encodes spaces as `+`, `&` as `%26` and the `/` inside `dates` as `%2F`; Google Calendar accepts this form.)

**`.ics` file generated in the browser.** Use UTC instants (`…Z`) in the file so it is unambiguous and every calendar shows the guest's local time. `UID`, `DTSTAMP`, `PRODID` are required by RFC 5545; use CRLF line endings; serve the blob as `text/calendar`. Source: https://rfc-editor.org/rfc/rfc5545 and https://urre.me/writing/drafts/add-to-calendar-react.

Two RFC details are easy to get wrong and both were wrong in the first version of this snippet:

- **Text values must be escaped** (RFC 5545 §3.3.11): `\` → `\\`, `;` → `\;`, `,` → `\,`, newline → `\n`. Without it, `LOCATION:Mairie de Talcy, 4 place …` is invalid and strict parsers reject or mangle the event.
- **Lines are folded at 75 octets** (RFC 5545 §3.1); continuation lines start with a single space. Most parsers tolerate long lines, but folding is cheap and correct.

```js
// RFC 5545 §3.3.11 TEXT values.
const esc = (t) => String(t)
  .replace(/\\/g, "\\\\")
  .replace(/;/g, "\\;")
  .replace(/,/g, "\\,")
  .replace(/\r?\n/g, "\\n");

const fmtUtc = (ms) => new Date(ms).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");

// RFC 5545 §3.1: fold at 75 octets, continuation lines start with a space.
function foldLine(line) {
  const bytes = new TextEncoder().encode(line);
  if (bytes.length <= 75) return line;
  const out = [];
  let start = 0;
  let limit = 75;
  while (start < bytes.length) {
    let end = Math.min(start + limit, bytes.length);
    while (end > start && end < bytes.length && (bytes[end] & 0xc0) === 0x80) end--; // don't split a UTF-8 char
    out.push(new TextDecoder().decode(bytes.subarray(start, end)));
    start = end;
    limit = 74; // continuation lines spend one octet on the leading space
  }
  return out.join("\r\n ");
}

function buildIcs({ title, location, description, startUtc, endUtc, uid, dtstamp }) {
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//ClementineLouis//Mariage//FR",
    "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    `UID:${uid}`,                    // stable, unique
    `DTSTAMP:${fmtUtc(dtstamp)}`,
    `DTSTART:${fmtUtc(startUtc)}`,  // 20270717T130000Z
    `DTEND:${fmtUtc(endUtc)}`,      // 20270717T215900Z
    `SUMMARY:${esc(title)}`,
    `LOCATION:${esc(location)}`,
    `DESCRIPTION:${esc(description)}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ];
  return lines.map(foldLine).join("\r\n") + "\r\n";
}

function downloadIcs(event) {
  const blob = new Blob([buildIcs({
    title: event.title,
    location: event.location,
    description: event.details,
    startUtc: zonedTimeToUtc(event.startLocal, event.tz),
    endUtc: zonedTimeToUtc(event.endLocal, event.tz),
    uid: "20270717-mariage-clementine-louis@example.com",
    dtstamp: Date.now(),
  })], { type: "text/calendar" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "mariage-clementine-louis.ics";
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

// Usage — the same start AND end as the Google link above (23:59 Paris = 21:59Z).
downloadIcs(EVENT);
```

The generated file (checked in Node; CRLF line endings, `LOCATION` and `DESCRIPTION` folded at 75 octets — the continuation lines start with a single space):

```
BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//ClementineLouis//Mariage//FR
CALSCALE:GREGORIAN
BEGIN:VEVENT
UID:20270717-mariage-clementine-louis@example.com
DTSTAMP:20261216T120000Z
DTSTART:20270717T130000Z
DTEND:20270717T215900Z
SUMMARY:Mariage de Clémentine & Louis
LOCATION:Mairie de Talcy\, 4 place Cassandre-Salviati\, 41370 Talcy\, Franc
 e
DESCRIPTION:Cérémonie à la Mairie de Talcy.\nAccès : voir la section «
  Lieu et accès ».
END:VEVENT
END:VCALENDAR
```

Checks run in Node against this snippet: `DTSTART` = `20270717T130000Z` and `DTEND` = `20270717T215900Z` (the same 15:00–23:59 Paris window as the Google link, since `23:59` Paris = `21:59Z`), no line longer than 75 octets, every LF preceded by a CR, and un-escaping the TEXT values returns the original strings.

**Buttons:** render two links/buttons — "Ajouter à Google Agenda" (the URL) and "Ajouter au calendrier (.ics)" (the download). Both are plain `<a>`/`<button>` targets ≥ 24 px. Wire them to the same `EVENT` object:

```html
<a id="lien-google-agenda" class="button" href="#">Ajouter à Google Agenda</a>
<button type="button" id="bouton-ics" class="button">Ajouter au calendrier (.ics)</button>
```

```js
document.getElementById("lien-google-agenda").href = gcalLink(EVENT);
document.getElementById("bouton-ics").addEventListener("click", () => downloadIcs(EVENT));
```

### 4c. Map: Google Maps vs OpenStreetMap, CNIL/GDPR, and the facade

**The privacy question (this is the crux).** Under the ePrivacy Directive (transposed in France as Article 82 of the *Loi Informatique et Libertés*) and the GDPR, an embedded Google Maps iframe that loads on page load (1) transmits the visitor's IP address to Google (personal data — needs a legal basis under Art. 6 GDPR) and (2) sets/reads cookies such as `NID` (storage — needs prior consent under Art. 5(3) ePrivacy, unless strictly necessary). The CNIL has answered this explicitly: a third-party video/carte that drops trackers requires prior consent from the visitor. Sources: https://www.cnil.fr/fr/cookies-et-autres-traceurs/que-dit-la-loi and https://www.latrace.com/guides/google-maps-rgpd (which cites the CNIL FAQ). The CJEU *Planet49* ruling (C-673/17) underpins the "active consent" requirement.

Practical consequences:
- `loading="lazy"` on the iframe is **not** consent — it only defers the load until scroll, and then the map loads regardless. (https://www.flowconsent.com/en/blog/google-maps-gdpr-embed-map-consent)
- A cookie banner alone is **not** enough if the iframe already fired on load.
- **OpenStreetMap is not automatically "safe".** An OSM iframe (`https://www.openstreetmap.org/export/embed.html?...`) or Leaflet pulling tiles from `tile.openstreetmap.org` does **not** set tracking cookies, but the visitor's browser still connects to OSMF servers (and its CDN, Fastly — a US company) and sends the IP address, so a legal basis is still needed and the CNIL-style "two-click" facade is still the clean answer. Attribution "© OpenStreetMap contributors" is a licence obligation (ODbL), not optional. Sources: https://documentation.consenter.eu/tools-configuration/openstreetmap and https://dev-nj.com/en/column/google-maps-embed-gdpr-alternatives-openstreetmap.

**Recommendation for this page:** use the **"click to load" facade** regardless of which map you choose, and always print the address as plain text next to it. The facade: a styled placeholder (a static screenshot/preview image hosted on *your own* S3, or just a coloured box with the address) plus a button that injects the real iframe only after the click. The click is the consent moment, and the button text must say what will load.

**HTML:**

```html
<div class="map-facade"
     data-src="https://www.google.com/maps?q=Mairie+de+Talcy,+4+place+Cassandre-Salviati,+41370+Talcy,+France&amp;output=embed">
  <img src="/img/carte-talcy.webp" width="800" height="450"
       alt="Carte de la zone de Talcy (aperçu statique)">
  <p class="map-facade__note">
    Mairie de Talcy, 4 place Cassandre-Salviati, 41370 Talcy.<br>
    Cette carte est fournie par Google. En l'affichant, vous transmettez
    votre adresse IP à Google, qui peut déposer des cookies.
    <a href="https://policies.google.com/privacy?hl=fr">Politique de confidentialité de Google</a>.
  </p>
  <button type="button" class="map-facade__load">Afficher la carte</button>
</div>
```

The `&` in the `data-src` attribute is written `&amp;` so the markup is valid HTML (browsers decode it back to `&`); the address is the Mairie de Talcy, 4 place Cassandre-Salviati, 41370 Talcy.

**JS:**

```js
document.querySelectorAll(".map-facade").forEach((facade) => {
  facade.querySelector(".map-facade__load").addEventListener("click", () => {
    const iframe = document.createElement("iframe");
    iframe.src = facade.dataset.src;
    iframe.title = "Carte d'accès à la Mairie de Talcy";
    iframe.width = "800";
    iframe.height = "450";
    iframe.loading = "lazy";      // fine here: user already opted in
    iframe.style.border = "0";
    iframe.setAttribute("allowfullscreen", "");
    facade.replaceChildren(iframe);
    iframe.focus();
  });
});
```

(For OpenStreetMap, swap `data-src` for `https://www.openstreetmap.org/export/embed.html?bbox=1.4400,47.7670,1.4500,47.7730&layer=mapnik&marker=47.77005,1.44522` and adjust the text. The marker is the Mairie de Talcy as mapped in OpenStreetMap (the `townhall` building at 4 place Cassandre-Salviati, lookup via https://nominatim.openstreetmap.org/); the exact GPS point should be confirmed against the couple's own pin before going live.)

A Google Maps **iframe without an API key** — `https://www.google.com/maps?q=…&output=embed` — is free and needs no key, but this form is **not officially documented**: it works today and could stop working without notice. The `maps/embed/v1` endpoint needs a key. Keep a fallback that does not depend on the embed at all: a plain link that opens the map application, e.g. `https://www.google.com/maps/search/?api=1&query=Mairie+de+Talcy,+4+place+Cassandre-Salviati,+41370+Talcy` (or the OSM embed, or a static image + address).

Note the map facade button text does the *informing* and the click does the *consenting* — this is the pattern the CNIL accepts for third-party embeds, and it means **the page ships with zero third-party requests and zero cookies** before consent.

The page itself also needs a **short privacy notice** (a link in the footer, e.g. `/mentions-legales`): who is the data controller (the couple), that the site sets no analytics or tracking cookies of its own, that the only third party is the map provider once the visitor clicks, and a contact address. The wording is a legal step, not a technical one, but the facade note above must point at it.

### 4d. Linking to a Google Form for RSVP

URL patterns (from Google's prefill flow and multiple independent write-ups; the canonical long form link uses `/viewform`, and Google also issues short `https://forms.gle/…` links):

```
# Normal form link (canonical long URL)
https://docs.google.com/forms/d/e/<FORM_ID>/viewform

# Pre-filled link
https://docs.google.com/forms/d/e/<FORM_ID>/viewform
  ?usp=pp_url
  &entry.1234567890=Pr%C3%A9nom+Nom
  &entry.2233445566=2
```

- **Publish the form first.** Only a published form is reachable by guests: top-right **Publish** (or Share → **Copy responder link**). Until you publish, the responder link is not usable — a developer who skips this step ships a dead RSVP button. Sources: https://support.google.com/docs/answer/160000.
- Each question has an `entry.<number>` id. Get the ids via **Form editor → More menu → "Pre-fill form" → "Get link"** (the label was "Get pre-filled link" in older versions of the UI), type placeholders, then "Get link" — the generated URL contains each `entry.<id>`. You can also find `entry.` ids in the live form's page source (`name="entry.…"`). Sources: https://support.google.com/docs/answer/160000 and https://formmaker.us/zh/blog/google-forms-prefilled-link.html.
- `usp=pp_url` is just a marker; it can be omitted (`/viewform?entry.…` also works). Values must be URL-encoded (`+` or `%20` for spaces; `%26` for `&`). Checkboxes/multi-select repeat the same `entry.<id>` once per selected option; dropdown/multiple-choice values must match the option text exactly; dates use `YYYY-MM-DD`.
- Prefilled answers are **editable** by the guest — Google Forms cannot lock a field — so prefill only fields you're confident about (e.g. nothing on a wedding RSVP really needs prefilling, unless you prefill the guest's name from a personalised link).
- **Opening on phones:** the plain link works fine in mobile browsers; add `target="_blank" rel="noopener"` so guests keep the wedding page open behind the form. Do **not** use any `embed` URL — always link out to `docs.google.com`. Use a big (≥ 44 px tall) full-width button so it's easy to tap. Google Forms is responsive and mobile-friendly, so no extra work is needed beyond a normal link.

### 4e. Scroll-reveal animations with IntersectionObserver (reduced-motion aware)

```css
/* The hidden state only exists once the script has flagged that JS is running,
   so a visitor without JS (or with a JS error) still sees all the content. */
html.js .reveal { opacity: 0; transform: translateY(16px); transition: opacity .5s ease, transform .5s ease; }
html.js .reveal.is-visible { opacity: 1; transform: none; }

@media (prefers-reduced-motion: reduce) {
  html.js .reveal { opacity: 1; transform: none; transition: none; }
}
```

```js
// First statement: flag that JS is running. The CSS only hides .reveal elements
// inside `html.js`, so without JS nothing is ever hidden.
document.documentElement.classList.add("js");

const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!reduced && "IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        io.unobserve(entry.target);   // reveal once
      }
    }
  }, { threshold: 0.15, rootMargin: "0px 0px -10% 0px" });

  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
}
```

Key rules:
- **Content must be visible if JS fails or is disabled.** The hidden state is scoped to `html.js`, a class the script adds to `<html>` as its very first statement — so a no-JS visitor, or a visitor whose script fails early, sees the content normally (the default state is visible). Never write `opacity: 0` for `.reveal` outside the `html.js` scope.
- **Respect reduced motion twice**: skip the observer entirely *and* remove the transition in CSS via the media query (covers the case where a user toggles the preference mid-session).
- `io.unobserve` after revealing avoids re-triggering; reveal once, keep it subtle (≤ 0.5 s, small translate) so it feels elegant, not gimmicky.

---

## 5. Hosting on S3 (behind CloudFront, OAC)

### What changed and why (verified 16 Dec 2026)

- The classic "Static website hosting" toggle **still exists and is not formally deprecated**. AWS documentation still describes it (https://docs.aws.amazon.com/AmazonS3/latest/userguide/WebsiteHosting.html). What has changed is AWS's *guidance*: the S3 docs now open with "We recommend that you use AWS Amplify Hosting", and the website-endpoint page warns that website endpoints **do not support HTTPS** and recommends CloudFront/Amplify. The modern recommended pattern — which multiple current AWS Builder Center guides use — is a **private bucket** (Block Public Access ON) with **CloudFront Origin Access Control (OAC)** as the only reader. Sources: https://docs.aws.amazon.com/AmazonS3/latest/userguide/WebsiteEndpoints.html and https://builder.aws.com/content/3NNdajb6niX2uLsZ8wUL5xydfZ1/.
- So: treat "static website hosting" as deprecated *in practice* (public bucket, HTTP-only), and use CloudFront + OAC. This is exactly what the task prompt anticipated.
- OAC replaced the older Origin Access Identity (OAI), which AWS calls a legacy setting; OAC is the recommendation. No additional fee for OAC. (https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html)

### Exact steps (console)

1. **Create the bucket.** Any Region (choose `eu-west-3` Paris to keep data in France, or `eu-west-1` Ireland — no functional difference for this size). Leave **Block all public access ON**. Do **not** enable static website hosting.
2. **Upload files.** `index.html`, `styles.css`, `script.js`, `fonts/`, `img/`, `favicon.*`, and an `error.html` (custom 404). With OAC the bucket is private, so no public-read policy is ever set.
3. **Create an Origin Access Control.** CloudFront console → (Security →) **Origin access** → **Create control setting** → name it, Signing behavior **Sign requests (recommended)**, Origin type **S3**.
4. **Create the CloudFront distribution.** New console flow: **Create distribution → Single website or app → Origin: Amazon S3 → select the bucket**. Choose **Origin access control settings (recommended)** and select the OAC. Keep the default recommended origin settings. Under **Viewer → Viewer protocol policy** choose **Redirect HTTP to HTTPS**.
   - **Default root object**: set `index.html` as the default root object so `https://<domain>/` serves the page.
   - **Custom error response**: map 404 → `/error.html` with a 404 response code (CloudFront's own error handling replaces S3 website redirect rules).
5. **Bucket policy.** CloudFront will prompt "Copy policy" after creating the distribution; paste it into the bucket's Permissions → Bucket policy. The policy is an `s3:GetObject` allow for the `cloudfront.amazonaws.com` service principal, conditioned on your distribution's `AWS:SourceArn`. (Bucket policy example is in the AWS Builder Center guide cited above.)
6. **Custom domain + HTTPS.** Create an ACM certificate in **us-east-1 (N. Virginia)** — CloudFront requires certs for it to be in us-east-1 regardless of your bucket Region. Add the domain as a CloudFront alternate domain name (CNAME) and attach the cert. Then create a Route 53 alias (or a CNAME at your DNS provider) pointing `mariage.<domain>` at the CloudFront domain. Enable **HTTP→HTTPS redirect**. Optionally enable a CloudFront response-headers policy to add security headers (HSTS, `X-Content-Type-Options: nosniff`, `X-Frame-Options`).
7. **Deploy/update.** Upload files; when you change content, either use versioned asset filenames (recommended for images) or run a CloudFront invalidation on the changed paths. Do not give `index.html` a long `max-age` (see cache headers below).

### Correct Content-Type headers

S3 sets `Content-Type` from the file extension on upload (or you set it explicitly). Ensure these, because a wrong type breaks the page (fonts, especially, must be `font/woff2` or browsers refuse them):

| File | Content-Type |
| --- | --- |
| `.html` | `text/html; charset=utf-8` |
| `.css` | `text/css; charset=utf-8` |
| `.js` | `text/javascript` (or `application/javascript`) |
| `.woff2` | `font/woff2` |
| `.avif` | `image/avif` |
| `.webp` | `image/webp` |
| `.jpg` | `image/jpeg` |
| `.png` | `image/png` |
| `.ico` | `image/x-icon` |
| `.svg` | `image/svg+xml` |

`font/woff2`, `image/avif`, `image/webp` are IANA-registered media types. With the AWS CLI: `aws s3 cp --content-type "font/woff2" …` or `aws s3 sync --content-type`. (The CLI's `sync` infers types from extension, but confirm WOFF2/AVIF were inferred correctly — some older clients set `application/octet-stream`.)

### Cache headers

- **HTML (`index.html`, `error.html`):** `Cache-Control: no-cache` (or a short `max-age=0, must-revalidate`) so guests always get the latest page. Never long-cache HTML.
- **Hashed/immutable assets (CSS, JS, fonts, images with versioned names):** `Cache-Control: public, max-age=31536000, immutable` (one year). Use versioned filenames (e.g. `styles.a1b2c3.css`, `hero-1600.avif`) so a change is a new URL.
- Set these on the S3 object metadata, and optionally a CloudFront **cache policy** on top (CloudFront's default TTL of 24 h applies unless overridden). You can also let CloudFront's managed `CachingOptimized` policy handle it.

### Deploy commands (AWS CLI)

```bash
BUCKET=s3://<bucket-name>
DIST=<distribution-id>

# HTML: never long-cache
aws s3 cp index.html "$BUCKET/index.html" --content-type "text/html; charset=utf-8" \
  --cache-control "no-cache"
aws s3 cp error.html "$BUCKET/error.html" --content-type "text/html; charset=utf-8" \
  --cache-control "no-cache"

# Versioned assets: one year, immutable
aws s3 cp styles.css "$BUCKET/styles.css" --content-type "text/css; charset=utf-8" \
  --cache-control "public, max-age=31536000, immutable"
aws s3 cp script.js "$BUCKET/script.js" --content-type "text/javascript" \
  --cache-control "public, max-age=31536000, immutable"
aws s3 cp fonts/ "$BUCKET/fonts/" --recursive --content-type "font/woff2" \
  --cache-control "public, max-age=31536000, immutable"

# Invalidate the CDN for the changed paths (the first 1 000 paths/month are free)
aws cloudfront create-invalidation --distribution-id "$DIST" \
  --paths "/index.html","/styles.css"
```

Caveats:
- `aws s3 sync` only uploads files whose content or modification time changed; it does **not** re-apply `--cache-control` / `--content-type` to unchanged files. If you change a header only, re-`cp` the file (with `--metadata-directive REPLACE` if you also change other metadata).
- The bucket stays private (OAC), so no `--acl public` and no public-read policy are ever needed.
- CloudFront invalidations: the first **1 000 paths per month are free** (https://aws.amazon.com/cloudfront/pricing/).

### `error.html` (custom 404)

The deploy steps need this file; it is a small standalone page that reuses the same stylesheet:

```html
<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Page introuvable — Mariage de Clémentine & Louis</title>
  <link rel="stylesheet" href="/styles.css">
</head>
<body>
  <main id="contenu">
    <h1>Cette page n'existe pas (ou plus)</h1>
    <p>Le lien est peut-être erroné. Retournez à <a href="/">la page du mariage</a>.</p>
  </main>
</body>
</html>
```

CloudFront serves it with a **404 status code** (custom error response), so the address bar keeps the requested URL — it is not a redirect.

### Estimated monthly cost (very low traffic) — checked 16 Dec 2026

A wedding page might get a few hundred to a few thousand views total. With a ~5–10 MB site and, say, 1–2 GB of egress and under 1 M requests per month:

- **S3 storage:** ~10 MB at **$0.023/GB-month** → **< $0.001/month** (https://aws.amazon.com/s3/pricing/, as summarised in https://upstash.com/blog/aws-s3-pricing-explained-2026).
- **S3 requests:** negligible at **$0.0004 per 1,000 GET**.
- **CloudFront egress + requests:** **$0** — inside the always-free tier (1 TB egress + 10 M requests/month). Source: https://aws.amazon.com/cloudfront/pricing/.
- **CloudFront flat-rate plans:** the console now offers flat-rate plans (Free: **$0/month**, 100 GB transfer + 1 M requests per distribution per month; Pro $15/month, and so on). Either path is free for a page of this size — the Free plan's allowances are ~100× the expected traffic. Sources: https://aws.amazon.com/cloudfront/pricing/ and https://aws.amazon.com/cloudfront/pricing/pay-as-you-go/.
- **Route 53 hosted zone:** **$0.50/month** if you use Route 53.
- **ACM certificate:** **$0**.
- **Domain name:** ~€10–15/**year** (varies; not an AWS charge).

**Realistic total: ~$0.50–0.60/month** (essentially just Route 53), plus the domain renewal. Serving the same page from a *public* S3 website endpoint would still be near-free but loses HTTPS and leaves the bucket public — not worth it.

---

## 6. Metadata and sharing

```html
<head>
  <!-- lang="fr" is set on the <html> element, above <head> -->

  <title>Mariage de Clémentine & Louis — 17 juillet 2027, Talcy (Loir-et-Cher)</title>
  <meta name="description" content="Mariage de Clémentine et Louis, samedi 17 juillet 2027 à Talcy (Loir-et-Cher). Toutes les informations pratiques : lieu, accès, dress code, FAQ et RSVP.">

  <link rel="canonical" href="https://www.mariage-clementine-louis.fr/">

  <!-- Open Graph -->
  <meta property="og:type" content="website">
  <meta property="og:locale" content="fr_FR">
  <meta property="og:site_name" content="Mariage de Clémentine & Louis">
  <meta property="og:title" content="Mariage de Clémentine & Louis — 17 juillet 2027">
  <meta property="og:description" content="… (same as description)">
  <meta property="og:url" content="https://www.mariage-clementine-louis.fr/">
  <meta property="og:image" content="https://www.mariage-clementine-louis.fr/og-image.jpg">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">

  <!-- Twitter / X card -->
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Mariage de Clémentine & Louis — 17 juillet 2027">
  <meta name="twitter:description" content="…">
  <meta name="twitter:image" content="https://www.mariage-clementine-louis.fr/og-image.jpg">

  <!-- Favicons -->
  <link rel="icon" href="/favicon.ico" sizes="any">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="/apple-touch-icon.png"> <!-- 180×180 -->
</head>
```

Details:
- **Title/description in French**, ≤ ~60 chars title and ≤ ~160 chars description, descriptive and distinct.
- **OG image: 1200 × 630 px, JPEG or PNG, under 300 KB** (Facebook/X render `summary_large_image` at 1200×630; the 1.91:1 ratio is the standard). Use a placeholder photo or a tasteful flat illustration with the names and date. `og:image` must be an **absolute URL** (relative URLs are ignored by most scrapers). Cropping a source photo with ImageMagick: `magick hero-1600.jpg -resize 1200x630^ -gravity center -extent 1200x630 -quality 82 -strip og-image.jpg` (check the size with `ls -lh og-image.jpg`; if it is over 300 KB, lower `-quality` or use AVIF/WebP and re-encode to JPEG for compatibility).
- **`lang="fr"`** on `<html>`; `og:locale` `fr_FR` to match.
- **Canonical URL**: since there is exactly one page, point `<link rel="canonical">` at the final production URL (helps if the site is ever reached at a temporary domain, and signals the preferred URL to search engines).
- **Favicons**: an SVG icon (`<link rel="icon" href="/favicon.svg" type="image/svg+xml">`) plus a 32×32 or multi-size `.ico` for legacy, and a 180×180 `apple-touch-icon` for iOS home screen. A monogram (C&L) in sage green on warm orange works well and renders crisply as SVG.
- **JSON-LD Event markup — advisable but low value for a *private* wedding.** You *may* add an `Event` block (schema.org), but Google's Event rich results are aimed at events with public ticketing/registration (concerts, classes), and Google explicitly says it does not guarantee rich results. For a private wedding it will not produce a search "rich result" and, if you mark the page `noindex` (see below), it's moot. Source: https://developers.google.com/search/docs/appearance/structured-data/event. **Recommendation:** if you add it, keep it minimal and correct, and consider `eventAttendanceMode: https://schema.org/OfflineEventAttendanceMode` + `eventStatus: https://schema.org/EventScheduled`:

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Event",
  "name": "Mariage de Clémentine & Louis",
  "startDate": "2027-07-17T15:00:00+02:00",
  "endDate": "2027-07-17T23:59:00+02:00",
  "eventStatus": "https://schema.org/EventScheduled",
  "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
  "location": { "@type": "Place", "name": "Mairie de Talcy", "address": { "@type": "PostalAddress", "streetAddress": "4 place Cassandre-Salviati", "addressLocality": "Talcy", "postalCode": "41370", "addressCountry": "FR" } }
}
</script>
```

  Timezone note: use the `+02:00` offset (July is CEST) — if you don't include an offset, Google falls back to the location's timezone (https://nadiamohamed.me/insights/event-schema). The venue address in the JSON-LD is the Mairie de Talcy, 4 place Cassandre-Salviati, 41370 Talcy, as published by the French service-public directory (https://lannuaire.service-public.gouv.fr/centre-val-de-loire/loir-et-cher/b8f2a838-4193-4758-96c8-d31c1eb6a3cc) and by the commune's own site (https://mairietalcy.sitew.org/).
- **Privacy consideration (worth deciding):** a wedding site is often deliberately kept out of search engines. Add `<meta name="robots" content="noindex">` if the couple prefers it unlisted. This is a product decision, not a technical requirement — see "Decisions to confirm".
- **`robots.txt` / `sitemap.xml`:** if the page is indexable, ship a one-line `robots.txt` (`User-agent: *` + `Allow: /`) and a `sitemap.xml` containing the canonical URL; if the page is `noindex`, ship a `robots.txt` with `Disallow: /` and skip the sitemap. For a private wedding page the second option is simpler.

---

## 7. Place of the wedding — facts for a guest information section

Every fact below is sourced. **The venue is now confirmed by the couple: the ceremony takes place at the Mairie de Talcy, 4 place Cassandre-Salviati, 41370 Talcy, France, at 15:00** — the 15:00 time is a placeholder that the couple will finalise. The other times of the day (vin d'honneur, dinner, end of the party) are still placeholders.

**The venue — Mairie de Talcy.**

- **Address:** Mairie de Talcy, **4 place Cassandre-Salviati, 41370 Talcy**, France — published by the service-public directory (https://lannuaire.service-public.gouv.fr/centre-val-de-loire/loir-et-cher/b8f2a838-4193-4758-96c8-d31c1eb6a3cc), by the commune's own site (https://mairietalcy.sitew.org/) and by the Blois–Chambord tourist office (https://www.bloischambord.com/visites-et-activites/le-patrimoine/talcy-talcy-fr-1541482/). This is the address to use in the page, in the calendar links, in the `.ics` file and in the JSON-LD.
- **Contact:** 02 54 81 20 45 — mairie.talcy41@wanadoo.fr (same sources).
- **Opening hours (as published):** Tuesday 9h30–11h30 and 13h30–15h30; Thursday 9h30–11h30 and 13h30–15h30; Friday 9h30–11h30 and 13h30–15h30. Outside those hours the secretariat can be reached by e-mail. **Flag for the couple:** the published opening hours do not include Saturday, and the wedding date is a Saturday — a civil ceremony at the mairie on a Saturday therefore needs a specific arrangement (municipal staff present, the registre, the officiant). This is a call for the couple to make with the mairie, not a technical task, but it must be settled before the page publishes a time and a date.
- **GPS:** the mairie is mapped in OpenStreetMap as the `townhall` building at 4 place Cassandre-Salviati, ≈ **47.77005, 1.44522** (https://nominatim.openstreetmap.org/). Confirm the exact point against the couple's own pin before the map goes live.

**The commune.** Talcy is a *commune* in the department of Loir-et-Cher (41), region Centre-Val de Loire, postcode 41370. It is a small village of **279 inhabitants** (Insee population municipale 2023, via https://fr.wikipedia.org/wiki/Talcy_(Loir-et-Cher); the commune's own site rounds this to "260 habitants" — https://mairietalcy.sitew.org/). The postcode/department are confirmed by the mairie address above and by the Château de Talcy's own address "Château de Talcy, 41370 Talcy" on https://www.chateau-talcy.fr/visiter/informations-pratiques.

**Château de Talcy — a landmark nearby, not the ceremony venue.** A 16th-century manor-castle, nicknamed "le château des Muses"; the Florentine banker Bernard Salviati became its owner on 8 November 1517, and the poet Pierre de Ronsard wrote his *Amours* to Cassandre Salviati there ("Mignonne, allons voir si la rose…"); Agrippa d'Aubigné is also linked to it. Sources: https://www.bloischambord.com/en/discover-the-destination/the-loire-valley-castles/talcy-castle and https://leschateauxdelaloire.org/chateaux/chateau-de-talcy-2. It became state property in 1933 and is today managed by the Centre des Monuments Nationaux (https://www.omonchateau.com/chateaudetalcy). It sits a few hundred metres from the mairie and is open to visitors, so it is worth a mention in "Lieu et accès" as a thing to see in the village — the visiting hours and the price below are those of the monument, not of the wedding.

**Can the château be visited? Yes.** It is a "monument national" open to the public. Practical details from the official site (https://www.chateau-talcy.fr/visiter/informations-pratiques):
- **Tarif:** 7 € (full price), free for under-26 EU nationals, disabled visitors and their companion, and jobseekers.
- **Hours (as published on the site):** winter (5 Sept–30 Apr) 10h–12h30 and 14h–17h, closed Tuesdays; summer (2 May–4 Sept) 9h30–12h30 and 14h–18h; last entry 60 min before closing; closed 1 Jan, 1 May, 25 Dec.
- **Address / GPS:** Château de Talcy, 41370 Talcy; the official "S'y rendre" link uses coordinates **47.7693, 1.4444** (https://www.chateau-talcy.fr/visiter/informations-pratiques). Note that the value sits in the link target, not in the page text, and Wikipedia gives ≈ 47.7697, 1.4444 for the commune centre — the same point to within a few metres, so the discrepancy is not material, but the mairie pin (47.77005, 1.44522) is the one to use for the wedding.
- **Access by car (official directions):** from Orléans — A10, exit 16 Mer/Chambord, then D15 to Talcy; from Blois — N152 to Mer, then D15 to Talcy. The mairie is in the village centre (*Le Bourg*), at place Cassandre-Salviati, a few hundred metres from the château.
- **By train:** the official page says "Gare de Mer". Mer station is on the Paris-Austerlitz–Bordeaux line, served by TER Centre-Val de Loire and Interloire (https://fr.wikipedia.org/wiki/Gare_de_Mer). It is ~10–20 km from Talcy (the exact door-to-door distance from Mer station to the mairie is **UNVERIFIED**; the château's directions list Mer as the rail gateway, but no official page states a precise km figure).

**Nearest towns and train stations.**
- **Blois** — the principal nearby town; the Blois–Chambord tourist office states Talcy is "25 km from Blois" (https://www.bloischambord.com/en/discover-the-destination/the-loire-valley-castles/talcy-castle), while Wikipedia gives 22 km in a straight line — quote "about 22–25 km depending on the source" rather than a single figure. Blois–Chambord station is the main TER/Intercités stop on the Paris–Tours corridor.
- **Mer** — nearest rail station (TER), ~18 km from Blois by rail, served a handful of times per weekday (Kombo schedule data, checked Dec 2026: https://www.kombo.co/fr/train-Mer-Loir-Et-Cher-Blois). Train frequency is sparse — check SNCF Connect for the actual day; guests arriving by train will largely come via **Blois** or **Vendôme**.
- **Vendôme** — the nearest **TGV** station is **Vendôme–Villiers-sur-Loir**, on the TGV Atlantique line, ~1 h from Paris-Montparnasse without change (https://www.val-de-loire-41.travel/venir-en-loir-et-cher).
- **Tours** — the larger city further west on the Loire; the TER Tours–Orléans line serves Blois and Mer (https://www.val-de-loire-41.travel/venir-en-loir-et-cher). Distance Tours↔Talcy not stated by an official source I found; **UNVERIFIED** as a number (commonly ~55–60 km).

**How guests typically get there.** By car (the village is rural; the official directions are road-based, A10/N152/D15 to Talcy), or by train to **Blois / Vendôme TGV / Mer**, then car/taxi for the last stretch. There is no direct bus to Talcy (the train aggregator pages I checked show no bus service on the relevant routes). **Last mile without a car: UNVERIFIED** — I found no documented taxi or shuttle service for Talcy; if the couple is not organising a shuttle, guests without a car have to book a taxi themselves (Mer is the closest station with one), so ask the couple before the page says anything about taxis. Recommend in the "Lieu et accès" section: (1) road directions, (2) nearest stations, (3) a note that the last kilometres require a car or a taxi, and (4) a map (facade, per §4c).

---

## 8. Image sources (public-domain / free-licence)

Suitable for a French summer wedding: botanical engravings, old Loire-valley plates, textures, modern free photography.

### Botanical engravings and old natural-history plates

| Source | URL | Licence | Attribution required? | How to attribute |
| --- | --- | --- | --- | --- |
| **Biodiversity Heritage Library (BHL)** | https://www.biodiversitylibrary.org | Public domain for works published before **1931** (BHL's rule: current year − 95, US law); some items CC BY-NC-SA 4.0. Check the "Copyright & Usage" field on each item. | No for public-domain items; **yes** (and NC/SA) for in-copyright items | "Image from the Biodiversity Heritage Library. Contributed by [Holding Institution]. | www.biodiversitylibrary.org" (BHL's preferred form); "Image courtesy of the Biodiversity Heritage Library" is the form BHL uses for CC BY-NC-SA material |
| **Rawpixel (curated public-domain scans)** | https://www.rawpixel.com/category/53/public-domain | Public-domain/CC0 for its "public domain" collections | No (verify per image) | Credit "Rawpixel" / the underlying collection if asked |
| **Wikimedia Commons** | https://commons.wikimedia.org | Varies per file — many botanical scans are PD/CC0; check the file page | Depends on file | Copy the "Attribution" line shown on each file page |

BHL is the richest single source for 18th/19th-century botanical engravings (e.g. the "Coloured engravings of heaths" and "Illustrations of Himalayan plants" titles are explicitly marked public domain). BHL itself holds **no copyright** and states that public-domain originals stay public domain in digital form. Sources: https://about.biodiversitylibrary.org/help/copyright-and-reuse and https://about.biodiversitylibrary.org/ufaqs/can-i-reuse-publish-something-i-find-in-the-bhl/. Note that the help page states the rule as "Public Domain = Current Year − 95" (i.e. before 1931 in 2026) while the item-description table still shows the older "published before 1924" wording — trust the 95-year rule. **Caution:** items marked "In copyright. Digitized with permission" are CC BY-NC-SA — **non-commercial only**, so avoid those for anything that will be broadly shared/printed.

### Old illustrated plates of the Loire valley

Search **Gallica** (Bibliothèque nationale de France) — https://gallica.bnf.fr — the canonical source for French public-domain engravings and illustrated books; filter by "domaine public" and use the download links. Also the **New York Public Library Digital Collections** (https://digitalcollections.nypl.org) and **British Library Flickr Commons** (https://www.flickr.com/photos/britishlibrary) for 19th-century travel/landscape plates. Exact per-plate licences vary (PD vs CC), so verify each file's rights statement before use. (General guidance; specific "Loire valley" plate URLs **UNVERIFIED** — search rather than link.)

### Textures

| Source | URL | Licence | Attribution |
| --- | --- | --- | --- |
| **Transparent Textures** | https://www.transparenttextures.com | CC BY 3.0 | Yes — credit the texture author |
| **Subtle Patterns** | https://subtlepatterns.com (via Toptal) | CC BY-SA 3.0 for many | Yes (check each) |
| **Textures.com / CGTextures** | https://www.textures.com | Free tier, personal use | Check terms |

For a wedding page, a subtle paper or linen texture in sage/orange can be generated in CSS or from one of the above. Attribution for CC textures goes in the footer or a small "Crédits" line. **Record the author's name and the licence when you download a texture** — several Transparent Textures attribution links have gone dead (reported by the site's creator), so do not rely on the site's own attribution links at credit-writing time; note the author in your credits file the day you download.

### Modern free photography

| Source | URL | Licence | Attribution required? |
| --- | --- | --- | --- |
| **Unsplash** | https://unsplash.com | Unsplash License — free, commercial + personal, no permission needed | **No** (appreciated, not required) |
| **Pexels** | https://www.pexels.com | Pexels License — free, commercial + personal | **No** (appreciated) |
| **Pixabay** | https://pixabay.com | Pixabay Content License | **No** (appreciated) |

Sources: https://unsplash.com/license, https://www.pexels.com/license/, https://pixabay.com/service/license-summary/. Attribution format when you choose to credit: *"Photo by [Name] on [Unsplash/Pexels]"* with a link. Key restrictions to remember: don't sell the *unaltered* photo as a product, don't use identifiable people in a defamatory way or imply endorsement, and (Pexels) don't use the photo as your trademark. All three grant commercial use and modification with no required credit.

### Search terms

- Loire valley / châteaux: `château Loire gravure`, `Val de Loire estampe`, `Loir-et-Cher ancien`, `Blois gravure 19e siècle`, `Loire river engraving 19th century`, `Touraine illustrated plate`, `Beauce vintage illustration`.
- Botanical: `botanical engraving public domain`, `fleurs gravure botanique`, `planche botanique 18e siècle`, `rose engraving`, `herbier illustration`, `botanical plate BHL`.
- Textures: `paper texture CC0`, `linen texture seamless`, `vintage paper overlay`.
- On Gallica: `estampe`, `gravure`, `planche`, then filter "domaine public".

---

## 9. Definition of done — acceptance checklist

Everything below must pass before the page is announced. It is a checklist, not a new topic: each line points back to a section of this playbook.

- [ ] **Content:** venue = Mairie de Talcy, 4 place Cassandre-Salviati, 41370 Talcy; ceremony 15:00 (final time confirmed); all French copy written; every external link opens in the right place.
- [ ] **Semantics:** one `<h1>`, no skipped heading levels, one `<main id="contenu">`, skip link as the first focusable element, `lang="fr"` (§1).
- [ ] **Accessibility:** `npx axe http://localhost:8080/ --tags wcag2a,wcag2aa,wcag21a,wcag21aa,wcag22aa --exit` reports **zero violations**; `target-size` included; keyboard walkthrough of nav, FAQ, map facade, calendar buttons, RSVP link (§2).
- [ ] **Reflow / zoom:** no horizontal scrolling at **320 px** and at **400 % zoom** on a 1280 px screen; nothing clipped at 200 % text zoom (§2).
- [ ] **Performance:** Lighthouse mobile — LCP ≤ 2.5 s, CLS ≤ 0.1, INP ≤ 200 ms; total transfer ≤ 500 KB on 4G; hero image AVIF with a WebP/JPEG fallback (§3).
- [ ] **JavaScript:** countdown, Google Calendar link and `.ics` all show the **same** start and end times; the `.ics` opens in two different calendar apps; no console errors; page still readable with JavaScript disabled (§4).
- [ ] **Privacy:** the map loads **only** after an explicit click; the privacy notice is reachable from the footer; a network check on first load shows no third-party requests (§4c).
- [ ] **SEO / sharing:** `og:image` renders at 1200 × 630 in a sharing debugger; canonical URL and JSON-LD validate; `robots.txt` matches the indexing decision (§6).
- [ ] **Deploy:** `aws s3 sync` run with the right `--content-type` and `--cache-control`; CloudFront invalidation issued; `https://<domain>/` returns the page over HTTPS and a broken URL returns the styled 404 with a 404 status (§5).
- [ ] **Link check:** every internal anchor resolves to an existing `id`; the Google Form is **published** and its responder link opens the form (§4d).

---

## Decisions to confirm with the couple

1. **Venue — done; ceremony time — still to confirm.** The venue is the Mairie de Talcy, 4 place Cassandre-Salviati, 41370 Talcy (used throughout this document). The 15:00 ceremony time is a placeholder: confirm it, plus the times for vin d'honneur, dinner and the end of the day, and update the single `EVENT` object in §4b (which feeds the countdown, the Google Calendar link, the `.ics` file and the JSON-LD). Also confirm the Saturday arrangement with the mairie (§7).
2. **Privacy / indexing.** Should the page be public and indexable, or unlisted (`<meta name="robots" content="noindex">`)? A private wedding page is often kept out of search engines. This also decides whether the JSON-LD Event block and OG tags are even worth adding.
3. **Map provider.** Google Maps (needs the click-to-load facade + a note about IP/cookies) vs OpenStreetMap (no tracking cookies, still sends the IP, requires "© OpenStreetMap contributors" attribution) vs a static image + a link to open a map app (zero third-party requests — the most privacy-friendly).
4. **Domain and platform.** Confirm the custom domain name, and whether they want the AWS (S3+CloudFront) approach in this playbook or a simpler alternative (Cloudflare Pages, Netlify, GitHub Pages) — see note below.
5. **Fonts.** Which typefaces (a serif display + a sans body, one or two weights each) so the WOFF2 files can be licensed/subset accordingly.
6. **Photos.** Placeholders vs the couple's real photos; confirm the hero image treatment (photo vs illustration) and who provides the eventual images (affects §8 sourcing and licensing).
7. **RSVP form fields.** What the Google Form will ask (names, number of guests, dietary needs, children, shuttle?) so the button copy and any prefill URL can be prepared once the form exists.
8. **Transport for guests without a car.** No taxi or shuttle service is documented for Talcy (§7) — if the couple organises one, it needs a section of its own on the page.

---

## Sources

**S3 / CloudFront / pricing**
- https://docs.aws.amazon.com/AmazonS3/latest/userguide/WebsiteHosting.html
- https://docs.aws.amazon.com/AmazonS3/latest/userguide/WebsiteEndpoints.html
- https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html
- https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/GettingStarted.SimpleDistribution.html
- https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-policy-compressed-objects (compression depends on the cache policy)
- https://repost.aws/knowledge-center/cloudfront-serve-static-website
- https://builder.aws.com/content/3NNdajb6niX2uLsZ8wUL5xydfZ1/ (private bucket + OAC, Dec 2026)
- https://builder.aws.com/content/3JmHjBNX4FSOtfZGRHXrITuI7er/ (CloudFront + OAC + WAF, Sep 2026)
- https://aws.amazon.com/cloudfront/pricing/ (flat-rate plans: Free $0/month)
- https://aws.amazon.com/cloudfront/pricing/pay-as-you-go/ (always-free tier: 1 TB + 10 M requests; 1 000 free invalidation paths)
- https://aws.amazon.com/s3/pricing/
- https://upstash.com/blog/aws-s3-pricing-explained-2026 (S3 $0.023/GB-mo etc., 2026)

**Accessibility**
- https://www.w3.org/TR/WCAG22/ (WCAG 2.2 REC; current version 12 Dec 2024 — https://www.w3.org/TR/2024/REC-WCAG22-20241212/)
- https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum (2.5.8)
- https://www.w3.org/WAI/WCAG22/quickref/ (2.5.8 techniques C42)
- https://github.com/dequelabs/axe-core-npm/blob/develop/packages/cli/README.md (axe CLI usage)
- https://www.a11yflow.dev/blog/accessibility-testing-github-actions (axe CLI `--tags wcag22aa`, chromedriver matching)
- https://intopia.github.io/exercise/axe-core-from-the-command-line.html (axe CLI walkthrough)
- https://www.deque.com/blog/axe-core-4-5-first-wcag-2-2-support-and-more/ (`target-size` rule added in axe-core 4.5, off by default)

**Performance**
- https://web.dev/articles/vitals (LCP / CLS / INP thresholds)
- https://imagemagick.org/formats (AVIF/WebP format list; `magick identify -list format`)
- https://magickcmd.com/errors/imagemagick-no-encode-delegate (delegate check + install)
- https://havecamerawilltravel.com/workflow/imagemagick-convert-avif-webp/ (AVIF quality scale ≈55–65, `-define heic:speed`)

**Calendar / countdown / forms**
- https://www.maxkohler.com/posts/calendar-links (Google Calendar URL params, ctz pitfalls)
- https://makecalendarlink.com/how-to/google-calendar (local+ctz vs UTC-only)
- https://rfc-editor.org/rfc/rfc5545 (iCalendar spec)
- https://urre.me/writing/drafts/add-to-calendar-react (Blob .ics in browser)
- https://support.google.com/docs/answer/160000 (Google Forms prefill)
- https://formmaker.us/zh/blog/google-forms-prefilled-link.html (prefill URL structure)

**Map / privacy (CNIL, GDPR)**
- https://www.cnil.fr/fr/cookies-et-autres-traceurs/que-dit-la-loi
- https://www.latrace.com/guides/google-maps-rgpd (CNIL FAQ on third-party embeds + facade HTML/JS)
- https://www.flowconsent.com/en/blog/google-maps-gdpr-embed-map-consent (loading=lazy ≠ consent)
- https://documentation.consenter.eu/tools-configuration/openstreetmap (OSM: no tracking cookies, IP to OSMF/Fastly)
- https://dev-nj.com/en/column/google-maps-embed-gdpr-alternatives-openstreetmap (three-map-methods comparison)
- https://wiki.openstreetmap.org/wiki/Using_OpenStreetMap

**Structured data**
- https://developers.google.com/search/docs/appearance/structured-data/event
- https://schema.org/Event
- https://nadiamohamed.me/insights/event-schema (timezone offset fallback)

**Talcy**
- https://lannuaire.service-public.gouv.fr/centre-val-de-loire/loir-et-cher/b8f2a838-4193-4758-96c8-d31c1eb6a3cc (official directory entry: Mairie de Talcy, 4 place Cassandre-Salviati)
- https://mairietalcy.sitew.org/ (commune's own site: address, phone, e-mail, opening hours)
- https://www.bloischambord.com/visites-et-activites/le-patrimoine/talcy-talcy-fr-1541482/ (tourist office: mairie address)
- https://nominatim.openstreetmap.org/ (OpenStreetMap geocoding — mairie `townhall` at ≈47.77005, 1.44522)
- https://fr.wikipedia.org/wiki/Talcy_(Loir-et-Cher) (commune, postcode 41370, population 279 — Insee 2023)
- https://www.chateau-talcy.fr/ (official monument site)
- https://www.chateau-talcy.fr/visiter/informations-pratiques (hours, prices, access, GPS 47.7693/1.4444)
- https://www.bloischambord.com/en/discover-the-destination/the-loire-valley-castles/talcy-castle (25 km from Blois; Salviati 1517; Ronsard)
- https://leschateauxdelaloire.org/chateaux/chateau-de-talcy-2
- https://www.omonchateau.com/chateaudetalcy (state property 1933, CMN management)
- https://fr.wikipedia.org/wiki/Gare_de_Mer (Mer station, Paris–Bordeaux line, TER + Interloire)
- https://www.val-de-loire-41.travel/venir-en-loir-et-cher (Vendôme TGV, TER Tours–Orléans serves Blois/Mer)
- https://www.kombo.co/fr/train-Mer-Loir-Et-Cher-Blois (Mer–Blois schedule/fare, Dec 2026)

**Image sources**
- https://about.biodiversitylibrary.org/help/copyright-and-reuse
- https://about.biodiversitylibrary.org/ufaqs/can-i-reuse-publish-something-i-find-in-the-bhl/
- https://unsplash.com/license
- https://www.pexels.com/license/
- https://pixabay.com/service/license-summary/
- https://gallica.bnf.fr
- https://digitalcollections.nypl.org
- https://www.transparenttextures.com
- https://www.rawpixel.com/category/53/public-domain

---

### Unverifiable / flagged items

- **"Static website hosting is being deprecated"**: I found **no formal deprecation notice** for the S3 static-website-hosting toggle itself — it still works and is documented. AWS *guidance* has clearly moved to CloudFront OAC (private bucket) or Amplify Hosting, and website endpoints are HTTP-only. I treated it as "deprecated in practice" but a developer should know it is not formally retired. (S3 Object Lambda, a different service, *was* closed to new customers on 7 Nov 2025 — https://docs.aws.amazon.com/AmazonS3/latest/dev/amazons3-ol-change.html.)
- **Talcy population (279)** — Insee population municipale 2023 via Wikipedia; the commune's own site rounds it to "260 habitants". Treat any figure as approximate.
- **Mairie opening hours / Saturday ceremony** — the published hours (Tue, Thu, Fri) do not include Saturday; a Saturday civil ceremony needs an arrangement with the mairie. **To confirm with the couple.**
- **Mairie GPS point** — taken from OpenStreetMap (`townhall` building at 4 place Cassandre-Salviati); confirm the exact pin with the couple.
- **Mer-station-to-mairie distance** and **Tours↔Talcy distance** — not stated by an official source I found; **UNVERIFIED** numbers.
- **Last-mile transport (taxi/shuttle)** — no taxi or shuttle service documented for Talcy; **UNVERIFIED**. Ask the couple.
- **Train frequency** on the day of the wedding — schedules change; guests must check SNCF Connect near the date.
- **Keyless Google Maps embed** — the `https://www.google.com/maps?q=…&output=embed` form works today but is not documented by Google; treat it as best-effort and keep the fallback link (§4c).
- **OpenStreetMap / Fastly detail** — the "no tracking cookies but the IP still reaches OSMF/Fastly" statement rests on the cited secondary sources (https://documentation.consenter.eu/tools-configuration/openstreetmap); one reviewer could not load that page to confirm the CDN detail. The attribution obligation ("© OpenStreetMap contributors", ODbL) is not in doubt.
- **Specific "Loire valley" plate URLs** on Gallica/NYPL — **UNVERIFIED** (search terms given instead).
- **AWS prices** are list prices as of **16 Dec 2026** and change; the cost estimate is illustrative for low traffic.

---

## Corrections after review (2026-12-16)

Two independent reviews (GLM-5.3-Flash, hy4-flash) read this document; every correction they asked for was checked against the source or executed in Node before being applied. **30 corrections applied**, **3 not applied**.

### Applied

1. **`.ics` TEXT values were not escaped** (both reviews) — added `esc()` (RFC 5545 §3.3.11) for `\`, `;`, `,` and newlines, applied to `SUMMARY`, `LOCATION`, `DESCRIPTION`; added RFC 5545 §3.1 line folding at 75 octets (§4b).
2. **The Google Calendar link and the `.ics` used different end times** (23:59 vs 22:00) — introduced a single `EVENT` object (`startLocal`/`endLocal`) that feeds the countdown, the link and the file; the `.ics` now ends `20270717T215900Z` (= 23:59 Paris) like the link (§4b).
3. **`stamp()` appended `"00"` to the seconds**, producing `20270717T15003000` — replaced by a strict `gcalStamp()` parser that keeps real seconds (§4b).
4. **Hard-coded UTC offset in the calendar code** — added `tzOffsetMs()` / `zonedTimeToUtc()` so local Paris times convert to UTC through `Intl` and stay correct across DST (§4b).
5. **Scroll-reveal CSS hid content without JS** while the text claimed the opposite — the hidden state is now scoped to `html.js`, a class the script sets as its first statement (§4e).
6. **Google Forms: the publish step was missing** and the menu label was outdated — added "publish the form (top-right Publish / Share → Copy responder link)" and the current **More menu → "Pre-fill form" → "Get link"** path (§4d).
7. **"Base form share links always use `/viewform`"** was overstated — now "the canonical long URL, plus the short `forms.gle` links" (§4d).
8. **"CloudFront compresses by default"** was wrong — compression comes from the cache policy (`CachingOptimized`) or the distribution behaviour (§3).
9. **CloudFront flat-rate plans were missing** — added the $0 Free plan (100 GB + 1 M requests/distribution/month) next to the pay-as-you-go free tier (Key takeaways, §5).
10. **"Chrome 159 here"** was environment-specific — the hard-coded version number is gone; the advice to match chromedriver to the installed Chrome stays (§2).
11. **axe-core version threshold was wrong** — `target-size` exists since **axe-core 4.5** (26 Oct 2022) and is off by default; it runs with the `wcag22aa` tag, not only from 4.14 (§2).
12. **WCAG SC numbering** — 2.4.11 is the AA requirement; 2.4.12 and 2.4.13 are AAA; 4.1.1 Parsing was removed in WCAG 2.2, so only 4.1.2 is cited (§2).
13. **WCAG 2.2 REC date** — first published 5 Oct 2023, current version **12 Dec 2024** (§2, Sources).
14. **`<html lang="fr">` was shown inside `<head>`** — replaced by an HTML comment (§6).
15. **Talcy population** — "roughly 250" (third-party aggregator) replaced by **279** (Insee 2023 via Wikipedia; the commune's site says 260) (§7).
16. **"25 km from Blois"** now reads "about 22–25 km depending on the source" (tourist office vs Wikipedia straight-line) (§7).
17. **BHL public-domain cut-off** — "pre-1924" replaced by BHL's actual rule, current year − 95 (before 1931 in 2026); BHL's preferred attribution string corrected (§8).
18. **Transparent Textures attribution links are rotting** — the instruction to record the author and licence at download time is now in §8.
19. **Keyless Google Maps embed** was presented as official — now flagged as undocumented/best-effort, with a `maps/search?api=1` fallback link (§4c, §7).
20. **Map facade markup** — the venue address is now the Mairie (4 place Cassandre-Salviati, 41370 Talcy) and the `&` in the `data-src` attribute is written `&amp;` (§4c).
21. **Missing `error.html` content** — a minimal, styled 404 page is now specified in §5.
22. **Missing deploy commands** — `aws s3 cp` with `--content-type` / `--cache-control` and `aws cloudfront create-invalidation` are given in §5, with the warning that `aws s3 sync` does not re-apply metadata to unchanged files.
23. **Missing font-subsetting method** — `pyftsubset` command added to §3.
24. **Missing OG-image production step** — ImageMagick crop/resize command added to §6.
25. **Missing `robots.txt` / `sitemap.xml` decision** — one line added to §6.
26. **Missing acceptance checklist** — new §9 "Definition of done" with the axe run, 320 px reflow, 200 % zoom, Lighthouse, calendar, privacy and deploy checks.
27. **Last-mile transport was unflagged** — "car or taxi" is now marked **UNVERIFIED** (no taxi/shuttle documented for Talcy) and added to the questions for the couple (§7).
28. **Calendar buttons were never attached** — §4b now wires both buttons to the shared `EVENT` object.
29. **Venue was still a placeholder** — the Mairie de Talcy, 4 place Cassandre-Salviati, 41370 Talcy (service-public directory, commune site, tourist office) is now the venue everywhere: calendar link, `.ics`, map facade, JSON-LD, §7; the mairie phone/e-mail/opening hours and the OSM GPS point are added, with the **Saturday-ceremony flag** (published hours have no Saturday) raised for the couple.
30. **Privacy notice missing** — §4c now records that the page needs its own short privacy notice and that the facade note must point at it.

### Not applied

- **Exact hex values for "warm orange" and "sage green", type scale, spacing grid, breakpoints** (hy4, missing items #1) — **not applied**: the colour palette and the visual design are produced in a later step; this playbook only fixes the contrast constraints the palette must satisfy (§2, 1.4.3).
- **French copy for every section** (hy4, missing items #2) — **not applied**: copywriting is a later step, not a technical topic.
- **Complete `index.html` / `styles.css` / `script.js` files as a deliverable** (hy4, missing items #4) — **not applied as separate files**: this document stays a playbook of fragments; the fragments were made composable instead (one `EVENT` object, one `html.js` gate, the two calendar buttons wired), and the assembled page belongs to the build step.

### Code re-tested in Node (24.14.1) after the fixes

- Countdown: `Date.UTC(2027,6,17,13,0,0)` === `zonedTimeToUtc("2027-07-17T15:00","Europe/Paris")`; 15:00 Paris = 13:00Z in July and 14:00Z in January (DST handled); `Intl.DateTimeFormat` still prints "15:00".
- `gcalLink(EVENT)`: `dates=20270717T150000%2F20270717T235900`, `ctz=Europe%2FParis`, no `Z` mixed with `ctz`; `gcalStamp` returns `20270717T150000` and `20270717T150030` (seconds kept, not doubled).
- `.ics`: `DTSTART:20270717T130000Z` / `DTEND:20270717T215900Z` (same window as the Google link), commas escaped (`LOCATION:Mairie de Talcy\, 4 place Cassandre-Salviati\, …`), CRLF endings, no line over 75 octets, and un-escaping the TEXT values returns the original strings.
