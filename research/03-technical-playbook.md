# Technical playbook — Clémentine & Louis wedding page

**Research date:** 16 December 2026  
**Scope:** one French, static, mobile-first wedding page; plain HTML/CSS/vanilla JavaScript; static hosting on Amazon S3; warm orange and sage green.  
**Honesty convention:** project recommendations are labelled as such. Facts have an adjacent source URL. Details that could not be confirmed are marked **UNVERIFIED**. All ceremony times and exact wedding-venue addresses shown in code are **placeholders**, not information supplied by the couple.

## Key takeaways

1. **Use native HTML before ARIA or JavaScript.** One `h1`, `header`/`nav`/`main`/`footer`, named sections with stable IDs, an ordered-list timeline, real links for RSVP/calendar downloads, and native `<details>` for the FAQ give the page a strong accessible base. Keep all content usable with JavaScript disabled.
2. **WCAG 2.2 AA is a manual-plus-automated exercise.** axe-core, Pa11y and Lighthouse catch useful failures but cannot judge meaningful alt text, reading/focus order, or whether all guests can complete tasks. Test keyboard-only, 200% text, 320 CSS-pixel reflow, reduced motion, and at least one mobile screen reader.
3. **Set a strict initial-load budget.** Recommended: no more than **700 KB transferred on first mobile load**, with the hero image at roughly 120 KB, all initially used WOFF2 fonts at 100 KB or less, and HTML/CSS/JS at 100 KB or less. Target LCP ≤2.5 s, CLS ≤0.1 and INP ≤200 ms at the 75th percentile in field data ([Web Vitals](https://web.dev/articles/vitals)). With very little traffic, these will initially be lab targets rather than statistically valid field measurements.
4. **UTC instants eliminate the daylight-saving bug class.** Paris switches to CEST on 28 March 2027 and is UTC+2 on 17 July 2027 ([timeanddate](https://www.timeanddate.com/time/zone/france/paris)). Store the target as, for example, `2027-07-17T14:00:00Z` and subtract `Date.now()`; never parse an offset-free French wall time. Use UTC `DTSTART`/`DTEND` in ICS and Google Calendar links.
5. **Do not load a third-party map by default.** A text address plus a route link is fastest and creates no third-party request on page load. If an interactive map is wanted, use a local, click-to-load facade. CNIL question 23 explicitly allows prior contextual consent before external content is activated, with clear purposes, provider privacy link, refusal consequences and easy withdrawal ([CNIL](https://www.cnil.fr/fr/cookies-et-autres-traceurs/regles/cookies/FAQ)).
6. **Private S3 + CloudFront OAC is the sound AWS pattern.** The bucket stays fully private, CloudFront uses the S3 REST endpoint, OAC signs requests, and `index.html` is CloudFront’s default root object. **UNVERIFIED:** I found no official statement that S3 static website hosting is being deprecated. On the research date, AWS still documented it, while recommending Amplify and documenting CloudFront OAC for a private setup ([S3 static hosting](https://docs.aws.amazon.com/AmazonS3/latest/userguide/WebsiteHosting.html), [OAC](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html)).
7. **Do not assume the wedding is at Château de Talcy.** The commune and the château are confirmed, but the project supplies only “Talcy”. The exact venue, coordinates, ceremony time, end time, parking and last-mile transport all require placeholders. The château is visitable; July 2027 opening hours and admission prices are **UNVERIFIED** ([official château](https://www.chateau-talcy.fr/visiter/informations-pratiques)).
8. **Image licensing needs a per-file record, not a site-wide assumption.** Prefer files explicitly marked public domain/CC0, or the custom Unsplash/Pexels licences. Record author, title, original URL, licence URL and edits. Self-host optimised derivatives. Gallica and some BHL items require attribution and have non-commercial conditions; Wikimedia Commons and PDIA require checking the individual file.

## Decisions to confirm with the couple

- **Exact venue(s):** name, full address, map coordinates, ceremony/reception locations, whether Château de Talcy is actually involved, and how much location information may be public.
- **Schedule:** ceremony start, guest arrival time, reception end, countdown target, and whether the calendar entry should be timed or all-day. Every `16:00`/`23:59` example below is only a placeholder.
- **Privacy and discovery:** public and indexable versus `noindex`; whether photos, surname(s), contact details and the exact venue may appear in metadata, OG images and JSON-LD. `noindex` is not access control.
- **RSVP:** final Google Form responder URL, deadline, required questions, whether sign-in is acceptable, response retention/deletion plan, fallback contact, and whether any harmless common answer should be prefilled.
- **Travel:** recommended arrival stations, whether a shuttle will run from Mer/Blois, taxi contacts, parking and accessible arrival instructions, and suggested accommodation areas.
- **Map:** plain route link only (recommended), or a click-to-load Google/OSM iframe with contextual consent and a withdrawal control.
- **Typography:** chosen typefaces, number of weights, licence to self-host, and the exact orange/sage hex values so contrast can be checked rather than guessed.
- **Hosting and sharing:** final domain/canonical URL, AWS account and region, whether Route 53 is wanted, and the OG photograph/design and its licence.
- **Features:** whether a countdown and scroll reveal add enough value to justify their JavaScript; both are optional enhancements, not requirements.

## 1. Structure and semantics

### Recommended document outline

Native sectioning elements expose regions to assistive technology without redundant `role` attributes ([W3C H101](https://www.w3.org/WAI/WCAG22/Techniques/html/H101)). A conventional outline is one `h1`, major sections at `h2`, and subsections at `h3`; do not choose levels for visual size ([web.dev headings and landmarks](https://web.dev/articles/headings-and-landmarks)). Keep reading and focus order aligned with visual order.

```html
<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Clémentine & Louis — 17 juillet 2027, Talcy</title>
  <link rel="stylesheet" href="/styles.v1.css">
  <script src="/site.v1.js" defer></script>
</head>
<body>
  <a class="skip-link" href="#contenu">Aller au contenu</a>

  <header class="site-header">
    <a href="#accueil" aria-label="Clémentine et Louis, retour en haut">C & L</a>
    <nav aria-label="Sections du mariage">
      <ul>
        <li><a href="#histoire">Notre histoire</a></li>
        <li><a href="#jour-j">Le jour J</a></li>
        <li><a href="#lieu">Lieu et accès</a></li>
        <li><a href="#infos">Infos pratiques</a></li>
        <li><a href="#faq">FAQ</a></li>
        <li><a class="rsvp" href="#rsvp">RSVP</a></li>
      </ul>
    </nav>
  </header>

  <main id="contenu" tabindex="-1">
    <section id="accueil" aria-labelledby="titre-principal">
      <h1 id="titre-principal">Clémentine & Louis</h1>
      <p><time datetime="2027-07-17">Samedi 17 juillet 2027</time></p>
      <p>Talcy, Loir-et-Cher</p>
    </section>

    <section id="histoire" aria-labelledby="titre-histoire">
      <h2 id="titre-histoire">Notre histoire</h2>
      <!-- prose -->
    </section>

    <section id="jour-j" aria-labelledby="titre-jour-j">
      <h2 id="titre-jour-j">Le jour J</h2>
      <ol class="timeline">
        <li>
          <time datetime="2027-07-17T16:00:00+02:00">16 h 00</time>
          <p><strong>[ÉTAPE À CONFIRMER]</strong><br>[Détails à confirmer]</p>
        </li>
        <!-- more chronological li elements; no div soup or role="img" -->
      </ol>
    </section>

    <section id="lieu" aria-labelledby="titre-lieu">
      <h2 id="titre-lieu">Lieu et accès</h2>
      <!-- text address first, map facade second -->
    </section>
    <section id="infos" aria-labelledby="titre-infos">
      <h2 id="titre-infos">Infos pratiques</h2>
    </section>
    <section id="dress-code" aria-labelledby="titre-dress-code">
      <h2 id="titre-dress-code">Dress code</h2>
    </section>
    <section id="faq" aria-labelledby="titre-faq">
      <h2 id="titre-faq">Questions fréquentes</h2>
      <details>
        <summary>[Question à confirmer]</summary>
        <p>[Réponse à confirmer]</p>
      </details>
    </section>
    <section id="rsvp" aria-labelledby="titre-rsvp">
      <h2 id="titre-rsvp">RSVP</h2>
      <p>[Date limite à confirmer]</p>
      <a class="button" href="https://docs.google.com/forms/d/e/FORM_ID/viewform">
        Répondre au formulaire
      </a>
    </section>
  </main>

  <footer>
    <p>Clémentine & Louis — 17 juillet 2027</p>
    <!-- contact and image credits if the couple wants them -->
  </footer>
</body>
</html>
```

Notes:

- The skip link must be the first focusable item, become visible on focus, and target the main landmark. `tabindex="-1"` lets the target receive programmatic focus without adding it to normal Tab order. See [WebAIM skip navigation](https://webaim.org/techniques/skipnav/).
- `FORM_ID` is a deliberate non-working placeholder, not a fabricated Google Form ID.
- The eight planned sections can be too many for a phone menu. Recommended: show only 5–6 high-value links in a horizontally scrollable list plus a clearly visible RSVP link, rather than inventing a hamburger with ARIA. All destinations remain available by scrolling. A horizontal nav may itself scroll, but the page must not require two-dimensional scrolling.
- `<time datetime>` supplies machine-readable dates/times ([MDN `<time>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/time)). An `<ol>` preserves chronological list semantics even if CSS draws a vertical line. Do not give the timeline `role="img"`, which would hide its content from assistive technology.
- Native `<details>/<summary>` gives FAQ disclosure behaviour with no script. If a custom disclosure is used instead, a real `<button>` with `aria-expanded` and `aria-controls` is required; model it on the [WAI disclosure FAQ](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/examples/disclosure-faq).

### Sticky mobile navigation and anchor offsets

`position: sticky` is preferable to a full-screen overlay. It leaves the header in document flow and does not require focus trapping. Give the navigation a solid background, high z-index, and generous links. Reserve space above anchored sections so the sticky header cannot cover their headings or focused controls. WCAG 2.2 AA also requires that focused components not be entirely obscured by author-created content ([SC 2.4.11](https://www.w3.org/TR/WCAG22/#focus-not-obscured-minimum)).

```css
:root { --nav-height: 4.5rem; }
html { scroll-padding-top: calc(var(--nav-height) + 1rem); }
.site-header {
  position: sticky;
  top: 0;
  z-index: 10;
  min-height: var(--nav-height);
  background: #fff;
}
.site-header ul {
  display: flex;
  gap: .5rem;
  overflow-x: auto;
  scrollbar-width: thin;
  padding: .5rem;
  list-style: none;
}
.site-header li { flex: 0 0 auto; }
.site-header a {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding: .5rem .75rem;
  white-space: nowrap;
}
section[id] { scroll-margin-top: calc(var(--nav-height) + 1rem); }
.skip-link {
  position: absolute;
  left: .5rem;
  top: .5rem;
  z-index: 100;
  transform: translateY(-200%);
  background: #fff;
  padding: .75rem;
}
.skip-link:focus { transform: none; }
```

### Reduced-motion smooth scrolling

Use native fragment links and CSS, not a scroll handler. `scroll-behavior` on the root affects navigation and CSSOM scrolling, not the user’s own scrolling ([MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/scroll-behavior)). Reduced-motion users must get immediate scrolling; MDN recommends removing non-essential motion when `reduce` matches ([MDN accessibility media queries](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Media_queries/Using_for_accessibility)).

```css
@media (prefers-reduced-motion: no-preference) {
  html { scroll-behavior: smooth; }
}
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
}
```

## 2. Accessibility — WCAG 2.2 AA checklist

The normative reference is [WCAG 2.2, W3C Recommendation dated 12 December 2024](https://www.w3.org/TR/WCAG22/). The following is the practical project checklist, not a claim that passing scanners proves conformance.

### Structure, language and content

- [ ] `lang="fr"` on `<html>`; add `lang="en"` to any English phrase where pronunciation differs. Language supports correct speech and braille behaviour ([W3C H57/H58](https://www.w3.org/WAI/WCAG22/Techniques/html/H57)).
- [ ] Unique, descriptive French `<title>`; one clear page `h1`; logical `h2`/`h3` hierarchy; one `main`; lists for nav and timeline; unique IDs and valid fragment links.
- [ ] Link text states the destination/action (“Répondre au formulaire”, “Ajouter au calendrier”, “Itinéraire vers [lieu]”), not “Cliquez ici”. WCAG 2.4.4 covers link purpose in context ([W3C](https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context.html)).
- [ ] Do not use images for names, date, dress code or schedule when real text can do the job. Avoid text inside decorative illustrations unless it duplicates adjacent real text.
- [ ] Time, place and meaning never rely on orange versus sage alone; include text/icon/shape. Colour use is SC 1.4.1 ([WCAG 2.2](https://www.w3.org/TR/WCAG22/)).

### Keyboard, focus and touch

- [ ] Every link, map button and `<summary>` works with Tab, Shift+Tab, Enter and, where native behaviour supports it, Space. No keyboard trap. Keep DOM order and visual order identical.
- [ ] Keep a visible focus indicator with `:focus-visible`; never globally remove outlines. Recommended custom target (stronger than the AA minimum): a 2–3 px solid outline with offset and at least 3:1 contrast. That measurement belongs to **AAA** SC 2.4.13, not AA, but is a good design target ([W3C](https://www.w3.org/WAI/WCAG22/Understanding/focus-appearance.html)).
- [ ] Focus remains at least partly visible under the sticky header (AA SC 2.4.11). Also aim for fully visible for usability. Test skip link and all hash links at 200% zoom.
- [ ] WCAG 2.2 AA SC 2.5.8 requires targets at least **24×24 CSS px**, subject to spacing/inline/equivalent/UA/essential exceptions ([W3C target size](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum)). For this older, touch-heavy audience, use **44×44 px or larger** for nav, RSVP, map, calendar and FAQ targets; 44 is the stricter AAA SC 2.5.5 target and W3C encourages it for important controls.
- [ ] No functionality should require dragging. An embedded map may support panning, but route/search controls must also work with single taps (AA SC 2.5.7).
- [ ] Example focus rule; final colours still need testing against actual surfaces and Windows forced-colour mode:

```css
:focus-visible {
  outline: 3px solid #111;
  outline-offset: 3px;
  box-shadow: 0 0 0 5px #fff;
}
@media (forced-colors: active) {
  :focus-visible { outline: 3px solid Highlight; box-shadow: none; }
}
```

### Contrast, zoom and reflow

- [ ] Normal text and images of text: **4.5:1** minimum. Large text (roughly 24 px, or 18.66 px bold): **3:1**. UI component boundaries/states and meaningful graphics: **3:1** against adjacent colours ([WCAG contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html), [non-text contrast](https://www.w3.org/TR/WCAG22/#non-text-contrast)).
- [ ] Check the actual orange and sage values, including buttons, muted text, links and all hover/focus states. Warm pastel orange and light sage should be background/accent colours until their ratios are proven. Use [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/) and also sample text over the lightest/darkest part of each photograph. A solid text panel is safer than text directly over photography.
- [ ] Text can resize to **200%** with no clipping, overlap or lost functionality (SC 1.4.4). Use `rem`, fluid containers and no fixed-height text cards.
- [ ] At **320 CSS px width** there is no two-dimensional page scrolling (AA SC 1.4.10). Test a 1280 px viewport at 400% zoom as W3C describes ([reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html)). Long URLs and countdown digits must wrap or shrink without pushing the page sideways.
- [ ] Apply W3C’s text-spacing override test without loss: line-height 1.5× font size, paragraph spacing 2×, letter spacing .12×, word spacing .16× ([SC 1.4.12](https://www.w3.org/WAI/WCAG22/Understanding/text-spacing)). Avoid fixed-height timeline entries.

### Motion and live updates

- [ ] Smooth scroll, reveal transitions and any parallax are disabled under `prefers-reduced-motion: reduce`; see [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion).
- [ ] No auto-playing carousel, video or flashing floral decoration. If movement starts automatically and lasts over five seconds, it needs pause/stop/hide controls (SC 2.2.2).
- [ ] The countdown should not be `aria-live` and should not announce every second. `role="timer"` with `aria-live="off"` or plain text is appropriate. Announce only the final “C’est aujourd’hui !” once if useful, without moving focus. Status messages are SC 4.1.3 ([WCAG](https://www.w3.org/TR/WCAG22/#status-messages)).
- [ ] Reduced-motion changes made while the page is open also take effect; use the CSS media query plus a `matchMedia` change listener where JS has already started.

### Images and functional controls

Use the [W3C alt decision tree](https://www.w3.org/WAI/tutorials/images/decision-tree):

- [ ] Pure decoration (floral corners, texture, atmosphere with no added meaning): CSS background or `<img alt="">`. Empty alt suppresses noise; omitting `alt` is not equivalent ([W3C decorative images](https://www.w3.org/WAI/tutorials/images/decorative)).
- [ ] Meaningful couple/venue photo: concise French alt conveying its purpose in context, not a keyword list and not “image de…”. If the adjacent caption already conveys the same information, use empty alt.
- [ ] Image that is itself a link/button: alt describes the action/destination, not visual details ([W3C functional images](https://www.w3.org/WAI/tutorials/images/functional)).
- [ ] RSVP, Google Maps, directions and calendar navigation use real `<a href>` elements styled as buttons. A `<button type="button">` is appropriate only for an in-page action such as inserting the map or generating an ICS Blob. Never use `<div onclick>` or `href="#"`.
- [ ] External links can open in the same tab; this preserves a predictable Back journey. If a new tab is deliberately used, include `rel="noopener"` and a visible/sr-only “nouvel onglet” indication.

### Command-line and manual checks

**Recommended local workflow.** Serve the page over HTTP rather than `file://`, because that matches deployment behaviour and avoids file-URL restrictions. Pa11y CI also documents local file paths ([Pa11y CI](https://github.com/pa11y/pa11y-ci)).

```bash
# From the directory containing index.html; serves on port 8000.
python3 -m http.server 8000 --bind 127.0.0.1

# In another terminal, install project-local audit tools (Node 24 is suitable).
npm install --save-dev lighthouse pa11y pa11y-ci @axe-core/cli browser-driver-manager
npx browser-driver-manager install chrome

# axe-core: include WCAG 2.0/2.1/2.2 A+AA tags.
npx axe http://127.0.0.1:8000 \
  --chrome-path="$(command -v google-chrome)" \
  --tags wcag2a,wcag2aa,wcag21a,wcag21aa,wcag22aa \
  --load-delay=1000 --save /tmp/opencode/axe-results.json --exit

# Pa11y using axe; default runner is HTML_CodeSniffer if --runner is omitted.
npx pa11y http://127.0.0.1:8000 --standard WCAG2AA --runner axe --reporter cli

# Pa11y CI can take a local path instead of a URL.
npx pa11y-ci /absolute/path/to/index.html

# Lighthouse: accessibility and performance, using installed Chrome headlessly.
npx lighthouse http://127.0.0.1:8000 \
  --only-categories=accessibility,performance \
  --output=html --output=json --output-path=/tmp/opencode/lighthouse \
  --chrome-flags="--headless --no-sandbox"
```

Sources for these interfaces: [`@axe-core/cli`](https://www.npmjs.com/package/@axe-core/cli), [Pa11y](https://github.com/pa11y/pa11y), [Lighthouse CLI](https://github.com/GoogleChrome/lighthouse). axe-core includes WCAG 2.2 rules and returns `incomplete` results requiring review ([axe-core](https://github.com/dequelabs/axe-core)). Pa11y warns that automated checks do not establish compliance ([Pa11y CI](https://github.com/pa11y/pa11y-ci)).

**Manual release gate:** keyboard from top to bottom and back; VoiceOver on iOS Safari and/or NVDA with Chrome/Firefox; 200% text; 400% zoom/320 px; reduced motion; forced colours; 200% enlarged touch targets; image alt reviewed by a person; Google Form completed in a logged-out/private window on Android and iOS; map makes **zero** third-party requests before consent (Chrome Network panel). A clean automated report does not cover these checks.

## 3. Performance

### Budget and measurement

These are **project budgets**, not universal thresholds:

| Item | Initial mobile-load target |
|---|---:|
| HTML + CSS + vanilla JS | ≤100 KB compressed transfer |
| Hero/LCP image | ≈120 KB; hard cap 180 KB |
| WOFF2 fonts actually needed initially | ≤100 KB |
| Other initially visible images/icons | ≤100 KB |
| Third-party requests | 0 by default |
| **Total first view** | **≤700 KB; never exceed 1 MB** |
| Below-fold images | Lazy; excluded from initial target |
| LCP / CLS / INP | ≤2.5 s / ≤0.1 / ≤200 ms, p75 in field |

Google publishes the LCP/CLS/INP thresholds and the p75 measurement convention ([Web Vitals](https://web.dev/articles/vitals)). Lighthouse provides lab data, not a p75 field distribution; repeat a mobile simulated run several times and inspect transfer size, LCP resource and layout shifts. Do not add an analytics library just to obtain field metrics.

### Responsive image implementation

AVIF and WebP generally compress better than JPEG/PNG; `<picture>` lets the browser select AVIF first, WebP next, and JPEG as fallback ([web.dev image performance](https://web.dev/learn/performance/image-performance), [MDN image formats](https://developer.mozilla.org/en-US/docs/Web/Media/Formats/Image_types)). Width descriptors plus `sizes` describe candidates and display slot; they do not resize the image in CSS ([web.dev responsive images](https://web.dev/articles/serve-responsive-images)).

```html
<picture>
  <source type="image/avif"
    srcset="/images/hero-480.avif 480w,
            /images/hero-768.avif 768w,
            /images/hero-1200.avif 1200w,
            /images/hero-1600.avif 1600w"
    sizes="(min-width: 70rem) 60rem, 100vw">
  <source type="image/webp"
    srcset="/images/hero-480.webp 480w,
            /images/hero-768.webp 768w,
            /images/hero-1200.webp 1200w,
            /images/hero-1600.webp 1600w"
    sizes="(min-width: 70rem) 60rem, 100vw">
  <img src="/images/hero-1200.jpg"
    srcset="/images/hero-480.jpg 480w,
            /images/hero-768.jpg 768w,
            /images/hero-1200.jpg 1200w,
            /images/hero-1600.jpg 1600w"
    sizes="(min-width: 70rem) 60rem, 100vw"
    width="1600" height="1000"
    alt=""
    fetchpriority="high" decoding="async">
</picture>
```

- All candidates for an image must share the same aspect ratio. `width` and `height` reserve that ratio before download and prevent CLS ([MDN `<img>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/img)). CSS should be `img { max-width: 100%; height: auto; }`.
- If the hero is likely LCP, do **not** lazy-load it. An actual `<img>` is easier to prioritise than a CSS background. If it needs preload, use matching `imagesrcset`/`imagesizes` and `fetchpriority="high"` ([web.dev preload responsive images](https://web.dev/preload-responsive-images)).
- Below the fold, add `loading="lazy"` to the fallback `<img>`; it also works inside `<picture>` and without JS. Keep `width`/`height` ([web.dev native lazy loading](https://web.dev/lazy-loading-images)).
- Do not generate larger images than needed by the layout and device pixel density. The proposed widths are a starting set, not mandatory values.
- Strip EXIF location/private metadata from public photos, but preserve a correct colour appearance by converting to sRGB before stripping the profile. Verify the actual downloaded file in the Network panel; `srcset` descriptors alone do not prove the browser picked the intended file.

### Self-hosted fonts

WOFF2 is the only font format needed for modern browsers ([web.dev font optimisation](https://web.dev/learn/performance/optimize-web-fonts)). Preload only a font that is definitely used above the fold, with `crossorigin` even on the same origin ([web.dev preload critical assets](https://web.dev/articles/preload-critical-assets)):

```html
<link rel="preload" href="/fonts/body-regular.v1.woff2"
      as="font" type="font/woff2" crossorigin>
```

```css
@font-face {
  font-family: "Wedding Body";
  src: url("/fonts/body-regular.v1.woff2") format("woff2");
  font-style: normal;
  font-weight: 400;
  font-display: swap;
}
body { font-family: "Wedding Body", system-ui, sans-serif; }
```

`font-display: swap` shows fallback text immediately ([MDN](https://developer.mozilla.org/docs/Web/CSS/@font-face/font-display)). Choose a metrically similar fallback to reduce font-swap CLS; `optional` is the stronger no-late-swap option if the custom font is expendable ([web.dev font best practices](https://web.dev/articles/font-best-practices)). Use at most one body family and one display family, subset to French/Latin glyphs with the licence retained, and do not preload every weight. A system-font-only design is a valid zero-font-byte fallback.

### ImageMagick: check first, then exact commands

ImageMagick delegates formats to libraries; its own documentation says to run `magick identify -list format` ([ImageMagick formats](https://imagemagick.org/formats)). Check:

```bash
magick -version
magick identify -list format | grep -iE 'AVIF|WEBP'
# Equivalent on this machine:
magick -list format | grep -iE 'AVIF|WEBP'
```

**Local verification on 16 December 2026:** ImageMagick **7.1.2-36 Q16-HDRI** is installed. Its format listing contains `WEBP* WEBP rw+` (read/write) but no `AVIF` entry. Therefore WebP is supported locally; **AVIF output is UNVERIFIED locally and will require an ImageMagick build with an AVIF-capable libheif/AV1 encoder or another encoder.** Do not infer AVIF support merely from `heic` appearing in the Delegates line.

On a build where AVIF is listed read/write (`rw`), this loop creates 480, 768, 1200 and 1600 px-wide derivatives, only shrinking larger sources:

```bash
for w in 480 768 1200 1600; do
  magick input.jpg -auto-orient -filter Lanczos -resize "${w}x>" \
    -colorspace sRGB -strip -depth 8 \
    -quality 55 "hero-${w}.avif"

  magick input.jpg -auto-orient -filter Lanczos -resize "${w}x>" \
    -colorspace sRGB -strip -depth 8 \
    -quality 78 -define webp:method=6 "hero-${w}.webp"

  magick input.jpg -auto-orient -filter Lanczos -resize "${w}x>" \
    -colorspace sRGB -strip -depth 8 \
    -interlace Plane -quality 82 "hero-${w}.jpg"
done
```

The quality values are starting points, not guarantees. Compare visual quality and bytes; ImageMagick documents `magick input.png -quality 85 output.webp` and WebP `method` values 0–6 ([ImageMagick WebP options](https://imagemagick.org/webp)). AVIF uses ImageMagick’s HEIF delegate ([format table](https://imagemagick.org/formats)). Verify dimensions and file sizes:

```bash
magick identify hero-*.avif hero-*.webp hero-*.jpg
du -h hero-*
```

If AVIF is unavailable, generate the JPEGs first and use the official `avifenc` tool instead (`avifenc -q 55 hero-480.jpg hero-480.avif`); installation of that tool is **UNVERIFIED** on this machine. Do not pretend AVIF files exist in `<picture>`: a missing first source can cause repeated failed requests. Keep only WebP + JPEG until support is fixed.

## 4. Features in vanilla JavaScript

### 4a. Countdown with correct French daylight saving

JavaScript `Date` stores a UTC millisecond timestamp; ISO strings with `Z` identify an instant ([MDN Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date)). On 17 July 2027 Paris will be CEST, UTC+2, following the 28 March switch ([timeanddate 2027](https://www.timeanddate.com/time/change/france/paris?year=2027)). **Placeholder:** the example target below is 16:00 in Paris (`14:00Z`), not a confirmed ceremony time.

```html
<p id="wedding-date">
  <time datetime="2027-07-17T14:00:00Z">Samedi 17 juillet 2027 à 16 h 00</time>
</p>
<div id="countdown" role="timer" aria-live="off" aria-label="Compte à rebours">
  <span><b id="cd-days">—</b> jours</span>
  <span><b id="cd-hours">—</b> heures</span>
  <span><b id="cd-minutes">—</b> minutes</span>
  <span><b id="cd-seconds">—</b> secondes</span>
</div>
<noscript><p>La date du mariage est le 17 juillet 2027.</p></noscript>
```

```js
(() => {
  const target = new Date("2027-07-17T14:00:00Z"); // PLACEHOLDER: 16:00 CEST
  const fields = {
    days: document.querySelector("#cd-days"),
    hours: document.querySelector("#cd-hours"),
    minutes: document.querySelector("#cd-minutes"),
    seconds: document.querySelector("#cd-seconds")
  };
  if (Number.isNaN(target.getTime()) || Object.values(fields).some(x => !x)) return;

  const paris = new Intl.DateTimeFormat("fr-FR", {
    timeZone: "Europe/Paris", weekday: "long", day: "numeric",
    month: "long", year: "numeric", hour: "2-digit",
    minute: "2-digit", timeZoneName: "short"
  });
  document.querySelector("#wedding-date time").textContent = paris.format(target);

  let interval;
  function render() {
    const remaining = target.getTime() - Date.now(); // both are UTC instants
    if (remaining <= 0) {
      clearInterval(interval);
      const box = document.querySelector("#countdown");
      box.textContent = "C’est aujourd’hui !";
      return;
    }
    const totalSeconds = Math.floor(remaining / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    fields.days.textContent = String(days);
    fields.hours.textContent = String(hours).padStart(2, "0");
    fields.minutes.textContent = String(minutes).padStart(2, "0");
    fields.seconds.textContent = String(seconds).padStart(2, "0");
  }
  render();
  interval = setInterval(render, 1000);
  document.addEventListener("visibilitychange", render);
})();
```

Do not write `new Date("2027-07-17T16:00:00")`: offset-free date-times are interpreted in the visitor’s local zone. `Intl.DateTimeFormat` with `timeZone: "Europe/Paris"` supplies the correct display zone ([MDN](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/DateTimeFormat)). Keep a static date visible without JS, update only text nodes, and avoid screen-reader announcements every second.

### 4b. Add to calendar — ICS and Google Calendar

**All times in this subsection are placeholders:** 16:00–23:59 CEST on 17 July 2027. UTC equivalents are `2027-07-17T14:00:00Z` and `2027-07-17T21:59:00Z`. Using UTC `Z` values avoids having to ship and maintain a `VTIMEZONE` block. RFC 5545 uses `Z` for UTC and CRLF line endings; it also calls for folding lines longer than 75 octets ([RFC 5545 date-time](https://icalendar.org/iCalendar-RFC-5545/3-3-5-date-time.html), [RFC text](https://www.ietf.org/rfc/rfc5545.html)).

```js
const EVENT = {
  title: "Mariage de Clémentine & Louis",
  start: new Date("2027-07-17T14:00:00Z"), // PLACEHOLDER: 16:00 CEST
  end:   new Date("2027-07-17T21:59:00Z"), // PLACEHOLDER: 23:59 CEST
  location: "[ADRESSE EXACTE À CONFIRMER], 41370 Talcy, France",
  description: "Mariage de Clémentine & Louis. Détails : https://www.example.fr/"
};

const icsUtc = d => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
const icsEscape = value => String(value)
  .replace(/\\/g, "\\\\")
  .replace(/\r?\n/g, "\\n")
  .replace(/;/g, "\\;")
  .replace(/,/g, "\\,");

// Fold at 75 octets without splitting a Unicode code point or surrogate pair.
function foldIcsLine(line) {
  const encoder = new TextEncoder();
  const chunks = [];
  let rest = line;
  let limit = 75; // subsequent lines have one leading space, so 74 content octets
  while (encoder.encode(rest).length > limit) {
    let cut = rest.length;
    while (cut > 1 && encoder.encode(rest.slice(0, cut)).length > limit) cut--;
    const previous = rest.charCodeAt(cut - 1);
    if (previous >= 0xD800 && previous <= 0xDBFF) cut--; // keep surrogate pairs whole
    chunks.push(rest.slice(0, cut));
    rest = rest.slice(cut);
    limit = 74;
  }
  chunks.push(rest);
  return chunks.join("\r\n ");
}

function downloadIcs() {
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Clementine et Louis//Mariage 2027//FR",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    "UID:20270717-mariage-clementine-louis@example.com", // replace example.com
    `DTSTAMP:${icsUtc(new Date())}`,
    `DTSTART:${icsUtc(EVENT.start)}`,
    `DTEND:${icsUtc(EVENT.end)}`,
    `SUMMARY:${icsEscape(EVENT.title)}`,
    `DESCRIPTION:${icsEscape(EVENT.description)}`,
    `LOCATION:${icsEscape(EVENT.location)}`,
    "STATUS:CONFIRMED",
    "END:VEVENT",
    "END:VCALENDAR"
  ];
  const blob = new Blob(
    [lines.map(foldIcsLine).join("\r\n") + "\r\n"],
    { type: "text/calendar;charset=utf-8" }
  );
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "mariage-clementine-louis.ics";
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
document.querySelector("#download-ics").addEventListener("click", downloadIcs);
```

`UID` and `DTSTAMP` identify and timestamp the event; `DTEND` must be later than `DTSTART` ([RFC DTEND](https://icalendar.org/iCalendar-RFC-5545/3-8-2-2-date-time-end.html)). A static `/mariage.ics` file uploaded with `Content-Type: text/calendar; charset=utf-8` is an even simpler no-JS alternative.

Google’s current official add-yourself link template uses `/calendar/r/eventedit`, compact UTC dates and IANA `stz`/`etz` fields ([Google Calendar documentation](https://developers.google.com/workspace/calendar/api/concepts/inviting-attendees-to-events)):

```js
function googleCalendarUrl(event) {
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: event.title,
    dates: `${icsUtc(event.start)}/${icsUtc(event.end)}`,
    stz: "Europe/Paris",
    etz: "Europe/Paris",
    details: event.description,
    location: event.location
  });
  return `https://calendar.google.com/calendar/r/eventedit?${params}`;
}
document.querySelector("#google-calendar").href = googleCalendarUrl(EVENT);
```

The URLSearchParams call performs the required URL encoding. Google warns that this creates a separate event which cannot later be updated by the site. For an all-day wedding, use `DTSTART;VALUE=DATE:20270717`, `DTEND;VALUE=DATE:20270718` and Google `dates=20270717/20270718`; the end is exclusive ([RFC 5545](https://www.ietf.org/rfc/rfc5545.html)). Test both links on iOS and Android and in a private Google session before publishing.

### 4c. Map, privacy and click-to-load facade

**Recommendation:** write the exact address and transport instructions as text, then link to directions. Google’s cross-platform URL is `https://google.com/maps/dir/?api=1&destination=...`; omitting `origin` lets the device/user supply it, and `api=1` is required ([Google Maps URLs](https://developers.google.com/maps/documentation/urls/get-started)). A link makes no Google request until the guest activates it.

Google Maps and OSM are not privacy-equivalent choices:

- Google documents collection/receipt of data including IP addresses for Maps Platform usage ([Google Maps terms, §4.4](https://cloud.google.com/maps-platform/terms)). An ordinary embedded iframe begins loading third-party resources when parsed; `loading="lazy"` is only a performance control, not prior consent.
- CNIL Q23 says external content that deposits/reads trackers requires prior consent, which may be obtained contextually before activation. The visitor must be told the purposes, get the provider’s French privacy link, understand refusal consequences, and be able to withdraw easily ([CNIL FAQ](https://www.cnil.fr/fr/cookies-et-autres-traceurs/regles/cookies/FAQ)). This is technical guidance, not a legal opinion.
- OSM data is ODbL and requires visible attribution such as `© OpenStreetMap contributors` plus a link to the copyright/licence page ([OSM copyright](https://www.openstreetmap.org/copyright/en)). OSM’s public tile service has limited capacity, usage conditions and no SLA ([Tile Usage Policy](https://operations.osmfoundation.org/policies/tiles)). An OSM iframe also contacts a third party and reveals request data; “open data” does not mean no privacy analysis is needed.

Facade rules: no iframe in initial HTML; no external placeholder image; no `preconnect`, prefetch or preload to the provider; address always available without consent; reserve iframe aspect ratio to prevent CLS; remove it on withdrawal. Do not store consent in a cookie/localStorage for this one-page site unless the couple accepts adding a preference manager.

```html
<div id="map-facade" data-map-src="https://www.google.com/maps/embed?pb=PLACEHOLDER_FROM_GOOGLE_SHARE">
  <p><strong>[ADRESSE EXACTE À CONFIRMER]</strong></p>
  <p>
    La carte est fournie par Google. Son chargement transmet à Google des données
    techniques, dont votre adresse IP, et peut entraîner des traceurs.
    <a href="https://policies.google.com/privacy?hl=fr">Confidentialité Google</a>.
    Vous pouvez retirer votre choix en masquant la carte.
  </p>
  <button type="button" id="load-map">Afficher la carte et accepter ce chargement</button>
  <p><a href="https://google.com/maps/dir/?api=1&amp;destination=Talcy%2C%20France">
    Ouvrir l’itinéraire sans afficher la carte ici
  </a></p>
</div>
```

```css
.map-frame { display: block; width: 100%; aspect-ratio: 4 / 3; border: 0; }
@media (max-width: 30rem) { .map-frame { aspect-ratio: 1; } }
```

```js
(() => {
  const facade = document.querySelector("#map-facade");
  const button = document.querySelector("#load-map");
  let frame = null;
  let withdraw = null;

  button.addEventListener("click", () => {
    if (!facade.dataset.mapSrc || facade.dataset.mapSrc.includes("PLACEHOLDER")) return;
    frame = document.createElement("iframe");
    frame.className = "map-frame";
    frame.title = "Carte du lieu du mariage";
    frame.loading = "lazy";
    frame.referrerPolicy = "no-referrer";
    frame.src = facade.dataset.mapSrc; // network starts only here
    facade.append(frame);

    button.disabled = true;
    withdraw = document.createElement("button");
    withdraw.type = "button";
    withdraw.textContent = "Masquer la carte et retirer mon consentement";
    withdraw.addEventListener("click", () => {
      frame.remove();
      withdraw.remove();
      button.disabled = false;
      button.focus();
    });
    facade.append(withdraw);
  });
})();
```

Copy the actual Google Share → Embed URL only after the venue is confirmed. An OSM embed can use the same pattern, but retain visible OSM attribution and review tile-provider/privacy terms. Test the Network panel: before clicking, there must be no request to Google, OSM, fonts CDNs or analytics. The simplest robust implementation remains address + route link.

### 4d. Google Form RSVP

Use the responder link copied from Google Forms, normally shaped as:

```text
https://docs.google.com/forms/d/e/FORM_ID/viewform
```

Do not copy an `/edit` URL. Current Google documentation says forms must be **published** before responders can access them, and responder access can be “Anyone with the link” or restricted audiences ([Google Forms publish/share help](https://support.google.com/docs/answer/2839588)). For a prefilled answer, use editor **More → Pre-fill form → Get link**, which produces:

```text
https://docs.google.com/forms/d/e/FORM_ID/viewform?usp=pp_url&entry.123456789=Answer
```

`entry.*` IDs belong to the actual form and must not be invented. Generate the link through Google’s UI, then test that the value is populated and remains editable. Values appear in the URL, so do not put guests’ email addresses, dietary/medical information or other personal data into shared prefilled URLs.

Implementation:

```html
<p>Réponse souhaitée avant le [DATE À CONFIRMER].</p>
<p>
  <a class="button rsvp-link"
     href="https://docs.google.com/forms/d/e/FORM_ID/viewform">
    Répondre au formulaire RSVP
  </a>
</p>
<p>[Contact de secours à confirmer]</p>
```

Open in the **same tab** with an ordinary HTTPS link: it works without JavaScript, Google supplies the mobile UI, and Back returns to the wedding page. Do not embed the form in an iframe or build a second form in JS; that adds privacy, focus and mobile complexity. Test logged out on narrow Android and iOS screens, including error recovery and the final confirmation. The external link does not load Google before a click, but the form’s own data collection/retention still needs a couple-approved privacy choice.

### 4e. Reduced-motion-aware scroll reveal

IntersectionObserver asynchronously reports intersections without a scroll-event loop ([MDN Intersection Observer](https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API)). Use progressive enhancement: content is visible by default; only a successful JS setup adds the pre-reveal class. Never leave all sections at `opacity: 0` when JS fails or reduced motion is enabled.

```css
[data-reveal] { opacity: 1; transform: none; }
@media (prefers-reduced-motion: no-preference) {
  .reveal-ready[data-reveal] {
    opacity: 0;
    transform: translateY(12px);
    transition: opacity 350ms ease-out, transform 350ms ease-out;
  }
  .reveal-ready[data-reveal].is-visible { opacity: 1; transform: none; }
}
@media print { [data-reveal] { opacity: 1 !important; transform: none !important; } }
```

```js
(() => {
  const items = [...document.querySelectorAll("[data-reveal]")];
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  let observer = null;

  function showAll() {
    observer?.disconnect();
    observer = null;
    for (const el of items) {
      el.classList.remove("reveal-ready");
      el.classList.add("is-visible");
    }
  }

  function start() {
    if (motion.matches || !("IntersectionObserver" in window) || !items.length) {
      showAll();
      return;
    }
    for (const el of items) el.classList.add("reveal-ready");
    observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target); // animate once only
      }
    }, { threshold: 0.12, rootMargin: "0px 0px -5% 0px" });
    items.forEach(el => observer.observe(el));
  }

  start();
  motion.addEventListener("change", start);
})();
```

The CSS media query is the first line of defence, and the JS listener handles a preference changed mid-session ([MDN MediaQueryList](http://developer.mozilla.org/en-US/docs/Web/API/MediaQueryList)). Do not set `aria-hidden`; the reveal is decorative, and all information stays in the accessibility tree. With a small page, omitting this feature entirely is also reasonable.

## 5. Hosting on Amazon S3

**AWS verification note (16 December 2026):** AWS still publishes instructions for enabling S3 static website hosting, so a deprecation was **not verified** ([Enable website hosting](https://docs.aws.amazon.com/AmazonS3/latest/userguide/EnableWebsiteHosting.html)). S3 website endpoints remain HTTP-only ([Website endpoints](https://docs.aws.amazon.com/AmazonS3/latest/userguide/WebsiteEndpoints.html)). AWS currently recommends Amplify on its S3 hosting overview, and also documents private CloudFront + OAC. The steps below use the latter, as requested.

### Exact setup: private S3 REST origin behind CloudFront OAC

1. **Create the bucket.** In S3 → General purpose buckets → Create bucket:
   - globally unique name; Region `eu-west-3` (Paris) is a reasonable choice for this project;
   - **Object Ownership: Bucket owner enforced**;
   - all four **Block Public Access** options **on**;
   - **Static website hosting: off**. OAC requires a regular S3 REST origin, not an S3 website endpoint ([CloudFront OAC prerequisites](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html)).
2. **Upload `index.html` at the bucket root** plus CSS, JS, fonts, images and icons. Set metadata deliberately rather than relying on extension sniffing. S3 stores `Content-Type` and `Cache-Control` as object metadata ([S3 metadata](https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingMetadata.html)); AWS CLI `cp` supports overriding both ([AWS CLI cp](https://docs.aws.amazon.com/cli/latest/reference/s3/cp.html)).
3. **Create a CloudFront standard distribution:**
   - Origin type/domain: the bucket’s **REST endpoint**, e.g. `BUCKET.s3.eu-west-3.amazonaws.com`;
   - Origin access: **Origin access control settings (recommended)**; create OAC with `sigv4`, **Sign requests (always)**, origin type `s3`;
   - Viewer protocol: **Redirect HTTP to HTTPS**;
   - Allowed methods: `GET, HEAD` only;
   - Cache policy: managed **CachingOptimized**;
   - **Default Root Object: `index.html`** (AWS confirms this maps `/` to the object: [DefaultRootObject](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/DefaultRootObject.html));
   - optional for this France-only audience: Price Class 100; no WAF/Lambda@Edge initially;
   - attach managed **SecurityHeadersPolicy** if suitable, or a custom response headers policy ([managed response headers](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-response-headers-policies.html)).
4. **Let only this distribution read the bucket.** Accept the console’s policy update, or apply this AWS-documented policy after replacing all three placeholders ([OAC policy example](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html)):

```json
{
  "Version": "2012-10-17",
  "Statement": [{
    "Sid": "AllowCloudFrontServicePrincipalReadOnly",
    "Effect": "Allow",
    "Principal": { "Service": "cloudfront.amazonaws.com" },
    "Action": "s3:GetObject",
    "Resource": "arn:aws:s3:::YOUR_BUCKET_NAME/*",
    "Condition": {
      "StringEquals": {
        "AWS:SourceArn": "arn:aws:cloudfront::YOUR_ACCOUNT_ID:distribution/YOUR_DISTRIBUTION_ID"
      }
    }
  }]
}
```

5. **Wait for deployment**, then test `/` and direct S3 access. `/` must return the page through CloudFront; the bucket must deny anonymous reads. CloudFront’s default root object handles only the root URL, not arbitrary subdirectory indexes ([DefaultRootObject](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/DefaultRootObject.html)); this one-page project needs no folder rewrite.
6. **Custom domain and HTTPS:**
   - In **ACM, US East (N. Virginia / us-east-1)**, request a public certificate for the final hostnames and validate by DNS. CloudFront requires ACM certificates in that Region regardless of bucket Region ([ACM overview](https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html)).
   - Add the hostname(s) to CloudFront **Alternate domain names**, select the certificate and keep SNI (not the paid dedicated-IP option).
   - In Route 53, create **A and AAAA alias records** to the distribution. Route 53 supports apex aliases and does not charge for alias queries to CloudFront ([Route 53 routing](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-to-cloudfront-distribution.html)). At another DNS provider, use CNAME for `www`; apex requires that provider’s ALIAS/ANAME feature or a redirect.
   - Choose one canonical hostname and redirect the other rather than serving duplicate variants.
7. **Deployment/invalidation:** use versioned filenames (`styles.v2.css`, `hero-1200.v2.avif`) for immutable assets; invalidate only fixed URLs such as `/index.html` after a release. AWS recommends file versioning for frequently updated objects and supplies the first 1,000 invalidation paths/month free ([CloudFront invalidation pricing](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PayingForInvalidation.html)).

### Content types and cache headers

IANA registers `font/woff2`, `image/avif` and `image/webp` ([IANA media types](https://www.iana.org/assignments/media-types)). Required project values:

| Object | `Content-Type` | Recommended `Cache-Control` |
|---|---|---|
| `index.html` | `text/html; charset=utf-8` | `public,max-age=0,must-revalidate` |
| Versioned CSS/JS | `text/css; charset=utf-8`, `text/javascript; charset=utf-8` | `public,max-age=31536000,immutable` |
| `.woff2` | `font/woff2` | `public,max-age=31536000,immutable` |
| `.avif` | `image/avif` | `public,max-age=31536000,immutable` |
| `.webp` | `image/webp` | `public,max-age=31536000,immutable` |
| `.ics` if static | `text/calendar; charset=utf-8` | `public,max-age=0,must-revalidate` |
| OG JPEG | `image/jpeg` | versioned filename + immutable |

Example uploads (run separately for each file/type, not one blanket content type for a mixed directory):

```bash
export BUCKET="YOUR_BUCKET_NAME"
aws s3 cp ./index.html "s3://$BUCKET/index.html" \
  --content-type "text/html; charset=utf-8" \
  --cache-control "public,max-age=0,must-revalidate"

aws s3 cp ./fonts/body-regular.v1.woff2 "s3://$BUCKET/fonts/body-regular.v1.woff2" \
  --content-type "font/woff2" \
  --cache-control "public,max-age=31536000,immutable"

aws s3 cp ./images/hero-1200.v1.avif "s3://$BUCKET/images/hero-1200.v1.avif" \
  --content-type "image/avif" \
  --cache-control "public,max-age=31536000,immutable"

aws s3 cp ./images/hero-1200.v1.webp "s3://$BUCKET/images/hero-1200.v1.webp" \
  --content-type "image/webp" \
  --cache-control "public,max-age=31536000,immutable"

aws cloudfront create-invalidation --distribution-id YOUR_DISTRIBUTION_ID \
  --paths "/index.html"

curl -I https://www.example.fr/fonts/body-regular.v1.woff2
curl -I https://www.example.fr/images/hero-1200.v1.avif
curl -I https://www.example.fr/images/hero-1200.v1.webp
```

A response-header policy can add browser `Cache-Control`, but AWS notes that this alone does not change CloudFront’s cache behaviour; keep S3 metadata and the CachingOptimized TTL behaviour aligned ([response header policies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/modifying-response-headers.html)). Also note that `aws s3 sync` applies changed metadata only to files it actually copies ([AWS CLI sync](https://docs.aws.amazon.com/cli/latest/reference/s3/sync.html)); verify existing objects with `aws s3api head-object` or the final `curl -I` ([head-object](https://docs.aws.amazon.com/cli/latest/reference/s3api/head-object.html)).

### Estimated cost for very low traffic

Prices checked on **16 December 2026**, USD before any applicable tax:

- CloudFront pay-as-you-go Always Free currently includes **1 TB internet egress and 10 million HTTP/HTTPS requests per month**, plus free SSL certificates ([CloudFront pricing](https://aws.amazon.com/cloudfront/pricing/pay-as-you-go/)). This wedding page should be far below both.
- A standard Route 53 hosted zone is **$0.50/month** for the first 25 zones ([Route 53 pricing](https://aws.amazon.com/route53/pricing/)). ACM public certificates have no additional charge ([ACM pricing](https://aws.amazon.com/certificate-manager/pricing)).
- S3 charges for storage and requests; data from S3 to CloudFront is free ([S3 pricing](https://aws.amazon.com/s3/pricing/)). At a few MB of site content and occasional origin reads, this is expected to be fractions of a cent to a few cents per month, not a meaningful line item. Exact Paris request/storage rates were not extracted from the dynamic table, so **the precise S3 subtotal is UNVERIFIED**.
- **Planning estimate:** approximately **$0.51/month with one Route 53 standard hosted zone**, plus negligible S3 charges, while within CloudFront’s free allowances. Without Route 53, approximately **$0.01/month** plus external DNS. Domain registration/renewal is excluded and is **UNVERIFIED** because no registrar/domain has been chosen. Optional logs, paid WAF, Lambda@Edge, real-time logs and dedicated-IP SSL can materially increase cost.

AWS also advertises a separate **$0/month flat-rate CloudFront plan** with 1 million requests, 100 GB transfer and 5 GB S3 credit ([CloudFront flat-rate pricing](https://aws.amazon.com/cloudfront/pricing/)). This is distinct from pay-as-you-go Always Free. Confirm which model the console selects; do not combine the two in the estimate.

## 6. Metadata and sharing

### Recommended `<head>` block

Replace every `https://www.example.fr` placeholder with the final canonical origin. French title/description should describe the page clearly, not list keywords ([Google title guidance](https://developers.google.com/search/docs/appearance/title-link), [description guidance](https://developers.google.com/search/docs/appearance/snippet)). Open Graph requires `og:title`, `og:type`, `og:image` and `og:url`; `og:description`, `og:locale`, dimensions and alt are useful structured properties ([Open Graph protocol](https://ogp.me/)). Google recommends a self-referential absolute canonical ([canonical documentation](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)).

```html
<html lang="fr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">

  <title>Clémentine & Louis — Mariage le 17 juillet 2027 à Talcy</title>
  <meta name="description"
    content="Retrouvez toutes les informations pour le mariage de Clémentine et Louis, le samedi 17 juillet 2027 à Talcy, dans le Loir-et-Cher : programme, accès, conseils et RSVP.">

  <link rel="canonical" href="https://www.example.fr/">

  <meta property="og:type" content="website">
  <meta property="og:locale" content="fr_FR">
  <meta property="og:site_name" content="Clémentine & Louis">
  <meta property="og:title" content="Clémentine & Louis — 17 juillet 2027">
  <meta property="og:description"
    content="Notre mariage à Talcy : programme, lieu et accès, informations pratiques et réponse en ligne.">
  <meta property="og:url" content="https://www.example.fr/">
  <meta property="og:image" content="https://www.example.fr/images/og-1200x630.jpg">
  <meta property="og:image:type" content="image/jpeg">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt"
    content="Les prénoms Clémentine et Louis entourés de feuillages sauge et orange.">

  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Clémentine & Louis — 17 juillet 2027">
  <meta name="twitter:description"
    content="Notre mariage à Talcy : programme, accès et RSVP.">
  <meta name="twitter:image" content="https://www.example.fr/images/og-1200x630.jpg">
  <meta name="twitter:image:alt"
    content="Les prénoms Clémentine et Louis entourés de feuillages sauge et orange.">

  <link rel="icon" href="/favicon.ico" sizes="48x48">
  <link rel="icon" href="/icon.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="/apple-touch-icon.png">
</head>
```

- Use one **1200×630 JPEG/PNG** OG image with important content away from the edges. The OG protocol itself does not mandate that size; it supports explicit width/height ([OGP image properties](https://ogp.me/#structured)). It is a pragmatic project choice. X’s archived `summary_large_image` documentation specifies 2:1, minimum 300×157, under 5 MB and JPG/PNG/WEBP/GIF (not SVG), so a 1200×630 image may receive a slight top/bottom crop ([X docs archived January 2026](https://web.archive.org/web/20260112050218/https://developer.x.com/en/docs/x-for-websites/cards/overview/summary-card-with-large-image)). For zero X crop, provide a separate 1200×600 `twitter:image`.
- Provide `/favicon.ico` containing 16/32/48 px variants, a scalable SVG, and an opaque **180×180** `apple-touch-icon.png`. Google recommends a square favicon larger than 48×48 and lists raster formats, not SVG ([Google favicon guidance](https://developers.google.com/search/docs/appearance/favicon-in-search)); Lighthouse documents 180×180 or 192×192 for Apple touch icons ([Lighthouse](https://developer.chrome.com/docs/lighthouse/pwa/apple-touch-icon)).
- Social crawlers need publicly reachable absolute HTTPS URLs and may cache the OG image. If replacing it, change its filename ([Meta sharing docs](https://developers.facebook.com/docs/sharing/webmasters)). Test by pasting the public URL into the actual target messaging/social apps; do not rely only on a local validator.

### JSON-LD Event for a private wedding: advisable?

**Recommendation: omit Event JSON-LD.** Google says its event experience is for events bookable by the general public and excludes events requiring an invitation before attending ([Google Event guidelines](https://developers.google.com/search/docs/appearance/structured-data/event)). An invitation-only wedding therefore has no Google rich-result benefit, and markup unnecessarily repeats names, date and location to crawlers.

If the couple deliberately wants machine-readable semantics for non-Google consumers, JSON-LD is syntactically possible, but it should contain only confirmed public facts. If no ceremony time is known, use the date only rather than fake midnight:

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Event",
  "name": "Mariage de Clémentine et Louis",
  "startDate": "2027-07-17",
  "location": {
    "@type": "Place",
    "name": "[LIEU EXACT À CONFIRMER]",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Talcy",
      "postalCode": "41370",
      "addressRegion": "Loir-et-Cher",
      "addressCountry": "FR"
    }
  }
}
</script>
```

This optional markup is **not eligible for Google’s public-event experience** and should not be sold as an SEO feature. Do not add guest names, invitation codes or an unconfirmed venue.

For a private event, consider `<meta name="robots" content="noindex">`; Google states this prevents supported search engines from showing the page in results but requires the crawler to reach the page ([noindex](https://developers.google.com/search/docs/crawling-indexing/block-indexing)). It is **not privacy or authentication**: anyone with the URL and social preview crawlers can still fetch it. Do not combine a privacy goal of `noindex` with an expectation of rich Event search results.

## 7. Place of the wedding — sourced guest facts

### Confirmed facts and how to use them

| Fact suitable for a draft guest section | Source |
|---|---|
| Talcy is a commune with INSEE code **41253**, postal code **41370**, in the **arrondissement of Blois**, canton of La Beauce. Its living area is Mer. | [BANATIC, French Ministry of the Interior](https://www.banatic.interieur.gouv.fr/commune/41253-Talcy) |
| The commune is in **Loir-et-Cher, Centre-Val de Loire**. | [Official commune site](https://mairietalcy.sitew.org/) |
| Château de Talcy is a **16th-century agricultural château**, associated with poets including Ronsard. It has furnished interiors preserved from the 18th century and a **7 ha garden labelled Jardin remarquable**. | [Blois Chambord Tourist Office](https://www.bloischambord.com/visites-et-activites/le-patrimoine/chateau-de-talcy-talcy-fr-333972) |
| It is **visitable**, not merely an exterior landmark. The official visitor page sells admission and lists self-guided/group visits. | [Official château visitor information](https://www.chateau-talcy.fr/visiter/informations-pratiques) |
| The tourist office places it **25 km from Blois and 7 km from Mer**, in the Petite Beauce Blésoise. | [Tourist office](https://www.bloischambord.com/en/tours-and-activities/our-heritage/chateau-de-talcy-talcy-en-333972) |
| The château’s visitor address is **18 rue du château, 41370 Talcy**. **Use it only in a “nearby attraction” paragraph, not as the wedding venue.** | [Tourist office address](https://www.bloischambord.com/visites-et-activites/le-patrimoine/chateau-de-talcy-talcy-fr-333972) |
| Official driving directions: from Orléans, **A10 exit 16 Mer/Chambord then D15**; from Blois, **N152 to Mer then D15**. The same official page names **Gare de Mer** for transport. | [Official château access](https://www.chateau-talcy.fr/visiter/informations-pratiques) |
| Mer station is at **place de la Gare, 41500 Mer**. Current SNCF pages list regional trains to Blois-Chambord, Tours and Orléans. Schedules for July 2027 must be checked later. | [SNCF station information](https://www.ter.sncf.com/centre-val-de-loire/se-deplacer/gares/mer-loir-et-cher-87574194), [current departures](https://www.ter.sncf.com/centre-val-de-loire/se-deplacer/prochains-departs/mer-loir-et-cher-87574194) |
| Mer–Tours is listed as a rail journey of **71.12 km**, with direct TER itineraries on current schedules. This establishes Tours as a possible onward rail hub, not that it is the closest station. | [SNCF Connect Mer–Tours](https://www.sncf-connect.com/train/trajet/mer/tours) |
| Mer–Blois is the short onward hop visible in current SNCF timetables; exact 2027 journey times are not yet safe to publish. | [SNCF current departures from Mer](https://www.ter.sncf.com/centre-val-de-loire/se-deplacer/prochains-departs/mer-loir-et-cher-87574194) |

### Château opening information

On the research date, the official page lists, **for 2026**, 9:30–12:30 and 14:00–18:00 from 2 May to 4 September, and 10:00–12:30/14:00–17:00 from 5 September to 30 April, with Tuesday closure in the latter period. The current full individual price is €7 ([official practical information](https://www.chateau-talcy.fr/visiter/informations-pratiques)). **Do not publish these as 2027 hours/prices:** July 2027 availability, including whether a private wedding affects visiting, is **UNVERIFIED**. Link to the official page and check it again in 2027.

### Practical transport wording for the draft

> **Train:** Mer is the closest station named by the Château de Talcy’s official visitor information, about 7 km from the château. Current regional services connect Mer with Blois, Tours and Orléans. **[The couple must supply the final last-mile option: shuttle, taxi or car.]** Check SNCF schedules for the wedding weekend before booking.

> **Car:** From Orléans, the château’s official directions use A10 exit 16 (Mer/Chambord) then D15; from Blois, N152 to Mer then D15. **[Replace with directions to the actual venue and confirmed parking information.]**

No official source reviewed establishes a regular public shuttle from Mer station to the wedding venue. That service is **UNVERIFIED**; do not imply that guests can easily walk, take a bus, or book a shuttle unless the couple confirms it.

### Required placeholders (do not launch with brackets)

- `[NOM ET ADRESSE EXACTS DU LIEU]`, GPS coordinates and venue phone/contact.
- `[HEURE D’ARRIVÉE]`, `[HEURE DE CÉRÉMONIE]`, `[HEURE DE FIN]`, and countdown/calendar equivalents in UTC.
- `[PARKING / PARKING PMR / ENTRÉE PIÉTONS]`, accessible route and wet-weather fallback.
- `[NAVETTE GARE DE MER / BLOIS]`, timetable, booking requirement, return journey, or taxi details.
- `[HÉBERGEMENTS / ZONE CONSEILLÉE / DATE DE BLOC DE CHAMBRES]`.
- `[CONSIGNE POUR LA VISITE DU CHÂTEAU]`: optional independent visit, link to official 2027 hours, and explicit statement that it is not necessarily the wedding venue.

## 8. Image sources

### Sources and exact reuse conditions

Download rather than hotlink: self-hosting avoids third-party tracking and makes responsive optimisation possible. Check the individual asset page on the day it is selected. A source’s general openness does not clear privacy, publicity, trademarks or depicted artwork.

| Source | Licence / attribution requirement and practical credit |
|---|---|
| **Biodiversity Heritage Library (BHL)** — botanical plates: [collection](https://www.biodiversitylibrary.org/), [copyright/reuse](https://about.biodiversitylibrary.org/help/copyright-and-reuse) | **Per item.** `Public domain` has no licence requirement and may be reused; `No known copyright` requires caution; in-copyright items are often **CC BY-NC-SA 4.0** with attribution, non-commercial use and share-alike. BHL prefers `Image courtesy of Biodiversity Heritage Library. http://biodiversitylibrary.org`. Also name the original artist/title/holding library and link the item. Choose only public-domain items for the simplest workflow. |
| **Gallica / BnF** — old French plates: [collection](https://gallica.bnf.fr/), [conditions](https://gallica.bnf.fr/accueil/fr/html/conditions-dutilisation-de-gallica) | Most scans reproduce public-domain works. **Non-commercial reuse is free with mandatory source credit**; commercial reuse is paid/licensed. Credit exactly `Source gallica.bnf.fr / Bibliothèque nationale de France` or `Source gallica.bnf.fr / BnF`, plus author/title/item URL. Partner-library and third-party items have different conditions. This is a public-information reuse condition, not a blanket CC0 declaration. |
| **Public Domain Image Archive / Public Domain Review** — curated engravings: [PDIA](https://pdimagearchive.org/), [reuse rules](https://pdimagearchive.org/reusing-images), [rights labels](https://pdimagearchive.org/rights-labelling-on-our-site) | Choose assets marked **Public Domain Worldwide** and **No Additional Rights**. Attribution is not required but appreciated; PDIA makes no additional rights claim to its edits. Use `Title — Artist, via Public Domain Image Archive, item URL, original source institution`. Check both labels and the original institution when certainty is needed. |
| **Rijksmuseum** — botanical drawings and paper/texture details: [collection](https://rijksmuseum.nl/en/collection), [data policy](https://data.rijksmuseum.nl/policy) | Per item: **Public Domain Mark or CC0** permits use; some items are **CC BY 4.0**, requiring Rijksmuseum credit; other items are restricted. Credit is requested even when not required: `Title — Artist, Rijksmuseum, Amsterdam, object URL, CC0/PDM`. |
| **Smithsonian Open Access** — natural history illustrations: [search CC0](https://si.edu/search/images?edan_fq%5B0%5D=media_usage%3ACC0), [FAQ](https://www.si.edu/openaccess/faq) | Only items displaying **CC0** are unrestricted for commercial/non-commercial use without attribution. Recommended caption is **title, author, source, licence, source URL**. Non-CC0 assets have different terms; third-party rights may remain. |
| **Wikimedia Commons** — Loire/château views and botanical scans: [Commons](https://commons.wikimedia.org/), [reuse guidance](https://commons.wikimedia.org/wiki/Commons:Reusing_content_outside_Wikimedia) | **Per file:** public domain (attribution usually recommended, not strict), **CC BY** (credit + licence link + changes), **CC BY-SA** (same plus share-alike), or **CC0**. Use TASL: `Title — Author — Source URL — Licence URL`, and `Cropped/retouched from original` when applicable. Do not assume every file is public domain. |
| **Unsplash** — modern summer/garden/wedding photography: [search](https://unsplash.com/), [licence](https://unsplash.com/license) | Custom **Unsplash License**, not CC0. Free commercial/non-commercial use and modification; no attribution required; no unaltered resale or competing image library. Optional credit: `Photo by [Photographer] on Unsplash`, linked to the photo/profile. Check depicted people/brands separately. |
| **Pexels** — modern photography: [search](https://www.pexels.com/), [licence](https://www.pexels.com/license/) | Custom **Pexels License**. Free use/modification; no attribution required; no unaltered resale, offensive depiction of identifiable people, implied endorsement, stock redistribution or trademark use. Optional official style: `by [Contributor] via Pexels`. Some item pages may instead be marked CC0; follow the item. |
| **Openverse** — discovery across open collections: [search](https://openverse.org/), [about](https://openverse.org/about) | A search engine, **not a licence**. It indexes public-domain/CC assets but explicitly does not verify each licence or attribution. Follow through to the source, verify, then apply that source’s terms. Useful one-click attribution is a starting point only. |

For textures, crop a blank margin or low-detail paper area of a public-domain plate rather than searching for an arbitrary “free texture” site. Avoid prominent text/signatures in crops, and note the crop in the credit.

### Useful search terms

**Loire and place imagery**

- `Loire Valley engraving`, `Loire pittoresque`, `Val de Loire gravure`, `Touraine pittoresque`
- `Blois gravure`, `Blois illustrated`, `Château de Blois old print`
- `Château de Talcy`, `Talcy Loir-et-Cher`, `Beauce landscape`, `Petite Beauce Blésoise`
- `Loire river botanical illustration`, `Loire valley vintage postcard`
- On Commons/Openverse: `Loire Valley in art`, `Châteaux of the Loire Valley`, `Blois`, `Talcy`

**Botanical and wedding ornament**

- `botanical engraving`, `botanical illustration plate`, `botanical etching`, `gravure botanique`
- `Flora Parisiensis`, `Recueil des plantes`, `herbier`, `plantes potagères`
- `Salvia officinalis`, `Salvia botanical`, `sage leaf engraving`, `sauge gravure`
- `wild flowers summer botanical`, `fleurs champêtres gravure`, `garden rose engraving`
- `orange flowers botanical`, `warm botanical plate`, `olive branch engraving`
- `Hortus Malabaricus`, `Elizabeth Twining natural orders plants`, `Pierre Bulliard Flora Parisiensis`

**Modern photography**

- `Loire valley France summer`, `French countryside summer`, `summer garden wedding`
- `sage green wedding`, `sage botanical`, `warm wildflowers`, `outdoor wedding table summer`
- `French wedding garden`, `wedding botanical stationery`, `summer château garden`

### Credit/derivation workflow

1. Save the original item page URL, author, title, source institution, exact licence and the date checked.
2. Prefer **PDM/CC0** for ornament and Unsplash/Pexels for contemporary photography. Do not use identifiable strangers as a proxy for the couple or their guests.
3. Record every crop, colour change, retouch and generated width in a small credits manifest. For CC BY 4.0, attribution must include appropriate credit, licence link and modification notice ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.en)); CC0 has no attribution condition ([CC0](https://creativecommons.org/publicdomain/zero/1.0/deed.en)).
4. Put concise credits in a footer link or a dedicated credits area, not in meaningful image `alt` text. Keep the original files privately so later derivatives retain provenance.
5. When the couple supplies real photographs, get their explicit approval for page, social preview and any identifiable guests, strip EXIF/private metadata, and preserve the same width/format generation pipeline.

## Sources

### Structure and accessibility

- W3C, semantic landmarks: https://www.w3.org/WAI/WCAG22/Techniques/html/H101
- web.dev, headings and landmarks: https://web.dev/articles/headings-and-landmarks
- WebAIM, skip navigation: https://webaim.org/techniques/skipnav/
- MDN, `scroll-behavior`: https://developer.mozilla.org/en-US/docs/Web/CSS/scroll-behavior
- MDN, accessibility media queries: https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Media_queries/Using_for_accessibility
- W3C, WCAG 2.2: https://www.w3.org/TR/WCAG22/
- W3C, target size: https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum
- W3C, focus appearance: https://www.w3.org/WAI/WCAG22/Understanding/focus-appearance.html
- W3C, reflow: https://www.w3.org/WAI/WCAG22/Understanding/reflow.html
- W3C, contrast: https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html
- W3C, resize text: https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html
- W3C, text spacing: https://www.w3.org/WAI/WCAG22/Understanding/text-spacing
- W3C, alt decision tree and decorative images: https://www.w3.org/WAI/tutorials/images/decision-tree and https://www.w3.org/WAI/tutorials/images/decorative
- W3C, functional images: https://www.w3.org/WAI/tutorials/images/functional
- W3C, page language: https://www.w3.org/WAI/WCAG22/Techniques/html/H57
- W3C, disclosure FAQ: https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/examples/disclosure-faq
- axe-core: https://github.com/dequelabs/axe-core and https://www.npmjs.com/package/@axe-core/cli
- Pa11y and Pa11y CI: https://github.com/pa11y/pa11y and https://github.com/pa11y/pa11y-ci
- Lighthouse: https://github.com/GoogleChrome/lighthouse and https://developer.chrome.com/docs/lighthouse/overview/
- WebAIM contrast checker: https://webaim.org/resources/contrastchecker/

### Performance

- Web Vitals: https://web.dev/articles/vitals
- web.dev, image performance: https://web.dev/learn/performance/image-performance
- web.dev, responsive images: https://web.dev/articles/serve-responsive-images
- web.dev, responsive preloading: https://web.dev/preload-responsive-images
- web.dev, native lazy loading: https://web.dev/lazy-loading-images
- web.dev, font optimisation: https://web.dev/learn/performance/optimize-web-fonts
- web.dev, critical preload: https://web.dev/articles/preload-critical-assets
- web.dev, font best practices: https://web.dev/articles/font-best-practices
- MDN, image formats: https://developer.mozilla.org/en-US/docs/Web/Media/Formats/Image_types
- MDN, `<img>`: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/img
- ImageMagick formats and WebP options: https://imagemagick.org/formats and https://imagemagick.org/webp

### JavaScript features and privacy

- MDN, `Date`: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date
- MDN, `Intl.DateTimeFormat`: https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/DateTimeFormat
- timeanddate, Paris zone and 2027 DST: https://www.timeanddate.com/time/zone/france/paris and https://www.timeanddate.com/time/change/france/paris?year=2027
- RFC 5545: https://www.ietf.org/rfc/rfc5545.html and https://icalendar.org/iCalendar-RFC-5545/3-3-5-date-time.html
- Google Calendar add-yourself links: https://developers.google.com/workspace/calendar/api/concepts/inviting-attendees-to-events
- Google Maps URLs: https://developers.google.com/maps/documentation/urls/get-started and https://developers.google.com/maps/documentation/urls/quick-reference
- Google Maps Platform terms: https://cloud.google.com/maps-platform/terms
- CNIL cookies/external-content FAQ: https://www.cnil.fr/fr/cookies-et-autres-traceurs/regles/cookies/FAQ
- CNIL cookie law: https://www.cnil.fr/fr/cookies-et-autres-traceurs/regles/cookies/que-dit-la-loi
- OpenStreetMap copyright and tiles: https://www.openstreetmap.org/copyright/en and https://operations.osmfoundation.org/policies/tiles
- Google Forms publishing and prefill: https://support.google.com/docs/answer/2839588
- MDN, Intersection Observer: https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API
- MDN, `prefers-reduced-motion`: https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion
- MDN, MediaQueryList: http://developer.mozilla.org/en-US/docs/Web/API/MediaQueryList

### AWS hosting and prices (verified 16 December 2026)

- S3 static hosting and website endpoints: https://docs.aws.amazon.com/AmazonS3/latest/userguide/WebsiteHosting.html and https://docs.aws.amazon.com/AmazonS3/latest/userguide/WebsiteEndpoints.html
- S3 enable website hosting: https://docs.aws.amazon.com/AmazonS3/latest/userguide/EnableWebsiteHosting.html
- CloudFront OAC: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html
- CloudFront secure static website: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/getting-started-secure-static-website-cloudformation-template.html
- CloudFront default root object: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/DefaultRootObject.html
- CloudFront managed response headers: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-response-headers-policies.html
- S3 object metadata: https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingMetadata.html
- AWS CLI `cp`, `sync`, `head-object`: https://docs.aws.amazon.com/cli/latest/reference/s3/cp.html, https://docs.aws.amazon.com/cli/latest/reference/s3/sync.html, https://docs.aws.amazon.com/cli/latest/reference/s3api/head-object.html
- IANA media types: https://www.iana.org/assignments/media-types
- ACM overview and pricing: https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html and https://aws.amazon.com/certificate-manager/pricing
- Route 53 routing and pricing: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-to-cloudfront-distribution.html and https://aws.amazon.com/route53/pricing/
- CloudFront pay-as-you-go and flat-rate pricing: https://aws.amazon.com/cloudfront/pricing/pay-as-you-go/ and https://aws.amazon.com/cloudfront/pricing/
- S3 pricing: https://aws.amazon.com/s3/pricing/
- CloudFront invalidation pricing: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PayingForInvalidation.html

### Metadata

- Open Graph protocol: https://ogp.me/
- Meta sharing for webmasters: https://developers.facebook.com/docs/sharing/webmasters
- X summary-large-image documentation, archived January 2026: https://web.archive.org/web/20260112050218/https://developer.x.com/en/docs/x-for-websites/cards/overview/summary-card-with-large-image
- Google canonical: https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls
- Google Event structured data: https://developers.google.com/search/docs/appearance/structured-data/event
- Google `noindex`: https://developers.google.com/search/docs/crawling-indexing/block-indexing
- Google favicon: https://developers.google.com/search/docs/appearance/favicon-in-search
- web.dev adaptive favicon: https://web.dev/articles/building/an-adaptive-favicon
- Lighthouse Apple touch icon: https://developer.chrome.com/docs/lighthouse/pwa/apple-touch-icon
- Google title and description guidance: https://developers.google.com/search/docs/appearance/title-link and https://developers.google.com/search/docs/appearance/snippet

### Talcy

- BANATIC commune record: https://www.banatic.interieur.gouv.fr/commune/41253-Talcy
- Official commune website: https://mairietalcy.sitew.org/
- Official Château de Talcy visitor information: https://www.chateau-talcy.fr/visiter/informations-pratiques
- Blois Chambord Tourist Office château record: https://www.bloischambord.com/visites-et-activites/le-patrimoine/chateau-de-talcy-talcy-fr-333972
- SNCF Mer station and departures: https://www.ter.sncf.com/centre-val-de-loire/se-deplacer/gares/mer-loir-et-cher-87574194 and https://www.ter.sncf.com/centre-val-de-loire/se-deplacer/prochains-departs/mer-loir-et-cher-87574194
- SNCF Connect Mer–Tours: https://www.sncf-connect.com/train/trajet/mer/tours

### Image licensing

- BHL copyright/reuse: https://about.biodiversitylibrary.org/help/copyright-and-reuse
- Gallica conditions: https://gallica.bnf.fr/accueil/fr/html/conditions-dutilisation-de-gallica
- PDIA reuse and rights labels: https://pdimagearchive.org/reusing-images and https://pdimagearchive.org/rights-labelling-on-our-site
- Public Domain Review reuse: https://publicdomainreview.org/reusing-material
- Rijksmuseum policy: https://data.rijksmuseum.nl/policy
- Smithsonian Open Access FAQ: https://www.si.edu/openaccess/faq
- Wikimedia Commons reuse: https://commons.wikimedia.org/wiki/Commons:Reusing_content_outside_Wikimedia
- Unsplash licence: https://unsplash.com/license
- Pexels licence: https://www.pexels.com/license/
- Openverse about: https://openverse.org/about
- Creative Commons CC BY 4.0 and CC0: https://creativecommons.org/licenses/by/4.0/deed.en and https://creativecommons.org/publicdomain/zero/1.0/deed.en
