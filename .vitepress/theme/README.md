# Theme layouts

Set `layout` in a page’s frontmatter to select its theme layout:

- `article` for an essay, including its essay recommendations banner. Essay listings are loaded from `essays/*.md`.
- `presentation` for an individual presentation.
- `essays-overview` for the essay listing.
- `presentations-overview` for the presentation listing.
- `paper` for a bibliography-backed paper detail page.
- `papers-overview` for the paper listing.

The home page uses `home: true`. Pages without one of these values use the general page layout. The legacy `article: true` flag also selects the article layout.

Set `title` in frontmatter when using a theme header; avoid adding a duplicate top-level Markdown heading. If no frontmatter title is supplied, the theme uses VitePress’s resolved page title.
