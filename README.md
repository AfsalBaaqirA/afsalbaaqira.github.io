# Afsal Baaqir A — Portfolio

A lightweight static portfolio built with HTML, CSS, and vanilla JavaScript.

## Run locally

Open `index.html` in a browser, or start a local server:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000/about/`.

## Routes

- `/about/`
- `/projects/`
- `/research/`
- `/toolkit/`

The root URL (`/`) serves the same content as `/about/`.

## Structure

- `about/index.html`, `projects/index.html`, `research/index.html`, `toolkit/index.html` — route pages
- `styles.css` — responsive brown/cream visual design, sticky artwork, and fluid category animations
- `app.js` — shared year and page-transition behaviour
- `llms.txt` — concise profile and project information for AI agents

On desktop, the layout is split 70/30: the browser's page-wide scrollbar moves the text while the right-side visual stays sticky and animates into each category. The visual is hidden on tablet and mobile widths (900px and below) so the content gets the full width. The compact footer stays within the scrolling text column.
