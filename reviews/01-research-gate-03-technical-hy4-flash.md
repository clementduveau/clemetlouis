# Independent review — `research/03-technical-playbook.md`

Reviewer: hy4-flash (independent reviewer). Date: 16 Dec 2026.
Method: opened the cited sources directly, ran the JS/ImageMagick snippets with Node 24 / ImageMagick 7.1.2 in `/tmp/opencode`, and HTTP-checked all ~79 cited URLs.

## Verdict: **FIX** — usable after corrections

No BLOCK-level error. Hosting, privacy, Talcy, form, calendar-time and licence claims are substantially correct. Two real code-level defects (`.ics` escaping, inconsistent end times) and several smaller factual/numbering errors need fixing before a developer copies the code.

---

## Spot-checks (verified claims)

| # | Claim (line) | Result | Source |
|---|---|---|---|
| 1 | S3 website endpoints do not support HTTPS; AWS recommends Amplify/CloudFront (L11, L508) | **Verified** | https://docs.aws.amazon.com/AmazonS3/latest/userguide/WebsiteEndpoints.html ("website endpoints do not support HTTPS", "Recommended: AWS Amplify Hosting … Use Amazon CloudFront") |
| 2 | CloudFront always-free tier 1 TB egress + 10 M requests (L11, L555) | **Verified** | https://aws.amazon.com/free/networking/ and https://aws.amazon.com/cloudfront/pricing/ (separate $0 flat-rate plan has smaller 100 GB/1 M allowance; both are correctly distinguished in the report's conclusion) |
| 3 | S3 Standard ~$0.023/GB-mo, GET $0.0004/1k, Route 53 $0.50, ACM $0 (L553–558) | **Partially verified** — pricing page live and rates consistent; region-specific Paris (eu-west-3) price not re-checked | https://aws.amazon.com/s3/pricing/ |
| 4 | axe CLI install/flags `--tags`, `--exit`, `--chromedriver-path`, `--save`, `--dir` (L149–166) | **Verified** | https://github.com/dequelabs/axe-core-npm/blob/develop/packages/cli/README.md |
| 5 | Target-size rule tied to axe 4.14+ (L167) | **Wrong threshold** — rule added in axe-core **4.5** (Oct 2022), off by default; current version 4.14.1 | https://www.deque.com/blog/axe-core-4-5-first-wcag-2-2-support-and-more/ ; https://github.com/dequelabs/axe-core/releases/tag/v4.14.1 |
| 6 | CNIL/ePrivacy: third-party embedded content needs prior consent; click-to-load facade accepted (L400, L407, L447) | **Verified** — CNIL FAQ Q22/23, applied to Google Maps by a French practitioner source | https://www.cnil.fr/fr/cookies-et-autres-traceurs/que-dit-la-loi ; https://www.latrace.com/guides/google-maps-rgpd |
| 7 | OSM no tracking cookies but IP to OSMF/Fastly, attribution required (L405) | **UNVERIFIED** — neither cited page was accessible enough to confirm the Fastly claim; attribution obligation not re-checked | cited: https://documentation.consenter.eu/tools-configuration/openstreetmap |
| 8 | Talcy = commune, Loir-et-Cher (41), Centre-Val de Loire, 41370 (L631) | **Verified** | https://fr.wikipedia.org/wiki/Talcy_(Loir-et-Cher) |
| 9 | Talcy population "roughly 250" (L631) | **Approximate** — INSEE 279 (2023), 243 (2017); report itself flags it | same Wikipedia page |
| 10 | Château: "château des Muses", Salviati 1517, Ronsard/Cassandre, d'Aubigné, state property 1933, CMN (L633) | **Verified** | https://www.omonchateau.com/chateaudetalcy ; https://www.bloischambord.com/.../talcy-castle |
| 11 | Château hours, €7 fee, free under-26 EU, address, road directions, "Gare de Mer" (L636–640) | **Verified** on official site; **GPS 47.7693/1.4444 UNVERIFIED** (value sits in a link, not page text; Wikipedia gives 47.7697/1.4444 — close) | https://www.chateau-talcy.fr/visiter/informations-pratiques |
| 12 | Mer station on Paris-Austerlitz–Bordeaux line, TER + Interloire (L640) | **Verified** | https://fr.wikipedia.org/wiki/Gare_de_Mer |
| 13 | Mer–Blois ≈18 km, 2 trains/day, no bus (L644, L648) | **Verified** | https://www.kombo.co/fr/train-Mer-Loir-Et-Cher-Blois |
| 14 | Vendôme–Villiers-sur-Loir TGV ≈1 h from Paris-Montparnasse; TER Tours–Orléans serves Blois/Mer (L645–646) | **Verified** | https://www.val-de-loire-41.travel/venir-en-loir-et-cher |
| 15 | Google Forms `/viewform` + `usp=pp_url&entry.<id>` prefill (L455–465) | **Verified in substance** — Google Help documents "Plus → Préremplir le formulaire → Obtenir le lien"; URL shape confirmed by secondary source. "always use /viewform" overstated (short `forms.gle` links exist) | https://support.google.com/docs/answer/160000 ; https://formmaker.us/zh/blog/google-forms-prefilled-link.html |
| 16 | Europe/Paris DST 2027 starts 28 Mar, ends 31 Oct; 15:00 Paris = 13:00 UTC in July (L281, L322) | **Verified by computation** — Node/Intl: DST switches on 28 Mar and 31 Oct 2027; offset +02:00 on 17 Jul; 17 Jul 2027 is a Saturday | — |
| 17 | ImageMagick `-list format`, `magick` (not `convert`), resize/quality/strip/`heic:speed` (L224–242) | **Syntax verified by execution** — commands accepted; this box lacks AVIF write support and silently produced a JPEG named `.avif`, which validates the report's own check-first advice | local `magick 7.1.2-36` |
| 18 | BHL PD / CC BY-NC-SA, no BHL copyright (L660–664) | **Verified** — but "pre-~1924" is stale: BHL's rule is "current year − 95" (= before 1931 in 2026); its page still contains the old 1924 text | https://about.biodiversitylibrary.org/help/copyright-and-reuse |
| 19 | Transparent Textures CC BY 3.0 (L674) | **Verified** — site has no licence text; creator confirmed CC-BY-3.0 publicly; many original attribution links are dead | https://news.ycombinator.com/item?id=41490147 |
| 20 | WCAG 2.2 is current REC (L93) and SC numbering (L114, L173) | **Partly wrong** — 2.4.12/2.4.13 mislabelled; 4.1.1 is obsolete in 2.2; REC page now shows 12 Dec 2024 revision (5 Oct 2023 was first publication) | https://www.w3.org/TR/WCAG22/ |
| 21 | Unsplash / Pexels / Pixabay licences (L684–688) | **UNVERIFIED** — sites returned 401/403 to automated fetch; claims match known licence terms | cited licence URLs |
| 22 | Google Maps `?q=…&output=embed` keyless iframe works (L445) | **UNVERIFIED** — fetch returned no content; URL shape is widely used but not confirmed here | — |

**Dead / invented URLs:** none found. All real URLs in the report returned 200, or 401/403 from bot protection (Unsplash, Pexels, Pixabay, Rawpixel, BHL main site, subtlepatterns, havecamerawilltravel). Placeholder URLs (`<FORM_ID>`, `<domain>`, `www.mariage-clementine-louis.fr`) are intentional and flagged in §"Decisions to confirm".

---

## Errors and fixes

1. **L353–393 — `.ics` TEXT values are not escaped (real bug).** `LOCATION:Talcy, 41370, France` and any `DESCRIPTION` containing `;`/`\` are emitted raw. RFC 5545 §3.3.11 requires `,`, `;` and `\` to be escaped in TEXT values. Ran the snippet: output contains `LOCATION:Talcy, 41370, France` and `DESCRIPTION:…confirmer; 2 invités`. Fix: add `const esc = s => String(s).replace(/\\/g,"\\\\").replace(/;/g,"\\;").replace(/,/g,"\\,").replace(/\n/g,"\\n")` and apply to SUMMARY, LOCATION, DESCRIPTION (and keep CRLF join, which is correct). Source: https://www.rfc-editor.org/rfc/rfc5545 (§3.3.11).
2. **L330 vs L392 — inconsistent event end time.** Google Calendar link ends `23:59` Paris (21:59 UTC); the `.ics` usage example ends `20:00` UTC = 22:00 Paris. A developer copying both ships two different event durations. Fix: use one shared `endUtc` constant and derive both deliverables from it.
3. **L340 — `stamp()` appends `"00"` unconditionally.** Tested: `"2027-07-17T15:00:30"` → `20270717T15003000` (invalid). Fix: strip seconds if present or use a strict `HH:MM` input contract.
4. **L114 — WCAG SC numbers wrong.** 2.4.12 is *Focus Not Obscured (Enhanced)* (AAA), 2.4.13 is *Focus Appearance* (AAA) — neither is an AA requirement; the report's parenthetical "(focus not obscured, focus appearance)" misstates 2.4.12. Fix: keep 2.4.11 (AA) in the AA checklist and label 2.4.12/2.4.13 as AAA/optional. Source: https://www.w3.org/TR/WCAG22/.
5. **L173 — "4.1.1/4.1.2" outdated.** 4.1.1 Parsing was removed in WCAG 2.2. Fix: reference 4.1.2 only (HTML validation remains good practice but is not a 2.2 SC). Same source.
6. **L167 — "axe-core 4.14+" misleading.** The `target-size` rule exists since 4.5 and is disabled by default; `--tags wcag22aa` enables it in any modern version. Fix: state "all current axe-core versions (≥4.5); tag gating applies". Sources above.
7. **L451/L465 — "base form share links always use `/viewform`" overstated.** Google also issues short `https://forms.gle/…` links. Fix: say "the canonical `/viewform` URL (or the short `forms.gle` link)".
8. **L631 — "25 km from Blois" vs Wikipedia 22 km straight-line.** Different sources/measurements; report cites a tourist page. Fix: say "~22–25 km by road/straight-line depending on source" or drop the number.
9. **L660 — BHL PD cutoff "pre-~1924" stale.** BHL's current rule is current-year − 95 (1931 in 2026). Fix: update wording to "published before 1931 (as of 2026)".
10. **L271 — "CloudFront compresses by default" needs qualification.** Compression depends on the distribution's "Compress objects automatically" setting; verify it is enabled. UNVERIFIED as a default in all console flows.
11. **L445 — keyless Google Maps iframe URL unverified** (fetch returned nothing). Fix: confirm the exact embed URL in a browser, or use the documented `https://www.google.com/maps/embed?pb=…` form cited by the practitioner source.
12. **L674 — Transparent Textures attribution links are rotting** per the site's creator; capture each pattern's author name at download time rather than relying on the site's links.

---

## JavaScript code review (executed in Node)

- **Countdown (L287–306):** correct. Absolute UTC instant + `Date.now()` gives a DST-independent duration for every guest. `Date.UTC(2027,6,17,13,0,0)` = `2027-07-17T13:00:00Z` = 15:00 Paris. No bug.
- **Intl formatter (L313–316):** correct — returns `15:00` with `timeZone: Europe/Paris`.
- **gcalLink (L339–350):** correct for documented inputs. `URLSearchParams` encodes spaces as `+`, `/` as `%2F`, `&` as `%26`; Google accepts these. The hand-written example URL at L327–334 uses `%20`/literal `/` — also fine.
- **downloadIcs (L356–393):** UTC `DTSTART`/`DTEND`, CRLF join, `DTSTAMP`, UID, PRODID are all correct; **TEXT escaping is the only real defect** (see Error 1). `PRODID:-//ClementineLouis//Mariage//FR` is acceptable.
- **Map facade (L429–442):** logic correct; `iframe.loading="lazy"` after consent is fine. Minor: `&` in the `data-src` HTML attribute (L413) should be `&amp;` for valid HTML (browsers tolerate it). Consent text and button labelling are adequate.
- **IntersectionObserver reveal (L481–495):** correct; no-JS/reduced-motion fallback via CSS is sound.
- **JSON-LD (L608–619):** `+02:00` offset correct for July.

---

## Missing for a developer to build the page

1. **Concrete visual spec:** exact hex values for "warm orange"/"sage green" (with checked contrast at small-text size), type scale, spacing grid, breakpoints.
2. **French copy/content** for every section (hero, Notre histoire, timeline events, infos pratiques, dress code, FAQ Q&A, footer/crédits). Report gives structure only.
3. **Real data:** venue name + full address, confirmed ceremony/vin d'honneur/dinner/end times, final domain, Google Form URL and field list — flagged but still blockers for implementation.
4. **Wired-up files:** the snippets are fragments; no complete `index.html`/`styles.css`/`script.js`, and `gcalLink()`/`downloadIcs()` are never attached to buttons.
5. **Concrete assets and subsetting commands** (e.g. `pyftsubset`), `error.html` content, favicon/OG-image generation steps.
6. **Deploy commands** (`aws s3 cp/sync`, invalidation) and a privacy-policy text needed by the consent notice and Google Form.
7. **Acceptance checklist / Definition of Done** (320 px reflow, 200% zoom, axe run, Lighthouse, link check) in one place.

---

## Bottom line

The research is strong and most high-stakes claims check out. Apply the fixes above — especially ICS escaping and the single shared event end time — and fill the listed content/design gaps. **FIX.**
