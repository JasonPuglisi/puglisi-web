# Puglisi Web

Jason Puglisi's personal website: static HTML and CSS in `source/`, built by Vite into `dist/`.

- `npm run build` is the only check. It has to exit non-zero on any error, because CI deploys whatever it produces.
  `npm run dev` serves the site and rebuilds on save.
- **Merging to `main` deploys to GitHub Pages.** There is no staging, so look at the built pages first.
- Vite copies `public/` unchanged into `dist/`. Keep the original photos there alongside their WebP previews.
  The two HTML entry points share a stylesheet. New HTML uses a hashed URL and older HTML can still load
  `/assets/stylesheets/default.css`.
- The words on the site are Jason's. Don't rewrite them as part of another change.
- Actions are pinned to full commit SHAs with a version comment.
- Dependabot's patch and minor updates merge themselves once a month, and security fixes right away. Those merges don't
  deploy: the next one by a person or an agent does. New major versions are taken by hand during maintenance.
