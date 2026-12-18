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

## Deploy

The site is hosted on **GitHub Pages**, at `https://clemetlouis.fr` (custom domain), from the public repo [clementduveau/clemetlouis](https://github.com/clementduveau/clemetlouis).

- **How it deploys:** the workflow `.github/workflows/pages.yml` runs on every push to `main`. It stages only the served files (no `.env`, no sources, no font masters) and publishes them to Pages. Re-deploy with a push, or run `gh workflow run pages.yml`.
- **DNS (zone `clemetlouis.fr` at Scaleway Domains & DNS):** four `A` records at the apex point to GitHub Pages (`185.199.108.153`, `.109.153`, `.110.153`, `.111.153`), and `www` is a `CNAME` to `clementduveau.github.io`. `www.clemetlouis.fr` redirects to `clemetlouis.fr` (GitHub handles the redirect).
- **HTTPS:** GitHub issues a Let's Encrypt certificate for the custom domain, then "Enforce HTTPS" can be enabled in the repo's Pages settings. Until then the domain is served over HTTP.
- **Previous deployment:** the same files are also in Scaleway Object Storage, bucket `clemetlouis.fr` (`http://clemetlouis.fr.s3-website.fr-par.scw.cloud/`), redeployable with `tools/deploy.sh` (reads `.env`). The domain no longer points there.

Do not add Event structured data and keep the `noindex` meta tag: the page must not appear in search engines.

## Licences

The three fonts are under the SIL Open Font License 1.1 (see `assets/fonts/licenses/`). Keep those files with the fonts when deploying. The page itself is private to the couple.
