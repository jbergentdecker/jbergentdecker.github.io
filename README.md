# jbedde — Jean-Baptiste Edde

The bilingual photography portfolio is published from `main` at https://jbedde.com/.

## Site structure

- `index.html` — Home
- `projects.html` — reportage, documentary work, personal journeys and guiding
- `photographs.html` — curated gallery
- `stories/index.html` — stories overview, with individual photographic essays in the same folder
- `about.html` and `contact.html`
- `assets/editorial/` — shared stylesheet, language switcher, favicon, and published photographs. The film cover in `covers/` is a web export of the original title card, credited in its caption

The site's English and German text live together in the HTML. The language switch remembers the language and passes it through relative navigation. Only include web-exported, watermarked photographs referenced by the live pages; remove files when they are no longer used anywhere on the site. Keep descriptive names, original proportions, bilingual captions and meaningful alternative text.

## Add a story

Copy an existing essay within `stories/`. Update the English text, German `data-de` text, title/description translations, and image captions and alt text. Add its story card to `stories/index.html` and feature it on the homepage only if appropriate.

Historic versions, including retired articles and tours, remain available through Git history. See `LICENSE` for copyright.
