# Gate Review — `research/01-trends-and-references.md`

**Reviewer:** LongCat-2.5 (independent review agent)
**Date:** 2026-12-16
**Report under review:** `/home/clementduveau/Documents/code-projects/clemetlouis/research/01-trends-and-references.md`
**Verdict:** **FIX** — usable for the three moodboards after the corrections below. No fabricated core references found; the contrast tables are exact. The problems are dead URLs, a false "everything verified" claim, and several factual/prose errors.

---

## 1. Contrast recomputation (task 1)

**Script:** `/tmp/opencode/review01/contrast-ratio.js` (WCAG 2.x relative luminance, independent implementation).
**Method:** recomputed every pairing in §4 for all 10 palettes and compared with the report's numbers (tolerance 0.02).

### Result: 0 numeric mismatches

All 76 values in the ten palette tables match my recomputation to the reported precision. The formula in §4 ("Formula used") is correct. The ranges in "The contrast problem" are also correct: orange-on-light 1.97–3.84, sage-on-light 1.98–3.28.

### Mismatches (prose only — the tables are right)

| Location | Report says | Reality | Fix |
|---|---|---|---|
| §4, "The contrast problem", bullet 1 | "Only the darker burnt oranges (#B85C38, #C75B3A) pass AA Large for text at 18pt+." | Also **#CC6B45 = 3.34** and **#D4704A = 3.06** pass AA Large (≥3:1). | Add both, or say "the four deepest oranges (#B85C38, #C75B3A, #CC6B45, #D4704A)". |
| §4, "The contrast problem", bullet 2 | "Only the deepest sage (#6B8E6F, #6F8B6E) pass AA Large." | Also **#7A9472 = 3.02** and **#728B6A = 3.28** pass AA Large. | Add both. |
| §4, "Summary: which palette to choose" | "Maximum accessibility (orange/sage text at large sizes) → **Palette 3**." | Highest orange-on-light is **Palette 5** (#B85C38, 3.84); highest sage-on-light is **Palette 9** (#728B6A, 3.28). Palette 3 is 3.63 / 3.16. | Change to "Palette 5 for orange text, Palette 9 for sage text; Palette 3 if you want one palette that is good at both." |
| §4, palette tables 3 and 5 | Lists a "Light on Orange" row. | "Light on Orange" is mathematically identical to "Orange on Light" (contrast is symmetric), so the row is redundant; and there is no "Light on Sage" row, so the set is inconsistent. | Either drop the "Light on …" rows or add "Light on Sage" for all ten. |

**Note:** the report's central rule — orange/sage are fills and accents, dark brown carries reading text — is correct and is the most useful finding in the document.

---

## 2. URL audit (task 2)

I opened 40+ cited URLs. Status below. "Matches" means the report's description agrees with what the live page shows.

### Live and matching

| URL | Status | Notes |
|---|---|---|
| https://www.awwwards.com/sites/getting-married | Live | "Nominee, Dec 6 2026"; animated panels, easter eggs, rearrangeable gallery, face-making guestbook, watch hands/torn paper, physical-invitation link — all match. |
| https://wedding.s-tmro.com/ | Live | Real invitation (Yuri Kunimatsu & Tomoro Sugawara, 29 Nov 2026). |
| https://www.awwwards.com/sites/wedding-invitation-y-t | Live | "Honorable Mention, Oct 26 2026"; architecture concept and #F7F7F7 palette match. |
| https://www.awwwards.com/sites/susie-jay-a-journey-of-love | Live | "Honorable Mention, Jun 13 2026"; 3D nav, countdown/RSVP/FAQ, #FFFFFF/#222222 — match. |
| https://wanjadoering.de/en/projects/06_ring-reise/ | Live | Nine stations, wax seal, scroll-locked frames, 3D ring, FPS-adaptive — match. |
| https://www.involvedigital.com/case-studies/ryan-wilkins-wedding | Live | 288 AVIF frames, private links, JS-off/2G fallback, reduced-motion push-in off, seven stills — match. |
| https://farrel.cc/work/pa-wedding-invitation/ | Live | Eight beats, "single long path seen from above", Shafa Inayah, 1,000+ guests, story-before-RSVP — match. |
| https://puspa-amin.framer.website | Live | Archive is live; personal details redacted — matches. |
| https://ezakaagency.com/work/chris-and-tina/ | Live | Stationery sheets, clifftop photographed four times, searchable seating map — match. |
| https://www.csswinner.com/details/tonami-ayano-wedding-invitation/19472 | Live | SOTD 15 Oct 2026; star/flowers/day-to-night — match. |
| https://alvaroyraquel.es/en/ | Live | Travel/cartography scrollytelling — match. |
| https://www.csswinner.com/details/our-next-destination/19348 | Live | Star 20 Aug 2026 — match. |
| https://ido2026.com | Live | "Sunset Editorial" palette/fonts verified in the page source: `#FBF4EB`, `#904134`, Cormorant Garamond + Hanken Grotesk. **But** the "five tabs on phone, nine on desktop" and "12 pages" claims are UNVERIFIED (the live home page shows an 8-item nav and "FAQs 13 answers"). |
| https://www.dunclyde.com/work/harutyunyan-events | Live | CSSDA Best Innovation/UI/UX/Special Kudos — match. |
| https://www.awwwards.com/sites/veley-ross-wedding | Live | SOTD Aug 20 2019, 7.5/10, infinite canvas + grid — match. The claim "still referenced as a gold-standard wedding site in 2026 articles" is **UNVERIFIED** (no source given). |
| https://createtoday.io/examples?category=wedding | Live | 66 sites; 63.9% text-over-full-width-image, 87.9% photography, 43.1% vs 7.5% serif — match. **But** see the "47" error in §3. |
| https://maisonrsvp.ca/journal/wedding-website-design-trends-2026 | Live | All quoted lines verified ("fifteen seconds one-handed", "single considered scroll", "if you removed it…", "fourteen elements fading in… nervous, not luxurious"). Actual title is "Wedding Website Design Trends 2026: What's Changing, and What's Just Noise", not "Editorial Guide". |
| https://weddnesday.com/articles/wedding-website-trends-2026 | Live | Real article (1 Sep 2025, updated 14 Nov 2026). **Does not contain "91%"** — see §3. |
| https://crivando.com/blog/wedding-website-design | Live | "Pale grey text on cream… disappears entirely in sunlight", "Uncle Steve wants chicken or fish", "laptop view will almost always look fine" — all verified. |
| https://alwaysandforever.ca/blog/wedding-website-mistakes | Live | "If the button isn't obvious within three seconds…" — verified. |
| https://ourvows.app/blog/wedding-website-design-tips | Live | "Music that starts as soon as the page opens startles guests…" — verified. |
| https://emilyfostercreative.com/2026-website-trends-for-wedding-event-pros/ | Live | Real article; no specific claim attributed to it in the report. |
| https://davidsbridal.com/…manifesto, https://fashionablywed.com/…, https://www.byblacktieoptional.com/…, https://meadowandaisle.com/…, https://petalandbloomtechmarketing.com/…, https://www.avelawhite.com/… | Live | Listed as sources; no specific claim attributed, so nothing to check. |
| https://www.useceremo.com/templates/minimal | Live | "Gallery wall… serif… long hairline", four themes incl. Obsidian — match. |
| https://birevet.com/en/invitation-themes/editorial | Live | "built from type alone… magazine cover, not wedding card" — match. |
| https://runable.com/templates/minimal-editorial-wedding-invitation-website-… | Live | "warm white, dark forest green, high-contrast serif display type, small uppercase utility labels, large stacked headings" — match. |
| https://studioamorae.com/journal/best-editorial-wedding-website-examples | Live | Three demo sites (Couture / Signature / Editorial) — match. |
| https://httpster.net/ | Live | 3,116 websites — match. "Submissions closed since May 2025" is **UNVERIFIED** (about page only says "currently closed"). |
| https://itomdev.com | Live | Cormorant Garamond + Inter, 100/100 Lighthouse, FLIP lightbox, double-layer DOM virtualization up to 1,000 photos — match. |
| https://fontsinuse.com/uses/64890/norrlands-wedding-website | Live | Malin Gyllensvaan flower artwork — match. The "showcased on FWA/Awwwards" is about the designer (Hey Topher), not this site. |
| https://commons.wikimedia.org/wiki/Category:Château_de_Talcy | Live | 60 files (report says "50+", true). Specific file author is wrong — see §2.1. |
| https://valdeloire.org/en/image-library | Live | "over 3,500 images", CC BY-NC-SA 4.0 — match. |
| https://www.hippopx.com/en/loire-valley-castle-france-479422 | Live | CC0, 4896×3672 — match. |
| https://www.meshy.ai/textures/paper | Live | 53 seamless paper textures, CC0, includes cream/rough watercolour and handmade cotton — match. |
| https://opengameart.org/content/cc0-watercolor-textures | Live (via curl) | "Twelve watercolor textures with zero copyright restrictions" — match. |
| https://livepbr.com/textures/cold-press-watercolor-cotton-paper/ | Live | CC0 1.0 — match. |
| https://ursafrank.itch.io/a4-paper-scans | Live | CC0, 24 scans incl. cold-pressed watercolour — match. |
| https://www.pictureboxblue.com/botanicals/ | Live | Public domain; Edwards' Botanical Register 120+, Grasset, Séguy's Floréal — match. |
| https://pdvisions.com/?kind=illustration&subject=plants | Live | Aggregated public domain / CC0 — match. |
| https://www.reusableart.com/vignettes/floral-designs | Live | **Number wrong** — see §2.2. |
| https://www.rawpixel.com/board/1267418/… | Live | Verneuil 1896, CC0, 72 results — match. |

### Dead or unreachable (contradicts the report's "all URLs verified as accessible")

| URL | Status | Note |
|---|---|---|
| https://yourweddingsite.today/blog/current-wedding-website-design-trends | **502** (also 502 on http, www, and homepage) | The report's heaviest source (91%, two typefaces, blush, dark mode). Content is real — the search index returns the full article and it does say "Over 91% of wedding website visits in 2026 arrive on a mobile device" and "The best wedding websites in 2026 use exactly two typefaces" — but the URL is currently dead. |
| https://skyerworks.com/work/ido2026/ | **403, domain suspended** (`cgi-sys/suspendedpage.cgi`) | The ido2026 design-system details are only partly verifiable from the live site. |
| https://pixy.org/6141621/ | **404** | Pixy has been redesigned ("Coming soon"); the old ID is gone. The report's "4,896 × 3,672px" matches the Hippopx image exactly, so this looks like a duplicate/misattribution. |
| https://charlestonweddingsmag.com/feature/hot_off_the_presses | **404** | Cited as a stationery source. |
| https://www.paperpaper.co/blogs/journal/check-out-these-16-wedding-invitation-trends-for-2025 | **402** (bot protection) | Probably live in a browser; UNVERIFIED. |
| https://karinaevelynweddings.com/entertainment/sage-green-and-orange-wedding | **403** | UNVERIFIED. |
| https://placesofearth.com/monuments/france/chateau-de-talcy/ | **403** | UNVERIFIED. |
| https://bertrandrieger.com/folio/180/chateau-de-talcy.html | **429** | UNVERIFIED. |
| https://www.publicdomainpictures.net/en/view-image.php?image=72029&picture=watercolor-paper | **403** | Report says CC0; UNVERIFIED. |
| https://www.rawpixel.com/image/556549/… and /image/13973696/… | **403** | Board is live; the two individual images are UNVERIFIED. |

### 2.1 Invented / misattributed reference

**§5.2, "Key images"**: the report lists
> "Château de Talcy - façade côté jardin avec la tour-porche — 7,500 × 5,335px, CC BY-SA (Asmoth)"

The actual Commons file is **"Château de Talcy - façade côté jardin avec la tour-porche et la cour d'honneur.jpg"**, 7,500 × 5,335, CC BY-SA 4.0, author **Rolf Kranz** (uploaded 3 Oct 2026, Wiki Loves Monuments 2026). The title is truncated and the author "Asmoth" is **not** the author of this file. Fix: correct the title and attribute Rolf Kranz / CC BY-SA 4.0. (If "Asmoth" refers to a different file, name that file explicitly — UNVERIFIED.)

### 2.2 Number misattribution

**§5.1, Reusable Art**: report says "4,755+ free public domain floral borders and vignettes from old books".
The site says "over 4,755 free downloadable public domain images" for the **whole collection**; the floral borders/vignettes category has **308** images (the broader "Borders, Vignettes & Page Spacers" category). Fix: "308 floral borders and vignettes; 4,755+ images in the full collection."

### 2.3 Licensing mischaracterisation

**§5.1 heading** says "Sources (all public domain / CC0)" but includes **Century Library** (`centurylibrary.com/shop/...`), which is a **commercial shop** ("Save to moodboard", cart, sign-in). Nothing on the page states public domain or CC0. Fix: move it to a "commercial stock (check licence)" list or remove it.

---

## 3. Trend claims (task 3)

### Supported by the cited sources
- Mobile-first / "91% of wedding website visits arrive on mobile" — Your Wedding Site (verified via search index; URL currently 502).
- "Exactly two typefaces", script at headline scale only, editorial serif 60–120px, earthy palettes replacing blush, dark mode "genuinely luxurious" — Your Wedding Site (verified via index).
- Full-bleed hero 63.9% / photography 87.9% / serif 43.1% vs 7.5% — CreateToday (verified).
- "Restraint is the luxury signal", "fourteen elements fading in… nervous", "if you removed it, would anything be lost?" — Maison RSVP (verified).
- "Pale grey on cream disappears in sunlight", "Begin Your Journey… Uncle Steve", "laptop view will almost always look fine" — Crivando (verified).
- "If the button isn't obvious within three seconds…" — Always & Forever (verified).
- "Music… startles guests" — OurVows (verified).
- "Vivid, neon colors are taking a backseat…" — Daydream Paper Studio (verified).
- Award-site descriptions in §2 — verified one by one (see table above).

### Author's opinion presented as fact
- §1: "**Cinematic scroll storytelling.** … This is the dominant creative technique in the space." The sources show it is a technique used by award sites; "dominant" is the author's judgement with no data.
- Key Takeaway 6 / §2: "The strongest creative reference for this project" — opinion.
- §2.7 "The 'stationery unfolds' metaphor is powerful" — opinion.
- §2.13 "Still referenced as a gold-standard wedding site in 2026 articles" — **UNVERIFIED**, no source.
- §5.5 "This style works as placeholder… and can coexist with real photos" — opinion.
- §1 "Restraint is the luxury signal" is supported by Maison RSVP, but the report then proposes many scroll-driven reveals, which sits uneasily with its own rule.

### Outdated / weak
- **§1 "Stationery trends that translate to web"** is synthesised from 2025 articles (TheWed, Bodega Press, LA Times, Charleston Weddings, Paper Paper Co, The Wedding Edition, Daydream, Greenvelope). One is 404, one is 402, and the report attributes no specific claim to a specific article, so the eight bullets are **partly UNVERIFIED**. They are plausible but generic.
- **§1 "Over 91% of wedding website visits now arrive on mobile (Your Wedding Site, 2026; Weddnesday, 2025)"** — Weddnesday does not state 91%; only Your Wedding Site does. Fix the attribution.
- **§1 "63.9% of 47 measured wedding websites use a text-overlay-on-full-width-image hero layout"** — the denominator is wrong. CreateToday's page says "Text over a full-width image 63.9% (39)"; 39/61 = 63.9%. The "47" on that page is the **median number of navigation links across 47 sites**, not the hero-layout sample. Fix: "63.9% (39 of 61 measurable sites)".

---

## 4. Usefulness for the three moodboards (task 4)

### Worth carrying forward
- **The contrast rule and the ten palettes.** The tables are numerically exact. The "dark text on orange/sage fills" rule alone will keep the moodboards out of trouble. Pick one palette and derive tokens from it.
- **Loire/Talcy imagery.** Wikimedia Commons (60 files, CC BY-SA 4.0) and Mission Val de Loire (3,500+, CC BY-NC-SA 4.0) are real, local, and free. The specific Talcy photos (tour-porche, jardins, pressoir, pigeonnier, aerial) are exactly the right anchors.
- **Verneuil / Art Nouveau botanicals** (rawpixel, CC0) and **Meshy paper textures** (53, CC0) are strong, licence-safe placeholders.
- **"One view across the day"** (Chris & Tina) is a genuinely good, low-risk creative device for the timeline.
- **The illustrated map** idea for "Lieu et accès" is useful and stays useful after real photos arrive.
- **ido2026's warm-paper + rust + Cormorant/Hanken system** is the closest existing reference to this project's palette.

### Clichés the report itself warns about, then proposes
- **Envelope-opening hero** (§6 Hero Idea A) — the report lists "envelope-as-metaphor" as a stationery trend, and the same device is used by Chris & Tina, Ring Journey and ryan-wilkins. It is now an award-site trope, not a differentiator.
- **Countdown** (§6 RSVP Idea B) — §3 lists countdown timers as "aesthetically dated", then proposes "J-214".
- **Travel/journey metaphor** (§6, and the Alvaro Saez reference) — already the entire structure of at least one CSS Winner Star site.
- **Botanical frame hero** (§6 Hero Idea C) and **watercolour florals** — ubiquitous; Daydream lists watercolour florals as a 2025 trend, which is a signal they are widespread, not distinctive.
- **Script at headline scale** — the report says to allow it, but for a French wedding it is the single most template-coded choice there is.

### Missing directions (most important gap)
1. **Nothing specific to a French Loire-valley summer wedding.** The creative ideas are generic (envelope, path, timeline, map). Missing: Talcy's actual Renaissance vocabulary (tour-porche, pigeonnier, pressoir, cour d'honneur, gardens), the Loire light/river, the French formal garden, local Touraine wine, July light, guinguette/dîner dansant culture, the château's Ronsard/Salviati history, Blois/Mer geography, and the Mission Val de Loire visual identity.
2. **Text-over-photography contrast.** The report's "strongest" hero (Idea B, type over a Talcy photo) has no scrim/overlay contrast guidance. This is the highest-risk usage on the page and is absent from §4.
3. **No dark-mode palette**, despite listing dark mode as an emerging direction.
4. **No semantic token set** (hover/focus/disabled/active, overlays, borders) — only raw pairings.
5. **No French-language typographic direction** (e.g. Didot/Bodoni/French Renaissance connections, Imprimerie nationale, French text setting conventions) even though the page is French.
6. **No RSVP/form design** beyond "make it a button", despite the project using a Google Form.
7. **Accessibility beyond contrast** (focus states, reduced motion, tap-target sizes, alt text) is mentioned only as clichés, not as a spec.
8. **The fixed orange + sage combination's cultural resonance** is unexplored (terre cuite + sauge; the 1970s retro risk; how to keep it from reading as a generic "terrachte-sage" Pinterest palette).

---

## 5. Verdict and fixes

**Verdict: FIX.**

The report is not blocked: the contrast tables are exact, most references are real and accurately described, and the core design rule (dark text, orange/sage as fills) is correct. But it cannot go into the moodboard phase as-is.

### Blocking issues (must fix before use)
1. **False verification claim.** The final line says "All URLs verified as accessible at time of research. Items marked UNVERIFIED: none." At least four cited URLs are dead/unreachable today: `yourweddingsite.today` (502), `skyerworks.com/work/ido2026/` (403 suspended), `pixy.org/6141621/` (404), `charlestonweddingsmag.com/feature/hot_off_the_presses` (404). Fix: re-check every URL, mark dead ones, and replace or remove the claims that depend on them.
2. **Dead primary source for the headline statistic.** "91% mobile" and "two typefaces" both come from `yourweddingsite.today`, which is 502. The content is real (indexed), but the moodboard builder cannot open it. Fix: cite the archived/indexed version or find a live corroborating source; note the URL is unstable.
3. **Misattributed Commons author.** §5.2 credits "Asmoth" for a photo actually by Rolf Kranz. Fix the attribution and the truncated title.

### Top fixes (ordered)
1. Re-verify all URLs; delete or replace the four dead ones; change "Items marked UNVERIFIED: none" to an honest list.
2. Fix §4 prose: add #CC6B45 and #D4704A to the AA-Large oranges, add #7A9472 and #728B6A to the AA-Large sages, and correct the "Maximum accessibility → Palette 3" row (Palette 5 for orange, Palette 9 for sage).
3. Fix the "63.9% of 47" denominator (39 of 61) and the Weddnesday 91% attribution.
4. Fix the Reusable Art number (308 floral, not 4,755) and remove Century Library from the "public domain / CC0" list.
5. Add the missing Loire/Talcy-specific creative direction and the text-over-photo contrast guidance — these are the two biggest gaps for the moodboards.
6. Drop or re-frame the cliché ideas the report itself flags (envelope opening, countdown, journey metaphor, botanical frame).

### UNVERIFIED (not corrected, per instructions)
- `skyerworks.com/work/ido2026/` design-system details not visible on the live site (nav tab counts, "12 pages").
- `httpster.net` "submissions closed since May 2025".
- `createtoday.io` hero-layout denominator (inferred as 61 from 39/63.9%).
- `bertrandrieger.com`, `publicdomainpictures.net`, `placesofearth.com`, `karinaevelynweddings.com`, `paperpaper.co`, rawpixel individual image pages (blocked, not necessarily dead).
- The eight stationery-trend bullets (no per-article attribution).
- "Asmoth" as a Talcy photographer.
