# Contributing to Webcraft

Thanks for helping improve Webcraft's courses, guides, and Starlight starter. Before proposing a change, identify the affected area: the repository root publishes the Webcraft site, while `starter-template/` is a separate generic Starlight project with its own dependencies and workflow.

For a larger feature or a new dependency, open an issue first so the reader need and scope are clear. Small documentation corrections can go directly into a pull request. Include the affected page or component and a short description of the problem your change addresses.

## Webcraft site workflow

Run commands from the repository root:

```sh
npm install
npm run build
npx playwright install chromium
npm run test:e2e
```

The build checks that published lesson and capstone metadata match the course source notes. When changing course lessons, update the published MDX and source files intentionally; the sync check compares metadata, not their prose.

To refresh the course's public Sketchlet captures, run `node scripts/capture-sketchlet-screenshots.mjs` from the repository root. The script uses an unauthenticated browser context and writes to `public/images/sketchlet/`; review the resulting image changes before including them.

## Starter workflow

Run commands from `starter-template/`:

```sh
npm install
npm run build
npx playwright install chromium
npm run test:e2e
```

The GitHub Pages workflow publishes only this folder when changes under `starter-template/` reach `main`. Keep its `package-lock.json` committed so CI uses the reviewed dependency tree.

## Pull request checklist

- State whether the change affects the Webcraft site, the starter, or both.
- Explain the reader need and the behavior or content that changed.
- Update the relevant README or guide when setup or usage changes.
- Run the build and relevant browser checks for the project area you changed.
- For media updates, review captions and transcripts manually; automated checks cannot assess their accuracy.
- Keep generated build output, dependency directories, and test reports out of the change.
