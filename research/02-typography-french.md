# Typography for a French wedding page

Research for a single static page, in French, for Clémentine & Louis, Saturday 17 July 2027, Talcy (Loir-et-Cher). No backend, no third-party font requests: self-hosted files only. Colours are fixed (warm orange, sage green) and are not chosen here. Readers are guests of all ages, mostly on phones.

Checked 16 December 2026. Glyph and axis claims below come from the variable (or static) TrueType files in `github.com/google/fonts` `main`, downloaded that day and inspected locally. Anything not checked that way is marked **UNVERIFIED**.

## Key takeaways

- Use two families, not three. One for the names and section titles, one for everything a guest must read (the day, the road, the FAQ, the RSVP). A connecting script is optional, and only for the two names.
- For this wedding the strongest pair is **EB Garamond** (body) with **Cormorant Garamond** (titles). Both are Garamond revivals, both are SIL Open Font License, both have French capitals, œ, guillemets and the typographic apostrophe. Cormorant also contains the narrow no-break space. Second choice: **Playfair** (the 2023 family, not the older Playfair Display) with **Source Sans 3**, if the hero should feel more editorial and the small text must be as plain as possible.
- Do not trust a variable font’s default instance. Measured defaults are often the worst cut for a wedding page: Fraunces defaults to Black, Playfair to a 5 pt extra-wide Light, Source Sans 3 to ExtraLight, Cormorant Garamond to Light, Libre Franklin to Thin. Set `font-weight` (and `opsz` / `wdth` where they exist) in CSS.
- French spacing is not automatic in browsers. `text-autospace: punctuation` is specified for French and is not reliably implemented. Put the spaces in the HTML.
- France, not Quebec, is the rule set. The wedding is in Loir-et-Cher. Narrow no-break space before `;` `!` `?`. Ordinary no-break space before `:`, inside `« »`, between a number and `h` / `€` / `%`, and between `17` and `juillet`.
- Self-host WOFF2 only. The Google Fonts repository ships TTF, not WOFF2. Converting TTF to WOFF2 without changing the outlines is allowed and does not force a rename. Subsetting does force a rename when the font has a Reserved Font Name.
- A French page needs only the Google Fonts **latin** subset, not latin-ext. That subset’s `unicode-range` already includes Latin-1, `Œ`/`œ`, and the punctuation block that holds `’` and U+202F.

## 1. Font pairing proposals

All eight families below are in the `ofl/` tree, so the Google Fonts catalogue lists them as SIL Open Font License 1.1. The licence text permits use, study, embedding, modification and redistribution, and forbids selling the font files by themselves. Web use through `@font-face` is explicitly allowed. Sources: the OFL text shipped with Playfair Display, and the OFL FAQ sections 1 and 2.

[Playfair Display OFL.txt](https://github.com/google/fonts/blob/main/ofl/playfairdisplay/OFL.txt) · [OFL FAQ, webfonts](https://openfontlicense.org/ofl-faq/)

Download URLs are the raw files on `main`. They worked on 16 December 2026. Each family also has an `OFL.txt` in the same directory; copy it into the bucket next to the fonts.

### Pairing A — high-contrast serif display + quiet sans

**Playfair** for the names and the section titles. **Source Sans 3** for body, the timeline, the FAQ and the RSVP.

Playfair is the 2023 successor of Playfair Display. It is a transitional high-contrast serif with optical size, width and weight, so the same family can be sharp at 80 px and sturdier at 28 px. Playfair Display is the older, smaller, display-only cut: use it only if the 1.8 MB variable file is too heavy and titles never go below about 32 px. The project’s own description says Playfair Display is a display design and points body text at Georgia or Gelasio; the 2023 Playfair adds the optical-size axis for that reason.

[Playfair METADATA.pb](https://github.com/google/fonts/blob/main/ofl/playfair/METADATA.pb) · [Playfair Display description](https://github.com/google/fonts/blob/main/ofl/playfairdisplay/DESCRIPTION.en_us.html)

| | Playfair | Source Sans 3 |
| --- | --- | --- |
| Designer / foundry | Claus Eggers Sørensen | Paul D. Hunt, Adobe |
| Licence | OFL (METADATA `license: "OFL"`). Reserved Font Name: **UNVERIFIED** for the 2023 family. Playfair Display’s OFL names `"Playfair Display"` as a Reserved Font Name. | OFL. Reserved Font Name `Source` (copyright line in METADATA). |
| Variable | Yes. `opsz` 5–1200, default **5**. `wdth` 87.5–112.5, default **112.5**. `wght` 300–900, default **300**. Roman and italic are separate files. | Yes. `wght` 200–900, default **200**. Roman and italic are separate files. |
| Named stops | Axis only. Named instance list **UNVERIFIED** beyond the axis. | Adobe lists ExtraLight, Light, Regular, Medium, Semibold, Bold, Black, each with italic. [Adobe Fonts, Source Sans 3](https://fonts.adobe.com/fonts/source-sans-3) |
| Files inspected | `Playfair[opsz,wdth,wght].ttf`, 1,776,724 bytes | `SourceSans3[wght].ttf`, 646,340 bytes; italic 395,372 bytes |
| Download | [Roman](https://github.com/google/fonts/raw/main/ofl/playfair/Playfair%5Bopsz%2Cwdth%2Cwght%5D.ttf) · [Italic](https://github.com/google/fonts/raw/main/ofl/playfair/Playfair-Italic%5Bopsz%2Cwdth%2Cwght%5D.ttf) | [Roman](https://github.com/google/fonts/raw/main/ofl/sourcesans3/SourceSans3%5Bwght%5D.ttf) · [Italic](https://github.com/google/fonts/raw/main/ofl/sourcesans3/SourceSans3-Italic%5Bwght%5D.ttf) |

Playfair Display, if used instead of Playfair: Claus Eggers Sørensen, OFL with Reserved Font Name `Playfair Display`, variable `wght` 400–900 (default 400), roman and italic, no `opsz`. Files: 300,724 and 278,688 bytes. [Roman](https://github.com/google/fonts/raw/main/ofl/playfairdisplay/PlayfairDisplay%5Bwght%5D.ttf) · [Italic](https://github.com/google/fonts/raw/main/ofl/playfairdisplay/PlayfairDisplay-Italic%5Bwght%5D.ttf) · [METADATA](https://github.com/google/fonts/blob/main/ofl/playfairdisplay/METADATA.pb)

Why this pair: Playfair’s thick/thin contrast carries “Clémentine & Louis” at hero size. Source Sans 3 is the quiet face for a form, a map link and a 14 px label. Adobe describes it as a sans meant for user interfaces, not as a fashion face. [Source Sans 3 description](https://github.com/google/fonts/blob/main/ofl/sourcesans3/DESCRIPTION.en_us.html)

CSS must override the defaults, or the first paint is a hairline, extra-wide, 5 pt Playfair and an ExtraLight sans:

```css
.hero-name {
  font-family: "Playfair", Georgia, serif;
  font-weight: 560;
  font-stretch: 100%;
  font-variation-settings: "opsz" 144, "wdth" 100, "wght" 560;
}
body {
  font-family: "Source Sans 3", "Segoe UI", sans-serif;
  font-weight: 400;
}
```

### Pairing B — soft rounded serif + script-like companion

**Fraunces** for titles and, at a small optical size, for short paragraphs. **Parisienne** for the two names only.

Fraunces is an old-style soft serif. The `SOFT` axis rounds the terminals; the `WONK` axis leans `n`/`m`/`h` and, in the italic, flags the ascenders. The italic is influenced by Cooper Nouveau and is the script-like voice inside the family. Parisienne is a true connecting script, one weight, drawn by Brian J. Bonislawsky (Astigmatic) and described as a casual 1960s script with a bounce. It is not an italic. Use it for `Clémentine` and `Louis`, never for a sentence.

[Fraunces about](https://fonts.google.com/specimen/Fraunces/about) · [Fraunces METADATA](https://github.com/google/fonts/blob/main/ofl/fraunces/METADATA.pb) · [Parisienne METADATA](https://github.com/google/fonts/blob/main/ofl/parisienne/METADATA.pb) · [Parisienne description](https://github.com/google/fonts/blob/main/ofl/parisienne/DESCRIPTION.en_us.html)

| | Fraunces | Parisienne |
| --- | --- | --- |
| Designer / foundry | Phaedra Charles and Flavia Zimbardi, Undercase Type | Brian J. Bonislawsky, Astigmatic (AOETI). METADATA designer field: `Astigmatic`. |
| Licence | OFL. Reserved Font Name: **UNVERIFIED** (copyright line does not declare one). | OFL. Reserved Font Name `Parisienne`. |
| Variable | Yes. `wght` 100–900, default **900**. `opsz` 9–144, default **9**. `SOFT` 0–100, default **0**. `WONK` 0–1, default **1**. Roman and italic are separate files. | No. One static file, Regular 400 only. |
| Styles | Axis covers Thin through Black. The upstream readme labels Thin, Light, Regular, Semibold, Bold, Black. [Fraunces readme](https://github.com/googlefonts/fraunces) | Regular only. |
| Files inspected | Roman 360,440 bytes; italic 414,904 bytes. Version `1.000`. | 61,248 bytes. Version `1.000`. |
| Download | [Roman](https://github.com/google/fonts/raw/main/ofl/fraunces/Fraunces%5BSOFT%2CWONK%2Copsz%2Cwght%5D.ttf) · [Italic](https://github.com/google/fonts/raw/main/ofl/fraunces/Fraunces-Italic%5BSOFT%2CWONK%2Copsz%2Cwght%5D.ttf) | [Regular](https://github.com/google/fonts/raw/main/ofl/parisienne/Parisienne-Regular.ttf) |

```css
.names {
  font-family: "Parisienne", cursive;
  font-weight: 400;
  font-size: clamp(3rem, 1.4rem + 7vw, 6.5rem);
}
.section-title {
  font-family: "Fraunces", Georgia, serif;
  font-weight: 560;
  font-variation-settings: "opsz" 72, "SOFT" 40, "WONK" 1, "wght" 560;
}
```

If Parisienne feels too casual for a château, drop it and set the names in Fraunces italic at `SOFT` 50–80 and `WONK` 1. That is one family, still script-like, and it avoids a face with no weight axis. Cormorant Garamond italic (pairing D) is the more formal script-like italic if Fraunces feels too playful.

Do not set `WONK` 1 below about 24 px. The upstream notes say the wonky forms are turned off at 18 px and under because they hurt continuous reading. [Fraunces readme, opsz](https://github.com/googlefonts/fraunces)

### Pairing C — modern didone + grotesque

**Bodoni Moda** for the names and the date. **Libre Franklin** for everything else.

Bodoni Moda is a Bodoni for screens: optical size 6–96 plus weight 400–900, roman and italic. Google Fonts calls it a Bodoni; Fontsource tags it didone / modern. Libre Franklin is Impallari Type’s expansion of “the 1912 Morris Fuller Benton classic” — the Franklin Gothic line, an American grotesque. Didone plus grotesque is the fashion-editorial pair. It will look expensive and a little cold. Hairlines on a phone, on sage or on a photograph, are the risk.

[Bodoni Moda METADATA](https://github.com/google/fonts/blob/main/ofl/bodonimoda/METADATA.pb) · [Bodoni Moda about](https://fonts.google.com/specimen/Bodoni+Moda/about) · [Libre Franklin description](https://github.com/google/fonts/blob/main/ofl/librefranklin/DESCRIPTION.en_us.html) · [Libre Franklin METADATA](https://github.com/google/fonts/blob/main/ofl/librefranklin/METADATA.pb)

| | Bodoni Moda | Libre Franklin |
| --- | --- | --- |
| Designer / foundry | Owen Earl, indestructible type | Impallari Type |
| Licence | OFL. Reserved Font Name: **UNVERIFIED**. | OFL. Reserved Font Name: **UNVERIFIED**. |
| Variable | Yes. `opsz` 6–96, default **11**. `wght` 400–900, default **400**. Version 2.005. | Yes. `wght` 100–900, default **100**. Version 3.000. |
| Named stops | Specimen lists 400, 500, 600, 700, 800, 900, each with italic. [Specimen](https://fonts.google.com/specimen/Bodoni+Moda) | Axis 100–900. METADATA also maps static files from Thin to Black, roman and italic. Named list is in that file map. |
| Files inspected | Roman 162,104 bytes; italic 176,300 bytes. | Roman 187,436 bytes; italic 206,092 bytes. |
| Download | [Roman](https://github.com/google/fonts/raw/main/ofl/bodonimoda/BodoniModa%5Bopsz%2Cwght%5D.ttf) · [Italic](https://github.com/google/fonts/raw/main/ofl/bodonimoda/BodoniModa-Italic%5Bopsz%2Cwght%5D.ttf) | [Roman](https://github.com/google/fonts/raw/main/ofl/librefranklin/LibreFranklin%5Bwght%5D.ttf) · [Italic](https://github.com/google/fonts/raw/main/ofl/librefranklin/LibreFranklin-Italic%5Bwght%5D.ttf) |

Keep Bodoni at `opsz` 48 or above and `wght` 500 or above for any line a guest must read. Libre Franklin must not be left at its default Thin.

### Pairing D — humanist serif pairing

**Cormorant Garamond** for names and section titles. **EB Garamond** for body and practical text.

Both revive Claude Garamont’s mid-16th-century types. EB Garamond is the text face, drawn from the 1592 Berner specimen by Georg Duffner and later Octavio Pardo. Cormorant is Christian Thalmann’s display family (Catharsis Fonts, Zurich); the Garamond cut is one of its nine styles. They share a model, so italic, figures and colour agree, but they are not the same face: Cormorant is taller, sharper and too thin for paragraphs. This is the Loire pair. Talcy is a Renaissance château; a Garamond is the type that belongs there, and it is also the most complete French pair in this report.

[EB Garamond description](https://github.com/google/fonts/blob/main/ofl/ebgaramond/DESCRIPTION.en_us.html) · [EB Garamond METADATA](https://github.com/google/fonts/blob/main/ofl/ebgaramond/METADATA.pb) · [Cormorant Garamond description](https://github.com/google/fonts/blob/main/ofl/cormorantgaramond/DESCRIPTION.en_us.html) · [Cormorant Garamond METADATA](https://github.com/google/fonts/blob/main/ofl/cormorantgaramond/METADATA.pb)

| | Cormorant Garamond | EB Garamond |
| --- | --- | --- |
| Designer / foundry | Christian Thalmann, Catharsis Fonts | Georg Duffner and Octavio Pardo |
| Licence | OFL. Reserved Font Name: **UNVERIFIED**. | OFL. Reserved Font Name: **UNVERIFIED**. |
| Variable | Yes. `wght` 300–700, default **300**. Version 4.001. | Yes. `wght` 400–800, default **400**. Version 1.003. |
| Named stops | Light 300, Regular 400, Medium 500, SemiBold 600, Bold 700, each with italic. The description lists those five weights. | Axis 400–800. Named instance list beyond Regular **UNVERIFIED**. The family became variable in November 2019. |
| Files inspected | Roman 1,195,560 bytes; italic 715,644 bytes. | Roman 851,176 bytes; italic 754,468 bytes. |
| Download | [Roman](https://github.com/google/fonts/raw/main/ofl/cormorantgaramond/CormorantGaramond%5Bwght%5D.ttf) · [Italic](https://github.com/google/fonts/raw/main/ofl/cormorantgaramond/CormorantGaramond-Italic%5Bwght%5D.ttf) | [Roman](https://github.com/google/fonts/raw/main/ofl/ebgaramond/EBGaramond%5Bwght%5D.ttf) · [Italic](https://github.com/google/fonts/raw/main/ofl/ebgaramond/EBGaramond-Italic%5Bwght%5D.ttf) |

Cormorant’s default instance is Light. On a phone that weight disappears into sage green. Titles at 500 or 600. Never set a paragraph in Cormorant. EB Garamond at 400 or 500 for body.

The italic of Cormorant is a real italic, not a connecting script, but it is the most script-like italic in this set: high contrast, calligraphic, and it has the full French set including U+202F. If pairing B’s Parisienne is rejected, this italic is the replacement for the names.

## 2. French language coverage

### How this was checked

On 16 December 2026 the TTF files linked above were downloaded from `raw.githubusercontent.com/google/fonts/main`. A local parser read each `cmap` (format 4 and format 12) and tested code points. OpenType feature tags were detected by scanning the `GSUB` and `GPOS` tables for the four-byte tags. That scan can false-positive if those four bytes appear outside the feature list. Where an independent catalogue agrees, that is noted. No glyph was rendered, so the *design* of a figure (lining versus old-style) is verified only when a feature tag proves an alternate exists. Default figure style was not screenshotted: **UNVERIFIED** visually for every family.

Characters tested: `É È À Ç Â Ê Ô Ù Û Î Ï Ë Ÿ`, `é è à ç ô ê ï ù û ë î ÿ`, `Œ œ Æ æ`, `’` (U+2019), `« »` (U+00AB, U+00BB), U+00A0, U+202F, en dash, em dash, ellipsis, `&`, digits.

### Results

| Family | Accented capitals, œ/Œ, æ, ’ , « » | U+202F narrow no-break space | U+00A0 no-break space | Figure features found | Small caps |
| --- | --- | --- | --- | --- | --- |
| Playfair (2023) | Present | Present | Present | `onum` `lnum` `pnum` `tnum` | `smcp` `c2sc` |
| Playfair Display | Present | **Missing** | Present | `onum` `lnum` | `smcp` `c2sc` |
| Source Sans 3 | Present | Present | Present | `onum` `pnum`. `lnum` **not found**. Roman also has `smcp`; italic `smcp` **not found**. | Roman only |
| Fraunces | Present | **Missing** | Present | No `onum`, no `lnum`. Fontsource lists only `case`, `kern`, `liga`, `rvrn`, `ss01`. One figure style. Which style: **UNVERIFIED** visually. | Not found |
| Parisienne | Present, including `É` and `œ` | **Missing** | Present | No `onum` / `lnum`. One figure style. **UNVERIFIED** visually. | Not found |
| Bodoni Moda | Present | **Missing** | Present | `onum` `lnum` `pnum` `tnum` | `smcp` `c2sc` |
| Libre Franklin | Present | **Missing** | Present | No `onum` / `lnum`. One figure style. **UNVERIFIED** visually. | Not found |
| EB Garamond | Present | **Missing** | Present | `onum` `lnum` `pnum` `tnum` | `smcp` `c2sc` |
| Cormorant Garamond | Present | Present | Present | `onum` `lnum` `pnum` `tnum`. Italic `smcp` **not found**; roman has `smcp` `c2sc`. | Roman only |

Also present in every file inspected: `é è à ç ô ê ï ù û`, the matching capitals listed above, `&`, en dash, em dash, ellipsis, euro.

U+202F does not have to be drawn as a letter. If the webfont’s cmap lacks it, the browser may pull a fallback glyph for that one character. A missing space rarely draws a box, because the fallback is also a space, but the width can jump. **UNVERIFIED** in a browser. Practical rule: if the chosen webfont lacks U+202F, either use U+00A0 (present in every file above) or add a one-character face that does contain it (Source Sans 3, Cormorant, or Playfair 2023) with `unicode-range: U+202F`.

Old-style figures: where `onum` is present, request them with `font-variant-numeric: oldstyle-nums`. Adobe’s description of `onum` says the feature is off by default and replaces the default figures with old-style figures, unless the font already defaults to old-style. [Adobe OpenType syntax](https://helpx.adobe.com/fonts/using/open-type-syntax.html) · [MDN `font-variant-numeric`](https://developer.mozilla.org/en-US/docs/Web/CSS/font-variant-numeric)

Use old-style figures in prose (`le 17 juillet`). Use lining figures, and tabular figures when a font has `tnum`, in the timeline and in any column of times. Fraunces, Parisienne and Libre Franklin cannot switch.

```css
.prose { font-variant-numeric: oldstyle-nums proportional-nums; }
.timeline, .rsvp, time { font-variant-numeric: lining-nums tabular-nums; }
.kicker { font-variant-caps: all-small-caps; letter-spacing: 0.08em; }
```

`font-variant-caps: small-caps` uses real small caps only if `smcp` is in the font. Otherwise the browser fakes them by scaling capitals. Do not fake small caps on a wedding page. Cormorant italic has no `smcp` in the scan: small caps belong on the roman.

## 3. French typography on the web

The wedding is in France. Use the Imprimerie nationale tradition, not the Quebec one. The *Lexique des règles typographiques en usage à l’Imprimerie nationale* is a printed book; it is not quoted here from the book itself. The table below follows sources that cite it, plus the Quebec office where the two traditions differ.

France, as summarised from the Lexique by [grammaire.org](https://grammaire.org/espaces-ponctuation) and [Leif Gehrmann](https://i18n.leifgehrmann.com/french-punctuation), and contrasted with Quebec by [the Office québécois de la langue française](https://vitrinelinguistique.oqlf.gouv.qc.ca/22039/la-typographie/espacement/espacement-avant-et-apres-les-signes-de-ponctuation-et-les-symboles) and [Shiro’s comparison](https://meetshiro.com/guides/french-typography-for-writers):

| Sign | France (this page) | Character | Quebec (do not use here) |
| --- | --- | --- | --- |
| `,` `.` `…` | no space before, ordinary space after | — | same |
| `:` | no-break space before, ordinary space after | U+00A0 | no-break space before |
| `;` `!` `?` | narrow no-break space before | U+202F | no space, or a narrow one if available |
| `«` | ordinary space before, no-break space after | U+00A0 inside | no-break space inside |
| `»` | no-break space before, ordinary space after | U+00A0 inside | no-break space inside |
| `’` apostrophe | no space either side | U+2019 | same |
| `( )` | no space inside | — | same |

Swiss practice puts a narrow space in all of those places, including before `:` and inside guillemets. That is not the French rule. On the web, an ordinary no-break space everywhere is accepted by French web teams when the narrow space is hard to type; the thing that must not happen is a sign alone at the start of a line. [Qodop, espaces insécables](https://qodop.com/fiches-pratiques/espaces-insecables)

### Do not wait for CSS to insert the spaces

CSS Text Level 4 says that `text-autospace: punctuation`, when the content language is French, inserts U+202F and U+00A0 where French rules require them. [CSS Text Module Level 4](https://www.w3.org/TR/css-text-4/)

That value is not a plan. As of late 2026, Chromium accepts `normal` and `no-autospace` and rejects `punctuation`; the initial value in browsers is `no-autospace`, not the specified `normal`. [MDN `text-autospace`](https://developer.mozilla.org/en-US/docs/Web/CSS/text-autospace) · [a 2026 engine check](https://neko-note.org/css-text-autospace)

Put the characters in the HTML. They survive copy-paste, search and a browser that ignores the property. The page must be UTF-8.

```html
<!DOCTYPE html>
<html lang="fr">
<meta charset="utf-8">
```

`lang="fr"` is what hyphenation, screen readers and any future punctuation spacing key off. WCAG 2.2 success criterion 3.1.1 is Language of Page. [WCAG 2.2 contents](https://www.w3.org/TR/WCAG22/#language-of-page)

### The characters, and the markup

| Need | Character | HTML |
| --- | --- | --- |
| No-break space | U+00A0 | `&nbsp;` or `&#160;` or `&#xA0;` |
| Narrow no-break space | U+202F | `&#8239;` or `&#x202F;` |
| Apostrophe | U+2019 RIGHT SINGLE QUOTATION MARK | `&rsquo;` or the character `’` |
| Guillemets | U+00AB, U+00BB | `&laquo;` `&raquo;` or `«` `»` |
| Ellipsis | U+2026 | `&hellip;` |
| En dash, for ranges | U+2013 | `&ndash;` |
| Ordinal, first of the month only | — | `1<sup>er</sup>` |

A sentence with every mark, France rules:

```html
<p>Il a dit&nbsp;: «&nbsp;Vous venez&#8239;?&nbsp;»</p>
<p>Rendez-vous à 14&nbsp;h&#8239;30, le 17&nbsp;juillet&nbsp;2027.</p>
<p>L’église est à 1,5&nbsp;km.</p>
```

If the chosen font has no U+202F glyph, use `&nbsp;` before `;` `!` `?` as well. Wider than the Imprimerie nationale wants, and still correct about the line break. [Qodop](https://qodop.com/fiches-pratiques/espaces-insecables) accepts the ordinary no-break space on the web.

A class is a useful backstop for a date or a time you do not want split even if a writer forgets a space:

```css
.nowrap { white-space: nowrap; }
```

```html
<time class="nowrap" datetime="2027-07-17">samedi 17 juillet 2027</time>
<time class="nowrap" datetime="2027-07-17T14:30">14&nbsp;h&#8239;30</time>
```

The `datetime` value stays ISO. The visible text stays French. Do not show `2027-07-17` to guests.

### Dates

Write `samedi 17 juillet 2027`.

- Day of the week and month in lowercase. [British Columbia French web style](https://www2.gov.bc.ca/gov/content/governments/services-for-government/service-experience-digital-delivery/web-content-development-guides/web-style-guide/writing-in-french) · [accented capitals and lowercase months, same guide](https://www2.gov.bc.ca/gov/content/governments/services-for-government/service-experience-digital-delivery/web-content-development-guides/web-style-guide/writing-in-french)
- No comma between the parts. Not `juillet 17, 2027`. [Écrivain, dates](https://ecrivain.org/references/typographie-francaise)
- Cardinal `17`, not `17e`. The ordinal `1<sup>er</sup>` is only for the first day of the month. [BC guide, ordinals](https://www2.gov.bc.ca/gov/content/governments/services-for-government/service-experience-digital-delivery/web-content-development-guides/web-style-guide/writing-in-french)
- No-break space between the day-number and the month, and between the month and the year. A break between the weekday and the number is allowed. [Language Portal of Canada, the no-break space](https://nos-langues.canada.ca/fr/chroniques-de-langue/lespace-insecable)
- In a hero, wrap the whole date in `.nowrap` anyway. `17` at the end of a line and `juillet` on the next is the failure to avoid.

`1<sup>er</sup>` must not split. Wrap it: `<span class="nowrap">1<sup>er</sup></span>`. The `er` is superscript, not `1er` on the baseline and not the English `1st`.

### Times

In running text: `14 h 30`. Not `14:30`, not `14h30`, not `14 h. 30`, not `2:30 p.m.`, not `14 h 00`.

- `h`, `min` and `s` are symbols. No full stop, no plural `s` on the symbol. [Language Portal of Canada, writing the time](https://nos-langues.canada.ca/fr/cles-de-la-redaction/heure-ecriture-de-lheure) · [Le Robert](https://dictionnaire.lerobert.com/guide/ecriture-de-l-heure-chiffres-ou-lettres)
- No-break space before and after `h`. A narrow space is what careful typography prefers; an ordinary no-break space is the minimum. [Typomania, citing the Lexique p. 97](http://www.typomania.ch/heure.html) · [OQLF, contexts for the no-break space](https://vitrinelinguistique.oqlf.gouv.qc.ca/24566/la-typographie/espacement/contextes-exigeant-une-espace-insecable)
- No leading zero on the hour in prose: `9 h 05`, not `09 h 05`. A zero on the minutes when they are under 10. [Typomania](http://www.typomania.ch/heure.html)
- Do not add `00` for an exact hour: `18 h`, not `18 h 00`. [Language Portal of Canada](https://nos-langues.canada.ca/fr/cles-de-la-redaction/heure-ecriture-de-lheure)
- `h` stays lowercase even in a line set in capitals.
- The colon form `14:30` is for timetables and technical labels, not for the invitation sentence. [grammaire.org](https://grammaire.org/espaces-ponctuation)
- Do not mix `14 heures 30 min`. Letters with letters, symbols with symbols. [Le Robert](https://dictionnaire.lerobert.com/guide/ecriture-de-l-heure-chiffres-ou-lettres)
- A range: `de 14 h à 18 h`, with no-break spaces, or an en dash in a compact label: `14 h – 18 h`.

### Numbers, units, money

- Decimal comma: `1,5 km`, never `1.5 km`. No space around the comma. [Language Portal of Canada, spacing table](https://our-languages.canada.ca/en/writing-tips-plus/punctuation-standard-spacing-in-english-and-french)
- Thousands: a no-break space, not a comma. `1 500` invités. [grammaire.org](https://grammaire.org/espaces-ponctuation)
- No-break space between a number and its unit: `12 km`, `20 €`, `50 %`. The unit symbol does not take a plural. [Qodop](https://qodop.com/fiches-pratiques/espaces-insecables) · [OQLF](https://vitrinelinguistique.oqlf.gouv.qc.ca/24566/la-typographie/espacement/contextes-exigeant-une-espace-insecable)
- In France the euro sign follows the amount: `20 €`. Not `€20`.

### Apostrophe, guillemets, capitals

- Typographic apostrophe only: `l’église`, `d’honneur`, `aujourd’hui`. The straight `'` is an error a French reader sees the way an English reader sees `teh`. [Shiro](https://meetshiro.com/guides/french-typography-for-writers) · [BC guide, curved apostrophe](https://www2.gov.bc.ca/gov/content/governments/services-for-government/service-experience-digital-delivery/web-content-development-guides/web-style-guide/writing-in-french)
- French quotes are `« »`, with the no-break space inside. A quotation inside a quotation takes English double quotes. Straight `"` does not belong in the prose. [OQLF on guillemets](https://vitrinelinguistique.oqlf.gouv.qc.ca/22039/la-typographie/espacement/espacement-avant-et-apres-les-signes-de-ponctuation-et-les-symboles) · [Debian, French typography](https://www.debian.org/international/french/typographie)
- Accented capitals are mandatory: `É`, `À`, `Ç`, not `E`, `A`, `C`. All eight text families inspected contain `É È À Ç Â Ê Ô Ù Û Î Ï Ë`. `text-transform: uppercase` is safe on those families because the capitals exist. It is not safe on a script: it ruins the connecting forms. Do not uppercase Parisienne.
- The couple’s names keep their accents in every size, including a monogram line. `CLÉMENTINE`, not `CLEMENTINE`.

### Search-and-replace for the writer

Run these on the French copy before it is pasted into the HTML. Order matters: do the apostrophe before any quote cleanup, and do not run the colon rule twice.

1. Straight apostrophe `'` (U+0027) → `’` (U+2019), including `l'`, `d'`, `n'`, `qu'`, `aujourd'hui`.
2. Straight quotes `"..."` around French speech → `«` + no-break space + text + no-break space + `»`.
3. Space before `;` `!` `?` → narrow no-break space (U+202F). Also insert it when the sign is glued to the word (`Vraiment?` → `Vraiment` + U+202F + `?`).
4. Space before `:` → no-break space (U+00A0). Insert it when the colon is glued to the word.
5. Inside `« »`, replace any ordinary space with U+00A0.
6. `14:30`, `14h30`, `14 h. 30`, `14h`, `2:30 p.m.` → `14 h 30` or `14 h`, with no-break spaces around `h`. Delete a trailing `00`.
7. `17 Juillet`, `17 juillet, 2027`, `July 17, 2027`, `17/07/2027` in prose → `17 juillet 2027`, month lowercase, no comma, no-break spaces between number, month and year.
8. `1er juillet` on the baseline → `1<sup>er</sup> juillet`. Leave `17` as a cardinal.
9. Decimal point in a French quantity (`1.5 km`) → decimal comma (`1,5 km`). Do not touch a URL, an email, or a `datetime` attribute.
10. `20€`, `€20`, `50%` → `20 €`, `50 %`, with a no-break space.
11. English thousands comma (`1,500`) → no-break space (`1 500`). Do this only on numbers, after the decimal-comma pass, or you will corrupt decimals.
12. Double spaces → one space. No space before `,` or `.`. No space inside parentheses.

After the replace, a human still has to read the page. A rule will not catch `Séléction` or a capitalised month that was typed as a single token.

## 4. Type scale and layout numbers

Fluid type is for the hero and the headings. Body text should barely move. The preferred value inside `clamp()` must contain `rem`, not `vw` alone, or browser zoom stops enlarging the text. Keep the maximum at or under 2.5 times the minimum so a 200% zoom can still reach twice the smallest size. [Chrome, modern web typography](https://developer.chrome.com/docs/modern-web-guidance/guides/visual-design/typography) · [Smashing Magazine, fluid type and zoom](https://www.smashingmagazine.com/2023/11/addressing-accessibility-concerns-fluid-type) · [Smashing Magazine, `clamp()`](https://www.smashingmagazine.com/2022/01/modern-fluid-typography-css-clamp)

The scale below runs from a 320 px phone to a 1200 px desktop. The slope is `(max − min) / (75rem − 20rem)`, converted to `vw`, with the intercept in `rem`. Checked at both ends against a 16 px root.

| Role | Phone | Desktop | `clamp()` | Line-height | Measure |
| --- | --- | --- | --- | --- | --- |
| Display names | 40 px / 2.5 rem | 100 px / 6.25 rem | `clamp(2.5rem, 1.136rem + 6.818vw, 6.25rem)` | 1.05–1.15 | no column; allow wrap on the `&` |
| Section title | 28 px / 1.75 rem | 48 px / 3 rem | `clamp(1.75rem, 1.296rem + 2.273vw, 3rem)` | 1.2 | `max-width: 18ch` if centred |
| Subheading | 20 px / 1.25 rem | 28 px / 1.75 rem | `clamp(1.25rem, 1.068rem + 0.909vw, 1.75rem)` | 1.25 | `max-width: 28ch` |
| Body | 18 px / 1.125 rem | 20 px / 1.25 rem | `clamp(1.125rem, 1.08rem + 0.227vw, 1.25rem)` | 1.6 | `max-width: 65ch` |
| Small (labels, captions) | 14 px / 0.875 rem | 16 px / 1 rem | `clamp(0.875rem, 0.83rem + 0.227vw, 1rem)` | 1.45 | same column as body |

18 px on a phone is the floor for a paragraph an older guest will read. 16 px is the usual minimum cited for body text; this page should sit above it. [A 2026 developer note arguing 18 px for editorial body](https://semicolonweb.com/blog/web-typography-for-developers) Do not put the venue address or the RSVP hint in the 14 px style. 14 px is for a kicker (`cérémonie`, `vin d’honneur`) set in small caps or letterspaced sans, next to a larger line.

Line length: WCAG 2.2 success criterion 1.4.8 (AAA) asks for a mechanism to keep lines at 80 characters or fewer. Baymard’s readability work, as cited by CSS-Tricks, puts the comfortable band at 50–75. `ch` is the width of the zero, so `max-width: 65ch` lands a little under 80 real letters in a serif. [WCAG 2.2, Visual Presentation, in the contents](https://www.w3.org/TR/WCAG22/#visual-presentation) · [CSS-Tricks, line length](https://css-tricks.com/setting-line-length-in-css-and-fitting-text-to-a-container)

```css
:root {
  --step-display: clamp(2.5rem, 1.136rem + 6.818vw, 6.25rem);
  --step-title:   clamp(1.75rem, 1.296rem + 2.273vw, 3rem);
  --step-sub:     clamp(1.25rem, 1.068rem + 0.909vw, 1.75rem);
  --step-body:    clamp(1.125rem, 1.08rem + 0.227vw, 1.25rem);
  --step-small:   clamp(0.875rem, 0.83rem + 0.227vw, 1rem);
}

html { font-size: 100%; }
body {
  font-size: var(--step-body);
  line-height: 1.6;
  text-align: start;
}
.prose { max-width: 65ch; }
h1 { font-size: var(--step-display); line-height: 1.08; text-wrap: balance; }
h2 { font-size: var(--step-title); line-height: 1.2; text-wrap: balance; }
```

`text-wrap: balance` on headings is widely available (Chrome 114, Firefox 121, Safari 17.5, per a 2026 compatibility table). It stops a heading leaving one word on the last line. [2026 CSS support table](https://qiita.com/tofu_frontend/items/6a1bb7d80a58736eef0e) It is progressive: older browsers ignore it.

Other numbers:

- Side padding on a phone: `1.25rem` minimum, `1.5rem` better, so accents and italic swashes are not clipped by the screen edge.
- Space between sections: `clamp(3rem, 2rem + 4vw, 6rem)`. One section, one idea. The hero should show the names, the date and the place without a scroll on a 700 px-tall phone. That is a layout constraint, not a font metric: if the display clamp is too big, lower the maximum to `5rem` rather than shrinking the body.
- Do not justify. WCAG 1.4.8 lists full justification as something the reader must be able to turn off; on a narrow phone it makes rivers in French. `text-align: start`.
- Letter-spacing: none on body. About `0.08em` on letterspaced small caps (`TALCY`, `LOIR-ET-CHER`). A slight tighten (`-0.02em`) is sometimes used above 48 px; treat that as optional and check the accents, because a tight `É` collides. [The 0.08 em / −0.02 em split is a practitioner rule, not a standard](https://semicolonweb.com/blog/web-typography-for-developers)
- Line-height is unitless so it scales with the font size. [Chrome guidance](https://developer.chrome.com/docs/modern-web-guidance/guides/visual-design/typography)
- Garamond has a small x-height, so 1.6 is enough. A high-x sans (Source Sans 3, Libre Franklin) at the same size wants the same 1.6, not less. Do not drop body leading below 1.5.
- Hero names: `line-height: 1.12` if the line may wrap (`Clémentine` / `& Louis`). 1.05 clips `É` and a swash on some phones. **UNVERIFIED** against these exact files in a browser; check on a real device.
- Inputs in the RSVP: at least `1rem` (16 px). Smaller inputs are a known zoom trigger on iOS. That specific Safari behaviour was **not** re-tested here; keep the input at body size anyway so guests are not squinting.

Hairlines: Playfair, Bodoni Moda and Cormorant Light lose strokes on a cheap phone and on a photograph. The wedding-font guides that recommend these faces also warn that hairlines drop out below display size. [Playfair and Cormorant at small sizes](https://www.designyourway.net/blog/best-fonts-for-wedding-invitations) · [Cormorant hairlines on textured stock](https://www.atomm.com/blog/2781-best-fonts-for-wedding-invitations) On this page: no title under 500 weight, no display type over a busy photo without a solid or heavily scrimmed panel, and body always in EB Garamond or Source Sans 3.

## 5. Self-hosting

The page must not request `fonts.googleapis.com` or `fonts.gstatic.com`. Those are third parties. The files in section 1 are the source. They are TTF. The page should serve WOFF2.

### Format

WOFF2 is the format to ship. It has wide support and better compression than WOFF. web.dev, quoting Bram Stein’s 2022 Web Almanac note, says to use WOFF2 only and skip WOFF, EOT and TTF for visitors, unless very old browsers must be supported. A wedding page in 2027 does not need that fallback. A guest on an ancient browser gets the `Georgia` / `Segoe UI` stack, which is the right failure. [web.dev, font best practices](https://web.dev/articles/font-best-practices) · [web.dev, optimize web fonts](https://web.dev/learn/performance/optimize-web-fonts)

S3 (or CloudFront) must send `Content-Type: font/woff2`. Cache the files for a year (`Cache-Control: public, max-age=31536000, immutable`) and change the filename if the file changes. Same-origin fonts need no CORS header for `@font-face`. If the HTML is on another host, the bucket must send `Access-Control-Allow-Origin`. **UNVERIFIED** against this project’s bucket; it is the usual S3 failure mode.

### WOFF2 conversion is not, by itself, a modification

The OFL FAQ says a WOFF or WOFF2 made from an OFL font may keep its name if the font data is unchanged except for WOFF compression, and if metadata is either omitted or copied unaltered. Many online converters break that test. [OFL FAQ 2.2 and 2.2.1](https://openfontlicense.org/ofl-faq/)

Subsetting is a modification. Removing glyphs or OpenType layout is explicitly a Modified Version. A Modified Version may not use a Reserved Font Name. [OFL FAQ 2.5 and 2.6](https://openfontlicense.org/ofl-faq/)

Reserved Font Names confirmed in files read for this report:

- `Playfair Display` (OFL header)
- `Source` (Source Sans 3 copyright)
- `Parisienne` (copyright and name table)

For Fraunces, Playfair (2023), Bodoni Moda, Libre Franklin, EB Garamond and Cormorant, the copyright lines inspected did not declare a Reserved Font Name. Whether one exists in the full OFL header of those files: **UNVERIFIED**, except Playfair Display, Source Sans 3 and Parisienne.

Practical path:

1. If the file is small enough (Parisienne at 61 KB, Bodoni Moda at ~170 KB, Libre Franklin at ~190 KB, Fraunces at ~360–415 KB), convert to WOFF2 without subsetting. Keep the family name. Ship `OFL.txt` beside the files. FAQ 1.10 says a font embedded in a document can travel without the licence text; a webfont is not that case (FAQ 2.10). Include the licence.
2. If you subset (you should, for Playfair at 1.8 MB, Cormorant roman at 1.2 MB, EB Garamond at 850 KB, Source Sans 3 at 650 KB), treat the file as modified. Keep the copyright and the OFL inside the font and as `OFL.txt`. If a Reserved Font Name is declared, the internal name and the CSS `font-family` must not be that name. `Invitation Sans` is a legal name for a subset of Source Sans 3. `Source Sans 3` is not.
3. Do not sell the font files, and do not offer them as a standalone download. Serving them as the page’s CSS assets is the allowed case. [OFL FAQ 2.1](https://openfontlicense.org/ofl-faq/)

A starting subset for this page, one Unicode set, both families:

```
U+0000-007E, U+00A0, U+00AB, U+00BB, U+00C0-00FF, U+0152-0153,
U+2013-2014, U+2018-2019, U+2026, U+202F, U+20AC
```

That covers ASCII, French Latin-1 (accents, `æ`, guillemets), `Œ` `œ`, the apostrophe, dashes, the ellipsis, the euro, and both no-break spaces. It does not cover Romanian, Vietnamese or Cyrillic, which this page does not need.

`fonttools` `pyftsubset` is the usual tool. The exact flags that preserve every variable axis were **not** run for this report. Convert, then re-check the cmap and the `fvar` table before uploading. A subset that silently drops `opsz` or `œ` is worse than the full file.

### `unicode-range`

If you split one family into several files, `unicode-range` tells the browser which file can draw which characters. The browser downloads a file only if the page uses a character in that range. [MDN `unicode-range`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@font-face/unicode-range)

Google’s own latin subset for EB Garamond, fetched 16 December 2026 from the CSS API (as a reference, not as a URL to hotlink), is:

```
U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC,
U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193,
U+2212, U+2215, U+FEFF, U+FFFD
```

[Live CSS for EB Garamond, latin block](https://fonts.googleapis.com/css2?family=EB+Garamond&display=swap)

That range already contains every French letter, `Œ`/`œ` (U+0152–0153), `« »`, and the punctuation block U+2000–206F, which contains U+2019 and U+202F. latin-ext is for other Latin languages. A French-only page should not ship it.

For a page this small, one subset file per style is enough. Use `unicode-range` only for the narrow-space patch, so a font that lacks U+202F does not fall back to a random system face:

```css
@font-face {
  font-family: "Narrow Space";
  font-style: normal;
  font-weight: 100 900;
  font-display: swap;
  src: url("/fonts/source-sans-3-latin.woff2") format("woff2");
  unicode-range: U+202F;
}
body {
  font-family: "EB Garamond", "Narrow Space", Georgia, serif;
}
```

Only do this with a font whose cmap actually contains U+202F. Source Sans 3, Cormorant Garamond and Playfair (2023) do. EB Garamond does not.

### `@font-face`, `font-display`, preload

`font-display: swap` gives an almost zero block period and an infinite swap period: text is visible immediately in the fallback, then swaps. It has been available across browsers since January 2020. [MDN `font-display`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@font-face/font-display)

`swap` can shift the layout. That is the cost. For a one-page invitation the hero font should be preloaded so the swap happens before the guest looks. Preload only the one or two files used in the first screen. Each extra preload competes with the HTML.

Font preloads must set `crossorigin`, even for a same-origin file, because font fetches are CORS requests. Without it the preload is wasted and the file is downloaded twice. [MDN `rel="preload"`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/rel/preload)

```html
<link rel="preload" href="/fonts/cormorant-garamond-latin.woff2"
      as="font" type="font/woff2" crossorigin>
```

```css
@font-face {
  font-family: "Cormorant Garamond";
  font-style: normal;
  font-weight: 300 700;
  font-display: swap;
  src: url("/fonts/cormorant-garamond-latin.woff2") format("woff2");
  unicode-range: U+0000-00FF, U+0152-0153, U+2013-2014, U+2018-2019,
                 U+2026, U+202F, U+20AC;
}
@font-face {
  font-family: "Cormorant Garamond";
  font-style: italic;
  font-weight: 300 700;
  font-display: swap;
  src: url("/fonts/cormorant-garamond-italic-latin.woff2") format("woff2");
  unicode-range: U+0000-00FF, U+0152-0153, U+2013-2014, U+2018-2019,
                 U+2026, U+202F, U+20AC;
}
```

`font-weight: 300 700` is the range form, so one variable file answers every weight. Set the used weight on the element (`font-weight: 560`), not by hoping the default instance is Regular. Measured defaults are in section 1.

Preload the roman title face and the body face. Do not preload Parisienne unless it is the hero. Do not preload italic unless the hero is italic.

### Fallback metrics, `size-adjust`

`swap` shows a fallback, then replaces it. If the fallback is much wider or taller, the page jumps. `size-adjust`, `ascent-override`, `descent-override` and `line-gap-override` scale a local fallback so the jump is small. [MDN `size-adjust`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@font-face/size-adjust) · [Chrome, fallback overrides](https://developer.chrome.com/blog/framework-tools-font-fallback)

The percentages have to be measured for the actual pair. The Chrome article’s Inter-on-Arial figures (`size-adjust: 107.40%`, and so on) are an example for that pair, not a number to copy onto EB Garamond. **UNVERIFIED** for every family in this report: no fallback metric was computed.

Local fallbacks that need no download:

- Serif: `Georgia`, then `"Palatino Linotype", Palatino, "Times New Roman", serif`. Georgia is the companion Playfair’s own description names. [Playfair Display description](https://github.com/google/fonts/blob/main/ofl/playfairdisplay/DESCRIPTION.en_us.html)
- Sans: `"Segoe UI", system-ui, sans-serif`.

```css
@font-face {
  font-family: "EB Garamond Fallback";
  src: local("Georgia");
  size-adjust: 100%;
  ascent-override: 95%;
  descent-override: 22%;
  line-gap-override: 0%;
}
body {
  font-family: "EB Garamond", "EB Garamond Fallback", Georgia, serif;
}
```

Replace `100%`, `95%` and `22%` after measuring. A wrong override is worse than none. Until then, Georgia alone is an honest fallback for the Garamond pair, and `system-ui` for the sans pair.

## 6. Examples

What was opened, and what was only listed.

### [Yuri & Tomoro, wedding.s-tmro.com](https://wedding.s-tmro.com/)

Awwwards Honorable Mention, 26 October 2026, filed as [Wedding Invitation | Y & T](https://www.awwwards.com/sites/wedding-invitation-y-t). The page fetched on 16 December 2026 is a single invitation, not a brochure. The names are set as stacked letters (`Y` `u` `r` `i`). The date is a quiet `2026.11.29`. Sections are `MESSAGE`, `INFORMATION`, `YOUR REPLY`. The Japanese invitation text is set as a formal letter (`謹啓` … `謹白`) beside a short English version. The dress code is a colour instruction — green, orange or beige — which is the same palette problem this page has, solved by telling guests to wear one colour rather than by decorating the type.

What to take: the page is the invitation. Type does the decorating. Practical facts (time, place, reply) are labeled, short, and not in the display face. What not to take: the date format is Japanese/ISO, and the letter-by-letter name only works because each given name is four or six letters. `Clémentine` broken into ten stacked letters will not fit a phone, and the accents will collide. The font files themselves were **not** identified.

### [Julie & Alexandre, juliealex2026.com](https://juliealex2026.com/)

A French wedding page, fetched the same day. The structure is the right one for Clémentine & Louis: names, a Saturday date, two places (ceremony, then dinner), a FAQ, hotels. A directory describes it as script plus gold on a château illustration. [CreateToday entry](https://createtoday.io/examples?category=wedding)

The French typography is a list of what not to ship. The fetched text has `06.06.2026`, `Samedi 06 Juin 2026` (month capitalised), and `14.30` / `17.30` instead of `14 h 30`. Those are the English and numeric habits section 3 exists to remove. Useful as a content model, not as a type model. The CSS fonts were **not** inspected.

### [Boutique Weddings, boutiqueweddings.cz](https://boutiqueweddings.cz/)

Awwwards Honorable Mention, 13 May 2025, [listed here](https://www.awwwards.com/sites/boutique-weddings-2). This is a planner’s site, not a couple’s invitation. The fetched page is organised as short statements (`Láska je ano.`), chapter labels, and photographs. The lesson for a one-page invitation: a large sentence, then a quiet fact, then another large sentence. Not a script paragraph. Fonts **UNVERIFIED**; the HTML fetch does not show the typeface.

### Stationery rules that transfer to the page

The invitation guides agree on a split this page should keep. A script or a high-contrast display face for the names, at a large size. A serif for the wording. Never the script for the address, the time or the RSVP. Two families, not five. [Design Your Way, pairing notes](https://www.designyourway.net/blog/best-fonts-for-wedding-invitations) · [Atomm, two fonts, two jobs](https://www.atomm.com/blog/2781-best-fonts-for-wedding-invitations)

Great Vibes and Pinyon Script are the scripts those guides name most often. Both were inspected. Both contain the French set, including U+202F, and both are single-weight. Great Vibes is Robert E. Leuschke (copyright 2010, with later contributors in the name table). Pinyon Script is Nicole Fally and Eben Sorkin, Sorkin Type Co. They were not proposed as a pairing because a connecting script at FAQ size fails, and because Parisienne is enough script for one option. Licence for both: **UNVERIFIED** beyond their presence in `ofl/` and the usual OFL header pattern. Do not ship them without reading their `OFL.txt`.

What makes the good pages work, reduced to decisions for this one:

- The first screen is the invitation: names, `samedi 17 juillet 2027`, Talcy. One action (RSVP) if it fits. Nothing else.
- Display type is large and rare. Body type is plain and complete.
- Colour is in the ground (sage, warm orange, paper), not in a rainbow of font styles.
- The practical sections look like a well-set card: a small label, then the fact, with the number glued to its unit.

## Recommendation

**First choice: pairing D. Cormorant Garamond for the names and the section titles, EB Garamond for everything a guest reads.**

Reasons, all checked above:

- It is the French pair. Both have accented capitals, `œ`, guillemets and `’`. Cormorant also has U+202F, so the narrow space before `?` and `!` does not need a patch in titles. EB Garamond does not, so body should use U+00A0 or the one-character patch from section 5.
- Both have real old-style figures, lining figures, tabular figures and (on the roman) small caps. The date can be old-style in a sentence and lining in the timeline.
- The historical model fits Talcy. A didone or a geometric sans will look like a fashion campaign. A Garamond looks like the place.
- EB Garamond at 18–20 px is a reading face. Cormorant is not, and the CSS must say so: titles at weight 500–600, body never in Cormorant, because the variable font’s default is Light 300.
- Both are OFL, both are variable, both already live in `ofl/`.

Set the names in Cormorant italic at weight 500 if a script-like line is wanted, or in roman small caps with `0.08em` tracking if the page should feel engraved. Do not add Parisienne on top. Two families is the limit.

**Second choice: pairing A. Playfair (the 2023 family) for the hero, Source Sans 3 for the rest.**

Choose this if the Garamond pair feels too much like a book and the page should feel like a designed object. Playfair’s contrast will hold warm orange on a paper ground better than a thin Garamond, and Source Sans 3 is the safest small text in the set: U+202F is in the file, `onum` is in the file, the weight axis runs to 900, and it was drawn for interfaces. Override the defaults (Playfair ships as 5 pt, extra-wide, Light; Source Sans 3 ships as ExtraLight). Subset both. Playfair’s TTF is 1.8 MB.

Do not choose pairing C unless the couple explicitly wants a fashion page. Bodoni hairlines plus a grotesque will fight sage green and will fail for an older guest on a phone. Do not choose Parisienne as a body font under any reading of pairing B. If the names must be a connecting script, Parisienne at hero size only, with Fraunces or EB Garamond underneath, and accept that Parisienne has no second weight and no U+202F.

## Sources

Licence and files

- [SIL OFL FAQ, version 1.1-update8](https://openfontlicense.org/ofl-faq/)
- [Playfair Display OFL.txt](https://github.com/google/fonts/blob/main/ofl/playfairdisplay/OFL.txt)
- [Playfair METADATA.pb](https://github.com/google/fonts/blob/main/ofl/playfair/METADATA.pb)
- [Playfair Display description](https://github.com/google/fonts/blob/main/ofl/playfairdisplay/DESCRIPTION.en_us.html)
- [Playfair Display METADATA.pb](https://github.com/google/fonts/blob/main/ofl/playfairdisplay/METADATA.pb)
- [Source Sans 3 METADATA.pb](https://github.com/google/fonts/blob/main/ofl/sourcesans3/METADATA.pb)
- [Source Sans 3 description](https://github.com/google/fonts/blob/main/ofl/sourcesans3/DESCRIPTION.en_us.html)
- [Source Sans 3 on Adobe Fonts](https://fonts.adobe.com/fonts/source-sans-3)
- [Fraunces METADATA.pb](https://github.com/google/fonts/blob/main/ofl/fraunces/METADATA.pb)
- [Fraunces on Google Fonts](https://fonts.google.com/specimen/Fraunces/about)
- [Fraunces upstream readme](https://github.com/googlefonts/fraunces)
- [Fraunces OpenType list on Fontsource](https://fontsource.org/fonts/fraunces/about)
- [Parisienne METADATA.pb](https://github.com/google/fonts/blob/main/ofl/parisienne/METADATA.pb)
- [Parisienne description](https://github.com/google/fonts/blob/main/ofl/parisienne/DESCRIPTION.en_us.html)
- [Bodoni Moda METADATA.pb](https://github.com/google/fonts/blob/main/ofl/bodonimoda/METADATA.pb)
- [Bodoni Moda about](https://fonts.google.com/specimen/Bodoni+Moda/about)
- [Bodoni Moda specimen](https://fonts.google.com/specimen/Bodoni+Moda)
- [Libre Franklin METADATA.pb](https://github.com/google/fonts/blob/main/ofl/librefranklin/METADATA.pb)
- [Libre Franklin description](https://github.com/google/fonts/blob/main/ofl/librefranklin/DESCRIPTION.en_us.html)
- [EB Garamond METADATA.pb](https://github.com/google/fonts/blob/main/ofl/ebgaramond/METADATA.pb)
- [EB Garamond description](https://github.com/google/fonts/blob/main/ofl/ebgaramond/DESCRIPTION.en_us.html)
- [Cormorant Garamond METADATA.pb](https://github.com/google/fonts/blob/main/ofl/cormorantgaramond/METADATA.pb)
- [Cormorant Garamond description](https://github.com/google/fonts/blob/main/ofl/cormorantgaramond/DESCRIPTION.en_us.html)

French typography

- [Leif Gehrmann, French punctuation and spaces](https://i18n.leifgehrmann.com/french-punctuation)
- [grammaire.org, espaces et ponctuation](https://grammaire.org/espaces-ponctuation)
- [Shiro, French typography for writers](https://meetshiro.com/guides/french-typography-for-writers)
- [OQLF, spacing before and after punctuation](https://vitrinelinguistique.oqlf.gouv.qc.ca/22039/la-typographie/espacement/espacement-avant-et-apres-les-signes-de-ponctuation-et-les-symboles)
- [OQLF, contexts that need a no-break space](https://vitrinelinguistique.oqlf.gouv.qc.ca/24566/la-typographie/espacement/contextes-exigeant-une-espace-insecable)
- [Qodop, espaces insécables](https://qodop.com/fiches-pratiques/espaces-insecables)
- [Debian, la typographie française](https://www.debian.org/international/french/typographie)
- [Écrivain, règles typographiques françaises](https://ecrivain.org/references/typographie-francaise)
- [Language Portal of Canada, writing the time](https://nos-langues.canada.ca/fr/cles-de-la-redaction/heure-ecriture-de-lheure)
- [Language Portal of Canada, the no-break space](https://nos-langues.canada.ca/fr/chroniques-de-langue/lespace-insecable)
- [Language Portal of Canada, English/French spacing table](https://our-languages.canada.ca/en/writing-tips-plus/punctuation-standard-spacing-in-english-and-french)
- [Le Robert, writing the time](https://dictionnaire.lerobert.com/guide/ecriture-de-l-heure-chiffres-ou-lettres)
- [Typomania, the hour, citing the Lexique](http://www.typomania.ch/heure.html)
- [British Columbia, writing in French](https://www2.gov.bc.ca/gov/content/governments/services-for-government/service-experience-digital-delivery/web-content-development-guides/web-style-guide/writing-in-french)
- [CSS Text Module Level 4, `text-autospace`](https://www.w3.org/TR/css-text-4/)
- [MDN, `text-autospace`](https://developer.mozilla.org/en-US/docs/Web/CSS/text-autospace)
- [Engine check of `text-autospace` values](https://neko-note.org/css-text-autospace)

Type, CSS, self-hosting

- [MDN, `font-display`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@font-face/font-display)
- [MDN, `unicode-range`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@font-face/unicode-range)
- [MDN, `size-adjust`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@font-face/size-adjust)
- [MDN, `rel="preload"`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/rel/preload)
- [MDN, `font-variant-numeric`](https://developer.mozilla.org/en-US/docs/Web/CSS/font-variant-numeric)
- [Adobe, OpenType feature syntax](https://helpx.adobe.com/fonts/using/open-type-syntax.html)
- [web.dev, font best practices](https://web.dev/articles/font-best-practices)
- [web.dev, optimize web fonts](https://web.dev/learn/performance/optimize-web-fonts)
- [Chrome, fallback font overrides](https://developer.chrome.com/blog/framework-tools-font-fallback)
- [Chrome, typography guidance](https://developer.chrome.com/docs/modern-web-guidance/guides/visual-design/typography)
- [Smashing Magazine, `clamp()`](https://www.smashingmagazine.com/2022/01/modern-fluid-typography-css-clamp)
- [Smashing Magazine, fluid type and zoom](https://www.smashingmagazine.com/2023/11/addressing-accessibility-concerns-fluid-type)
- [CSS-Tricks, line length](https://css-tricks.com/setting-line-length-in-css-and-fitting-text-to-a-container)
- [WCAG 2.2](https://www.w3.org/TR/WCAG22/)
- [Google Fonts CSS for EB Garamond, latin `unicode-range`](https://fonts.googleapis.com/css2?family=EB+Garamond&display=swap)
- [Web typography numbers used as a practitioner reference](https://semicolonweb.com/blog/web-typography-for-developers)

Examples

- [wedding.s-tmro.com](https://wedding.s-tmro.com/)
- [Awwwards, Wedding Invitation | Y & T](https://www.awwwards.com/sites/wedding-invitation-y-t)
- [juliealex2026.com](https://juliealex2026.com/)
- [boutiqueweddings.cz](https://boutiqueweddings.cz/)
- [Awwwards, Boutique Weddings](https://www.awwwards.com/sites/boutique-weddings-2)
- [Design Your Way, wedding invitation fonts](https://www.designyourway.net/blog/best-fonts-for-wedding-invitations)
- [Atomm, wedding invitation fonts](https://www.atomm.com/blog/2781-best-fonts-for-wedding-invitations)
