# Independent review — French typography report

**Reviewed:** `research/02-typography-french.md`  
**Verdict: BLOCK** — Font selection research is mostly sound, but report must not guide production unchanged. Publicly serving modified OFL fonts is described incorrectly, the decorative ampersand CSS cannot select its font, and several OpenType claims and implementation examples are wrong or incomplete.

## 1. Font facts and repository URLs

I opened the exact source files from `github.com/google/fonts` using the Google Fonts API/raw-content URLs and parsed the TTF binaries with fontTools. All queried source files returned HTTP 200. The listed family names, OFL 1.1 licenses, weight ranges and variable/static status below are verified. All are in `ofl/<slug>/`; exact filenames matter:

| Family | Verified files / axes and styles |
|---|---|
| Playfair Display | `PlayfairDisplay[wght].ttf` and `PlayfairDisplay-Italic[wght].ttf`; variable 400–900, upright/italic |
| Karla | `Karla[wght].ttf` and `Karla-Italic[wght].ttf`; variable 200–800, upright/italic |
| Fraunces | `Fraunces[SOFT,WONK,opsz,wght].ttf` and `Fraunces-Italic[SOFT,WONK,opsz,wght].ttf`; variable `wght` 100–900, `opsz` 9–144, `SOFT` 0–100, `WONK` 0–1, upright/italic |
| Great Vibes | `GreatVibes-Regular.ttf`; static Regular only |
| Bodoni Moda | `BodoniModa[opsz,wght].ttf` and `BodoniModa-Italic[opsz,wght].ttf`; variable `wght` 400–900, `opsz` 6–96, upright/italic |
| Archivo | `Archivo[wdth,wght].ttf` and `Archivo-Italic[wdth,wght].ttf`; variable `wght` 100–900, `wdth` 62–125, upright/italic |
| EB Garamond | `EBGaramond[wght].ttf` and `EBGaramond-Italic[wght].ttf`; variable 400–800, upright/italic |
| Alegreya Sans | Seven static weights (100, 300, 400, 500, 700, 800, 900), upright and italic: **14 files**, not 18 |
| Work Sans | `WorkSans[wght].ttf` and `WorkSans-Italic[wght].ttf`; variable 100–900, upright/italic |
| Parisienne | `Parisienne-Regular.ttf`; static Regular only |
| Petit Formal Script | `PetitFormalScript-Regular.ttf`; static Regular only |

**Corrections / implementation risks**

- **§1, Pairing D, lines 100–101:** “18 static files” is wrong. The repository has 14 Alegreya Sans TTFs: seven weights × upright/italic. Correct the count.
- **§1, Raw URL shorthand, lines 63 and 87:** the italic filename cannot be formed by appending `-Italic` after the upright variable filename. For example, the real files are `Fraunces-Italic[SOFT,WONK,opsz,wght].ttf` and `BodoniModa-Italic[opsz,wght].ttf`. Include complete direct URLs for each face; `...` and suffix shorthand are not copyable download URLs. The Archivo italic file is also absent from its Raw line despite being listed in the styles row.
- **§1, Pairing B and §2 figures, lines 59 and 153:** Great Vibes is **old-style by default**, not lining. Its `onum` feature maps default figures to `.osf`; `lnum` maps `.osf` back to default figures. Its GSUB has `onum` and `lnum`, but **no `tnum` or `pnum`**. Remove the “all present” claim and change default. This is confirmed from `GreatVibes-Regular.ttf`.
- **§1, Pairing B / §3.10, lines 50–66, 293:** Fraunces has no tabular-number feature, and Great Vibes does not either. Pairing B therefore cannot deliver the suggested tabular timeline times using either family. Choose a body/UI face with `tnum`, or do not promise tabular numerals.
- **§1, license note, lines 24–26 and §5, line 409 — BLOCKER:** The report says RFN requirements matter only if font subsets are later “redistributed publicly” and treats a private S3 bucket as ordinary use. But the proposed public webpage serves the font files to visitors; it is redistribution/embedding. The official [SIL OFL 1.1 text](https://openfontlicense.org/open-font-license-official-text/) requires each distributed copy to include copyright notice and license; a modified version may not use its Reserved Font Name. The OFL defines format changes as modified versions. This matters at least for **Playfair Display**, **Parisienne**, and **Petit Formal Script**, whose OFL headers contain RFNs; converting/subsetting them for public S3 delivery requires compliant naming and notices. Correct this guidance before recommending `pyftsubset`, and include the relevant OFL/copyright notice with shipped font assets.

Other tested font facts in §1 (including Fraunces’ default 9pt Black instance and Archivo’s default SemiBold instance) match the repository metadata/binaries. All inspected family `OFL.txt` files identify SIL OFL 1.1.

## 2. Glyph coverage

I downloaded and checked the proposed TTF faces (upright and italic where supplied), plus Parisienne and Petit Formal Script. **There are no mismatches for the six requested code points in §2’s coverage table:**

- U+2019, U+00AB, U+00BB, U+0152, and U+0153 are present in every inspected proposed face.
- U+202F is present in Great Vibes Regular only; absent in the other tested faces, including Fraunces Italic.
- This matches §2, lines 129–135. The report’s coverage table is accurate for these six glyphs.

I also fetched current Google Fonts CSS WOFF2 subsets for Playfair Display, EB Garamond, Fraunces, Great Vibes, and Karla and inspected them with fontTools: the downloaded subsets lacked U+202F, consistent with the report. The broad `unicode-range` is not proof that a font binary contains every code point it advertises.

**UNVERIFIED:** glyph drawing quality, kerning, and cross-platform fallback appearance remain visual/rendering questions, as the report already notes. Great Vibes’ U+202F has a 34-unit advance versus 171 units for its ordinary space in the TTF; that supports “narrow” mechanically, but does not establish that it is aesthetically suitable at the intended size.

## 3. French rules and line breaking

**Correct**

- U+00A0 prevents a line break and is a reasonable web-pragmatic substitute where font coverage makes U+202F unreliable. Qodop’s current [web-editor guidance](https://qodop.com/fiches-pratiques/espaces-insecables) explicitly accepts ordinary NBSP for web copy.
- Decimal comma, grouped thousands, `14 h 30`, number–unit spacing, lowercase month names, and nonbreaking date/time grouping are sound for this French page. The cited Qodop guidance gives these same forms.
- U+2019 is the normal typographic apostrophe in French prose; French guillemets with nonbreaking spaces inside are standard.
- `lang="fr"` is needed for language-sensitive hyphenation. U+00A0 and U+202F both have Unicode line-break class **GL**, which prohibits breaks before and after them; see [Unicode UAX #14](https://www.unicode.org/reports/tr14/) and its normative [LineBreak.txt](https://www.unicode.org/Public/18.0.0/ucd/LineBreak.txt).

**Contested / should be labelled as house style**

- **§3.2, lines 194–198:** Fine spaces before `; : ? !` and guillemet spacing have print conventions, but web style guides commonly accept U+00A0. The report appropriately distinguishes strict typography from web practice. For a France-based page, the 2021 Journal officiel charter includes the colon among signs preceded by a fine space; exact wording of the Imprimerie nationale *Lexique* remains **UNVERIFIED** because the book was not consulted. Do not imply the report verified the Lexique directly.
- **§3.1, line 190 and §3.12, line 317:** Prefer curly apostrophes/French guillemets in French prose, but “never use” straight apostrophes or quotes and blanket search/replace are overbroad. Exempt code, URLs, literal quotations, and non-French text; quote choice is editorial context.

**Wrong**

- **§3.2, line 198:** “The width difference between NBSP and NNBSP is imperceptible” is false. U+00A0 is ordinary-space width; U+202F is narrower. Qodop explicitly distinguishes their widths. Fix wording: NBSP is a pragmatic, wider web substitute that preserves nonbreaking behavior—not a typographic-width equivalent.
- **§3.4, lines 220–223:** “Never outside” is too broad if read literally; spaces outside guillemets are required where syntax places them between adjacent words. Keep the precise rule: use nonbreaking spaces inside French guillemets; do not insert an extra space between a closing guillemet and attached comma/period.
- **§3.12, line 321:** The suggested replacement `1 250,00` → `1 250` deletes decimal precision/value. Do not recommend this as typography cleanup. Normalize separators without changing numeric value; remove trailing zeroes only after an explicit content decision.

## 4. CSS, loading, and type scale

- **§3.11, lines 297–308 — broken example:** `.names { font-family: "Playfair Display", "Ampersand", serif; }` will not use “Ampersand” for `&`, because Playfair Display already contains U+0026. Apply `font-family: "Ampersand"` directly to a `<span>` wrapping the ampersand (or remove this example). The `unicode-range: U+26` descriptor alone does not override an earlier face that has the glyph.
- **§5.4–5.5, lines 422–456:** The `font-display: swap` syntax and `crossorigin` preload attribute are sound. However, the samples preload Fraunces + Karla while the final recommendation is Bodoni Moda + Archivo (§Recommendation, lines 524–526). Replace examples with the selected faces and matching local filenames. Add `font-style: italic` faces where italic text is intended.
- **§5.6, lines 471–485 — not implementation-ready:** The 97.4%, ascent 92%, descent 24%, line-gap 0% values are examples, not measured Karla fallback metrics. The single `@font-face` with `src: local("Arial"), local("Roboto")` applies the *same* overrides to whichever local font is found, although Arial and Roboto require distinct measurements. Chrome’s [font-fallback guidance](https://developer.chrome.com/blog/font-fallbacks) gives separate per-fallback calculations/definitions. Generate and test independent fallback faces/values for each local font and for the selected Bodoni Moda/Archivo pairing; do not label this snippet as “kill layout shift” until calibrated.
- **§5.7, lines 487–499:** `font-display: block` and an estimated “~300 bytes” NNBSP-only subset are not validated here. Mark file size **UNVERIFIED** and test actual output. This workaround is optional; the recommended NBSP policy is simpler.

**Fluid scale calculation** — CSS formulas use the stated 16px root. Values computed from the actual `clamp()` expressions:

| Token | 390px viewport | 1440px viewport | Assessment |
|---|---:|---:|---|
| display | 45.96px | 104px (max) | Sensible; render-test long name on mobile |
| accent | 37.18px | 72px (max) | Sensible |
| step 2 | 30.59px | 48px (max) | Sensible |
| step 1 | 22.19px | 28px (max) | Sensible |
| body | 17.07px | 19px (max) | Sensible |
| small | 14.04px | 15px (max) | Sensible |
| eyebrow | 12.04px | 13px (max) | Sensible for short labels, not body copy |

The coefficients correctly interpolate the documented 360px→1280px endpoints. The scale is reasonable for this audience; verify the 104px hero against the actual name layout and browser zoom.

## 5. What developers still need

1. Exact self-hosted WOFF2 outputs, file names, hashes/versioning, and compliant OFL notices/internal family names for modified RFN fonts.
2. Complete `@font-face` rules and usage mapping for the chosen Bodoni Moda + Archivo pairing, including both italic faces if used; current examples implement Fraunces + Karla instead.
3. Computed and tested fallback metrics per local fallback face and selected typeface—not sample values.
4. A final decision on NBSP vs U+202F and a corrected copy-edit checklist that does not alter numeric values.
5. A working ampersand span/font implementation, and a decision whether timeline numerals actually require tabular figures.
6. Browser renders at narrow phone width and desktop, especially accented names, guillemets, long date, and font-swap behavior. Visual quality is explicitly still **UNVERIFIED**.

## Sources checked

- Google Fonts repo `ofl/<slug>/` binaries, `METADATA.pb`, and `OFL.txt` for all listed families; direct raw font files opened and parsed.
- SIL, [OFL 1.1 official text](https://openfontlicense.org/open-font-license-official-text/).
- Unicode, [UAX #14](https://www.unicode.org/reports/tr14/) / [Unicode 18 LineBreak data](https://www.unicode.org/Public/18.0.0/ucd/LineBreak.txt).
- Qodop, [Les espaces insécables](https://qodop.com/fiches-pratiques/espaces-insecables); Écrire pour le web, [Ponctuation et espaces](https://www.ecrirepourleweb.com/signes-de-ponctuation-et-espaces-qui-les-entourent-sur-web/); OQLF, [spacing around punctuation](https://vitrinelinguistique.oqlf.gouv.qc.ca/22039/la-typographie/espacement/espacement-avant-et-apres-les-signes-de-ponctuation-et-les-symboles).
- Chrome Developers, [Improved font fallbacks](https://developer.chrome.com/blog/font-fallbacks).
