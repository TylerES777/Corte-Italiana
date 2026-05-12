# La Corte Italiana

Static website for **La Corte Italiana**, an Italian restaurant on the seafront of Fuengirola, Costa del Sol.

🍝 **Live:** _(set after first Vercel deploy)_

## Stack

Pure static HTML, CSS and vanilla JS — no build tooling required on the server. Just open `index.html`, or serve the folder over HTTP.

## Pages

| Page | File |
|---|---|
| Home | `index.html` |
| Carta (menu) | `menu.html` |
| Nuestra Historia | `about.html` |
| Eventos privados | `events.html` |
| Galería | `gallery.html` |
| Reservar | `reservations.html` |
| Contacto | `contact.html` |

## Local development

Serve the folder with any static server. Example using Python:

```bash
python -m http.server 8765
# then open http://localhost:8765/
```

## Editing

Each page is built from a template in `templates/` with `styles.css` inlined for fast first paint and preview reliability. After editing a template or `styles.css`, rebuild with:

```bash
python build.py
```

This regenerates the production `*.html` files in the project root with the latest CSS / JS embedded.

## Deploy to Vercel

The repo is configured as a pure static site via `vercel.json` (clean URLs, sensible cache headers). Connect the GitHub repo to Vercel and deploy — no build command needed; the output directory is the project root.

## Restaurant info

- **Address:** Paseo Marítimo Rey de España, 11 · 29640 Fuengirola, Málaga
- **Hours:** Lunes a domingo · 8:30 – 00:00
- **Avg. ticket:** ≈ 15 €

_Fatto con amore in Costa del Sol._
