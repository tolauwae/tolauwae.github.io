# Latest papers

The homepage loads the two most recent dated entries from Tom Lauwaerts's Google Scholar profile in Scholar's publication-date order. Each entry links to its Scholar citation page; the “View all” link opens the profile. Scholar's ordering and publication types are preserved, including preprints and editorials.

The site is rebuilt monthly by the existing GitHub Pages workflow, and can also be rebuilt manually. If Scholar cannot be reached or its page cannot be parsed during a build, the loader logs a warning and uses the saved entries in `papers.data.ts`. Update that fallback when appropriate; it may become stale during an extended outage.
