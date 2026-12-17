# Final guest review — `index.html` + `css/styles.css`

**Reviewer:** guest persona (mimo-v2.6-flash), reads French, knows web design, cannot see images
**Date:** 17 December 2026
**Verdict:** **CONDITIONAL YES — validate after 3 fixes** (RSVP dead end, empty "Infos pratiques", missing contact). Everything else is genuinely good for a real wedding page.

Method: read `index.html`, `css/styles.css`, `js/main.js`, `design/copy-fr.md`, `design/spec.md`; fetched every referenced asset over `http://127.0.0.1:8117` (all 200: page, CSS, JS, favicon, all 4 woff2 fonts; served HTML byte-identical to file). Contrast ratios recomputed by hand from the hex tokens. Anything needing eyes or a real browser is marked **UNVERIFIED**.

---

## 1. First impression

Before reading anything: names at up to 104 px, "MARIAGE · TALCY" kicker, date, mairie. The hero says exactly what a guest needs in four lines, and the first link is "Répondre →". That reads warm, clear, confident.

The one sentence in the hero — « Nous nous marions, et nous serions très heureux de vous y voir. » — is natural French and genuinely inviting. Nothing in the first screen says "template".

Trust signals that landed: self-hosted fonts (no third-party requests), real address with street number, honest transport advice (« La gare de Mer est la plus proche, mais les trains y sont peu nombreux : vérifiez sur SNCF Connect »), cookie-free claim that matches the actual code (map iframe injected only on click, `referrerPolicy: 'no-referrer'`).

Trust signals that did not land: the RSVP section says « Le formulaire de réponse ouvrira bientôt. » — a guest who taps "Répondre" from the hero arrives at a dead end with no email, no phone, no date for "bientôt". More in §5.

## 2. Navigation

- Sticky bottom bar with `RSVP` appears after the hero (`IntersectionObserver` in `js/main.js`) → RSVP in **one tap, always**. Good.
- Mobile: `Menu` button → panel → "Lieu et accès" / "Infos pratiques" = **two taps**. Meets the requirement.
- No-JS: `.menu { display: contents }` and the `html:not(.js) .js-only` rules mean links and the map address still work. Nice.
- Anchor targets have `scroll-margin-top: 5rem`, so the fixed header won't cover headings.

**What a guest always looks for and cannot find:**

| Missing | Status |
|---|---|
| Parking | TODO in code (`<!-- TODO(couple) : ajouter ici les questions parking... -->`) — known placeholder, but it is the #1 FAQ question for a village wedding |
| Dress code | TODO, absent |
| Children | TODO, absent |
| Registry / gifts | TODO, absent |
| Accommodation | TODO, absent — guests coming from Paris need it |
| **Contact (email/phone)** | **Not even a TODO on the page.** `design/copy-fr.md` line 59 has it; the built page dropped it. A guest with a question has nowhere to go |
| "Puis-je venir accompagné(e) ?" | In the copy draft, dropped from the page |
| Château de Talcy tip | In the copy draft, dropped — a missed charm point |

## 3. Readability for older guests

Good, and clearly deliberate:

- Body `--step-0` = 17→19 px, `line-height: 1.6`, paragraphs capped at `max-width: 62ch` / `46ch`. Story is two short paragraphs, not a wall.
- Contrast recomputed from tokens: `--sage-deep #5D6B52` on `--paper #F7F5F0` = **5.2:1** (AA pass for the14–15 px labels, footer note, map consent). `--sage #8FA183` on `--ink` = **4.98:1** (the `.rsvp-soon` line passes even at 14 px). Orange `#D4704A` on paper = **3.10:1** — passes only as large text, and the CSS respects that: it appears as `.pull-quote` at `max(var(--step-1), 1.5rem)` = 24 px, `.rsvp-title` at ≥48 px, and 7 px dots. Spec rule "no small orange text on paper" is honoured everywhere I checked.
- Real links are underlined (`text-underline-offset: 3px`), not colour-only.
- `@media print` block exists — some older guests print things.

Weak spots for low vision:

- `--step--2` = **12→13 px** carries actual information, not just decoration: timeline hours (`15 H 00`), `.hero-meta`, `.to-confirm` badge, footer. 12 px uppercase with `0.14em` tracking is the smallest thing on the page and it says *when the wedding starts*. I would bump `--step--2` floor to 13–14 px.
- `.pull-quote` at 24 px orange italic = 3.10:1: passes AA Large by a hair (needs 3:1). Legal, but it is the weakest text on the page — **UNVERIFIED** how it actually looks.
- No `prefers-reduced-motion` issue: reveals are gated correctly, `scroll-behavior: smooth` disabled under reduced motion.

## 4. Tone of the French

Mostly natural and specific — the transport and weather copy sounds like a real person wrote it: « des chaussures qui supportent les pavés du village », « les trains y sont peu nombreux ».

Phrases that read as filler or literary padding:

1. **Pull quote: « Deux noms, une date, et tous ceux qui comptent réunis au même endroit. »** — pure AI filler: describes the page instead of the couple, and repeats the story's last sentence (« réunir ceux qui ont compté sur ce chemin »).
2. **« …beaucoup de dîners pour comprendre ce que tout le monde avait déjà deviné. »** — cute but over-written; nobody "understands over dinners".
3. **« un goût certain pour les tables d’été »** — "tables d'été" is vague (dinner tables? terraces? garden parties?) and "un goût certain" is pompous.
4. **« réunir ceux qui ont compté sur ce chemin »** — "sur ce chemin" is the classic wedding-cliché road metaphor.
5. **« À très vite, Clémentine & Louis »** sitting under a form that does not exist yet — thanks before the guest has been able to do anything. Reads premature.
6. **« À suivre »** as a timeline slot — sounds like a TV schedule, not a wedding. « Horaire à confirmer » (already used 2 cm above for the ceremony) would be consistent.
7. **« Le formulaire de réponse ouvrira bientôt. »** — "bientôt" with no date, to a guest with a 1 May 2027 deadline. Slightly off.

Small nit: hero shows « Mairie de Talcy · 41370 » — the bare postcode with no town after it looks truncated (the copy draft says « 41370 Talcy »).

## 5. Trust and polish

What looks finished: meta description, `noindex` (matches brief), theme-colour, favicon, skip link, `aria-expanded`/`aria-controls` menu with Escape + focus return, `aria-hidden` ornaments, `<time datetime>` on the ceremony, print styles, all assets 200, no dead internal anchors (checked every `href="#…"`: `#haut #histoire #jour-j #lieu #infos #faq #rsvp #contenu` all exist).

Problems:

1. **RSVP is a dead end** (biggest). Hero "Répondre →" and the sticky bar both lead to « Le formulaire de réponse ouvrira bientôt. » No fallback contact. A guest who wants to say "yes" today cannot.
2. **« Infos pratiques » section contains exactly one short block** ("Bon à savoir") in a `repeat(2, 1fr)` grid → desktop shows one block and a permanently empty half-column. The empty `<!-- TODO(couple) : dress code, hébergement... -->` comment is invisible, but the *visual* emptiness is not. The section heading promises practical info and delivers one summer tip.
3. **No contact anywhere** — not even a placeholder line. See §2.
4. **No Open Graph / Twitter meta tags.** Guests share wedding links in WhatsApp/Signal; with only `title` + `description` the preview will be a plain link (WhatsApp may scrape description, but no image, no guaranteed card). Not indexed by search engines ≠ not shared socially — this is the main discovery channel for the page. **UNVERIFIED** exact rendering per app.
5. **Duplicated RSVP deadline** (FAQ + RSVP section) is fine, but the FAQ answer says « en ligne, depuis la section RSVP » while the section has no form — the FAQ currently promises something the page can't do.
6. HTML comments `TODO(couple)` are correctly kept out of rendered text — no placeholder sentence is *visible* to a guest, except the two intended ones (`horaire à confirmer`, `Le formulaire… bientôt`), which read as honest, not broken.

## 6. Mobile at 360–390 px (from CSS, **UNVERIFIED** without a render)

Likely fine: `--gutter: 1.25rem` both sides; `.hero-meta` and `.footer-top` wrap; `.story`, `.access` are single-column below 720 px; all long words contain hyphens (`Vendôme–Villiers-sur-Loir`, `Cassandre-Salviati`) or the container has `overflow-wrap: break-word` (`.story`). `@media (max-width: 380px)` pins `.names` to 2.6 rem so « Clémentine » can't overflow. Sticky bar (≈60 px tall) is compensated by `html.js body { padding-bottom: 4rem }`.

Risks to check in a real browser:

1. **Timeline hour column may wrap:** `.timeline li { grid-template-columns: 6ch 1fr }` holds « 15 H 00 » in Work Sans uppercase with `letter-spacing: 0.1em` and `tabular-nums`. Seven glyphs + tracking plausibly exceed 6ch → the hour wraps to two lines or bleeds into the 1.25rem gap. **UNVERIFIED.**
2. **`.rsvp-title`** `clamp(3rem, 10vw, 6.5rem)` → 48 px italic « Répondez-nous » in a 320 px content box: probably fits, but tight. **UNVERIFIED.**
3. **Menu dropdown** is `position: absolute; top: 4.75rem` relative to `.site-header` — fine at 6 items, but if a 7th nav item is added (e.g. "Contact"), it may collide with the hero text. Cosmetic.
4. Tap targets: all ≥44 px **except** `.footer-top a` (« Haut de page ↑ », 12–13 px, no `min-height`) — fails WCAG 2.5.5/2.5.8 sizing for a standalone link. Inline links inside sentences are exempt; this one isn't in a sentence.

## 7. Top five improvements (ordered)

1. **Give the RSVP a working path now:** publish the form, or until then show an email/phone fallback (« En attendant, écrivez-nous : … »). No guest should hit "bientôt" as the only answer.
2. **Fill "Infos pratiques":** parking, dress code, children, gifts, accommodation — even as one-line honest placeholders (« à confirmer ») so the section doesn't look half-built, and add the missing Contact line.
3. **Add Open Graph meta** (`og:title`, `og:description`, `og:image`, `og:locale=fr_FR`) — the page lives or dies by WhatsApp shares.
4. **Replace the pull quote** with something personal (or the copy draft's real quote), fix hero to « Mairie de Talcy · 41370 Talcy », change « À suivre » to « Horaire à confirmer ».
5. **Raise `--step--2` floor to 13–14 px** (hours, hero meta, footer) and give `.footer-top a` a 44 px target; verify the 6ch timeline column at 360 px.

## Final verdict

**No — not yet; conditional yes after items 1–2.** The design, contrast discipline, accessibility groundwork and honest French are well above the bar and I would be happy to receive this page. But as it stands a guest cannot RSVP, cannot find dress code/parking/children answers, and cannot contact the couple — for a real wedding that's three of the five questions every guest has. Fix the RSVP path and the practical-info section (placeholders still acceptable), and I validate it.
