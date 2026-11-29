# By The Season

The website at [bytheseason.com](https://bytheseason.com): seasonal recipes, gardening and travel.

Built with [Astro](https://astro.build) and hosted on GitHub Pages. Every push to `main` deploys the site.

## Write a post
Add a Markdown file to `src/content/posts/`. The file name becomes the address (`winter-citrus-salad.md` → `/blog/winter-citrus-salad/`).

```yaml
---
title: Winter Citrus Salad
description: One or two sentences for Google and social previews.
date: 2026-12-03
season: winter        # winter | spring | summer | fall
pillar: cook          # cook | grow | wander
image: /images/winter-citrus-salad.jpg   # optional, put the file in public/images/
imageAlt: Citrus rounds on a white platter
draft: true           # optional; drafts show only in `npm run dev`
recipe:               # optional; for recipe posts
  servings: 4
  prepMinutes: 20
  cookMinutes: 0
  ingredients: [...]
  steps: [...]
  tags: [salad, citrus]
---
```

A `recipe` block becomes schema.org Recipe data, so Google can show it as a recipe result and recipe apps can import it. The season is added to the recipe's tags.

## Settings
`src/site.ts` holds the social profile links and contact email; empty ones are hidden.

## Commands
- `npm install`
- `npm run dev`: preview at http://localhost:4321
- `npm run build`: build to `dist/`
