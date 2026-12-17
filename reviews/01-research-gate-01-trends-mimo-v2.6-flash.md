# Review — `research/01-trends-and-references.md`

**Reviewer:** independent gatekeeper (mimo-v2.6-flash)
**Date:** 16 December 2026
**Verdict:** **FIX** — usable after corrections. No fabricated core numbers, but 4 dead sources, 3 misattributions, 2 wrong statistics, a false footer claim, and one unverified venue assumption must be corrected before the three moodboards are built.

**Verification method:** all contrast ratios recomputed independently (`/tmp/opencode/review-contrast-01.js`, WCAG 2.x relative luminance); 77 source URLs status-checked; 40+ pages opened and read in full; SPA content extracted from JS bundles where the page is client-rendered.

---

## 1. Contrast recomputation — all 72 numbers correct, but the conclusions drawn from them are not

**Script:** `/tmp/opencode/review-contrast-01.js` (independent implementation; sRGB → linearise → `L = 0.2126R + 0.7152G + 0.0722B` → `(L1+0.05)/(L2+0.05)`).

**Result: 72/72 reported ratios match my computation to ±0.01. Zero numeric mismatches.** The two range claims also match: orange-on-light 1.97–3.84, sage-on-light 1.98–3.28. The report's §4 formula, thresholds and pass/fail marks in the tables are all correct.

The errors are in the prose that interprets those tables:

| # | Location | What is wrong | Fix |
|---|---|---|---|
| 1.1 | §4 "The contrast problem", 2nd bullet | "Only the darker burnt oranges (#B85C38, #C75B3A) pass AA Large" — **four** oranges pass AA Large: `#C75B3A` 3.63 (P3), `#B85C38` 3.84 (P5), `#D4704A` 3.06 (P7), `#CC6B45` 3.34 (P10). | List all four, or say "the deeper half of the orange range". |
| 1.2 | §4, 3rd bullet | "Only the deepest sage (#6B8E6F, #6F8B6E) pass AA Large" — **four** sages pass: `#6B8E6F` 3.16 (P3), `#6F8B6E` 3.18 (P5), `#7A9472` 3.02 (P7), `#728B6A` 3.28 (P9). | List all four. |
| 1.3 | §4 summary table, row 1 + Palette 3 note | Recommends **Palette 3** for "Maximum accessibility (orange/sage text at large sizes)" and calls it "the safest palette if you want to use orange or sage as text colour in large headings". On that exact criterion **Palette 5 wins**: orange 3.84 vs 3.63, sage 3.18 vs 3.16. | Either change the row to Palette 5, or restate the criterion as "best dark-on-orange for button fills" (where P3 4.10 does beat P5 3.99) and note P5 wins for accent text. Do not leave the two statements contradicting each other. |
| 1.4 | §3 cliché table, "Colour clichés" row 3 | "Orange or sage text on light background — Fails WCAG AA". Overbroad: it always fails AA **Normal**, but passes AA **Large** in 5 of 10 palettes (3, 5, 7, 9-sage, 10-orange). | Reword: "Fails AA for normal text everywhere; passes AA Large only in Palettes 3, 5, 7, 9, 10 — never use for body copy." |
| 1.5 | §4 "WCAG thresholds" table | "Large text (>18pt / >14pt bold)". WCAG defines large as ≥18pt (24px) regular **or** ≥14pt (18.66px) bold. The `>` and the missing px equivalents are a definitional slip. | Use "≥18pt / 24px, or ≥14pt / 18.66px bold". |
| 1.6 | §4 "Formula used", last line | "Computed by script at `/tmp/opencode/contrast-ratio.js`" — an ephemeral `/tmp` path the moodboard builders cannot open; nothing is committed to the repo. | Move the script into `tools/` in the project and cite that path. |
| 1.7 | Palette 10 "Recommended use" | Says "Dark text on sage passes AA Normal" and omits that dark-on-orange is 4.43 (Large only). The table shows it; the prose hides the one thing a builder needs for an orange button. | Add: "orange buttons need ≥18pt bold labels or a darker orange". |

**Not an error:** the central rule (orange/sage are fills and decoration; the dark colour carries all reading text) is correct and is the right takeaway for the moodboards.

**Gap:** the report never computes **orange ↔ sage**, i.e. the two brand colours adjacent to each other (swatches, a sage card with orange label, split panels). If the palette is fixed at two colours, that pairing is the one most likely to be used and the least likely to pass. Compute it before the moodboards choose layouts.

---

## 2. References — live, dead, and description accuracy

### 2.1 Dead / inaccessible (hard failures)

| Source | § | Status | Fix |
|---|---|---|---|
| `charlestonweddingsmag.com/feature/hot_off_the_presses` (#17) | Sources; named in §1 stationery list | **404** | Remove from the "10+ stationery trend articles" claim and from Sources, or find the replacement URL. |
| `paperpaper.co/blogs/journal/check-out-these-16-wedding-invitation-trends-for-2025` (#18) | Sources; named in §1 | **402 (access wall)** | Same. Two of the five sources the §1 stationery list is explicitly attributed to are unreachable. |
| `pixy.org/6141621/` (#68) | §5.2 "CC0 Loire Valley castle landscape (4,896 × 3,672px)" | **404** | Delete. The Loire-photo role is already covered by Wikimedia Talcy and Mission Val de Loire. |
| `skyerworks.com/work/ido2026/` (#43) | §2 reference 10, "Sunset Editorial" case study | **403, body = hosting suspended page** (`suspendedpage.cgi`) — the whole SkyerWorks site is suspended | Replace with `https://ido2026.com/` (live, verified) as the only surviving citation, and drop case-study-only claims (see 2.3). |

Also unreachable to an automated client (treat as **UNVERIFIED**, not dead): `rawpixel.com/image/556549`, `rawpixel.com/image/13973696` (403), `hippopx.com/en/loire-valley-castle-france-479422` (403), `meshy.ai/textures/paper` (403), `publicdomainpictures.net/…watercolor-paper` (403), `karinaevelynweddings.com/…` (403), `placesofearth.com/…` (403), `siteinspire.com/…` (429), `bertrandrieger.com/…` (429).

### 2.2 Opened and read — descriptions that check out (no action)

Verified verbatim or feature-by-feature: **Maison RSVP** (all four quoted lines exact: "if you removed it, would anything be lost?", "fourteen elements fading in on scroll reads as nervous, not luxurious", "phone is the primary canvas… fifteen seconds one-handed", "a piece of film or a magazine spread: a single considered scroll"; date 22 July 2026 ✓) · **Your Wedding Site** (extracted from `assets/index-DAmnPUDc.js`: "over 91% of wedding website visits arrive on a mobile device" ✓, "use exactly two typefaces" ✓, "Script fonts used only at headline scale, never for body text or navigation" ✓, "Equal-size grids of images are the most recognisable characteristic of a template wedding website" ✓, "reads as unthought-through now" ✓, "reads as genuinely luxurious" ✓, "deeply frustrating user experience" ✓, Playfair/Cormorant/DM Serif at 60–120px ✓, published 2026-09-01) · **Weddnesday** (1 Sep 2025, updated 14 Nov 2026 ✓) · **Crivando** (all three quoted lines exact) · **Always & Forever** (Apr 20 2026 ✓; quote is a light paraphrase of "within three seconds of loading the page") · **OurVows** (Jan 3 2026 ✓; autoplay quote exact) · **CreateToday** (43.1% vs 7.5% serif body ✓, 63.9% ✓, 87.9% ✓) · **Daydream Paper Studio** (Feb 21 ✓; "taking a back seat to softer, more sophisticated tones" exact) · **TheWed**, **The Wedding Edition** (Jun 24 2025 ✓), **Bodega Press** (Jan 8 2025 ✓) · **Awwwards**: Getting Married (Nominee Dec 6 2026, all six "worth borrowing" items match the Elements list ✓), Y&T (HM Oct 26 2026 ✓, `#F7F7F7` ✓), Susie & Jay (HM Jun 13 2026 ✓, `#FFFFFF`/`#222222` ✓, countdown/RSVP/FAQ ✓), Veley/Ross (SOTD Aug 20 2019, 7.5/10 ✓, infinite canvas + grid ✓) · **CSS Winner**: Tonami (SOTD 15 Oct 2026 ✓, description near-verbatim ✓), Our Next Destination (Star 20 Aug 2026 ✓) · **Wanja Döring** (nine stations ✓, "an invitation you don't read, you fly through" ✓, wax seal "decides whether something feels cheap or crafted" ✓, frame-rate degradation ✓) · **Involve Digital** (288 AVIF frames ✓, private link per party ✓, JS-off/2G plain invitation ✓, reduced-motion push-in behaviour ✓, seven storyboard stills ✓) · **Farrel Fatah / P&A** (eight beats ✓, "a single long path, seen from above… side by side" ✓, Shafa Inayah ✓, 1,000+ guests ✓, RSVP after story ✓) · **Ezaka Chris & Tina** (torn stationery sheets ✓, clifftop photographed four times ✓, searchable seating map ✓) · **ido2026.com** (`#FBF4EB` ×36, `#904134` ×43 ✓, Cormorant Garamond + Hanken Grotesk ✓, 12 `.php` pages ✓, swipe storybook ✓) · **Dunclyde** (quote exact, four CSSDA awards ✓) · **ITom** (every claim verbatim on the page: FLIP lightbox, progressive blur, Cormorant+Inter on warm eggshell, 100/100 Lighthouse, 1,000-photo virtualization ✓) · **Ceremo** (quote ✓, four themes incl. Obsidian ✓) · **Birevet** (quote exact ✓) · **Runable** (quote ✓) · **httpster** ("3116 websites featured" ✓) · **Wikimedia Château de Talcy** (60 files = "50+" ✓; façade 7,500 × 5,335 ✓, aerial 3,538 × 2,272 ✓, Jardins 4,928 × 3,264 ✓, Pressoir ✓, Pigeonnier intérieur ✓) · **rawpixel Verneuil** (1896, CC0, French Art Nouveau ✓) · **Pictureboxblue** (Edwards 120+ ✓, Grasset ✓, Séguy's Floréal ✓, public domain ✓) · **OpenGameArt** (exactly 12 files, CC0 ✓) · **Mission Val de Loire** (3,500+ images, CC BY-NC-SA 4.0 ✓) · **Century Library** (wheat sheaf, oats, ivy, 1880s ✓) · **Fonts In Use / Norrlands** (Malin Gyllensvaan ✓).

### 2.3 Invented, misattributed or wrong

| # | Location | Problem | Fix with source |
|---|---|---|---|
| 2.3.1 | Key Takeaway 2; §1 "Mobile-first"; §3 "Desktop-first" row | **"(Your Wedding Site, 2026; Weddnesday, 2025)"** for "Over 91% of wedding website visits now arrive on phones". Weddnesday contains **no percentage at all** — it says "Most guests will only ever visit on a phone." The 91% exists only in Your Wedding Site, which also gives "Between 83% and 91%" in its own FAQ and cites no methodology. | Drop Weddnesday from this citation. Rewrite as: "Your Wedding Site (a UK studio blog) reports 91% of 2026 visits on mobile; treat as directional, not measured." Better: find a primary source or drop the number. |
| 2.3.2 | §1 "Earthy, warm colour palettes over blush" | Attributed to "(Your Wedding Site; Weddnesday; multiple studio sources)". Weddnesday's actual colour guidance is "Oat, stone, and dove neutrals with a single accent (sage, terracotta, or midnight)"; it does not claim terracotta/dusty mauve/dark-candlelight replaced blush. The verbatim "replacing the decade-long dominance of blush pink and white" line is **Your Wedding Site only**. | Cite Your Wedding Site alone; add Weddnesday as partial support ("sage or terracotta as the single accent") only. |
| 2.3.3 | Key Takeaway 2 | "**Every credible source agrees**: maximum two typeface families…, a **single-scroll storytelling structure**, and mobile as the primary canvas." Only Maison RSVP argues single scroll; Weddnesday prescribes "Grid sections, sticky nav"; Crivando says nothing about scroll structure. | Soften: "The sources agree on two typefaces and phone-first; single-scroll is Maison RSVP's position, not a consensus." |
| 2.3.4 | §1 "Full-bleed photography at hero scale" | "63.9% of **47** measured wedding websites". On CreateToday the 47 is the count for the *navigation-links* row; the hero-layout percentages are computed over ~61 sites (39/0.639 = 61). | "63.9% of the 66 wedding sites in the CreateToday gallery (61 measurable for hero layout)". |
| 2.3.5 | §5.1, Reusable Art bullet | "4,755+ free public domain **floral borders and vignettes**". 4,755 is the **site-wide** image count; the "Borders, Vignettes & Page Spacers" category holds 308 images in total across all subjects, and the floral page runs 5 pages (~60 items). | "Reusable Art — 4,755+ public-domain images overall, incl. ~60 floral borders/vignettes (category: 308)." |
| 2.3.6 | §5.1, Century Library bullet | Listed under "**Sources (all public domain / CC0)**", but the asset page says "Unlock with membership — Member access opens this asset". It is membership-gated, not a free download. | Move it out of the free-sources block, or note "membership required; PD status not confirmed by the site". |
| 2.3.7 | §2 reference 2 (Y&T) | "the couple's **shared** field (architecture)". Awwwards states "turns architecture—**my wife's field** and what brought us together". | "the bride's field (architecture)". |
| 2.3.8 | §2 reference 7 (Chris & Tina) | Presented as a reference wedding site. The live page opens with "**Chris and Tina are not real, and neither is their wedding. We made them** to show what a custom invitation can be." It is a self-initiated concept/demo, not a real wedding. | Label it: "Ezaka Agency — self-initiated concept (fictional couple), built as a demo." Its craft claims still hold. |
| 2.3.9 | §2 reference 6 + §1 "Illustration-led pages" | P&A dated "2025–2026" (§2) and "2026" (§1). The case study says "a 2025 freelance project"; the page was updated 27 Nov 2026. | Use 2025 throughout. |
| 2.3.10 | §2 reference 10 (ido2026) | "**Sunset Editorial** design system" and "**Add-to-calendar on every event**" appear nowhere in the site's HTML, CSS or JS (grepped `sunset`, `editorial`, `calendar`). "Five tabs on phone, nine on desktop" also unconfirmed (the nav is 9 items; phone collapse is plausible). | Mark **UNVERIFIED**, or delete. Palette, fonts, 12 pages and the swipe storybook *are* verified and can stay. |
| 2.3.11 | §2 "Templates and studios" — httpster | "Submissions closed since May 2025" — not stated anywhere on `httpster.net`. | **UNVERIFIED** — remove or source it. |
| 2.3.12 | §2 reference 13 (Veley/Ross) | "Still referenced as a gold-standard wedding site in 2026 articles" — no article cited. | **UNVERIFIED** — delete the sentence; the 2019 SOTD facts are enough. |
| 2.3.13 | §5.2 Wikimedia Talcy | "Most are CC BY-SA 3.0 or CC BY-SA 4.0" and the attribution "(Asmoth)" are not on the category page (licences are per file). | Check 2–3 individual file pages and record the actual licence + author, or write "licence varies per file — check each before use". |
| 2.3.14 | §1 "Cinematic scroll storytelling… This is **the dominant** creative technique in the space" | No measurement. Half the evidence (Involve Digital, Farrel Fatah, ITom, Dunclyde) is **the studios describing their own work**; using self-authored case studies as proof of dominance is circular. | "A recurring technique among award-nominated sites in 2026" — and mark the studio case studies as self-reported. |
| 2.3.15 | §3 opening | "Based on consensus across all trend articles, design guides, and **award juries**" — no jury source is cited anywhere. | Drop "award juries". |
| 2.3.16 | Report footer (line 773) | "**All URLs verified as accessible at time of research. Items marked UNVERIFIED: none — all claims are supported by cited sources.**" Four URLs are dead (2.1), and at least seven claims are unverifiable (2.3.10–2.3.13, 3.x below). | This is the most serious integrity problem in the file. Replace with an honest status list. |

**Sources listed but never used inline** (dead weight, and they inflate the apparent evidence base): #4 Emily Foster, #8 David's Bridal, #9 Fashionably Wed, #10 Black Tie Optional, #11 Meadow and Isle, #12 Petal & Bloom, #13 Avelã White, #34 Celine & Jad, #35 Amelia & Steve, #36 Tales d'Amour, #46 Chapter Bride, #47 Obsesd, #48 Tyszka, #52 SiteInspire, #53 99designs, #76–77 venues. Either attach a claim to each or cut them.

---

## 3. Trend claims — supported / opinion / outdated

**Supported by the cited source (keep, with the caveat that most sources are vendor blogs, not research):**
- Phone as primary canvas; RSVP above the fold; test on a real phone (Maison RSVP, Weddnesday, Crivando, OurVows, Always & Forever, Your Wedding Site) — **strongest, most repeated claim in the file.**
- Maximum two typefaces; script at headline scale only (Your Wedding Site verbatim; OurVows "Two is usually enough"; Crivando).
- Editorial serif headlines, light sans body (Your Wedding Site: Playfair/Cormorant/DM Serif at 60–120px; Weddnesday: "Editorial serif for headlines; clean sans serif for body text").
- Earthy/terracotta/sage over blush (Your Wedding Site verbatim — single source).
- Full-bleed hero + serif-body statistics (CreateToday verbatim, correct except the denominator).
- Every quoted cliché line (Crivando ×3, Always & Forever, OurVows, Daydream, Maison RSVP ×2) — **all verified verbatim.**
- Per-guest journeys as *emerging* (Maison RSVP explicitly labels it a prediction).

**Author's opinion presented as fact:**
- "Editorial, not template… the dominant 2025–2026 shift" — a synthesis over ~6 vendor blogs, stated as an industry fact.
- "Every credible source agrees… single-scroll storytelling" (Key Takeaway 2) — see 2.3.3.
- "91% of visits on phones" as a hard number (see 2.3.1).
- "Restraint is the luxury signal" (Key Takeaway 4) — one studio's manifesto line generalised into a design law.
- "Bespoke monograms… creates the feel of a considered brand" (§1) — no source at all.
- "Heavy WebGL (too fragile for 80+ guests on varied devices)" (§1 short-lived list) — contradicted by the report's own evidence: Wanja Döring ships frame-rate-adaptive WebGL, Involve Digital ships a 288-frame canvas film that degrades to plain HTML. The real rule is *graceful degradation*, which the report states correctly in §2 and then contradicts here.
- §3 "consensus… award juries" — see 2.3.15.

**Outdated, unsourced or invented:**
- "Blush pink + white (the **2015–2024** default)" — a periodisation nobody in the file establishes; Your Wedding Site only says blush "reads as unthought-through now".
- The §1 stationery list mixes real trends (TheWed: Vintage Lace & Embroidery, Destination Illustrations, Copperplate Calligraphy, Playful Illustrations, Handwritten Accents, Creative Cuts — all verbatim headings ✓; Bodega Press: die-cut shapes, tactile texture ✓; Wedding Edition: colour on boards, sustainability ✓) with **the author's own web translations** presented as if sourced: "Envelope-as-metaphor", "Die cuts → non-rectangular image masks", "Sustainable/tactile paper → paper texture overlays". None of the sources propose a web equivalent. Also one detail is wrong: TheWed's playful illustrations are "food, wine, **portraits** and knick knacks" — not "florals".
- "Countdown timers (short-lived)" in §1 vs **"Idea B: The countdown + RSVP — J-214"** in §6 RSVP. The file contradicts itself; pick one.

---

## 4. Usefulness for the three moodboards

### Carry forward (verified, concrete, on-brief)
1. **§4 palettes** — the numbers are right and this is the report's most valuable output. Carry **Palette 1 (Classic Loire Summer)**, **Palette 5 (Renaissance Loire)** and **Palette 7 (Earthy Elegance)**; fix the P3/P5 contradiction (1.3) first, and add the missing orange↔sage ratio.
2. **§5.2 Wikimedia Château de Talcy** — 60 files, dimensions confirmed, free licence with attribution. The single best placeholder source in the file.
3. **§5.1 Verneuil / Art Nouveau rawpixel board** — confirmed CC0, 1896, French tradition: the most thematically apt decorative source here.
4. **§5.3 textures** — OpenGameArt (12 × CC0, confirmed) and LivePBR (200) are solid; keep.
5. **§2 references 1, 4, 5, 6, 7, 8, 10** — all live and accurately described; the "scroll story + real text underneath" lesson (ryan-wilkins fallback, P&A's story-before-RSVP ordering) is genuinely useful for a static page.
6. **§6** Hero B (type over château photo), Notre histoire A (SVG path), Le jour J A (light changing across one photograph, from Chris & Tina), Lieu A (illustrated map), Dress code B (outfit line drawings), RSVP A (final card) — best of the set, and all buildable in plain HTML/CSS/JS.

### Clichés the report recommends anyway
- **Wax-seal / envelope opening** appears three times (§2 Ring Journey, §6 Hero Idea A, §6 Infos) and is already the signature move of *both* flagship references (Wanja, Ezaka). Copying it in 2027 reads as follower, not as craft — and Ezaka's is a demo.
- **Botanical engraving frame around the names** (§6 Hero C) — the generic 2023 Pinterest wedding look; the report's own §3 would reject it as "template".
- **Two story paths converging** (§6 Notre histoire A) is a direct port of P&A's "two paths meeting at a bench", which the report calls its strongest reference. Derivative, not memorable.
- **Contradictions to resolve before moodboarding:** "2–3 purposeful scroll transitions max" (§3) vs envelope + parallax + scroll-locked video + image-filtering-on-scroll (§6); "skip countdown timers" (§1) vs "J-214" (§6); "avoid the template hero" (§3) vs recommending text-over-full-width-image — the pattern that is *already* 63.9% of measured sites — as "the single most impactful move in 2026" (§6 Hero).

### Missing directions (the real gap)
1. **French, not Anglo-American.** Nothing on *vin d'honneur*, *pièce montée*, *faire-part* printed in parallel, *liste de mariage* / *cagnote*, meal-choice RSVP wording, or *covoiturage*. The page is in French; the research is entirely English-language US/UK blogs.
2. **French typography specifics.** No guidance on accented capitals (É in a display serif), French spacing (narrow no-break space before `? ! : ;` and inside `« »`), or picking a display serif whose É/À/Ç/Œ actually render. For a French page this is a moodboard-level font-selection criterion, not a detail. (Report 02 presumably covers this — this file should cross-reference it rather than stay silent.)
3. **Loire-specific summer.** 17 July 2027 in Loir-et-Cher: high sun, ~26–30 °C, sunset ~21:45. The report uses Crivando's "disappears in sunlight" only as an accessibility note, never as art direction (washed-out screens → bigger type, higher contrast, an evening/golden-hour section). Missing imagery cues: tuffeau limestone, Cheverny AOC vineyards, wheat/sunflower fields, the Loire itself, *jardins à la française*. Of 10 palettes only 2 are Loire-named; "Mediterranean Garden" and "Soft Provence" are the wrong region and will mislead moodboard selection.
4. **Orange + sage as a system.** No proportion rule (e.g. 60/30/10), no tint/shade ramps for hover/focus, no rule for using the two brand colours *together*, no orange↔sage contrast computed, no guidance on putting either over photography (overlay/duotone/grain), and no dark-background option even though Palettes 3 and 5 support a night section.
5. **QR codes on the printed invitation** — both Maison RSVP and Weddnesday list QR as an established 2026 trend; the report cites both and then never mentions QR.
6. **Reduced motion / keyboard / focus states** for the scroll-story ideas — ryan-wilkins and Wanja Döring both handle it and the report quotes them, but extracts no rule for this page.
7. **Attribution obligations.** §5.2 sources are CC BY-SA and BY-NC-SA; §6 Hero B recommends putting a CC BY-SA photo behind the couple's names. The report never states that attribution must be visible on the page (and that NC requires no commercial use, BY-SA requires ShareAlike on adaptations such as tinting).
8. **Venue assumption — must confirm.** §5.2 states "The wedding is at the Château de Talcy" and §6 builds the hero, the aerial view and the map on it. The project brief says only "Talcy, Loir-et-Cher". **UNVERIFIED** — if the venue is not the château, Hero Idea B and Lieu Idea B both collapse. Same for §6 Lieu's "train station (Blois or Mer)" — plausible (Mer has a station on the Paris–Bordeaux line), **UNVERIFIED**.

---

## 5. Verdict

**FIX.**

Not BLOCK: the contrast mathematics — the report's most load-bearing technical claim — are exactly right (72/72), the majority of the 77 references are live and described accurately, and the palette + imagery sections are directly usable.

Fix before the moodboards are built, in priority order:
1. Correct the four §4 "only two oranges/sages pass" statements and the Palette 3 vs Palette 5 contradiction (1.1–1.3); add orange↔sage contrast (1.7 gap).
2. Replace the false footer (2.3.16) and remove/replace the four dead URLs (2.1).
3. Fix the three misattributions: the 91% stat (2.3.1), the earthy-palette claim (2.3.2), the "every credible source agrees" overstatement (2.3.3).
4. Correct the CreateToday denominator (2.3.4) and the Reusable Art count (2.3.5).
5. Mark ido2026's "Sunset Editorial"/add-to-calendar, the Wikimedia licence split, the httpster and Veley/Ross claims as **UNVERIFIED** (2.3.10–2.3.13).
6. Confirm the venue is actually the Château de Talcy before §6 Hero B and Lieu B are moodboarded (4.8).
7. Add the missing French/Loire/summer and orange+sage-system directions (4.1–4.4) — without them the three moodboards will be generic English-language wedding-editorial boards with French words on top.

*Everything not listed as verified or UNVERIFIED above was checked and matched.*
