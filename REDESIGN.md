# Editorial photography website

The active bilingual portfolio for **Jean-Baptiste Edde / jbedde** is published at https://jbedde.com/ from the main branch.

- Main navigation: Home, Stories, Photographs, About, Contact. The former gallery URL redirects to Photographs.
- English and German are present on every current editorial page. The language switch remembers the preference and passes it through internal navigation.
- Only photographs used by the current editorial portfolio are stored in the working tree, under `assets/editorial/images/`. Publish web-optimised, watermarked exports, keep filenames descriptive, and remove photographs no longer referenced by any current page.
- Older written articles and tour information are retained; retired photographs are no longer part of the working tree. Previous versions remain recoverable in Git history.
- Contact is currently through @jbedde on Instagram.

## Add a new story

Copy one of the existing essay HTML pages, change the English text and the corresponding `data-de` German text, and update the `data-title-de` and `data-description-de` values on the HTML element. Add photographs to the story, including meaningful English/German alt text and captions. Add a corresponding story card on `stories.html`. Select featured stories intentionally rather than randomly.
