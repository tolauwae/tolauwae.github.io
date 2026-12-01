# Adding papers

Add or update entries in `data/personal.bib`. The site parses the bibliography during the build and generates the papers archive and a static detail page for each entry. No Google Scholar request is needed. The homepage shows the two latest entries by year and month; entries with no month sort after dated entries in the same year.

Each entry needs a unique BibTeX key and title. Keys determine page URLs, so changing a key changes its URL. The parser supports BibTeX names, braces, LaTeX text, and standard month abbreviations. Add a DOI, URL, or Handle (`eprinttype = {hdl}` and `eprint`) for a publication link. Set `entrysubtype` to `demo` or `workshop` to label an entry as a demo or workshop paper; otherwise its BibTeX entry type determines the label. Optional fields such as abstract, venue, publisher, and keywords appear when present. Rebuild and deploy the site to publish changes.

When adding or removing entries while the development server is running, restart it to regenerate the routes.
