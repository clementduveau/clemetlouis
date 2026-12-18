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

## Deploy (Scaleway Object Storage)

The site is live on Scaleway Object Storage, bucket `clemetlouis.fr`, region `fr-par`, and served on the domain `clemetlouis.fr`.

- **Redeploy:** `tools/deploy.sh` (reads `.env`, stages only the served files, syncs them with the AWS CLI against the Scaleway S3 endpoint).
- **Website endpoint:** `http://clemetlouis.fr.s3-website.fr-par.scw.cloud/`
- **Domain:** the DNS zone `clemetlouis.fr` (Scaleway Domains & DNS) has an `ALIAS` record at the apex and a `CNAME` for `www`, both pointing to the bucket website endpoint. The `www.clemetlouis.fr` bucket holds a one-line redirect to the apex, because Scaleway does not support `RedirectAllRequestsTo`.
- **Public access:** each bucket has a policy allowing `s3:GetObject` to everyone (`scw object bucket-policy`). Bucket website configuration: `index.html` as index, `error.html` as error document.
- **HTTPS:** not available on a bucket website endpoint for a custom domain (the endpoint certificate only covers `*.s3-website.fr-par.scw.cloud`). HTTPS on `clemetlouis.fr` requires a Scaleway Edge Services pipeline, which is a paid subscription (or another CDN/proxy).
- **Credentials:** in `.env` (gitignored): `SCW_ACCESS_KEY`, `SCW_SECRET_KEY`, `SCW_DEFAULT_ORGANIZATION_ID`, `SCW_DEFAULT_PROJECT_ID`.

Do not add Event structured data and keep the `noindex` meta tag: the page must not appear in search engines.

## Licences

The three fonts are under the SIL Open Font License 1.1 (see `assets/fonts/licenses/`). Keep those files with the fonts when deploying. The page itself is private to the couple.
