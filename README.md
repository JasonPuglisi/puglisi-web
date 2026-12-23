# Puglisi Web

[![Deploy to GitHub Pages](https://github.com/JasonPuglisi/puglisi-web/actions/workflows/deploy-pages.yml/badge.svg?branch=main)](https://github.com/JasonPuglisi/puglisi-web/actions/workflows/deploy-pages.yml)

Jason Puglisi's personal website, at [pugli.si](https://pugli.si).

## Usage

Use [Node.js](https://nodejs.org/en/) 26 with its bundled npm.

```bash
npm ci         # install
npm run dev    # serve locally and reload on changes
npm run build  # build the site into dist/
```

Edit the HTML and CSS in `source/`. Vite copies the static files in `public/` to `dist/`.

Merging to `main` deploys the site to GitHub Pages.
