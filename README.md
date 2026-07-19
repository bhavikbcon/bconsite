# BCON — Building The Future

Marketing site for BCON (Bharatcon Innovation Pvt. Ltd.), India's first architect-led 3D-printing construction company.

## Structure

- `bcon-site/` — the static site (7 pages: Home, About, Our Tech, Projects, Origin Story, FAQs, Contact)
  - `css/style.css` — "Drafting Studio" design system (plaster light theme, Fraunces/Hanken Grotesk/Spline Sans Mono, terracotta accent)
  - `js/hero3d.js` — Three.js hero: a house 3D-printed layer by layer in real time
  - `js/main.js` — shared interactions (nav, reveals, counters, FAQ accordions, tech-page flow line)
- `CONTENT.md` — full content inventory extracted from the original bcon.co.in, including fixes for its broken/placeholder pieces

## Run locally

Any static server works:

```sh
python3 -m http.server 4173 --directory bcon-site
```

Then open http://localhost:4173

## Notes

- Social links are placeholders pending real handles.
- The contact form is front-end only; wire it to a backend (e.g. Formspree) to deliver messages.
