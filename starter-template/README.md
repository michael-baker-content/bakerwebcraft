# Advanced Starlight Starter

A generic, static-first Starlight project with small, optional examples of accessible MDX interactions, media, and browser checks. It keeps Starlight's familiar docs experience as the default: write Markdown first, then add extensions when they help.

This folder is an experimental, generic starter prototype inside the live course repository. It has its own `package.json` and can be extracted into a standalone repository after review. It contains no course-specific Sketchlet examples, secrets, or application backend. It is a community project, not an official Starlight distribution. The repository's GitHub Pages workflow is kept outside this folder; `SITE` and `BASE_PATH` let the starter work locally or under a repository subpath.

## Start here

Use Node.js 22.23.4 or newer. If you cloned the full repository, run these commands from its root:

```sh
cd starter-template
npm install
npm run dev
```

Open the local URL printed by Astro. Start by editing `src/content/docs/index.mdx`; ordinary Markdown pages do not require any of the custom components.

## What's included

- Starlight's built-in navigation, search, theme preference, Markdown, and MDX support.
- `starlight-links-validator` to flag broken internal links during a build.
- `ScenarioCheck.astro`, an optional radio-button self-check with keyboard support, live feedback, and a no-JavaScript explanation.
- `AccessibleVideo.astro`, an optional lite YouTube embed with a descriptive name, caption-status disclosure, source link, and transcript slot.
- `ScreenshotFigure.astro`, an optional compact image that expands in place and has a caption.
- A small Search component override that preserves Starlight's search dialog while keeping the button's visible label in its accessible name.
- A small Playwright/Axe suite for representative behavior and accessibility checks.

These are examples, not requirements for writing docs. Read [the extension guide](src/content/docs/extensions/index.mdx) for when to use each one and how to remove it. Automated accessibility checks are useful signals, not WCAG certification; review keyboard use, contrast, responsive behavior, captions, and transcripts manually.

## Commands

```sh
npm run dev
npm run build
npx playwright install chromium
npm run test:e2e
```

The production build also runs Starlight Links Validator. Playwright starts the local dev server automatically for the browser suite.

## GitHub Pages preview

The repository workflow publishes this starter to `https://michael-baker-content.github.io/starlight-docs/` when `main` changes under `starter-template/`. It builds only this folder; the advanced course remains on Netlify. In the repository's **Settings → Pages**, choose **GitHub Actions** as the publishing source.

For reproducible CI installs, keep `starter-template/package-lock.json` in version control. `SITE` and `BASE_PATH` are supplied by the workflow for the Pages deployment; local development defaults to the site root. Set those values to match your own host and URL if you extract the starter.

## Adapt or remove extensions

The [extension guide](src/content/docs/extensions/index.mdx) maps each feature to its files and describes its removal path. Keep only the dependencies and examples your docs need. This prototype intentionally does not configure a host, custom domain, analytics, or server runtime.

## License

The starter's software code is covered by the repository's [MIT License](../LICENSE). Its original written documentation is covered by [CC BY 4.0](../CONTENT_LICENSE.md). If you extract this folder into another repository, include those license files and preserve the distinction between code, prose, and excluded media.
