# Webcraft Starlight Starter

A generic, static-first Astro Starlight project for documentation sites. Keep Starlight's familiar experience as the default: write Markdown first, then add accessible interactions, media, figures, or checks when they serve a reader need.

This community starter is maintained as part of [Webcraft](https://bakerwebcraft.com/) and has a [live GitHub Pages preview](https://michael-baker-content.github.io/bakerwebcraft/). It is a usable, evolving project, not an official Starlight distribution. It contains generic sample docs and no course-specific Sketchlet examples, secrets, or application backend. The root repository hosts the workflow that publishes this folder; `SITE` and `BASE_PATH` keep the project usable locally and under a repository subpath.

## Start here

Use Node.js 22.23.4 or newer. If you cloned the full repository, run these commands from its root:

```sh
cd starter-template
npm install
npm run dev
```

Open the local URL printed by Astro. Start by editing `src/content/docs/index.mdx`; ordinary Markdown pages do not require any custom components.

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

The repository workflow publishes this starter to `https://michael-baker-content.github.io/bakerwebcraft/` when `main` changes under `starter-template/`. It builds only this folder; the Webcraft course and documentation site publish separately to bakerwebcraft.com. In the repository's **Settings → Pages**, choose **GitHub Actions** as the publishing source.

For reproducible CI installs, keep `starter-template/package-lock.json` in version control. `SITE` and `BASE_PATH` are supplied by the workflow for the Pages deployment; local development defaults to the site root. Set those values to match your own host and URL if you adapt or extract the starter.

## Adapt or remove extensions

The [extension guide](src/content/docs/extensions/index.mdx) maps each feature to its files and describes its removal path. Keep only the dependencies and examples your docs need. This starter does not require a particular host, custom domain, analytics service, or server runtime.

## License

The starter's software code is covered by the repository's [MIT License](../LICENSE). Its original written documentation is covered by [CC BY 4.0](../CONTENT_LICENSE.md). If you reuse or adapt the material, include those license files and preserve the distinction between code, prose, and excluded media.
