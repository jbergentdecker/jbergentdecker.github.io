# Editorial redesign — review draft

A proposed bilingual first edition for **Jean-Baptiste Edde / jbedde**, designed as a combination of an art exhibition and an independent photographic publication.

- Open `index.html` directly in a modern browser, or serve this branch with any static HTTP server. No build step, framework, dependencies, or remote font loads.
- Main navigation: Home, Stories, Photographs, About, Contact. Original gallery, tours, articles and assets are retained at their previous repository paths.
- English and German are present on every new page. The language switch remembers the preference and passes it through internal navigation. Each page has an English source title and a translated runtime title, description, labels, and alt text.
- The selected photographs are web-optimised copies of photographs already in the public gallery. The source photos are unchanged. The titles, short texts, selections, and sequence of the three essays are proposals for Jean-Baptiste to edit and approve.
- Contact is currently through @jbedde on Instagram. An email link should be added once the correct email address is confirmed.
- The previous main branch and custom domain are unchanged; this branch is intended for review, not deployment.

## Add a new story

Copy one of the existing essay HTML pages, change the English text and the corresponding `data-de` German text, and update the `data-title-de` and `data-description-de` values on the HTML element. Add photographs to the story, including meaningful English/German alt text and captions. Add a corresponding story card on `stories.html`. Select featured stories intentionally rather than randomly.

## Before launch

Confirm public name, the final copy and translation, photographic credits and rights, email address, and additional legal/footer information appropriate to the business. Add the latest portfolio images and Quellfassung once Jean-Baptiste approves the public selection. Keep the existing website live until the review draft has been approved.
