# Review — research/02-typography-french.md

Reviewer: independent gate review (model: qwen3.8-flash). Date: 2026-12-16.
Method: TTFs from `raw.githubusercontent.com/google/fonts/main/ofl/...` downloaded to `/tmp/opencode/fonts` and parsed with fontTools 4.69.1 (same version the report used); Google-served WOFF2 fetched live via `css2` with a Chrome UA; CSS values computed numerically; sources re-fetched where reachable.

## Verdict

**FIX.** The report's central technical claims reproduce almost exactly against the binaries — this is a strong, mostly trustworthy document. But there are two bugs in code the developer is told to copy (§3.11 ampersand stack, §5.6 fallback recipe), one wrong tool invocation (§5.2), a handful of factual slips (Great Vibes `tnum`/`pnum`, Alegreya Sans file count, Parisienne glyph count, subset file sizes), and gaps listed in §5 below. None are fatal to the research; all must be corrected before CSS is written from it.

---

## 1. Font facts (§1) — verified

**Download URLs / filenames: all 11 repos-URLs checked live** (directory listings via GitHub API; all TTFs actually downloaded). Every style file named in the tables exists at the stated path with the stated exact name:
- `ofl/playfairdisplay/PlayfairDisplay[wght].ttf` + `-Italic[wght].ttf` (no statics — ✓), `ofl/karla/Karla[wght].ttf` + italic ✓, `ofl/fraunces/Fraunces[SOFT,WONK,opsz,wght].ttf` + italic ✓, `ofl/greatvibes/GreatVibes-Regular.ttf` (static) ✓, `ofl/bodonimoda/BodoniModa[opsz,wght].ttf` + italic ✓, `ofl/archivo/Archivo[wdth,wght].ttf` + italic ✓, `ofl/ebgaramond/EBGaramond[wght].ttf` + italic ✓, `ofl/worksans`, `ofl/parisienne`, `ofl/petitformalscript` ✓.

**Licences:** `OFL.txt` present in every listed directory ✓. RFN check: only Playfair Display declares an actual Reserved Font Name in its copyright line (`Reserved Font Name "Playfair Display"` — verified in `OFL.txt`); the other OFL.txt files contain only the boilerplate RFN definition, consistent with the report's table (Karla no RFN etc.) ✓.

**fvar axes and defaults (read from `fvar`, all match the report):**
| Font | Report | Measured |
|---|---|---|
| Playfair Display | wght 400–900 | 400–900, default 400 ✅ |
| Karla | wght 200–800 | 200–800, default 400 ✅ |
| Fraunces | wght 100–900, opsz 9–144, SOFT 0–100, WONK 0–1 | identical ✅ |
| Bodoni Moda | wght 400–900, opsz 6–96, default opsz 11 | identical ✅ |
| Archivo | wght 100–900, wdth 62–125 | ✅ (default wght **600** confirmed — report's SemiBold warning is right; name ID 1 of the shipped file is literally "Archivo SemiBold") |
| EB Garamond | wght 400–800 | 400–800, default 400 ✅ |
| Work Sans | wght 100–900 | 100–900, default 400 ✅ |

**Fraunces default instance "9pt Black"**: confirmed — `fvar` defaults wght 900 / WONK 1 / opsz 9, and the binary's name ID 6 is `Fraunces-9ptBlack` ✅. This warning is accurate and valuable.

**Glyph counts (maxp.numGlyphs)**: Playfair 1103 ✓, Karla 480 ✓, Fraunces 698 ✓, Great Vibes 2025 ✓, Bodoni 563 ✓, Archivo 834 ✓, EB Garamond 3247 upright / 3075 italic ✓ (I downloaded the italic myself). Designers/foundries all correct ✓.

**Errors found in §1:**
1. **Pairing D table (Fraunces row) — "GSUB contains only `liga`, `ss01`, `case`"**: the upright file also contains `rvrn` (required for variable fonts). Harmless omission but literally wrong. Fix: "only `liga`, `ss01`, `case` (+ required `rvrn`)". (Fraunces row is in Pairing B; the claim is repeated in §2 "Ligatures" — same fix.)
2. **Pairing D (Alegreya Sans)**: "18 static files" — the directory contains **14** TTFs (7 weights × upright/italic; verified by API listing). The weight list 100/300/400/500/700/800/900 is correct.
3. **§1 Pairing B alternates**: "Parisienne … 432+ glyphs" — Parisienne has **372** glyphs (maxp; 368 cmap). 432 is *Petit Formal Script*'s count. Fix the number.

## 2. Glyph coverage (§2) — verified, reproduced exactly

Independent cmap checks of my own downloads, all six requested code points (U+2019, U+00AB, U+00BB, U+202F, U+0152, U+0153) plus U+00A0, É, Æ, U+2013, U+2212, digits:

- All 11 fonts tested contain U+2019, « », U+0152, U+0153, U+00A0, accented capitals, Æ/æ, digits, – — … ° −. **Matches the report table exactly.**
- **U+202F: present only in Great Vibes TTF; absent in all 10 other files**, including Fraunces-Italic (checked separately). **Matches.**
- Google-served WOFF2 (latin subsets, fetched today): U+202F absent in all five checked (Playfair, Karla, Fraunces, Great Vibes, EB Garamond), while the served `unicode-range` string matches the report's quoted string **character-for-character** (including the odd `U+2191, U+2193`). **Headline finding is real.** The NBSP-instead-of-NNBSP recommendation is soundly grounded.

**Errors found:**
4. **§2 figures table, Great Vibes row: `tnum` ✅ and `pnum` ✅ are wrong.** GSUB (verified in the binary) contains only `onum` and `lnum` among the numeral features — no `tnum`, no `pnum` (feature list: aalt, calt, case, ccmp, dlig, dnom, fina, frac, init, liga, lnum, locl, numr, onum, ordn, salt, ss01–04, subs, sups). Lining-default claim is correct. Fix the two cells to ❌.
5. All other figure claims reproduce: Playfair old-style default with only `lnum` (`onum` maps `zero.lf→zero`, no tnum/pnum) ✓; Karla/Bodoni/Archivo/EB Garamond/Alegreya/Work Sans have all four ✓; Archivo has `zero` ✓; Fraunces has no numeral features ✓; Alegreya Sans old-style default ✓ (same `zero.lf→zero` substitution direction as Playfair).
6. **§5.2 / §2 measured subset sizes do not reproduce today.** Live fetches (Chrome UA, `css2` variable ranges): Playfair latin **38.4 KB** (report: 21.8), Karla **32.1 KB** (13.1), EB Garamond **44.3 KB** (23.8), Fraunces **121 KB** (18.0), Great Vibes 42.8 KB (matches). The report's numbers were likely from static-instance or older-version requests; versioned filenames (`v40`, `v33`) confirm churn. Not a correctness issue for the U+202F finding, but **UNVERIFIED as a size budget** — do not size the page around "≈100–150 KB total"; measure your own subsets with pyftsubset.

## 3. French typography rules (§3)

- NBSP-before-`; : ! ?` as web-pragmatic substitute for the fine space: **correct** and well argued given §2. ✓
- The Wikipedia quote about the colon exception is genuine (verified against the live article, which attributes the colon nuance to Guéry 2010, and cites the *Lexique* 2002 p. 149 for guillemet spaces) ✓; the report honestly marks the *Lexique* colon question UNVERIFIED ✓.
- Guillemets: thin/NBSP space inside, none outside, no gap before following comma/period: **correct**, standard across references. ✓
- Decimal comma, no space around it; NBSP thousands; no separator in years/postcodes; symbol after amount (`50 €`); space before `%`; `14 h 30`; phone in pairs; `1er`/`1re`, `2e`: **all correct** for French (metropole) usage. ✓
- U+0027 → U+2019 with no surrounding space: correct. ✓
- U+202F being non-breaking in Unicode line breaking (UAX #14, class GL): consistent with the report's framing ✓.
- The distinction Québec (no space before `; ! ?`) vs France is correct. ✓
- **UNVERIFIED**: the Journal officiel PDF quote — legifrance returned HTTP 403 to my fetcher; the report cites it via Écrire pour le web. Plausible and secondary to the recommendation (NBSP either way); flag, don't block.
- Minor: §3.6 calls `14h30` "not the careful typographic form" — correct per Imprimerie nationale-style sources; fine.

## 4. CSS review

**Verified correct:** `font-display: swap` semantics (MDN wording accurate) ✓; preload with `crossorigin` requirement ✓ (web.dev); S3 `Content-Type: font/woff2` + immutable caching ✓; `--layout-features` must explicitly list `onum,lnum,tnum,pnum` (pyftsubset default set excludes them — correct advice, and note the fonts actually have them, §2); Unicode list in the pyftsubset command covers everything the page needs (incl. U+20AC, U+0178, U+00A0) ✓.

**clamp() scale — recomputed:** every preferred-value formula lands exactly on the stated endpoints at 360 px (44.0/36.0/30.0/22.0/17.0/14.0/12.0 px) and 1280 px (104/72/48/28/19/15/13 px) — the Utopia arithmetic is **exact**. At **390 px**: display 46.0, accent 37.2, h2 30.6, h3 22.2, body 17.1, small 14.0, eyebrow 12.0 px. At **1440 px**: all steps clamp at their maximums. Sensible for both phone and large desktop; body ≥ 17 px and small ≥ 14 px suit the all-ages audience. No change needed. ✓

**Bugs / problems in the CSS:**
7. **§3.11 decorative-ampersand stack is wrong.** `.names { font-family: "Playfair Display", "Ampersand", serif; }` will **never** render the Ampersand face: per-character font matching picks the *first* family covering the glyph, and Playfair contains U+0026 (verified). The MDN example cited in the same section puts the unicode-range face **first** (`"Ampersand", "Helvetica", sans-serif`). Fix: `.names { font-family: "Ampersand", "Playfair Display", serif; }`.
8. **§5.6 fallback recipe contradicts its own source.** One `@font-face` with `src: local("Arial"), local("Roboto")` and a *single* `size-adjust: 97.4%` cannot match both fonts — the Chrome blog (cited) computes **different** size-adjust/overrides per fallback and defines **two separate fallback faces** (`poppins-fallback` + `poppins-fallback-android`). Also `Arial` is a sans fallback; the display face here is a serif and should target `local("Times New Roman")` per the same article. Fix: emit one fallback face per local font per webfont, values from the khempenius dataset.
9. **§5.2: "instance them with the `--instance-…` family of options in the same tool" — no such options exist in pyftsubset** (checked `python3 -m fontTools.subset --help`). Instancing is a separate tool: `fonttools varLib.instancer font.ttf wght=600 ...` (verified present in the same fontTools install). Fix the sentence.
10. **§5.7 stack `"Fraunces", "Karla", "NNBSP", serif, sans-serif`**: mechanism works (verified none of Fraunces/Karla cover U+202F, so the NNBSP face will be selected), but two generic families is sloppy — keep exactly one generic, last. Also the ~300-byte claim for the micro-subset is UNVERIFIED (not reproduced; plausible).
11. **§5.4 examples are fine but mismatch the Recommendation**: the @font-face snippets are for Fraunces/Karla while the chosen pairing is **Bodoni Moda + Archivo**. Bodoni Moda's `font-weight` range must be `400 900` (not the Fraunces-style `100 900`), and its `opsz` range 6–96 means `font-optical-sizing: auto` covers text; the report never states that manually setting `"opsz"` in `font-variation-settings` disables automatic optical sizing. Add one line.

**Sources checked for §5 claims:** khempenius/font-fallbacks-dataset repo exists ✓ and is cited by the Chrome blog ✓; `unjs/fontaine` resolves (301 → made-in-common/fontaine, live) ✓; "≈10% of fonts need OS-specific overrides" matches the blog ✓.

## 5. Missing for implementation

- **No @font-face / preload / subset spec for the recommended pairing (Bodoni Moda + Archivo)** — all concrete snippets use Fraunces/Karla. The developer must translate everything.
- No final file inventory: exact output filenames → source TTF → axis instances → which styles (italic? which weights used where?) per section of the page.
- No actual `size-adjust` values for the two chosen fonts (only a placeholder "compute yours") — pointer is there (dataset), values are not, and the recipe itself is broken (issue 8).
- No fallback face for the *display* (serif) family — only a body-sans example.
- Nothing about `font-synthesis` (Bodoni Moda starts at wght 400 — a stray `font-weight: 300` would synthesize; consider `font-synthesis-weight: none`), nor `font-optical-sizing` interaction with `font-variation-settings`.
- No note that OFL requires the copyright/license notice to accompany distributed font binaries — a `/fonts/OFL.txt` (or concatenated notices) is convention; cheap to add for S3.
- No decision path for the Great Vibes script face (subset spec, preload policy — §5.5 only says "don't preload").
- §6's example citations (Awwwards/Fonts In Use items) are decorative; their UNVERIFIED tags are honest. No action needed.

## 6. Verdict

**FIX.** The research is unusually well-verified — the glyph tables, fvar data, URL list, unicode-range quote, and clamp arithmetic all reproduced. Required corrections before use: issues **4, 7, 8, 9** (wrong table cells and copy-pasteable code bugs), plus **2, 3, 6** (numeric slips) and the §5 gaps. Not BLOCK: nothing invalidates the pairing choices or the NBSP-over-U+202F recommendation, which is the report's load-bearing finding and is true.
