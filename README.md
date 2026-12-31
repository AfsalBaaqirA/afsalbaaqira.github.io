# Afsal Baaqir A — Portfolio

A lightweight static portfolio built with HTML, CSS, and vanilla JavaScript.

## Run locally

Open `index.html` in a browser, or start a local server:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Structure

- `index.html` — portfolio content and tab panels
- `styles.css` — responsive brown/cream visual design and sticky illustration placeholders
- `app.js` — accessible tab navigation and per-category visual changes
- `llms.txt` — concise profile and project information for AI agents

The site has About, Projects, Research, and Toolkit tabs. On desktop, the layout is split 70/30: the browser's page-wide scrollbar moves the text while the right-side visual stays sticky. The visual is hidden on tablet and mobile widths (900px and below) so the content gets the full width. The shared footer appears after the content on every section.
