# Clémentine & Louis · 17 juillet 2027

Single-page wedding site, in French, for the wedding of Clémentine & Louis at the Mairie de Talcy (41370), Saturday 17 July 2027.

Plain HTML, CSS and a little vanilla JavaScript. No build step, no framework, no backend. The folder is ready to upload to static hosting.

## Preview locally

```sh
python3 -m http.server 8117
# then open http://127.0.0.1:8117/index.html
```

Do not open `index.html` as a `file://` URL: Chrome blocks the self-hosted fonts and the CSS over that protocol.

## Files

| Path | Content |
|---|---|
| `index.html` | The page |
| `css/styles.css` | All styles, design tokens at the top |
| `js/main.js` | Menu, sticky RSVP bar, reveal animation, map consent |
| `assets/fonts/woff2/` | French-subset WOFF2 fonts (EB Garamond, Work Sans, Bodoni ampersand) |
| `assets/img/` | Photos: Talcy castle (Angelo Brathot, CC BY-NC-SA 2.0), couple (Unsplash), Loire valley (Angelo Brathot, public domain) |
| `assets/clementine-louis-2027.ics` | Calendar file for the wedding day |
| `assets/fonts/ttf/` | Font masters (not served) |
| `assets/fonts/licenses/` | The three SIL Open Font License files |
| `favicon.svg` | Monogram icon |
| `design/` | Brief, spec, copy, moodboards |
| `research/` | Research reports behind the design |
| `reviews/` | Independent model reviews, step by step |
| `tools/qa/` | Screenshot + axe tool, French typography checker, font subsetting |

## What to replace before the wedding

Every placeholder is marked `TODO(couple)` in the source. The page never shows "TODO": a missing block is simply omitted.

- **RSVP**: create the Google Form, publish it, then put its link in `index.html` (search `TODO(couple)` near `rsvp-soon`). Replace the "Le formulaire de réponse ouvrira bientôt." line with the button.
- **Times and places** of the day (Le jour J), the ceremony time is a 15:00 placeholder.
- **Notre histoire**: the two paragraphs and the pull quote.
- **Infos pratiques**: dress code, lodging, children, gifts.
- **FAQ**: parking, photos, dress code, children.
- **Map pin**: the coordinates come from OpenStreetMap (Mairie de Talcy) and must be checked against the couple's own pin.

## Quality checks

```sh
# Screenshots (390/768/1440), axe-core audit and console log
node tools/qa/shoot.mjs http://127.0.0.1:8117/index.html /tmp/opencode/qa

# French typography (apostrophes, NBSP, guillemets, 1er, hours)
node tools/qa/check-french.mjs index.html

# Regenerate the font subsets after changing the masters
tools/qa/subset-fonts.sh
```

The page currently passes axe-core with zero violations at the three widths and the French checker with zero errors.

## Deploy to S3

The recommended setup in 2026 is a **private bucket behind CloudFront** (the old public "static website hosting" endpoint still works but is no longer the recommended path). Details and sources: `research/03-technical-playbook.md` §5.

1. Create the bucket (e.g. `clementine-louis-talcy`), keep Block Public Access **on**.
2. Create a CloudFront distribution with an **Origin Access Control** pointing at the bucket.
3. Upload the site (index.html, css/, js/, assets/, favicon.svg) to the bucket root, keeping the folder structure.
4. Set `index.html` as the default root object.
5. Content types: `text/html`, `text/css`, `text/javascript`, `image/svg+xml`, `font/woff2`.
6. Cache: short cache for `index.html`, long cache for fonts and assets.
7. Optional custom domain + HTTPS certificate via ACM (us-east-1 for CloudFront).

Approximate cost for a very low-traffic page: a few cents a month on S3, CloudFront free tier, plus the domain name.

Do not create an Event structured data block and keep the `noindex` meta tag: the page must not appear in search engines.

## Licences

The three fonts are under the SIL Open Font License 1.1 (see `assets/fonts/licenses/`). Keep those files with the fonts when deploying. The page itself is private to the couple.
