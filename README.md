# Webcraft

Webcraft is an independent publishing home for practical documentation and learning resources about building, publishing, and maintaining websites. It brings together a detailed security course, a foundations class in development, and an adaptable Astro Starlight starter.

| Explore | Link |
| --- | --- |
| Webcraft | [bakerwebcraft.com](https://bakerwebcraft.com/) |
| Safer Websites for Solo Builders | [Course](https://bakerwebcraft.com/course-overview/) |
| Preparing for Webcraft | [Class plan](https://bakerwebcraft.com/preparing-for-webcraft/) |
| Starlight starter preview | [GitHub Pages](https://michael-baker-content.github.io/bakerwebcraft/) |
| Starter source | [`starter-template/`](https://github.com/michael-baker-content/bakerwebcraft/tree/main/starter-template) |
| Starlight documentation | [starlight.astro.build](https://starlight.astro.build/) |

## What Webcraft publishes

- **Safer Websites for Solo Builders** is a five-lesson course about making careful, evidence-based changes and releases. Sketchlet is the real project case study; Afi's Workshop Desk is a fictional transfer scenario.
- **Preparing for Webcraft** is a foundations class in development. Its planned lessons introduce websites, project files, local previews, Git, and publishing.
- **The Webcraft Starlight Starter** is a generic starting point with optional examples for accessible MDX interactions, media, images, link validation, and browser checks. It is a community project, not an official Starlight distribution.

The site will grow to include more practical guides and documentation. A tip jar is planned; a support link will be added after a destination is chosen.

## Repository layout

| Path | Purpose |
| --- | --- |
| Repository root | The Webcraft site and its published course, built with Astro and Starlight. |
| `src/content/docs/` | Learner-facing pages published on bakerwebcraft.com. |
| `practical-security-solo-owners/` | Source Markdown for the security course. |
| `starter-template/` | A separate Starlight project with generic docs, optional components, and browser checks. |
| `docs/` | Project plans, character notes, and authoring guidance. |
| `.github/workflows/deploy-starter.yml` | Builds and publishes only `starter-template/` to GitHub Pages. |

## Run the Webcraft site locally

Clone the repository and run these commands from its root:

```sh
git clone https://github.com/michael-baker-content/bakerwebcraft.git
cd bakerwebcraft
npm install
npm run dev
```

Open the local URL printed by Astro. The published documentation lives in `src/content/docs/`; original security-course source notes are in `practical-security-solo-owners/`.

## Run the starter locally

From the repository root, enter the starter project:

```sh
cd starter-template
npm install
npm run dev
```

Begin with `starter-template/src/content/docs/index.mdx`. Starlight's normal Markdown workflow remains the foundation; adopt the optional components only when they help. See [the starter guide](starter-template/README.md) for the feature map and removal paths.

## Checks

For the Webcraft site, run from the repository root:

```sh
npm run build
npx playwright install chromium
npm run test:e2e
```

For the starter, run those commands from `starter-template/`.

Automated checks catch some regressions; they do not certify accessibility or replace manual review of keyboard use, contrast, responsive behavior, captions, transcripts, and alternative text. See [CONTRIBUTING.md](CONTRIBUTING.md) for the workflows.

## Publishing

- The Webcraft site publishes to [bakerwebcraft.com](https://bakerwebcraft.com/) on Netlify.
- The starter preview publishes to [GitHub Pages](https://michael-baker-content.github.io/bakerwebcraft/) through [`.github/workflows/deploy-starter.yml`](.github/workflows/deploy-starter.yml). That workflow builds only `starter-template/`.

Webcraft and the starter are independently maintained community resources. Webcraft does not represent Starlight or promise inclusion in any organization's resource listings.

## Licensing

Software code is covered by the [MIT License](LICENSE). Original documentation and course prose are covered by [CC BY 4.0](CONTENT_LICENSE.md). Images and other media, including Sketchlet screenshots, are excluded unless an individual file says otherwise; check asset rights before reuse.

See the [Starlight Starter roadmap](docs/advanced-starlight-starter-plan.md) for its audience, planned improvements, and release criteria.
