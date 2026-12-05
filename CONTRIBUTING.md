# Contributing

Thanks for helping improve this Starlight starter and its course example. Before proposing a change, identify which project area it affects: `starter-template/` is the generic starter; the repository root is the Practical Security course.

For a larger feature or a new dependency, open an issue first so the scope and audience are clear. Small documentation corrections can go directly into a pull request. Include the affected page or component and a short description of the reader problem your change addresses.

## Starter workflow

Run commands from `starter-template/`:

```sh
npm install
npm run build
npx playwright install chromium
npm run test:e2e
```

The Pages workflow deploys only the starter when changes under `starter-template/` reach `main`. Keep its `package-lock.json` committed so CI uses the reviewed dependency tree.

## Course workflow

Run commands from the repository root:

```sh
npm install
npm run build
npx playwright install chromium
npm run test:e2e
```

The course build also checks that published lesson and capstone metadata match the source notes. When changing course lessons, update the published MDX and source files intentionally; the source check does not compare their prose.

To refresh the course's public Sketchlet captures, run `node scripts/capture-sketchlet-screenshots.mjs` from the repository root. The script uses an unauthenticated browser context and writes to `public/images/sketchlet/`; review the resulting image changes before including them.

## Pull request checklist

- State whether the change affects the starter, the course, or both.
- Explain the reader need and the behavior that changed.
- Update the relevant README or lesson when setup or usage changes.
- Run the build and relevant browser checks for the project area you changed.
- For media updates, review captions and transcripts manually; automated checks cannot assess their accuracy.
- Keep generated build output, dependency directories, and test reports out of the change.
