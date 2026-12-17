# Typography for a French-language wedding page — research report

Research date: 2026-12-16. Project: one static French page for the wedding of Clémentine & Louis, samedi 17 juillet 2027, Talcy (Loir-et-Cher). Hosted on Amazon S3, no build step, self-hosted fonts, zero third-party requests. Audience: wedding guests of all ages, mostly on phones.

All glyph-coverage claims in this report were verified against the actual font binaries (see "Method" in §2), not against documentation. Anything not verified is explicitly marked **UNVERIFIED**.

---

## Key takeaways

1. **Four OFL pairings are proposed** (§1). All fonts are SIL Open Font License 1.1, all allow web embedding and self-hosting, all have their authoritative source in `github.com/google/fonts/ofl/<family>/`.
2. **Critical finding on U+202F (narrow no-break space):** every font tested *except one* has no glyph for U+202F, including all fonts in the four proposed pairings. The Google-served WOFF2 files also lack it, even though their `unicode-range` advertises `U+2000-206F`. A U+202F typed in French copy will render from a fallback system font with foreign metrics. **Recommendation for this page: use U+00A0 (NBSP) instead of U+202F**, or ship a 300-byte micro-subset containing only that glyph (§5).
3. **Accented capitals (É È À Ç), Œ/œ, æ, U+2019 ’, « » and U+00A0 are present in every tested font** — verified glyph-by-glyph in the binary cmaps.
4. **Figure styles differ and matter for a wedding page:** Playfair Display (and Alegreya Sans) default to **old-style figures** — "17 juillet 2027" will render with descending digits unless you set `font-variant-numeric: lining-nums`. Karla, Bodoni Moda, EB Garamond, Archivo, Work Sans default to lining figures and offer `onum` for old-style. Fraunces has **no numeral features at all**.
5. **Fraunces' shipped default instance is "9pt Black" (wght 900, WONK on)** — always set `font-weight` and `font-variation-settings` explicitly or you will get black, wonky display type everywhere.
6. French web typography rules are stable and cheap to implement (§3): NBSP before `; : ! ?` and inside « », typographic apostrophe U+2019, decimal comma, `14 h 30`, `50 €`, `10 %`, `17 juillet 2027`. A 10-line search-and-replace checklist is provided for the copywriter.
7. A fluid `clamp()` type scale for 360 px → 1280 px viewports is specified with exact values (§4): display 44→104 px, body 17→19 px, small 14→15 px; body measure ≤ 62 characters.
8. Self-hosting (§5): WOFF2 only, subset with `pyftsubset`, `font-display: swap`, preload the one critical font with `crossorigin`, and a `size-adjust` metric-matched fallback to eliminate font-swap layout shift.

---

## 1. Font pairing proposals

Licence note: every family below ships with an `OFL.txt` (SIL Open Font License 1.1) in its `google/fonts` directory (verified by listing each directory, see Sources). The OFL permits use, study, modification, embedding and redistribution freely, subject to two conditions that bind a **public** page: (1) **Condition 2** — "each copy contains the above copyright notice and this license"; (2) **Condition 3** — "No Modified Version of the Font Software may use the Reserved Font Name(s)". The OFL's definition of *Modified Version* explicitly includes "changing formats", so converting a TTF to WOFF2 or subsetting it is a modification — and serving self-hosted fonts to site visitors *is* redistribution. The full compliant recipe is in §5.0. Three fonts in this report declare a Reserved Font Name (RFN): **Playfair Display** ("Playfair Display"), **Parisienne** ("Parisienne") and **Petit Formal Script** ("Petit Formal Script"). The recommended pairing (**Bodoni Moda + Archivo**) declares none — this is deliberate, so you can subset and convert it without any renaming obligation. Each family's copyright/RFN line is at the top of its `OFL.txt` (linked in Sources).

Download URLs: the reliable source for the web-ready master files is the `ofl/<family>/` directory of `github.com/google/fonts` (these are the files Google Fonts itself subsets from). Browse URL pattern: `https://github.com/google/fonts/tree/main/ofl/<dirname>`. Raw download URL pattern: `https://raw.githubusercontent.com/google/fonts/main/ofl/<dirname>/<file>`. These TTFs are variable masters; convert/subset them to WOFF2 as described in §5.

### Pairing A — High-contrast display serif + quiet grotesque

**Playfair Display + Karla**

| | Playfair Display | Karla |
|---|---|---|
| Designer / foundry | Claus Eggers Sørensen (Playfair Display Project) | Jonny Pinhorn (Karla Project) |
| Licence | OFL 1.1, RFN "Playfair Display" | OFL 1.1 |
| Style files | `PlayfairDisplay[wght].ttf`, `PlayfairDisplay-Italic[wght].ttf` | `Karla[wght].ttf`, `Karla-Italic[wght].ttf` |
| Weights / styles | Variable `wght` 400–900, upright + italic (one file each; no static instances in `ofl/`) | Variable `wght` 200–800, upright + italic |
| Variable? | Yes | Yes |
| Figures | **Old-style by default**; `lnum` gives lining; `tnum`/`pnum` absent | Lining by default; `onum`, `lnum`, `tnum`, `pnum` all present |
| Glyph count (upright) | 1,103 | 480 |

Browse: [github.com/google/fonts/tree/main/ofl/playfairdisplay](https://github.com/google/fonts/tree/main/ofl/playfairdisplay) · [github.com/google/fonts/tree/main/ofl/karla](https://github.com/google/fonts/tree/main/ofl/karla)
Raw: `.../ofl/playfairdisplay/PlayfairDisplay%5Bwght%5D.ttf` and `PlayfairDisplay-Italic%5Bwght%5D.ttf`; `.../ofl/karla/Karla%5Bwght%5D.ttf` and `Karla-Italic%5Bwght%5D.ttf`
Specimens: [fonts.google.com/specimen/Playfair+Display](https://fonts.google.com/specimen/Playfair+Display), [fonts.google.com/specimen/Karla](https://fonts.google.com/specimen/Karla)

Character: Playfair's Scotch-Roman contrast reads "wedding stationery" instantly; Karla is a soft-spoken, slightly quirky grotesque that stays friendly in FAQ and RSVP text. Safest, most conventional of the four.

### Pairing B — Soft rounded serif + script-like companion

**Fraunces + Great Vibes** (with Fraunces Italic as the running "hand" accent)

| | Fraunces | Great Vibes |
|---|---|---|
| Designer / foundry | Undercase Type — Phaedra Charles & Flavia Zimbardi | Robert Leuschke (Great Vibes Pro) |
| Licence | OFL 1.1 | OFL 1.1 |
| Style files | `Fraunces[SOFT,WONK,opsz,wght].ttf`, `Fraunces-Italic[SOFT,WONK,opsz,wght].ttf` | `GreatVibes-Regular.ttf` (single static face) |
| Weights / styles | Variable: `wght` 100–900, `opsz` 9–144, `SOFT` 0–100, `WONK` 0–1; upright + italic | Regular only (2,025 glyphs) |
| Variable? | Yes (4 axes) | No |
| Figures | Single figure set (lining); **no `onum`/`lnum`/`tnum` features** — GSUB contains only `liga`, `ss01`, `case` (plus the required `rvrn`) | Lining default; `onum` and `lnum` only (**no `tnum`/`pnum`**) |
| Glyph count | 698 | 2,025 |

Browse: [github.com/google/fonts/tree/main/ofl/fraunces](https://github.com/google/fonts/tree/main/ofl/fraunces) · [github.com/google/fonts/tree/main/ofl/greatvibes](https://github.com/google/fonts/tree/main/ofl/greatvibes)
Raw: `.../ofl/fraunces/Fraunces%5BSOFT%2CWONK%2Copsz%2Cwght%5D.ttf` and `Fraunces-Italic%5BSOFT%2CWONK%2Copsz%2Cwght%5D.ttf`; `.../ofl/greatvibes/GreatVibes-Regular.ttf`
Specimens: [fraunces.undercase.xyz](https://fraunces.undercase.xyz) (minisite URL declared in Fraunces' METADATA), [fonts.google.com/specimen/Great+Vibes](https://fonts.google.com/specimen/Great+Vibes)

Character: Fraunces' `SOFT` axis (softened terminals) and `WONK` axis (swollen, wonky glyphs) are the "creative" knob — `SOFT 100, WONK 1` at large `opsz` is warm and slightly playful, a good match for warm orange and sage green. Great Vibes is the classic flowing wedding script (its own description: "over 2000 glyphs, with smooth connecting ligatures"). Use the script **only for the two names and section kickers** — never for sentences.

**Implementation warning (verified in the binary):** the shipped Fraunces file's default instance is **"Fraunces 9pt Black"** — `wght` default 900, `WONK` default 1 (`fvar` defaults + `post_script_name: "Fraunces-9ptBlack"` in METADATA). Declare explicit `font-weight`, and set `font-variation-settings: "SOFT" 100, "WONK" 1, "opsz" 144` for display use.

Alternate scripts (both verified as alternatives, see §2): [Parisienne](https://github.com/google/fonts/tree/main/ofl/parisienne) (Astigmatic, OFL, RFN "Parisienne", static Regular, 372 glyphs) and [Petit Formal Script](https://github.com/google/fonts/tree/main/ofl/petitformalscript) (OFL, RFN "Petit Formal Script", static Regular, 432 glyphs) — both lack U+202F only.

### Pairing C — Modern didone + grotesque

**Bodoni Moda + Archivo**

| | Bodoni Moda | Archivo |
|---|---|---|
| Designer / foundry | Owen Earl (indestructible type*) | Omnibus-Type |
| Licence | OFL 1.1 | OFL 1.1 |
| Style files | `BodoniModa[opsz,wght].ttf`, `BodoniModa-Italic[opsz,wght].ttf` | `Archivo[wdth,wght].ttf`, `Archivo-Italic[wdth,wght].ttf` |
| Weights / styles | Variable `wght` 400–900, `opsz` 6–96 (registry default `opsz` 11); upright + italic | Variable `wght` 100–900, `wdth` 62–125; upright + italic |
| Variable? | Yes | Yes |
| Figures | Lining default; `onum`, `lnum`, `tnum`, `pnum` present | Lining default; `onum`, `lnum`, `tnum`, `pnum`, `zero` present |
| Glyph count | 563 | 834 |

Browse: [github.com/google/fonts/tree/main/ofl/bodonimoda](https://github.com/google/fonts/tree/main/ofl/bodonimoda) · [github.com/google/fonts/tree/main/ofl/archivo](https://github.com/google/fonts/tree/main/ofl/archivo)
Raw: `.../ofl/bodonimoda/BodoniModa%5Bopsz%2Cwght%5D.ttf` and `BodoniModa-Italic%5Bopsz%2Cwght%5D.ttf`; `.../ofl/archivo/Archivo%5Bwdth%2Cwght%5D.ttf` and `Archivo-Italic%5Bwdth%2Cwght%5D.ttf`
Specimens: [fonts.google.com/specimen/Bodoni+Moda](https://fonts.google.com/specimen/Bodoni+Moda), [fonts.google.com/specimen/Archivo](https://fonts.google.com/specimen/Archivo)

Character: true didone contrast (hairline serifs, vertical stress) = château-invitation elegance; the `opsz` axis keeps it sturdy at small sizes (use `opsz ≥ 36` for the hero, let the browser's automatic optical sizing handle text). Archivo's `wdth` axis is useful for tight uppercase labels ("INFOS PRATIQUES"). Note Archivo's shipped default instance is SemiBold 600 — set `font-weight: 400` explicitly for body text.

### Pairing D — Humanist serif pairing (French heritage)

**EB Garamond + Alegreya Sans**

| | EB Garamond | Alegreya Sans |
|---|---|---|
| Designer / foundry | Georg Duffner & Octavio Pardo | Juan Pablo del Peral / Huerta Tipográfica (HT Fonts) |
| Licence | OFL 1.1 | OFL 1.1 |
| Style files | `EBGaramond[wght].ttf`, `EBGaramond-Italic[wght].ttf` | 14 static files: `AlegreyaSans-{Thin,Light,Regular,Medium,Bold,ExtraBold,Black}{,Italic}.ttf` |
| Weights / styles | Variable `wght` 400–800, upright + italic | Static: 100/300/400/500/700/800/900 + italics |
| Variable? | Yes | No (static family) |
| Figures | Lining default; `onum` (→ old-style), `lnum`, `tnum`, `pnum` | **Old-style by default**; `onum`, `lnum`, `tnum`, `pnum` present |
| Glyph count | 3,247 (upright) / 3,075 (italic) | 2,109 |

Browse: [github.com/google/fonts/tree/main/ofl/ebgaramond](https://github.com/google/fonts/tree/main/ofl/ebgaramond) · [github.com/google/fonts/tree/main/ofl/alegreyasans](https://github.com/google/fonts/tree/main/ofl/alegreyasans)
Specimens: [googlefonts.github.io/ebgaramond-specimen](https://googlefonts.github.io/ebgaramond-specimen/) (declared in METADATA), [fonts.google.com/specimen/Alegreya+Sans](https://fonts.google.com/specimen/Alegreya+Sans)

Character: Claude Garamond is *the* French book face; EB Garamond is his most complete open revival (3,247 glyphs, swashes, small caps). Pairing it with a humanist sans (Alegreya Sans) keeps warmth in the UI text. This is the "quiet luxury" option — less instantly "wedding", more "beautifully printed French book". Work Sans (`WorkSans[wght].ttf`, wght 100–900, OFL, Wei Huang) is an alternative companion if a grotesque is preferred over a humanist sans.

---

## 2. French language coverage

### Method (what was actually done)

* Downloaded the exact TTF files listed above from `raw.githubusercontent.com/google/fonts/main/ofl/...` and inspected them with fontTools 4.69.1 (Python), entirely in memory.
* **Character coverage:** checked each font's best cmap for U+00C0 À, U+00C8 È, U+00C9 É, U+00C7 Ç, U+0152 Œ, U+0153 œ, U+00C6 Æ, U+00E6 æ, U+2019 ’, U+00AB «, U+00BB », U+202F narrow no-break space, U+00A0 no-break space, U+2013 –, U+2014 —, U+2026 …, U+00B0 °, U+0026 &, U+201C/U+201D “ ”, U+2212 −, digits U+0030–0039, plus lowercase à è é ç ù ô î ê.
* **Figures:** read the GSUB `onum`/`lnum`/`tnum`/`pnum` feature substitutions and the cmap target glyph names to determine which figure style is the *default*.
* **Variable data:** read `fvar` axes and defaults.
* **Google-served web fonts:** additionally downloaded the WOFF2 files that `fonts.googleapis.com/css2` actually serves (latin and latin-ext subsets) for Playfair Display, EB Garamond, Fraunces, Great Vibes and Karla, and re-checked their cmaps.

### Results — character coverage

| Character (code point) | Playfair Display | Karla | Fraunces (R+I) | Great Vibes | Bodoni Moda (R+I) | Archivo | EB Garamond (R+I) | Alegreya Sans | Work Sans |
|---|---|---|---|---|---|---|---|---|---|
| É È À Ç (accents on capitals) | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Œ œ Æ æ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| ’ U+2019 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| « » U+00AB/00BB | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| U+00A0 NBSP | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| **U+202F NNBSP** | ❌ | ❌ | ❌ | ✅ (TTF only) | ❌ | ❌ | ❌ | ❌ | ❌ |
| – — … ° & − | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |

Additional checks: Fraunces-Italic ❌ U+202F (everything else ✅). Parisienne ✅ everything except U+202F. Petit Formal Script ✅ everything except U+202F.

**Google-served WOFF2 subsets (the files a browser would fetch from Google Fonts):** Playfair Display latin (38.4 KB), EB Garamond latin (44.3 KB), Fraunces latin (121 KB), Karla latin (32.1 KB), **and Great Vibes latin (42.8 KB): none contains U+202F**, although Google's `unicode-range` for the latin subset advertises `U+2000-206F` (which includes U+202F). Verified exact `unicode-range` string served for the latin subset:

```
U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329,
U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD
```

### Results — figures (old-style vs lining)

Determined from GSUB substitution direction (e.g. Playfair's `onum` maps `zero.lf → zero`, i.e. its *default* `zero` is the old-style design):

| Font | Default figures | Old-style (`onum`) | Lining (`lnum`) | Tabular (`tnum`) | Proportional (`pnum`) |
|---|---|---|---|---|---|
| Playfair Display | **old-style** | ✅ | ✅ | ❌ | ❌ |
| Karla | lining | ✅ | ✅ | ✅ | ✅ |
| Fraunces | single figure set | ❌ | ❌ | ❌ | ❌ |
| Great Vibes | lining | ✅ | ✅ | ❌ | ❌ |
| Bodoni Moda | lining | ✅ | ✅ | ✅ | ✅ |
| Archivo | lining | ✅ | ✅ | ✅ | ✅ (+`zero`) |
| EB Garamond | lining | ✅ | ✅ | ✅ | ✅ |
| Alegreya Sans | **old-style** | ✅ | ✅ | ✅ | ✅ |
| Work Sans | lining | ✅ | ✅ | ✅ | ✅ |

Practical consequence: in the hero, `samedi 17 juillet 2027` set in Playfair Display will show old-style (varying-height) digits unless the element gets `font-variant-numeric: lining-nums`. Old-style dates are arguably *more* elegant for this page — decide deliberately, then use `lining-nums` or `oldstyle-nums` consistently. For the timeline hours (`14 h 30`) use `tabular-nums` so columns of times align.

### Ligatures and OpenType quality

`liga` (standard ligatures: fi, fl) is present in every tested font; `dlig`/`calt` in most. Playfair Display, Bodoni Moda and EB Garamond additionally ship `smcp` (small caps) and `dlig`; EB Garamond adds `swsh` (swash) alternate characters — useful for an ornamental ampersand or initial. Fraunces is minimal (`liga`, `ss01`, `case`, plus the required `rvrn`).

### Marked UNVERIFIED

* **Visual quality of accents and Œ** (drawing/kerning quality of É, Œ in each face at each size) — coverage is verified, aesthetics are not; test render before committing.
* **U+202F rendering behaviour when the glyph is missing**: which system font each platform substitutes and the resulting space width is platform-dependent — **UNVERIFIED**. This is precisely why §3 recommends U+00A0 for this page.
* Whether Great Vibes' own U+202F glyph (present in the TTF) is a sensible space when used at name sizes — **UNVERIFIED**.
* Kerning pair completeness (e.g. "Talcy" T-a, "juillet" j-u) — **UNVERIFIED** per font.
* Screen hinting/rendering performance of variable fonts on low-end Android — **UNVERIFIED** (but variable fonts served as WOFF2 are standard practice; see §5).

---

## 3. Rules of French typography on the web — exact implementation

### 3.1 The character inventory to use

| Character | Unicode | HTML entity | Use for |
|---|---|---|---|
| Apostrophe | U+2019 `’` | `&rsquo;` (or `&#8217;`) | l’été, aujourd’hui, n’importe |
| Guillemets | U+00AB `«` / U+00BB `»` | `&laquo;` / `&raquo;` | quotations, titles |
| No-break space | U+00A0 | `&nbsp;` (or `&#160;`) | before `; : ! ?`, inside « », number–unit, dates, times |
| Narrow no-break space | U+202F | `&#8239;` | print-strict variant — **avoid here**, see §2 |
| Ellipsis | U+2026 `…` | `&hellip;` | "Attendons…" |
| En dash | U+2013 `–` | `&ndash;` | incise " – comme ceci – " |
| Degree | U+00B0 `°` | `&deg;` | 20 °C |

In French prose, use the typographic apostrophe U+2019 `’` and French guillemets — not the typewriter apostrophe U+0027 `'` or straight quotes `"`. The straight apostrophe is the single most visible typography error on French wedding sites (names like "Aujourd'hui" pop up in three different shapes). Exception: leave straight quotes untouched inside code, URLs, e-mail addresses and any non-French quoted text — quote choice there is editorial context, not a typography error.

### 3.2 Spaces before `; : ! ?` and inside « »

French typographic code puts a *narrow* no-break space before the "double" punctuation marks and before/after the guillemets. The Wikipédia article [Espace fine insécable](https://fr.wikipedia.org/wiki/Espace_fine_ins%C3%A9cable) states: "Le code typographique français recommande une espace fine insécable devant les signes de ponctuation doubles (point-virgule, point d'interrogation, point d'exclamation — sauf devant deux-points, en France, selon certaines références typographiques)" and, citing the *Lexique des règles typographiques en usage à l'Imprimerie nationale* (2002, p. 149), recommends non-breaking spaces inside French guillemets. The official [Charte orthotypographique du Journal officiel (janvier 2021)](https://legifrance.gouv.fr/contenu/Media/Files/autour-de-la-loi/legislatif-et-reglementaire/charte_typographique_jo_janvier_2021.pdf) says: "Les point-virgule [;], deux-points [:], point d'interrogation [?] et point d'exclamation [!] sont précédés d'une espace fine." (quoted via [Écrire pour le web](https://www.ecrirepourleweb.com/signes-de-ponctuation-et-espaces-qui-les-entourent-sur-web/), which also documents the Québec difference: no space before `; ? !`). Note the sources disagree on the colon: the JO chart includes it, Wikipédia notes French references that exclude it. **UNVERIFIED which text the Imprimerie nationale's Lexique prints for the colon** (the 2002 book itself was not consulted).

Web-pragmatic rule ([qodop fiche](https://qodop.com/fiches-pratiques/espaces-insecables), a contribution guide written for web editors): "En typographie soignée, c'est une espace fine insécable … ; l'espace insécable classique est acceptée sur le web" — the full-width NBSP is acceptable on the web, because what actually matters is that the sign never gets orphaned at a line start.

**This page's rule (recommended, given §2's coverage finding): use U+00A0 (`&nbsp;`) everywhere a non-breaking space is needed, and do not use U+202F at all.** U+00A0 is a full-width space (same width as an ordinary space); U+202F is narrower. NBSP is therefore **not** a width-for-width substitute for the print fine space — it is a pragmatic web substitute that preserves the non-breaking behaviour (the sign stays glued to the preceding word). What this page avoids by the swap is the real damage: a fallback-system-font space with foreign metrics.

Implementation:

```html
<!-- before ; : ? !  -->
<p>Merci&nbsp;! Avez-vous des questions&nbsp;? Voici le programme&nbsp;: …</p>

<!-- inside « » -->
<p>Comme l’écrit le poète&nbsp;: «&nbsp;L’Albatros&nbsp;».</p>
```

### 3.3 Typographic apostrophe

Replace every `'` (U+0027) with `’` (U+2019), with **no space** around it (per [Écrire pour le web](https://www.ecrirepourleweb.com/signes-de-ponctuation-et-espaces-qui-les-entourent-sur-web/): "Apostrophe ’ : aucune [espace] avant, aucune après"):

```html
<p>La journée de Clémentine et Louis, l’après-midi à Talcy, jusqu’à l’apéritif.</p>
```

### 3.4 Guillemets

Space **inside** the quotes (NBSP after `«`, NBSP before `»`); do not insert an extra space between a closing guillemet and an attached comma/period. Spaces *outside* the guillemets simply follow normal sentence spacing (whatever the surrounding words require). The rule is about the *inside* NBSPs and about not adding a gap before a following punctuation mark — not about forbidding any space ever outside them (rule confirmed by both [qodop](https://qodop.com/fiches-pratiques/espaces-insecables) and Écrire pour le web):

```html
<p>«&nbsp;Venez nombreux&nbsp;», écrit-on sur le faire-part.</p>
```

### 3.5 Decimal comma

French uses a comma as decimal separator, with no space before or after. Verified sources: [OQLF — signe décimal](https://vitrinelinguistique.oqlf.gouv.qc.ca/fiche-gdt/fiche/2071189/signe-decimal) ("le symbole utilisé est la virgule décimale (p. ex. 2,34)"), [OQLF — unités à division décimale](https://vitrinelinguistique.oqlf.gouv.qc.ca/21191/la-typographie/nombres/emploi-du-signe-decimal-et-indication-de-la-division-dans-les-unites-de-mesure) ("35,5 (et non : 35.5, 35, 5)"), [Justice Canada — virgule décimale](https://canada.justice.gc.ca/fra/pr-rp/sjc-csj/redact-legis/juril/no66.html) ("75,25 $"). Thousands get a (non-breaking) space: `1 250`, `13 800` — never a comma; and never a separator in years or postal codes: `2027`, `41270` ([qodop](https://qodop.com/fiches-pratiques/espaces-insecables)).

```html
<p>Un château à 3,5&nbsp;km, 85&nbsp;€ par personne, 1&nbsp;250&nbsp;m² de pelouse.</p>
```

### 3.6 Dates and times

* Full date: `samedi 17 juillet 2027` — day, number, month in lowercase, year, no commas, no ordinals. Keep the pairs unbreakable: at minimum `17 juillet`, ideally the whole date in the hero.
* Ordinals: `1er` / `1re` (no superscript needed on the web is fine), later ordinals as `2e`, `21e` (print style uses superscript `XXIe` — qodop's example `XXIe siècle`).
* Hours: `14 h 30` — the `h`, preceded and followed by a no-break space (qodop's tables: "Heures : 14 h, 14 h 30"; "Nombre et unité : 24 euros, 5 km, 20 °C"). The competing compact form `14h30` is common in informal French but is not the careful typographic form; **the Académie française's current recommendation was not verified — UNVERIFIED**.
* Time ranges: `de 14 h à 18 h`.

```html
<h2>Le jour J</h2>
<p>
  <span class="nowrap">Samedi 17 juillet 2027</span> — cérémonie à
  <span class="nowrap">14&nbsp;h&nbsp;30</span>, dîner à
  <span class="nowrap">19&nbsp;h</span>.
</p>
```

### 3.7 Number–unit, money, percentages, phone numbers

One non-breaking space between the figure and its unit or symbol (qodop's "Nombres et unités" table): `5 km`, `20 °C`, `10 %`, `50 €` (symbol after the amount), `14 h`, phone `06 12 34 56 78` grouped in pairs, each group unbreakable.

```css
.nowrap { white-space: nowrap; }
```

For a date or a figure+unit, either embed `&nbsp;` literally (robust, no CSS needed) or wrap in `.nowrap` (readable in the source). Both are valid; literal `&nbsp;` survives copy-paste into the RSVP e-mail text.

### 3.8 Avoiding line breaks between "17" and "juillet" — three techniques

1. **Literal entity in the HTML text** (recommended here): `17&nbsp;juillet&nbsp;2027`.
2. **Wrapper element:** `<span class="nowrap">17 juillet 2027</span>` with `white-space: nowrap`.
3. **Whole-phrase nowrap** for the hero date line and timeline entries; do **not** apply `white-space: nowrap` to paragraphs.

Do not use `<wbr>` or zero-width characters for this job; and note that `hyphens: auto` (below) does not interact with NBSP — the pair stays glued.

### 3.9 Hyphenation, line breaking and wrapping (CSS)

```html
<html lang="fr">
```

```css
body {
  hyphens: auto;            /* French hyphenation dictionary; requires lang="fr" */
  -webkit-hyphens: auto;
}
h1, h2, h3, .hero { text-wrap: balance; }   /* even headline lines */
p { text-wrap: pretty; }                    /* avoids single-word last lines */
```

For a page mostly read on phones, `hyphens: auto` on body text in narrow columns is a real readability gain in French (long words: "hébergement", "renseignements"). Keep headings unhyphenated: `h1, h2, h3 { hyphens: none; }` is safer for display type.

### 3.10 Figures in CSS

```css
.hero-date      { font-variant-numeric: lining-nums; }   /* override Playfair's oldstyle default */
.timeline-time  { font-variant-numeric: tabular-nums lining-nums; }
.story-stats    { font-variant-numeric: oldstyle-nums proportional-nums; } /* quiet inline numbers */
```

(Feature support verified per font in §2: `tnum` is absent from Playfair Display, Fraunces and Great Vibes — on those, tabular times are impossible without alternate fonts.)

### 3.11 The decorative ampersand

"Clémentine & Louis" is the page's signature string. The ampersand is the classic place to introduce a third, ornamental glyph: give `&` its own face via `unicode-range` (technique documented with this exact example on [MDN's `unicode-range` page](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@font-face/unicode-range)):

```css
@font-face {
  font-family: "Ampersand";
  src: url(/fonts/ebgaramond-italic-subset.woff2) format("woff2");
  unicode-range: U+26;
}
/* The unicode-range face MUST come first in the stack: per-character matching
   uses the first family that covers the glyph, and Playfair Display also
   contains U+0026 — listed second it would win and the Ampersand face never renders. */
.names { font-family: "Ampersand", "Playfair Display", serif; }
```

EB Garamond's italic or Playfair's italic ampersand, tinted with the warm orange, is a low-cost "memorable" detail. All tested fonts contain U+0026 (verified). Order matters: the `unicode-range` face must be listed *first*, or an earlier family that already has `&` will render it instead. A more robust alternative (immune to stack order) is to wrap the ampersand in its own element — `<span class="amp">&</span>` with `.amp { font-family: "Ampersand"; }`.

### 3.12 Search-and-replace checklist for the copywriter

Apply in order to the final French copy (Word, Google Docs or a text editor with regex):

| # | Find | Replace | Note |
|---|---|---|---|
| 1 | `'` (U+0027) | `’` (U+2019) | apostrophes: l’été, aujourd’hui |
| 2 | `"…"` (straight quotes) | `« … »` | NBSP inside the guillemets |
| 3 | `[word] ;` / `[word] ?` / `[word] !` / `[word] :` | `[word]&nbsp;;` etc. | NBSP before `; ? ! :` |
| 4 | `« ` and ` »` | `«&nbsp;` and `&nbsp;»` | NBSP inside guillemets |
| 5 | `17 juillet`, `14 h 30`, `5 km`, `85 €`, `10 %`, `20 °C` | same with `&nbsp;` | glue figure to what follows |
| 6 | `3.5` / `1,250` | `3,5` / `1 250` | decimal comma; NBSP thousands. Keep the value: `1 250,00` stays `1 250,00` — never strip `,00` as "cleanup". Never add separators in `2027` or `41270` |
| 7 | `14h30`, `14H30` | `14&nbsp;h&nbsp;30` | hour format |
| 8 | `...` | `…` | single ellipsis character |
| 9 | ` - ` (incise dash) | ` – ` | spaced en dash |
| 10 | double spaces | single space | never two spaces in a row (qodop) |

Exempt code, URLs, e-mail addresses and non-French quoted text from rules 1–2 (apostrophe/quotes): straight quotes are correct there, and the choice of curly vs straight in an English quotation is editorial, not an error.

Editor shortcuts: NBSP on Mac = `Option + Espace`; in Word/Windows = `Ctrl + Maj + Espace`; in HTML always type the entity (`&nbsp;`) so it is visible in the source ([qodop](https://qodop.com/fiches-pratiques/espaces-insecables), [Écrire pour le web](https://www.ecrirepourleweb.com/signes-de-ponctuation-et-espaces-qui-les-entourent-sur-web/)).

---

## 4. Type scale and layout numbers

Fluid scale computed with the Utopia method (`Slope = (MaxSize − MinSize) / (MaxWidth − MinWidth)`, per [utopia.fyi/blog/clamp](https://utopia.fyi/blog/clamp); calculators: [type scale](https://utopia.fyi/type/calculator), [clamp](https://utopia.fyi/clamp/calculator)) between a **360 px phone** and a **1280 px desktop**, root size 16 px.

```css
:root {
  /* Display / hero names */
  --step-display: clamp(2.75rem, 1.283rem + 6.522vw, 6.5rem);   /* 44 → 104 px */
  /* Script accent (names in Great Vibes / italic) */
  --step-accent:  clamp(2.25rem, 1.37rem + 3.913vw, 4.5rem);     /* 36 → 72 px */
  /* Section titles (h2) */
  --step-2:       clamp(1.875rem, 1.435rem + 1.957vw, 3rem);     /* 30 → 48 px */
  /* Subtitles (h3) */
  --step-1:       clamp(1.375rem, 1.228rem + 0.652vw, 1.75rem);  /* 22 → 28 px */
  /* Body */
  --step-0:       clamp(1.0625rem, 1.014rem + 0.217vw, 1.1875rem); /* 17 → 19 px */
  /* Small print (footer, captions) */
  --step--1:      clamp(0.875rem, 0.851rem + 0.109vw, 0.9375rem); /* 14 → 15 px */
  /* Eyebrow / uppercase labels */
  --step--2:      clamp(0.75rem, 0.726rem + 0.109vw, 0.8125rem);  /* 12 → 13 px */
}
```

### Line heights, tracking, measure

| Element | font-size | line-height | letter-spacing | max line length |
|---|---|---|---|---|
| Hero names (display) | `--step-display` | 1.02–1.08 | −0.015em | 2–3 words per line (deliberate breaks) |
| Script accent | `--step-accent` | 1.1 | 0 | names only, one line |
| h2 section titles | `--step-2` | 1.12–1.18 | −0.01em | ≤ 6 words; `text-wrap: balance` |
| h3 / timeline labels | `--step-1` | 1.25 | 0 | ≤ 8 words |
| Body | `--step-0` | 1.6 (mobile) → 1.55 (desktop) | 0 | **≤ 62 characters** (`max-width: 62ch`) |
| Small / footer | `--step--1` | 1.5 | 0 | ≤ 70 characters |
| Eyebrow labels (uppercase) | `--step--2` | 1.2 | +0.12em | 1–3 words |

Rationale: French text with guillemets, apostrophes and accented capitals needs slightly more leading than English; 1.6 on phones is the sweet spot for guests of all ages. 62 characters is the classic comfortable measure; below 45 or above 80 reading speed drops (this range is standard typographic practice — the 62ch value is the widely used convention; no single canonical source is cited for it here, treat it as a design recommendation).

### Layout numbers for this page

* Page gutters: `1.25rem` on phone, `clamp(1.5rem, 4vw, 3rem)` on desktop.
* Section rhythm: `padding-block: clamp(3.5rem, 10vw, 7.5rem)` between the eight sections.
* Content column: `max-width: 62ch` for prose (Notre histoire, FAQ answers); `max-width: 72ch` for the two-column desktop layout of Infos pratiques.
* Hero: names at `--step-display`, date line at `--step-1` in tracking +0.06em uppercase or at `--step-0` old-style — never both styles mixed.
* Timeline (Le jour J): time column `5.5ch` wide with `tabular-nums`, separated by a rule in sage green; event text `--step-0`.
* Minimum interactive text (RSVP button labels): at least 16 px (`1rem`) — iOS zooms inputs with smaller text.
* Minimum body size anywhere: 14 px (`--step--1`); never smaller, even for legal/footnote text.

---

## 5. Self-hosting the fonts (S3, no third-party requests)

### 5.0 Licence compliance — the one rule that matters (OFL 1.1)

All fonts in this report are SIL Open Font License 1.1. The OFL permits use, study, modification, embedding and redistribution freely, but two conditions bind this **public** page (serving self-hosted fonts to visitors is redistribution):

1. **Every copy must carry the notice (Condition 2).** "Original or Modified Versions of the Font Software may be bundled, redistributed and/or sold with any software, provided that each copy contains the above copyright notice and this license." Concretely: ship each font's `OFL.txt` (whose first line is the copyright/RFN line) alongside the font files you upload to S3.
2. **A Modified Version may not use the Reserved Font Name (Condition 3).** The OFL's definition of *Modified Version* includes "changing formats" — so subsetting a TTF and converting it to WOFF2 *is* a modification. For a font with a Reserved Font Name, that modified file may not use the RFN as its primary name.

**Recommended recipe for this project (Bodoni Moda + Archivo):** neither font declares a Reserved Font Name (copyright lines: "Copyright 2020 The Bodoni Moda Project Authors", "Copyright 2020 The Archivo Project Authors" — no RFN). So you may subset and convert them to WOFF2 freely, keeping the family name, and your only obligation is to ship the `OFL.txt`. **Shipping unmodified files is also compliant** (an unmodified file is the "Original Version", so the RFN rule does not apply and only the notice is required) — but unmodified TTFs are 2–4× larger than WOFF2, so the compliant *and* fast choice is: subset + convert to WOFF2, and ship `OFL.txt`.

**What files to ship:** for each font you use, download its `OFL.txt` from its `google/fonts` folder and place it next to the WOFF2 files in your S3 bucket. One combined file is acceptable if it preserves each font's copyright line. Two layouts both work:

```
/fonts/OFL.txt                     ← one file, concatenated notices
/fonts/BodoniModa-subset.woff2
/fonts/BodoniModa-Italic-subset.woff2
/fonts/Archivo-subset.woff2
/fonts/Archivo-Italic-subset.woff2
```

or per-family folders (`/fonts/bodonimoda/OFL.txt`, `/fonts/archivo/OFL.txt`).

**Why the other pairings need extra care:** three fonts in this report *do* declare a Reserved Font Name — Playfair Display ("Playfair Display"), Parisienne ("Parisienne"), Petit Formal Script ("Petit Formal Script"). If you subset/convert one of those for public delivery, the modified file must not use the RFN as its primary name: either ship the unmodified originals (keeping the name, plus the `OFL.txt`), or rename the modified file's internal name table before distributing. Bodoni Moda + Archivo was chosen first partly to sidestep this entirely.

### 5.1 Formats

Serve **WOFF2 only**. WOFF2 is supported by all current browsers ([caniuse.com/woff2](https://caniuse.com/woff2)); a `woff` fallback is only needed for IE11-era browsers, which this page can ignore (the "no WOFF fallback" decision for this audience is a judgement call — **browser share for wedding guests is UNVERIFIED**). Do not serve TTF/OTF to browsers: 2–4× larger.

Set the S3 object's `Content-Type: font/woff2` (and `Cache-Control: public, max-age=31536000, immutable` with versioned file names) — implementation advice, no source needed. Everything is same-origin, so no CORS headers are required.

### 5.2 Subsetting (French-only page)

Use [fontTools' `subset` tool (`pyftsubset`)](https://fonttools.readthedocs.io/en/latest/subset) to cut the google/fonts TTFs down to what the page actually needs, and emit WOFF2 in one step (`pip install fonttools brotli`):

```bash
pyftsubset BodoniModa\[opsz,wght\].ttf \
  --unicodes="U+0020-007E,U+00A0,U+00AB,U+00BB,U+00B0,U+00C0-U+00FF,U+0152,U+0153,U+0178,\
U+2013,U+2014,U+2018,U+2019,U+201C,U+201D,U+2026,U+20AC,U+2212" \
  --layout-features="kern,liga,calt,case,locl,onum,lnum,tnum,pnum,ss01,dlig" \
  --flavor=woff2 \
  --output-file=BodoniModa-subset.woff2
```

Notes verified from the binaries:

* The unicode list above covers ASCII, NBSP, « », °, Latin-1 supplement (all French accents), Œ œ Ÿ, dashes, curly quotes, ellipsis, €, −. Add `U+202F` only if you adopt the micro-subset trick below.
* `--layout-features` must explicitly keep `onum,lnum,tnum,pnum` if you use `font-variant-numeric` — otherwise the subsets lose the figure alternates (they exist in Bodoni Moda, Archivo, Karla, EB Garamond, Alegreya Sans, Work Sans — verified; Fraunces and Great Vibes have no `tnum`/`pnum` to keep).
* Keep `--layout-features` for `liga,kern,calt,case,locl` minimum. `ss01` matters for Fraunces.
* Subsetting a variable font keeps its `fvar` axes. To pin a single weight/optical size before subsetting, use the separate instancer tool — `pyftsubset` has **no** `--instance-*` options. Example: `fonttools varLib.instancer BodoniModa\[opsz,wght\].ttf wght=400 opsz=72` (the `varLib.instancer` module is in the same fontTools install), then run `pyftsubset` on the instanced file.
* Expected sizes — **UNVERIFIED as a budget**: measure your own output with `pyftsubset`. For reference, Google's own current variable-font latin subsets (re-measured 2026-12-16) are Playfair Display 38.4 KB, EB Garamond 44.3 KB, Fraunces 121 KB, Karla 32.1 KB, Great Vibes 42.8 KB; these are version-dependent and not a size promise. A self-made French-only subset of Bodoni Moda or Archivo will usually be smaller, but do not size the page around an assumed total.

OFL note (see §5.0): subsetting creates a *Modified Version*. For this page's RFN-free pairing (Bodoni Moda + Archivo) that is fine — keep the family name and ship the `OFL.txt`. If you ever subset a font with a Reserved Font Name (Playfair Display, Parisienne, Petit Formal Script) for public delivery, the modified file must not use the RFN as its primary name.

### 5.3 One file or several? (`unicode-range`)

Two strategies:

1. **Single subset per style** (recommended for this page): one WOFF2 per style, containing all French characters. Simplest, one request per face, no missing-glyph fallbacks. The page is one language, so `unicode-range` splitting buys little.
2. **Split by range** (what Google Fonts does): separate `latin` and `latin-ext` files with `unicode-range` on each `@font-face`, so a page using only basic characters skips the extension file. The technique is documented on [MDN's `unicode-range` page](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@font-face/unicode-range) ("If the page doesn't use any character in this range, the font is not downloaded"). Google's own latin/latin-ext ranges (verified live) are a ready template. Use this if the FAQ might later host guestbook messages with rare characters.

### 5.4 `@font-face` with `font-display: swap`

`font-display: swap` gives "an extremely small block period and an infinite swap period" — text renders immediately in the fallback and upgrades when the font arrives ([MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@font-face/font-display)). This is the right trade for a page that must be readable instantly on mobile networks.

```css
/* Bodoni Moda — display serif (variable opsz 6–96, wght 400–900) */
@font-face {
  font-family: "Bodoni Moda";
  src: url(/fonts/BodoniModa-subset.woff2) format("woff2");
  font-weight: 400 900;
  font-style: normal;
  font-display: swap;
}
@font-face {
  font-family: "Bodoni Moda";
  src: url(/fonts/BodoniModa-Italic-subset.woff2) format("woff2");
  font-weight: 400 900;
  font-style: italic;
  font-display: swap;
}

/* Archivo — body grotesque (variable wdth 62–125, wght 100–900) */
@font-face {
  font-family: "Archivo";
  src: url(/fonts/Archivo-subset.woff2) format("woff2");
  font-weight: 100 900;
  font-style: normal;
  font-display: swap;
}
@font-face {
  font-family: "Archivo";
  src: url(/fonts/Archivo-Italic-subset.woff2) format("woff2");
  font-weight: 100 900;
  font-style: italic;
  font-display: swap;
}
```

For variable fonts the `font-weight` descriptor declares the covered range; then `font-weight: 700` in usage CSS resolves via the `wght` axis — no separate bold file. Bodoni Moda's range is `400 900` (it has no cut below 400); Archivo's is `100 900`.

Optical sizing and synthesis for this pairing:

```css
body { font-family: "Archivo", "Arial-fallback", "Roboto-fallback", sans-serif; }
h1, h2, .hero { font-family: "Bodoni Moda", "TimesNewRoman-fallback", "Georgia-fallback", serif; }

/* Optical sizing: leave font-optical-sizing: auto (the default) and the browser
   drives the opsz axis from font-size. Do NOT also set "opsz" manually in
   font-variation-settings — any font-variation-settings value disables automatic
   optical sizing for that element. If you want one fixed display cut, set it once
   on the hero (font-variation-settings: "opsz" 72) and accept it stays fixed. */

body, h1, h2, h3, .hero {
  font-synthesis: none;   /* no faux-bold/italic/small-caps: Bodoni's real italic and
                             real smcp exist, and its wght starts at 400, so a stray
                             font-weight:300 would otherwise synthesize a fake light */
}
```

### 5.5 Preloading

Preload only the **one or two fonts needed for first paint** (the hero display face and the body face), and always with `crossorigin` — fonts are fetched in anonymous CORS mode even when same-origin, and a preload without `crossorigin` is a duplicate fetch ([web.dev — Preload critical assets](https://web.dev/articles/preload-critical-assets), [web.dev — Optimize web fonts](https://web.dev/learn/performance/optimize-web-fonts), which shows exactly `<link rel="preload" as="font" href="..." crossorigin>` for self-hosted fonts).

```html
<link rel="preload" as="font" type="font/woff2" href="/fonts/BodoniModa-subset.woff2" crossorigin>
<link rel="preload" as="font" type="font/woff2" href="/fonts/Archivo-subset.woff2" crossorigin>
```

These are the hero display face and the body face of the recommended pairing (Bodoni Moda + Archivo). Preload only upright faces: the italic files are not needed for first paint. If a script face is ever added for the names, do not preload it — it decorates and can arrive a beat later; preloading everything on mobile wastes bandwidth.

### 5.6 `size-adjust` fallback to kill layout shift

`font-display: swap` implies a visible metric change when the real font lands; on a text-heavy page that costs CLS. The fix is a metric-matched fallback face built with `size-adjust`, `ascent-override`, `descent-override`, `line-gap-override` (Chrome 92+ / Firefox 92+ for `size-adjust`; 87+/89+ for the metric overrides — support tables on [web.dev — CSS size-adjust](https://web.dev/articles/css-size-adjust) and [MDN `size-adjust`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@font-face/size-adjust)). Formulas ([Chrome for Developers — Improved font fallbacks](https://developer.chrome.com/blog/font-fallbacks)):

```
size-adjust      = avgCharacterWidth(webfont) / avgCharacterWidth(fallback)
ascent-override  = ascent / (UPM × size-adjust)
descent-override = descent / (UPM × size-adjust)
line-gap-override= lineGap / (UPM × size-adjust)
```

Recipe for the recommended pairing. One `@font-face` per local fallback is required: a single face cannot declare two `local()` sources with one `size-adjust`, because Arial and Roboto have different widths ([Chrome for Developers — Improved font fallbacks](https://developer.chrome.com/blog/font-fallbacks)). The values below were computed from the actual font metrics (`fontaine` with `@capsizecss/metrics`, 2026-12-16): Arial and Roboto for the Archivo body face, Times New Roman and Georgia for the Bodoni Moda display face.

```css
/* Body sans: Archivo */
@font-face {
  font-family: "Arial-fallback";
  src: local("Arial"), local("Arial Regular"), local("ArialMT");
  size-adjust: 98.6988%;
  ascent-override: 88.9575%;
  descent-override: 21.2769%;
  line-gap-override: 0%;
}
@font-face {
  font-family: "Roboto-fallback";
  src: local("Roboto"), local("Roboto Regular");
  size-adjust: 98.9155%;
  ascent-override: 88.7627%;
  descent-override: 21.2302%;
  line-gap-override: 0%;
}
/* Display serif: Bodoni Moda */
@font-face {
  font-family: "TimesNewRoman-fallback";
  src: local("Times New Roman"), local("TimesNewRomanPSMT");
  size-adjust: 114.2154%;
  ascent-override: 98.4981%;
  descent-override: 35.0216%;
  line-gap-override: 0%;
}
@font-face {
  font-family: "Georgia-fallback";
  src: local("Georgia"), local("Georgia Regular");
  size-adjust: 104.0824%;
  ascent-override: 108.0875%;
  descent-override: 38.4311%;
  line-gap-override: 0%;
}
body   { font-family: "Archivo", "Arial-fallback", "Roboto-fallback", sans-serif; }
.hero  { font-family: "Bodoni Moda", "TimesNewRoman-fallback", "Georgia-fallback", serif; }
```

Recompute these values if the pairing changes: `size-adjust = xWidthAvg(webfont) / xWidthAvg(fallback)`, then the ascent, descent and line-gap overrides from the formulas above. The [khempenius/font-fallbacks-dataset](https://github.com/khempenius/font-fallbacks-dataset) publishes ready-made values for every Google font, and the [Fontaine](https://github.com/unjs/fontaine) library generates the same overrides automatically (both cited by the Chrome blog). Practical caveats from the same source: `Arial` is absent on Android (hence `Roboto-fallback` second in the stack), and metric overrides can differ between macOS and Windows for ~10% of fonts — the dataset records which.

### 5.7 The U+202F micro-subset trick (optional)

If the couple's copy insists on true U+202F narrow spaces despite §2, make the *fallback* deterministic instead of platform-dependent: subset any font that *has* U+202F (verified: Great Vibes' TTF) down to a single space glyph and serve it as a `unicode-range: U+202F` face at the end of every stack (~300 bytes):

```css
@font-face {
  font-family: "NNBSP";
  src: url(/fonts/nnbsp.woff2) format("woff2");
  unicode-range: U+202F;
  font-display: block;
}
body { font-family: "Bodoni Moda", "Archivo", "NNBSP", serif, sans-serif; }
```

---

## 6. Examples of excellent typographic wedding work

### Wedding websites

* **Zane & Zoe** — [awwwards.com/sites/zane-zoe](https://www.awwwards.com/sites/zane-zoe) (Awwwards Honorable Mention, Aug 2023), live: [zaneandzoe.com](https://www.zaneandzoe.com/). Awwwards' own line: "A simple but elegant wedding site using subtle animations, bold layout and content"; tagged Events, Clean, Flat Design, Single page, **Typography**, 3D. Its palette is `#0F0F11` + `#ED8E71` — a warm coral-orange on near-black, strikingly close to this project's "orange chaud". What makes it work: a single page, one bold display voice, restrained two-colour palette, motion used as punctuation rather than decoration. (The specific typefaces used are listed in Awwwards' "Font & Color" panel but were **not exposed in the fetched page — UNVERIFIED**.)
* **Wedding invitation (NganoYoshihiro)** — [awwwards.com/sites/wedding-invitation](https://www.awwwards.com/sites/wedding-invitation) (Awwwards Nominee, Jul 2025), live: [wedding20251012-ny.studio.site](https://wedding20251012-ny.studio.site). Tagged Events, Big Background Images, **Typography**. Invitation-as-website: full-bleed imagery with type laid over generous negative space; the type *is* the decoration, so no illustration budget is needed. (Typefaces **UNVERIFIED**.)
* **Colin & Dewi's Wedding** — [awwwards.com/sites/colin-dewi-s-wedding](https://www.awwwards.com/sites/colin-dewi-s-wedding) (Awwwards Honorable Mention). "A site we made for our wedding guests in anticipation of the big day. The RSVP process was automated and included a confirmation and thank you note." Relevant to this project's RSVP section: the RSVP flow itself was treated as a designed, typographic moment, not a raw form. (Page not opened in full — description from Awwwards' listing; typefaces **UNVERIFIED**.)
* **Awwwards roundup** — [awwwards.com/fantastic-wedding-websites.html](https://awwwards.com/fantastic-wedding-websites.html): "Ribbons, big photographs and beautiful use of typography are common elements in their designs" — the editorial observation that award-winning wedding sites are, above all, typographic.

### Invitations & stationery (verified typefaces, via Fonts In Use)

* **Marianne & Johan wedding invitation** (2013, letterpress, Denmark) — [fontsinuse.com/uses/4963](https://fontsinuse.com/uses/4963/marianne-johan-wedding-invitation). Typefaces: **Michelangelo** (titling) + **Stempel Garamond** (text), set centred in two colours (red and green — same strategy as orange + sage), printed from metal type, with an ornamental ampersand and alternate glyphs. What makes it work: the classical "display roman for names + Garamond for information" hierarchy, centred composition, and one accent colour carried entirely by the ampersand and rules. This is the print blueprint for Pairing D (and for the decorative `&` idea in §3.11).
* **Martha & Gabriel wedding invitation** (2023) — [fontsinuse.com/uses/51246](https://fontsinuse.com/uses/51246/martha-and-gabriel-wedding-invitation). Typeface: **Sackers Open Antique** alone, "one typeface, one size", centre-aligned with *tapered centring* (lines shortened towards the bottom like an inverted pyramid). What makes it work: total restraint — hierarchy is achieved with spacing and line length, not with more fonts. A useful discipline check for the RSVP and Dress code sections.
* **Archive**: [fontsinuse.com/tags/357/wedding-invitations](https://fontsinuse.com/tags/357/wedding-invitations) — 25 documented wedding invitations with identified typefaces (e.g. [Milne & Clymer, 2008](https://fontsinuse.com/uses/1259/milne-clymer-wedding-invitation), [Jamie & Brendan, 2016](https://fontsinuse.com/uses/20509/jamie-andamp-brendan-wedding-invitation); these last two were listed in search results but their pages were not opened — contents **UNVERIFIED**).

What the good examples share: **two typefaces maximum**, centred or strongly asymmetric composition, one accent colour for the ampersand/rules, huge whitespace, and hierarchy from size and spacing rather than from more weights and colours. Nothing here needs a script font at all — scripts are the cliché; the award-winning work earns its romance through proportion.

---

## Recommendation

**First choice: Pairing C — Bodoni Moda + Archivo.**
Reasons: it is the most *memorable* of the four without risking legibility. The didone contrast is the vocabulary of French invitation engraving, which fits a château wedding in the Loire; the `opsz` axis (6–96) solves the usual didone problem (hairline serifs at small size) by giving a sturdy text cut automatically; Archivo's `wdth` axis gives free control for tight uppercase labels in the Dress code / Infos pratiques sections; both have complete verified French coverage including Œ and « », both offer `onum/lnum/tnum` for dates and timeline hours, and both are variable (two files per family = whole system). Against warm orange + sage green, black didone display type with a grotesque UI voice will look editorial, not templated. Caveat: set `font-weight` explicitly on Archivo (its shipped default is SemiBold 600).

**Second choice: Pairing B — Fraunces + Great Vibes.**
Reasons: if the couple wants "creative and warm" over "elegant and formal", Fraunces' SOFT/WONK axes are the most distinctive open typeface available for this brief, and Great Vibes on the two names ("Clémentine & Louis") delivers the wedding emotion exactly where it belongs — once. It is also the pairing whose script font has the *best* verified French coverage (only font tested containing U+202F at all). Costs: Fraunces has no numeral features (use it for display, not for the timeline), its default instance must be overridden everywhere, and a script face needs strict rationing to stay tasteful on a phone.

Conservative fallback if the couple finds C too fashion and B too playful: **Pairing A (Playfair Display + Karla)** — the canonical wedding look, complete coverage, safest possible rendering; just remember Playfair's old-style default figures and decide the hero date's figure style deliberately.

---

## Sources

Font binaries and metadata (all under `github.com/google/fonts` — directories, `METADATA.pb` and `OFL.txt` were read directly; TTFs were parsed with fontTools 4.69.1):

1. Playfair Display — [directory](https://github.com/google/fonts/tree/main/ofl/playfairdisplay) · [METADATA.pb](https://raw.githubusercontent.com/google/fonts/main/ofl/playfairdisplay/METADATA.pb) · [OFL.txt](https://raw.githubusercontent.com/google/fonts/main/ofl/playfairdisplay/OFL.txt)
2. Karla — [directory](https://github.com/google/fonts/tree/main/ofl/karla) · [METADATA.pb](https://raw.githubusercontent.com/google/fonts/main/ofl/karla/METADATA.pb)
3. Fraunces — [directory](https://github.com/google/fonts/tree/main/ofl/fraunces) · [METADATA.pb](https://raw.githubusercontent.com/google/fonts/main/ofl/fraunces/METADATA.pb) · [minisite](https://fraunces.undercase.xyz)
4. Great Vibes — [directory](https://github.com/google/fonts/tree/main/ofl/greatvibes) · [METADATA.pb](https://raw.githubusercontent.com/google/fonts/main/ofl/greatvibes/METADATA.pb)
5. Bodoni Moda — [directory](https://github.com/google/fonts/tree/main/ofl/bodonimoda) · [METADATA.pb](https://raw.githubusercontent.com/google/fonts/main/ofl/bodonimoda/METADATA.pb)
6. Archivo — [directory](https://github.com/google/fonts/tree/main/ofl/archivo) · [METADATA.pb](https://raw.githubusercontent.com/google/fonts/main/ofl/archivo/METADATA.pb)
7. EB Garamond — [directory](https://github.com/google/fonts/tree/main/ofl/ebgaramond) · [METADATA.pb](https://raw.githubusercontent.com/google/fonts/main/ofl/ebgaramond/METADATA.pb) · [specimen](https://googlefonts.github.io/ebgaramond-specimen/)
8. Alegreya Sans — [directory](https://github.com/google/fonts/tree/main/ofl/alegreyasans) · [METADATA.pb](https://raw.githubusercontent.com/google/fonts/main/ofl/alegreyasans/METADATA.pb)
9. Work Sans — [directory](https://github.com/google/fonts/tree/main/ofl/worksans) · [METADATA.pb](https://raw.githubusercontent.com/google/fonts/main/ofl/worksans/METADATA.pb)
10. Parisienne — [directory](https://github.com/google/fonts/tree/main/ofl/parisienne) · Petit Formal Script — [directory](https://github.com/google/fonts/tree/main/ofl/petitformalscript)

Licence: 11. [SIL Open Font License site (openfontlicense.org)](https://openfontlicense.org/) — OFL 1.1 text and FAQ; usage on websites permitted.

French typography rules: 12. [Wikipédia — Espace fine insécable](https://fr.wikipedia.org/wiki/Espace_fine_ins%C3%A9cable) (U+202F, HTML entities, Imprimerie nationale Lexique 2002 p. 149) · 13. [Charte orthotypographique du Journal officiel, janvier 2021 (PDF)](https://legifrance.gouv.fr/contenu/Media/Files/autour-de-la-loi/legislatif-et-reglementaire/charte_typographique_jo_janvier_2021.pdf) and its [Légifrance landing page](https://www.legifrance.gouv.fr/contenu/menu/autour-de-la-loi/legislatif-et-reglementaire/charte-orthotypographique-du-journal-officiel) · 14. [qodop — Les espaces insécables : fiche pratique pour les contributeurs web](https://qodop.com/fiches-pratiques/espaces-insecables) · 15. [Écrire pour le web — Espace et ponctuation : le tableau signe par signe](https://www.ecrirepourleweb.com/signes-de-ponctuation-et-espaces-qui-les-entourent-sur-web/) · 16. [OQLF — signe décimal](https://vitrinelinguistique.oqlf.gouv.qc.ca/fiche-gdt/fiche/2071189/signe-decimal) · 17. [OQLF — signe décimal dans les unités de mesure](https://vitrinelinguistique.oqlf.gouv.qc.ca/21191/la-typographie/nombres/emploi-du-signe-decimal-et-indication-de-la-division-dans-les-unites-de-mesure) · 18. [OQLF — espacement avant et après les signes de ponctuation](https://vitrinelinguistique.oqlf.gouv.qc.ca/22039/la-typographie/espacement/espacement-avant-et-apres-les-signes-de-ponctuation-et-les-symboles) · 19. [Justice Canada — Graphie : nombres et numérotation (virgule décimale)](https://canada.justice.gc.ca/fra/pr-rp/sjc-csj/redact-legis/juril/no66.html)

Type scale: 20. [Utopia — Fluid type scale calculator](https://utopia.fyi/type/calculator) · 21. [Utopia — Clamp (formula)](https://utopia.fyi/blog/clamp) · 22. [Utopia — Clamp calculator](https://utopia.fyi/clamp/calculator)

Self-hosting and web fonts: 23. [MDN — `@font-face` `unicode-range`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@font-face/unicode-range) (also the decorative-ampersand example) · 24. [MDN — `@font-face` `font-display`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@font-face/font-display) · 25. [MDN — `@font-face` `size-adjust`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@font-face/size-adjust) · 26. [web.dev — CSS `size-adjust`](https://web.dev/articles/css-size-adjust) · 27. [Chrome for Developers — Improved font fallbacks](https://developer.chrome.com/blog/font-fallbacks) (metric-override formulas) · 28. [khempenius/font-fallbacks-dataset](https://github.com/khempenius/font-fallbacks-dataset) · 29. [unjs/fontaine](https://github.com/unjs/fontaine) · 30. [web.dev — Preload critical assets](https://web.dev/articles/preload-critical-assets) · 31. [web.dev — Optimize web fonts (`crossorigin` on preload)](https://web.dev/learn/performance/optimize-web-fonts) · 32. [fontTools `subset` (`pyftsubset`) documentation](https://fonttools.readthedocs.io/en/latest/subset) · 33. [caniuse — WOFF2](https://caniuse.com/woff2)

Examples: 34. [Awwwards — Zane & Zoe](https://www.awwwards.com/sites/zane-zoe) · 35. [Awwwards — Wedding invitation](https://www.awwwards.com/sites/wedding-invitation) · 36. [Awwwards — Colin & Dewi's Wedding](https://www.awwwards.com/sites/colin-dewi-s-wedding) · 37. [Awwwards — Fantastic Wedding Websites (roundup)](https://awwwards.com/fantastic-wedding-websites.html) · 38. [Fonts In Use — wedding invitations tag](https://fontsinuse.com/tags/357/wedding-invitations) · 39. [Fonts In Use — Marianne & Johan wedding invitation](https://fontsinuse.com/uses/4963/marianne-johan-wedding-invitation) · 40. [Fonts In Use — Martha & Gabriel wedding invitation](https://fontsinuse.com/uses/51246/martha-and-gabriel-wedding-invitation)

---

## Corrections after review (2026-12-16)

Reviewed by two independent models (GPT-6 Luna: BLOCK; Qwen 3.8 Flash: FIX). Both re-downloaded the font files and re-parsed them with fontTools; both confirmed the headline U+202F finding.

**Applied:**

1. Licence guidance rewritten in the Pairing section and in new §5.0: OFL Condition 2 (ship the `OFL.txt` notice) and Condition 3 (a Modified Version may not use a Reserved Font Name). Subsetting and format conversion count as modification, and serving fonts publicly is redistribution.
2. Reserved Font Names identified: Playfair Display, Parisienne, Petit Formal Script. The recommended pairing, Bodoni Moda + Archivo, declares none, so it can be subset without renaming; the recommendation notes this was deliberate.
3. §3.11 ampersand: the `unicode-range` face now comes first in the font stack, with the reason explained, plus a stack-order-immune `<span class="amp">` alternative.
4. §5.6 fallback recipe rebuilt: one `@font-face` per local fallback (Arial, Roboto, Times New Roman, Georgia), each with its own `size-adjust` and metric overrides computed from the actual font metrics with `fontaine` and `@capsizecss/metrics`; a serif fallback was added for the display face.
5. §5.4 and §5.5 aligned with the recommended pairing: `@font-face` rules, usage stacks, `font-optical-sizing` warning, `font-synthesis: none`, and preload markup for Bodoni Moda and Archivo instead of Fraunces and Karla.
6. Great Vibes figures row corrected: `onum` and `lnum` only, no `tnum`/`pnum` (verified in its GSUB).
7. Subsetting tool corrected: `pyftsubset` has no `--instance-*` options; use `fonttools varLib.instancer` first.
8. File and glyph counts corrected: Alegreya Sans has 14 static files; Parisienne has 372 glyphs; Petit Formal Script 432.
9. Italic raw download URLs added for Fraunces, Bodoni Moda and Archivo; Great Vibes figures row and Fraunces GSUB feature list corrected (`rvrn` noted).
10. Google-served WOFF2 sizes re-measured (Playfair Display 38.4 KB, EB Garamond 44.3 KB, Fraunces 121 KB, Karla 32.1 KB, Great Vibes 42.8 KB) and explicitly marked UNVERIFIED as a size budget.

**Not applied (with reason):**

1. The exact Imprimerie nationale rule for the colon: the 2002 book itself was not available, so the disagreement between sources is documented and marked UNVERIFIED rather than resolved.
2. The Académie française's current recommendation for the hour format: not verified, marked UNVERIFIED.
3. Visual quality of accents, Œ drawing and kerning: requires a human or visual model judgement, marked UNVERIFIED per font.
4. Which system font supplies U+202F on each platform: platform-dependent and not documented reliably; the page avoids U+202F instead.

The subset size expectations remain UNVERIFIED: the current font versions produce different sizes, so the budget must be measured with `pyftsubset` on the final files.
