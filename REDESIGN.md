# Editorial photography website

The active bilingual portfolio for **Jean-Baptiste Edde / jbedde** is published at https://jbedde.com/ from the main branch.

- Main navigation: Home, Stories, Photographs, About, Contact. Former gallery, About, articles and tour URLs redirect to their nearest current sections.
- English and German are present on every current editorial page. The language switch remembers the preference and passes it through internal navigation.
- Only photographs used by the current editorial portfolio are stored in the working tree, under `assets/editorial/images/`. Publish web-optimised, watermarked exports, keep filenames descriptive, and remove photographs no longer referenced by any current page.
- Only the current editorial site and minimal compatibility redirects remain on main. Retired galleries, tour pages and written articles, along with their supporting assets, are recoverable in Git history.
- Contact is currently through @jbedde on Instagram.

## Add a new story

Copy one of the existing essay HTML pages, change the English text and the corresponding `data-de` German text, and update the `data-title-de` and `data-description-de` values on the HTML element. Add photographs to the story, including meaningful English/German alt text and captions. Add a corresponding story card on `stories.html`. Select featured stories intentionally rather than randomly.
