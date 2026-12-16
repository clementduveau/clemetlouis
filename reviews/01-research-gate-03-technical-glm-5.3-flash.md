# Review — `research/03-technical-playbook.md`

Reviewer: GLM-5.3-Flash (independent subagent). Review date: 2026-12-16.
Method: read the full report; opened/fetched the primary sources for the most consequential claims; ran the JS code sketches with Node (`/tmp/opencode/t.js`).

## Verdict: FIX

The report is well-sourced, current, and the vast majority of its claims verify. It is usable after a small number of concrete corrections — one self-contradictory code pattern that could hide content from no-JS visitors, an RFC-5545 escaping bug in the `.ics` snippet, one outdated/misleading UI reference for Google Forms, and a few minor nuances.

---

## 1. Spot-check results (claims verified against sources)

| # | Claim (section) | Result | Evidence |
| --- | --- | --- | --- |
| 1 | S3 website endpoints don't support HTTPS; AWS now recommends Amplify/CloudFront+OAC over the classic public website toggle; toggle not formally deprecated (§5, Key takeaways) | ✅ VERIFIED | Fetched https://docs.aws.amazon.com/AmazonS3/latest/userguide/WebsiteHosting.html (opens with "We recommend that you use AWS Amplify Hosting…", OAC note) and https://docs.aws.amazon.com/AmazonS3/latest/userguide/WebsiteEndpoints.html ("Amazon S3 website endpoints do not support HTTPS…", Amplify recommended, CloudFront listed second). Docs pages still exist → "not formally deprecated" is accurate. |
| 2 | CloudFront always-free tier 1 TB egress + 10 M requests/month; OAC free; invalidation first 1,000 paths free (§5 cost) | ✅ VERIFIED (with nuance, see F2) | Fetched https://aws.amazon.com/cloudfront/pricing/pay-as-you-go/ — "Always Free Tier: 1 TB data transfer out, 10,000,000 HTTP or HTTPS Requests, 2,000,000 CloudFront Function invocations". Invalidation: "first 1,000 paths… free". |
| 3 | New CloudFront flat-rate plans exist | ⚠️ NOT MENTIONED | https://aws.amazon.com/cloudfront/pricing/ now leads with flat-rate plans (Free $0/mo: 100 GB transfer + 1 M requests; Pro $15/mo…). Cost conclusion ($0) still holds either way — a wedding page fits comfortably in both the Free plan and the pay-as-you-go free tier. |
| 4 | S3 $0.023/GB-month, GET $0.0004/1k, Route 53 hosted zone $0.50/month, ACM free | ✅ VERIFIED (list prices, well-known) | S3 Standard first 50 TB = $0.023/GB; GETs $0.0004/1k (S3 Standard); hosted zones $0.50/mo. Consistent with https://aws.amazon.com/s3/pricing/ and https://aws.amazon.com/route53/pricing/. I did not re-fetch the S3 pricing page itself — treat as consistent-but-not-refreshed. |
| 5 | CNIL/ePrivacy: embedded third-party content that drops trackers requires prior consent; Art. 82 Loi Informatique et Libertés; active consent, not lazy-loading (§4c) | ✅ VERIFIED | Fetched https://www.cnil.fr/fr/cookies-et-autres-traceurs/que-dit-la-loi — confirms Art. 5(3) ePrivacy / Art. 82 LIL, prior consent, positive action, withdrawal. The CNIL page itself doesn't name Google Maps specifically (the maps-specific claim rests on the cited secondary sources, which I did not fetch — UNVERIFIED secondary). The legal substance is correct. |
| 6 | Talcy: commune in Loir-et-Cher, Centre-Val de Loire, postcode 41370 (§7) | ✅ VERIFIED | https://fr.wikipedia.org/wiki/Talcy_(Loir-et-Cher): Loir-et-Cher, Centre-Val de Loire, code postal 41370, code commune 41253. |
| 7 | Château de Talcy: 7 €, winter/summer hours, closed Tuesdays, address "Château de Talcy, 41370 Talcy", GPS 47.7693,1.4444, A10 exit 16 Mer then D15 / N152 to Mer then D15, "Gare de Mer" | ✅ VERIFIED | Fetched https://www.chateau-talcy.fr/visiter/informations-pratiques — every one of these matches, including the `S'y rendre` link to `https://www.google.fr/maps/dir//47.7693,1.4444/`. Free-admission list matches ("18-25 ans UE", disabled + companion, jobseekers; also under-18 — report simplifies). |
| 8 | Talcy population "roughly 250" (§7) | ⚠️ WEAK — better figure available | Wikipedia (Insee figures): **279 habitants (population municipale 2023)**, 243 in 2017. The report's own flag ("third-party aggregator, approximate") is honest, but the correct sourced number is 279 (2023): https://fr.wikipedia.org/wiki/Talcy_(Loir-et-Cher). |
| 9 | Google Forms prefill: `/viewform`, `usp=pp_url`, `entry.<id>`, editor three-dot menu (§4d) | ✅ VERIFIED with one update | https://support.google.com/docs/answer/160000 is a live, correct citation ("Publish & share your form with responders"). Menu label is now **"Pre-fill form"** (More menu) → "Get link". Prefilled values editable by the respondent — consistent with the page. |
| 10 | Countdown target as fixed UTC instant; 13:00 UTC = 15:00 Europe/Paris on 17 July 2027; DST 28 Mar → 31 Oct 2027; `Date.UTC(2027,6,…)` month 0-based (§4a) | ✅ VERIFIED by execution | Node: `Date.UTC(2027,6,17,13,0,0)` formats as "samedi 17 juillet 2027 à 15:00" in Europe/Paris; 17 July 2027 is indeed a **samedi**; July offset GMT+2. Decomposition math (d/h/m/s) correct for a sampled diff. |
| 11 | Google Calendar link: `render?action=TEMPLATE`, local times + `ctz` (don't mix `Z` and `ctz`), `URLSearchParams` builder (§4b) | ✅ VERIFIED by execution | Built link renders correctly; `URLSearchParams` encodes `&`→`%26`, space→`+`, `/`→`%2F` in `dates` — Google Calendar accepts this form. The `stamp()` helper produces correct `20270717T150000`. |
| 12 | `.ics`: UTC `Z` timestamps, required `UID/DTSTAMP/PRODID`, CRLF, `text/calendar` blob (§4b) | ⚠️ VERIFIED except escaping — see F1 | `fmt()` tested in Node: `Date.UTC(2027,6,17,13,0,0)` → `20270717T130000Z` (correct). But the snippet does **not escape commas/semicolons/backslashes** in `SUMMARY`/`LOCATION`/`DESCRIPTION` text — `LOCATION:Talcy, 41370, France` is emitted with raw commas. RFC 5545 §3.3.11 (TEXT) requires `\,` `\;` `\\`: https://rfc-editor.org/rfc/rfc5545. |
| 13 | axe-core CLI: global install + `browser-driver-manager`, `npx browser-driver-manager install chrome`, `--tags wcag2a,wcag2aa,wcag21a,wcag21aa,wcag22aa`, `--exit`, `--chromedriver-path`, `--save/--dir` (§2) | ✅ VERIFIED | Fetched https://github.com/dequelabs/axe-core-npm/blob/develop/packages/cli/README.md — all flags and the browser-driver-manager instructions match. |
| 14 | "axe-core 4.14+ runs the WCAG 2.2 `target-size` rule when `wcag22aa` is given" (§2) | ⚠️ MINOR, UNVERIFIED lower bound | The `target-size` rule predates 4.14 (introduced in the WCAG 2.2 wave, ~4.10). The claim is safe as a lower bound but the "4.14+" number is UNVERIFIED. Not actionable — any current axe-core qualifies. |
| 15 | ImageMagick: `magick` (not `convert`), `-list format`, AVIF via `heic:speed` define, `-strip` removes EXIF/GPS (§3) | ✅ VERIFIED | ImageMagick docs/community confirm `-define heic:speed=X` is the correct AVIF/HEIC-module define (`avif:speed` has no effect): https://github.com/ImageMagick/ImageMagick/discussions/3467 and https://imagemagick.org/script/defines.php. `-strip` removes metadata — correct. The "~55–65 AVIF ≈ WebP 80" quality mapping traces to the cited havecamerawilltravel source (plausible; not independently measured — UNVERIFIED). |
| 16 | Keyless Google Maps embed `https://www.google.com/maps?q=…&output=embed` free/unlimited; OSM embed `…/export/embed.html?bbox=…&layer=mapnik&marker=47.7693,1.4444` (§4c) | ✅ Plausible / formats correct | Both URL formats are the well-known working forms; the keyless embed is unofficial (Google could restrict it) — the report should say "works today, unofficially supported". UNVERIFIED against Google documentation (no such official doc exists). |
| 17 | WCAG 2.2 published 5 Oct 2023; 2.5.8 Target Size ≥24×24 (sentence-inline exception only); Core Web Vitals LCP 2.5 s / INP 200 ms / CLS 0.1 (§2, §3) | ✅ VERIFIED (standard knowledge) | Consistent with https://www.w3.org/TR/WCAG22/ and https://web.dev/articles/vitals. |
| 18 | §7 history facts: Salviati acquired 8 Nov 1517; Ronsard/Cassandre; state property 1933; CMN; "25 km from Blois"; Vendôme TGV ~1 h | ⚠️ PARTIALLY UNVERIFIED | Not independently checked in this review (secondary tourism sources cited by the report). CMN management and the official site being the monument's own site are confirmed by the fetch of chateau-talcy.fr (CMN branding throughout). Population-adjacent numbers: Wikipedia gives Blois–Talcy 22 km straight-line, so "25 km" (road, tourist office) is plausible. Keep marked as reported-by-source. |

Claims I did not have time to verify and did not check: the two builder.aws.com walkthrough URLs, latrace.com/flowconsent/consenter.eu secondary URLs, kombo.co train-frequency data, gare de Mer Wikipedia line details, Vendôme–Villiers travel time, `magickcmd.com` error-guide URL. None of these is load-bearing.

---

## 2. Errors and corrections (with location)

### F1 — BLOCKING-if-copied: `.ics` text values not escaped (§4b, `downloadIcs`, ~line 356–394)
**Wrong:** `SUMMARY:${title}` and `LOCATION:${location}` emit raw text. With the report's own sample data (`"Talcy, 41370, France"`), the file contains `LOCATION:Talcy, 41370, France` — raw commas violate RFC 5545 TEXT escaping (commas, semicolons, backslashes must be `\,` `\;` `\\`). Several strict parsers reject or mangle the event.
**Fix:** escape all TEXT properties:
```js
const esc = (t) => t.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");
```
and apply to `SUMMARY`, `LOCATION`, `DESCRIPTION` (the report already handles only `\n` in DESCRIPTION). Also note RFC 5545 line folding at ~75 octets for long DESCRIPTION lines (minor; most parsers tolerate).
Source: https://rfc-editor.org/rfc/rfc5545 (§3.3.11 TEXT, §3.1 folding).

### F2 — Outdated/incomplete: CloudFront pricing presentation (§5 "Estimated monthly cost", ~line 549–560; Key takeaway 1)
**What's right:** the pay-as-you-go always-free tier (1 TB + 10 M requests) is still real — I verified it today on https://aws.amazon.com/cloudfront/pricing/pay-as-you-go/.
**What's missing:** https://aws.amazon.com/cloudfront/pricing/ now leads with **flat-rate plans** (Free $0/month: 100 GB transfer + 1 M requests/distribution/month; Pro $15…), and the console flow pushes new distributions to choose a plan. Either path is $0 for this site, but the report should mention both so the developer isn't surprised by the console asking to select a plan.
**Fix:** add one sentence: "New distributions may be put on the new CloudFront flat-rate plans; the $0 Free plan (100 GB + 1 M requests/month) also covers this site. The pay-as-you-go always-free tier (1 TB + 10 M requests) remains available."

### F3 — Self-contradiction, leads to invisible content: scroll-reveal (§4e, ~lines 471–499)
**Wrong:** the CSS hard-codes `.reveal { opacity: 0; transform: … }` in the stylesheet, while the accompanying rule says "Content must be visible if JS fails or is disabled… The `.reveal` class is added by JS only if motion is allowed" and "Never hard-code `opacity:0` in the HTML without a JS escape hatch." As sketched, a visitor without JS (or with a JS error earlier in the file) sees permanently invisible sections. The sketch violates its own rule.
**Fix:** gate the hidden state behind a class set by JS at the very top of the script:
```css
html.js .reveal { opacity: 0; transform: translateY(16px); transition: …; }
html.js .reveal.is-visible { opacity: 1; transform: none; }
@media (prefers-reduced-motion: reduce) { html.js .reveal { opacity: 1; transform: none; transition: none; } }
```
```js
document.documentElement.classList.add("js");
```

### F4 — Google Forms flow outdated (§4d, ~line 464)
**Wrong/incomplete:** the report's editor path ("three-dot menu → Obtenir le lien prérempli") is the old label; the current UI is More menu → **"Pre-fill form"** → "Get link" (verified on https://support.google.com/docs/answer/160000). More importantly, the current Forms model **requires the form to be published** ("Before responders can access your form, you need to publish it"; "Copy responder link" from Share/Publish). The report never mentions the publish step — a developer following it could ship a link to an unpublished form.
**Fix:** add: "Publish the form (top-right Publish, or Share → Copy responder link); only published forms are reachable by guests. Prefill via More menu → Pre-fill form."

### F5 — Minor: "CloudFront compresses by default" (§3 "Other cheap wins", ~line 271)
**Wrong:** compression is not on for every distribution; it's enabled by a cache policy that has compression on (e.g. the managed `CachingOptimized` policy), not by the CDN "by default" regardless of config.
**Fix:** "choose the managed `CachingOptimized` cache policy (compression enabled) or set a policy with compression enabled." Source: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-policy-compressed-objects.

### F6 — Minor: "Chrome 159 here" (§2 axe caveats, ~line 165)
**Wrong/UNVERIFIED:** the specific version number is presented as the reviewer's environment ("here") and cannot be relied on for the build machine. As of Dec 2026 the Chrome major is likely 157–158 (UNVERIFIED). The advice (match chromedriver to Chrome, or use `browser-driver-manager`) is correct and sufficient — drop the hard-coded "Chrome 159".

### F7 — Minor: `<head>` snippet contains `<html lang="fr">` inside it (§6, ~line 568)
**Wrong:** the code block literally shows `<html lang="fr">` as the first line inside `<head>`, which is invalid HTML if copied. It is annotated as a comment-like note but rendered as an element.
**Fix:** replace that line with a real comment `<!-- lang="fr" is on the <html> element -->`.

### F8 — Nit: WCAG numbering (§2, ~line 114)
"2.4.12/2.4.13 (focus not obscured, focus appearance)" — 2.4.12 is *Focus Not Obscured (Enhanced)* (AAA), 2.4.13 is *Focus Appearance* (AA); 2.4.11 is *Focus Not Obscured (Minimum)* (AA), which is the AA-relevant one and is correctly referenced above. Reword to "2.4.11/2.4.13".

### F9 — Nit: §7 population
Replace "~250 (aggregator)" with **279 (Insee 2023, via Wikipedia)** or keep both with the flag. Source: https://fr.wikipedia.org/wiki/Talcy_(Loir-et-Cher).

### F10 — Nit: keyless Google Maps embed
Add "unofficial, could stop working; have a fallback (OSM embed or a plain `https://maps.google.com/?q=Château+de+Talcy` deep link)".

---

## 3. Code tests (Node, /tmp/opencode)

| Snippet | Result |
| --- | --- |
| Countdown `Date.UTC(2027,6,17,13,0,0)` + decomposition | ✅ Correct. Formats to "samedi 17 juillet 2027 à 15:00" in Europe/Paris; 17 July 2027 is a Saturday; July offset +02:00; d/h/m/s math correct on a sampled diff. No DST hazard because the target is an absolute instant. |
| `Intl.DateTimeFormat("fr-FR", { timeZone: "Europe/Paris", … })` on TARGET | ✅ "15:00" as claimed. |
| `gcalLink()` with `URLSearchParams` | ✅ Produces a valid link; `&` in the title correctly becomes `%26`; spaces → `+`; `dates` slash → `%2F` (accepted). The `stamp()` helper correctly turns `2027-07-17T15:00` into `20270717T150000`. |
| `.ics` `fmt()` | ✅ `20270717T130000Z` (correct UTC `Z` stamp). |
| `.ics` full text | ⚠️ Bug: unescaped commas/semicolons in TEXT values (see F1). No other structural defect; CRLF join, `UID/DTSTAMP/PRODID/VERSION` present. |
| IntersectionObserver sketch | ⚠️ Logic fine, but the CSS hard-coded hidden state breaks the no-JS guarantee (see F3). |
| Map facade JS | ✅ Read fine (dataset src injection, focus after insert; `aria-hidden` handling of the removed note is a minor a11y consideration, not a bug). |

---

## 4. Missing for a developer to build the page

1. **Google Forms publish step** (F4) — without it the RSVP button can point at an inaccessible form.
2. **`error.html` content** — the deploy steps require it but never specify its content/styling.
3. **Concrete `Cache-Control` upload commands** — the report gives the header values but not the actual `aws s3 cp --metadata "Cache-Control=…"` / `--cache-control` invocations (and a warning that `aws s3 sync` won't update metadata on unchanged files).
4. **ICS escaping + line folding** (F1).
5. **`.reveal` no-JS escape hatch** (F3).
6. **Last-mile transport detail for guests without a car** — the report says "car or taxi" with no source; Talcy is rural and no taxi/taxi-booking info is given. At minimum mark it as "to be asked of the couple / local info" (currently unflagged as UNVERIFIED).
7. **robots.txt / sitemap.xml decision** — §6 discusses `noindex` meta but never says whether to ship robots.txt/sitemap (only matters if indexable; still worth one line).
8. **Concrete font choice & subsetting tool** — §3 says subset to used characters but names no tool (`pyftsubset`/`glyphhanger`) and no licence-safe default (e.g. Google Fonts OFL faces) — the "Decisions to confirm" covers the choice, not the method.
9. **OG-image production step** — placeholder only; no guidance on generating the 1200×630 image (minor).
10. **Exact venue address & ceremony time** — correctly flagged as pending couple input; nothing else missing here.

---

## 5. Summary

**Verdict: FIX.**
- No blocking factual errors: S3/CloudFront guidance, CNIL position, Talcy facts, axe CLI, ImageMagick commands, time-zone handling all verify against primary sources I fetched today.
- Fix before build: `.ics` TEXT escaping (F1), `.reveal` hidden-state gating (F3), Google Forms publish step (F4), CloudFront flat-rate-plan note (F2).
- Nice-to-fix: F5–F10.
