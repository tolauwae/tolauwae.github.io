# Adding presentations

Create one Markdown file per talk in `presentations/`. The filename becomes its URL. Store a screenshot of the title slide in `public/` and refer to it with a root-relative path. The Markdown body is the abstract.

```md
---
layout: presentation
title: Example talk
date: 2025-05-20
venue: Example conference
venueUrl: https://example.com/conference
city: Brussels
description: A short introduction for the homepage.
slides: https://example.com/slides/
image: /presentations/example-talk.png
imageBorder: true
paper: https://example.com/paper
proceedings: https://example.com/proceedings
proceedingsTitle: Conference proceedings
---

The talk's abstract goes here.
```

The title, date, venue (conference name), and slides URL are required. The venue URL, city, image, description, and publication fields are optional. Set `imageBorder: true` for screenshots with a white background to add a subtle outline. The venue URL links the conference name on the homepage. Paper links are labeled “Publisher website”; omit the proceedings title to use the default link text. The homepage highlights the two most recent talks and shows their descriptions when provided; the archive displays all talks by date.
