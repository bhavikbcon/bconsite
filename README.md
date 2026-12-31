# BCON — Building The Future

Marketing site for BCON (Bharatcon Innovation Pvt. Ltd.), India's first architect-led 3D-printing construction company.

## Structure

- `bcon-site/` — the static site Cloudflare serves (7 pages). Generated: do not edit the `.html` files or `css/style.css` here
- `src/pages/` — page content
- `src/layout.js` — shared header and footer
- `src/style.css`, `tailwind.config.js` — "Minimalist Monochrome" brand styles
- `CONTENT.md` — full content inventory extracted from the original bcon.co.in, including fixes for its broken/placeholder pieces

## Edit the site

Change files in `src/`, then:

```sh
npm install   # first time only
npm run build
```

## Run locally

Any static server works:

```sh
python3 -m http.server 4173 --directory bcon-site
```

Then open http://localhost:4173

## Notes

- The contact form opens the visitor's email app addressed to info@bcon.co.in. Wire it to a backend to deliver messages directly.
