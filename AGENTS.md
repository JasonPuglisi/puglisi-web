# Puglisi Web

Jason Puglisi's personal website: static HTML and SCSS in `source/`, built by gulp into `public/`.

- `npm run build` is the only check. It has to exit non-zero on any error, because CI deploys whatever it produces.
  `npm run dev` serves the site and rebuilds on save.
- **Merging to `main` deploys to GitHub Pages.** There is no staging, so look at the built pages first.
- `public/` mixes build output with source files. The HTML and `assets/stylesheets/` are generated and ignored by git;
  the images, favicon and `.txt` and `.xml` files are edited there directly. A new top-level file in `public/` needs an
  exception in `.gitignore`, or it won't be deployed.
- The words on the site are Jason's. Don't rewrite them as part of another change.
- Actions are pinned to full commit SHAs with a version comment.
- Dependabot's patch and minor updates merge themselves once a month, and security fixes right away. Those merges don't
  deploy: the next one by a person or an agent does. New major versions are taken by hand during maintenance.
