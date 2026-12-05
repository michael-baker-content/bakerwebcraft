# Advanced Starlight Starter

An experimental Astro Starlight starter for documentation sites that need more than Markdown, with a practical course site showing the patterns in context.

| Explore | Link |
| --- | --- |
| Starter preview | [michael-baker-content.github.io/starlight-docs](https://michael-baker-content.github.io/starlight-docs/) |
| Live course example | [Practical Security for Solo Website Owners](https://astro-starlight-social-drawing-course.netlify.app/) |
| Starter setup | [starter-template/README.md](starter-template/README.md) |
| Starlight documentation | [starlight.astro.build](https://starlight.astro.build/) |

> **Status:** The starter is a working prototype, currently kept in `starter-template/` in this repository. It is not yet a standalone release or an official Starlight project. The course remains a separate, real-world demonstration deployed on Netlify.

## Try the starter

Clone the repository, then enter the starter folder:

```sh
git clone https://github.com/michael-baker-content/starlight-docs.git
cd starlight-docs/starter-template
npm install
npm run dev
```

Open the local URL printed by Astro. Begin with `starter-template/src/content/docs/index.mdx`; the optional components can be adopted or removed independently. See the [starter guide](starter-template/README.md) for the feature map, checks, and GitHub Pages deployment details.

## What it demonstrates

- Starlight's familiar navigation, search, theme preference, Markdown, and MDX authoring.
- Accessible, keyboard-operable self-checks with explanatory feedback.
- Lazy YouTube embeds with caption status, a source link, and an optional transcript.
- Compact, expandable screenshots with captions and alternative text.
- Internal-link validation, plus Playwright and Axe checks for selected browser behaviors.

These are optional patterns around a normal Starlight site. The starter does not require an application backend or a particular hosting provider.

## Choose a project area

| Area | Purpose | Commands run from |
| --- | --- | --- |
| `starter-template/` | Generic starter prototype and GitHub Pages preview. | `starter-template/` |
| Repository root | Practical security course and its Netlify live demo. | Repository root |

The root course offers a more detailed example of the same ideas, including Sketchlet screenshots, stories, assessments, and accessible media. The [course content](src/content/docs/) is published from MDX; original course notes are in `practical-security-solo-owners/`.

To preview the course locally, run from the repository root:

```sh
npm install
npm run dev
```

## Check your changes

For starter changes, run from `starter-template/`:

```sh
npm run build
npx playwright install chromium
npm run test:e2e
```

For course changes, run from the repository root:

```sh
npm install
npm run build
npx playwright install chromium
npm run test:e2e
```

Automated accessibility checks catch some regressions; they do not certify WCAG conformance or verify that captions, transcripts, and alternative text are useful. See [CONTRIBUTING.md](CONTRIBUTING.md) for the two project workflows.

## Hosting

- The root course deploys to [Netlify](https://astro-starlight-social-drawing-course.netlify.app/).
- The starter deploys to [GitHub Pages](https://michael-baker-content.github.io/starlight-docs/) through [`.github/workflows/deploy-starter.yml`](.github/workflows/deploy-starter.yml). That workflow builds only `starter-template/`.

## License

Software code is covered by the [MIT License](LICENSE). Original written documentation and course content are covered by [CC BY 4.0](CONTENT_LICENSE.md). Images and other media, including Sketchlet screenshots, are excluded unless an individual file says otherwise; check asset rights before reuse.

## Project direction

See the [Advanced Starlight Starter plan](docs/advanced-starlight-starter-plan.md) for the intended audience, feature layers, and readiness criteria.
