# Moodboard review — Clémentine & Louis

Reviewed from the written specifications only. Scores are 1–5; contrast ratios are taken from the brief, with one additional check on orange-on-forest in C (≈4.1:1, large text only).

## 1. Scores

### A — « Le jardin de curé »

| Criterion | Score | One-line justification |
|---|---:|---|
| First impression | 4 | Elegant, coherent faire-part; instantly reads "wedding", if a little expected. |
| Use of orange + sage | 4 | Sage-dominant with orange reserved for ampersands and dates is disciplined, but orange is underused and sage's contrast limits it. |
| Typography | 4 | Bodoni Moda + Archivo is a sound high/low pairing; Bodoni hairlines are fragile on phones and centred long lines go ragged. |
| Appropriateness | 5 | A printed French faire-part in a curé garden is the most directly apt idea for a Talcy civil wedding. |
| Memorability | 3.5 | Beautiful but familiar; double rule + botanical engravings + small caps is a well-known wedding register. |
| Readability / accessibility signals | 3.5 | Ink is AAA and the large-only caveats are honest, but sage-dominant design invites sage body text at 3.31:1 and orange at 3.65:1. |
| **Average** | **4.0** | |

### B — « L'été en Beauce »

| Criterion | Score | One-line justification |
|---|---:|---|
| First impression | 4.5 | Warm, sunny and emotional; the orange arch and script names are immediately charming. |
| Use of orange + sage | 3 | Both imposed colours are decor-only (sage 2.67:1, orange 2.92:1); the real text palette is ink and terracotta, so orange and sage stop carrying meaning. |
| Typography | 2.5 | Fraunces is characterful, but Great Vibes is thin, low-legibility and a script cliché; names in script will strain older guests and small screens. |
| Appropriateness | 3 | Summer warmth suits July, but arch + script + rounded cards reads Provençal/rustic-chic rather than Loire civil ceremony; "Beauce" is a wheat-plain register that may need explaining. |
| Memorability | 4.5 | The most emotionally distinctive direction; the arch band gives a strong visual signature. |
| Readability / accessibility signals | 2 | Two palette colours fail text contrast outright, gradients make contrast unpredictable, and the script is hostile to low vision and accessibility. |
| **Average** | **3.3** | |

### C — « Loire moderne » (chosen)

| Criterion | Score | One-line justification |
|---|---:|---|
| First impression | 4 | Confident, editorial and instantly distinctive; it can read as a design magazine before it reads as a wedding. |
| Use of orange + sage | 4.5 | Best functional palette: sage carries AA body text on forest (4.98:1), deep sage is AA on paper (5.22:1), orange is kept to large accents and dots. |
| Typography | 4.5 | EB Garamond + Work Sans is literate and French-leaning; the Bodoni Moda ampersand adds wit, but it is a third voice to integrate carefully. |
| Appropriateness | 4.5 | "Loire moderne" and architectural restraint suit Talcy and a civil ceremony; it is less tender than A or B and needs human copy. |
| Memorability | 4 | Numbered grid, monogram and light/dark RSVP rhythm are distinctive; the risk is reading as a design-studio template. |
| Readability / accessibility signals | 4.5 | Strongest contrast system and real AA body text; caveats are sage 2.54:1 on paper (decor only), hairline rules and Garamond light weights. |
| **Average** | **4.3** | |

## 2. Ranking and concrete weaknesses

| Rank | Direction | Average | Verdict |
|---:|---|---:|---|
| 1 | **C — Loire moderne** | 4.3 | Chosen; strongest system and accessibility, needs warmth. |
| 2 | **A — Le jardin de curé** | 4.0 | Most culturally apt and tender; safer and more familiar. |
| 3 | **B — L'été en Beauce** | 3.3 | Most emotional, weakest in execution and accessibility. |

**C — what is weak**

- It is cool. A strict grid, hairline rules and dark RSVP block can feel like a gallery or agency page rather than a family invitation.
- "01 Palette, 02 Typographie" is styleguide language; if that numbering migrates onto the public wedding page it will read as a portfolio, not a celebration.
- Three typefaces (EB Garamond, Work Sans, Bodoni Moda) is one more than the page needs; the ampersand risks looking bolted on unless it is echoed in the C&L monogram.
- Sage hairlines at 2.54:1 on paper are decorative only; meaningful rules, focus rings and icons must use deep sage or forest, not sage.
- Orange on forest is about 4.1:1 (not stated in the brief): it passes only for large text, so orange links or small orange labels on the dark RSVP section would fail.
- The dark RSVP block is visually heavy and comes late; on a phone, RSVP must also be reachable from the hero.
- No organic or photographic warmth is specified; the page risks feeling like a typographic specimen.

**A — what is weak**

- Centred single-column layout becomes monotonous over a long phone scroll; long French words produce ragged centred lines.
- "Sage-dominant" conflicts with the contrast rule: sage on paper is 3.31:1, so any body or label text in sage fails normal-text AA. Body must be ink; sage can only be large or decorative.
- Orange at 3.65:1 is likewise large-text/UI only, so the palette needs constant discipline.
- Botanical engravings + double-rule frame + small caps + centred column is a familiar "rustic chic" cluster; it may look like a template rather than Clémentine and Louis.
- Bodoni Moda's high-contrast hairlines need a large optical size; at small sizes it becomes spidery, and variable `opsz` must be tuned rather than left on auto everywhere.
- The printed-faire-part concept is beautiful but static: it does not naturally solve mobile navigation or RSVP prominence.

**B — what is weak**

- The accessibility numbers are disqualifying for the concept as written: sage 2.67:1 and orange 2.92:1 are decor only, so the couple's two colours cannot carry text.
- Ink on orange at 3.84:1 is large-text only; paper on orange would be about 3.1:1, so orange buttons and orange text panels are severely constrained.
- Great Vibes is a fragile choice: thin strokes, low x-height and swash capitals make names hard to read for older guests, on small phones and in glare; it also dates the page.
- "Sun-washed gradient" makes contrast unpredictable and can band on OLED screens.
- Arch band + script + rounded cards is a 2020s boho/rustic-chic trend cluster; it is memorable but not specific to Talcy or a French civil wedding.
- "L'été en Beauce" sets an inland wheat-plain register rather than the Loire valley; unless the couple has a personal Beauce link, the title may need a local explanation.
- Fraunces' SOFT/WONK axes need deliberate tuning; WONK can look quirky rather than French, and the palette now has six colours competing.

## 3. What C should borrow from A and B

Keep C's grid, palette roles and contrast logic. Borrow selectively; do not import A's whole template or B's script.

### From A — ritual and printed warmth

1. **One centred faire-part moment.** Make the hero, or the RSVP coda, a centred invitation block with a double hairline rule and a small fleuron. It breaks C's grid exactly once and says "wedding" before "editorial".
2. **A botanical engraving, not a pattern.** Commission or draw one fine line engraving of Loire flora (lime tree, hollyhock, wheat, poppy) in deep sage, used once as a hero or divider motif. This supplies organic warmth without adding a fourth typeface.
3. **Print details in Garamond.** Use EB Garamond small caps for section intros, old-style figures in dates, and generous margins around the names. Keep Work Sans for functional labels only.
4. **Paper grain.** A very subtle warm paper texture or soft vignette in the paper colour, light enough not to hurt contrast. Avoid a heavy image or noise overlay.
5. **Orange discipline.** A already reserves orange for ampersands, dates and small titles; C should do the same, with timeline dots and date numerals, always at large sizes.

### From B — emotional temperature and a signature motif

1. **Emotional scale for the names.** Make "Clémentine & Louis" the largest thing on the page, close-set and confident, with the Bodoni ampersand at equal visual weight. B is right that the names should be the emotional centre; C can achieve that in Garamond, without script.
2. **A single arch, made architectural.** Borrow B's arch as one framing device around the names or a photo, but reference the Renaissance doorways and dovecote at Talcy rather than a boho rainbow. Use a flat sage field with forest text: forest on sage is about 5:1, AA normal text. If orange is used as a field, keep text large only (forest on orange ≈4.1:1).
3. **One warm sentence, in letter voice.** B's "summer letter" tone is its best idea: a short human paragraph in the hero or invitation section, not just labels and dates. Something like a brief note from the couple, signed simply.
4. **One human image.** A single photo of the couple, or of Talcy, inside the arch or a hairline frame. C's system needs one face or place to stop being a specimen page.
5. **Warm microcopy.** Warmer button labels and section intros: "On vous attend", "À très vite", rather than only numbered headings.

### Do not borrow

- Great Vibes, any second script, or a fourth typeface.
- Sun-washed gradients.
- Rounded cards and pill buttons everywhere.
- Orange as a background for small text.
- Numbered "01 Palette" labels on the public page; keep those for the design spec.

## 4. French typography check

Conventions used below: French requires a non-breaking space (NBSP, `&nbsp;`; narrow NBSP `&#8239;` is also acceptable) before `:` `;` `!` `?` and inside guillemets `« »`. Apostrophes should be typographic `’` (U+2019), not `'`. In HTML, `&` must be written `&amp;`.

### Sentence 1

> "Clémentine & Louis se marient le samedi 17 juillet 2027 à la mairie de Talcy : nous serions ravis de vous y voir !"

**Errors**

- `Talcy :` uses a normal space before the colon; it must be an NBSP: `Talcy&nbsp;:`.
- `voir !` uses a normal space before the exclamation mark; it must be an NBSP (or narrow NBSP): `voir&nbsp;!`.
- No other error: 17 July 2027 is indeed a Saturday; lowercase `mairie` is correct in running prose; `&` is acceptable as a stylistic name separator (though `et` would be the neutral prose form).

**Corrected**

```html
Clémentine&nbsp;&amp;&nbsp;Louis se marient le samedi 17&nbsp;juillet&nbsp;2027
à la mairie de Talcy&nbsp;: nous serions ravis de vous y voir&nbsp;!
```

The NBSPs in the date and around `&` are optional polish to stop the date or the two names breaking across lines.

### Sentence 2

> "« Merci de nous répondre avant le 1er mai 2027 » ; le formulaire est en ligne."

**Errors**

- The spaces after `«` and before `»` are normal spaces; French guillemets require NBSP inside: `«&nbsp;Merci ... 2027&nbsp;»`.
- The space before `;` is a normal space; it must be an NBSP: `2027&nbsp;;`.
- The quoted sentence has no final full stop. Because it is a complete sentence, the full stop belongs inside the closing guillemet: `... 2027.&nbsp;»`.
- A semicolon after a full-sentence quotation is awkward; split into two sentences.
- `1er` should ideally be `1<sup>er</sup>` (or `1ᵉʳ`) in designed typography. Plain `1er` is tolerated in raw text, but the superscript is the correct French form on a page.

**Corrected (recommended)**

```html
«&nbsp;Merci de nous répondre avant le 1<sup>er</sup> mai 2027.&nbsp;»
Le formulaire est en ligne.
```

If the semicolon must stay, the minimum is:

```html
«&nbsp;Merci de nous répondre avant le 1<sup>er</sup> mai 2027.&nbsp;»&nbsp;;
le formulaire est en ligne.
```

### Sentence 3

> "Après la cérémonie, nous prolongerons la journée au village (vin d’honneur, dîner, bal)."

**No error.** The apostrophe in `d’honneur` is the correct curly `’`; `dîner` is correct; commas inside the parentheses and the final period outside the parenthesis are correct. Only check that the source file contains U+2019 rather than a straight apostrophe `'`.

### Rules to bake into the page

- Set `<html lang="fr">` and use `hyphens: auto` with manual checks for long words.
- Put `&nbsp;` (or `&#8239;`) before `:` `;` `!` `?` and inside `« »`; never use a normal space there.
- Use `’` everywhere; run a search for `'` before shipping.
- Keep dates and names together with NBSP/nowrap: `17&nbsp;juillet&nbsp;2027`, `1<sup>er</sup>&nbsp;mai&nbsp;2027`, `Clémentine&nbsp;&amp;&nbsp;Louis`.
- Write French time as `15&nbsp;h` (or `15&nbsp;h&nbsp;00`), not `15:00`.
- Use `&` only in the display names and monogram; use `et` in body prose.
- Use French guillemets with NBSP, never straight English quotes.
- `Mairie de Talcy` may be capitalised as an institution/proper name in the address block; keep `mairie de Talcy` lowercase in running prose and be consistent.
- If "lies" means ligatures: none occur in these three sentences, but keep common ligatures enabled for EB Garamond (`fi`, `fl`, `ff`) and use the `œ` ligature where words require it.

## 5. Recommended next steps for the design spec

### 5.1 Type scale

Use a 4px spacing base and fluid `clamp()` sizes. Suggested tokens:

| Token | Mobile | Desktop | Family / weight | Notes |
|---|---|---|---|---|
| Display names | `clamp(2.75rem, 11vw, 5.5rem)` | up to 88px | EB Garamond 400–500, line-height 0.95 | Ampersand: Bodoni Moda 500, upright, `font-optical-sizing: auto`, ≈0.92em, optically centred; never italic, never below 36px. |
| H1 section | `clamp(2rem, 6vw, 3.25rem)` | 52px | EB Garamond 400, line-height 1.1 | Keep section titles short; avoid all-caps. |
| H2 | `clamp(1.5rem, 4vw, 2rem)` | 32px | EB Garamond 400–500, line-height 1.2 | |
| H3 | 22px | 24px | EB Garamond 500, line-height 1.3 | |
| Body | 18px | 20px | EB Garamond 400, line-height 1.6 | Minimum 17px on mobile; line length 60–70 characters, max 680px column. |
| Small / caption | 15px | 16px | EB Garamond 400, line-height 1.5 | On paper use deep sage (5.22:1), never sage. On forest use sage (4.98:1) or paper. |
| Label | 12–13px | 13px | Work Sans 500–600, uppercase, tracking 0.08–0.12em | Never below 12px; on paper use forest or deep sage, not sage; orange only if large. |
| Big numeral / date | `clamp(2rem, 7vw, 4rem)` | 64px | EB Garamond 400 | Orange only at ≥24px; keep orange out of small captions. |

Colour roles to write into the spec:

- **Paper:** page background; text on forest (12.64:1).
- **Forest:** body text, dark RSVP background, button text on paper.
- **Deep sage:** secondary text on paper (5.22:1 AA), captions, links if underlined, meaningful rules.
- **Sage:** decoration on paper (2.54:1 — never text); body text on forest (4.98:1 AA); large sage field with forest text (≈5:1).
- **Orange:** large text on paper (3.10:1 — ≥24px), ampersand, date numerals, timeline dots, small non-text accents; on forest ≈4.1:1, large only; never small text or small links.

Also specify: 44×44px minimum touch targets, visible focus rings in forest or deep sage, `prefers-reduced-motion`, semantic landmarks, one `<h1>`, and `alt` text for every image.

### 5.2 Section order

Keep the page short enough for a phone scroll. Recommended order:

1. **Hero** — names with Bodoni ampersand, `samedi 17 juillet 2027`, `Mairie de Talcy`, one warm sentence, primary RSVP button.
2. **L'invitation / Notre histoire** — short letter-voice paragraph, one photo or engraving; the centred faire-part moment belongs here or in the hero.
3. **Le jour J** — timeline: `15 h` mairie de Talcy → vin d'honneur → dîner → bal, with orange dots and times in text (dots must not be the only signal).
4. **Lieu et accès** — address, map link, parking, nearest station/airport, taxi note.
5. **Infos pratiques** — RSVP deadline (`1er mai 2027`), dress code, children/plus-ones, gifts, FAQ. Combine these as subsections rather than four separate numbered sections; if content is substantial, split Dress code and FAQ but cap the page at 8 sections.
6. **RSVP** — dark forest block, paper text, sage secondary text, orange rule/dot, large Google Form button, deadline repeated, contact fallback.

Number sections `01`–`06` on the public page if numbering is kept; keep `01 Palette / 02 Typographie` for the styleguide only. Put an RSVP anchor in the header and repeat the button after the hero so it is always one tap away.

### 5.3 Prototype first

1. **Mobile hero at 360px, 390px and 430px.** Test the names + Bodoni ampersand lockup, fallback metrics, FOUT/FOIT, line breaks and optical alignment. This is the couple's explicit request and the page's first impression.
2. **Dark forest RSVP block.** Test the contrast of paper/sage/orange on forest, button treatment (prefer paper button with forest text, or forest button with paper text; do not put small text on orange), touch target size, focus state and Google Form link behaviour.
3. **French typography specimen.** Real copy with guillemets, NBSP, accents, curly apostrophes, `1<sup>er</sup>`, `15 h` and long words at 320px. Check EB Garamond body at 18px and Work Sans labels at 12–13px.
4. **The warmth module.** Prototype one centred faire-part hero or sage arch panel with botanical engraving/photo. Decide whether it earns its space before building the full page.
5. **Timeline and hairlines.** Check 1px rules, orange dots, and deep-sage alternatives at 360px; verify dots are not the sole carrier of information.
6. **Then the full page.** Test iOS Safari, Android Chrome, 200% zoom, reduced motion, keyboard navigation and a print stylesheet if the couple wants a paper faire-part too.

### 5.4 Implementation notes

- Self-host WOFF2 fonts and subset them: EB Garamond and Work Sans in Latin + French accents; Bodoni Moda subset to `U+0026` only if using `unicode-range`, so the ampersand costs almost nothing.
- Use `font-display: swap` with metric-matched fallbacks to avoid layout shift, and preload only the primary text face.
- Budget: keep the page lightweight for guests on mobile data; no heavy carousel or video.
- Acceptance criteria: every text/background pair meets WCAG AA (4.5:1 normal, 3:1 large), the ampersand is legible at 360px, all French punctuation uses NBSP and curly apostrophes, and RSVP is reachable in one tap from the top and the bottom of the page.
