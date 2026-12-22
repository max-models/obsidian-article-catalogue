---
title: Building the docs
description: How the Starlight site in docs/ is built and checked.
---

The site in `docs/` uses the shared max-models
[maxpages](https://github.com/max-models/maxpages) setup: Astro with Starlight,
the API reference generated from the docstrings of `obscat`, and a link check.
It is built in CI by `.github/workflows/docs.yml` on every push and pull
request and deployed to GitHub Pages from `main`.

## Requirements

- Node 22 or newer.
- The package installed with the docs extra: `uv sync --extra docs`.
- The npm packages in `docs/`: `npm ci`.

## Commands

Run these from the repository root unless noted:

```bash
uv sync --extra docs            # Python package, griffe and ipykernel
cd docs && npm ci               # Astro, Starlight and maxpages
cd docs && npm run dev          # live preview at http://localhost:4321/obsidian-article-catalogue/
cd docs && npm run build        # check MDX and build dist/
cd docs && npm run preview      # serve the built site
```

The build runs `starlight-check-mdx` before `astro build`, so invalid MDX or a
broken link fails the build. The workflow's smoke paths check that the main
pages and the API reference exist in `dist/`.

## Layout

- `docs/src/content/docs/`: the hand-written pages, one folder per sidebar
  section (`getting-started/`, `usage/`, `development/`).
- `docs/src/content.config.ts`: the maxpages content collections.
- `docs/astro.config.mjs`: the site title, navigation, sidebar and the
  `pythonPackage: 'obscat'` setting that generates the API pages.
- `docs/package.json` and `docs/package-lock.json`: the npm dependencies; the
  theme is the `@max-models/maxpages` github dependency.
- `docs/.gitignore`: ignores the generated `dist/`, `.astro/` and
  `node_modules/`.

When you add a page, add its slug to the sidebar in `docs/astro.config.mjs`
and, if it is a main entry point, to the smoke paths in
`.github/workflows/docs.yml`.
