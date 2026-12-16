# Project brief: Clémentine & Louis wedding page

Single source of truth for every agent working on this project. Change it only when the couple gives new information.

## Facts given by the couple

| Item | Value | Status |
|---|---|---|
| Couple | Clémentine & Louis | Confirmed |
| Date | Saturday 17 July 2027 ("samedi 17 juillet 2027") | Confirmed |
| Ceremony venue | Mairie de Talcy, 41370 Talcy, France | Confirmed |
| Ceremony time | 15:00 (Europe/Paris, which is 13:00 UTC in July) | Placeholder: the couple does not know yet |
| Colours | Warm orange ("orange chaud") and sage green ("vert sauge") | Confirmed |
| Language | French | Confirmed |
| RSVP | Link to a Google Form | Confirmed; the form does not exist yet, use a placeholder link |
| Hosting | Static hosting (Amazon S3), no backend | Confirmed |
| Imagery | Placeholders or public-domain / free-licence photos for now | Confirmed; the couple will provide real assets later |
| Search engines | The page is not meant to be indexed | Confirmed: add a `noindex` robots meta tag and no event structured data |

## Sections

1. Hero: names, date, venue
2. Notre histoire
3. Le jour J: timeline of the day
4. Lieu et accès
5. Infos pratiques
6. Dress code
7. FAQ
8. RSVP

## Constraints

- Plain HTML, CSS and a little vanilla JavaScript. No framework, no build step.
- Self-hosted fonts. No third-party request before the guest consents (map loaded only on click).
- Body text in a dark colour: orange and sage on a light background fail WCAG AA contrast and are reserved for accents, backgrounds and large headings.
- French typography: typographic apostrophe, « » guillemets, non-breaking spaces before `; : ! ?`.
- No generated portraits of the couple. Photo slots stay empty until the real photos arrive.
- Every value in the page that the couple has not confirmed must be easy to find and replace. Mark it in the code with a `TODO(couple)` comment.

## Working method

- Git-backed: one commit per step.
- Every step is reviewed by at least two models from families other than the builder's.
- Visual review needs models that can read images. The list is in `reviews/00-model-probes.md`.

## Project layout

| Path | Content |
|---|---|
| `index.html`, `css/`, `js/`, `assets/` | The page and its files |
| `research/` | Research reports |
| `design/` | Brief, moodboards, design spec |
| `reviews/` | Model reviews and the model capability log |
| `tools/qa/shoot.mjs` | Screenshots at three viewport sizes and accessibility audit |
| `tools/vision-probe/` | Test image for checking which models can see |
