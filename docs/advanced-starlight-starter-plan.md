# Webcraft Starlight Starter: development roadmap

**Status:** usable, evolving starter with a public GitHub Pages preview. It is maintained in `starter-template/` within the Webcraft repository. This roadmap records the audience, quality bar, and work needed for a durable community resource; the project is independent and is not an official Starlight distribution.

## Positioning

**Start with the Starlight docs experience you know. Add accessible interactions, rich media, reusable MDX components, and checks for links and accessibility when your project needs them.**

The goal is a community-built, copyable starter for people who want to move beyond a basic Starlight site without replacing Starlight's familiar authoring and navigation model. It should make the core easy to recognize and each extension easy to understand, keep, or remove.

## Keep the demo and starter distinct

- **This repository stays the live demonstration.** It uses the Practical Security course and Sketchlet as a real, advanced example.
- **The future starter should be a separate, generic project.** Use placeholder documentation and small, standalone examples rather than Sketchlet or Workshop Desk content.
- **The demo explains why a feature is useful; the starter shows how to reuse it.** Link between them without making either one depend on the other.

This separation gives users a clean starting point while keeping the detailed course, screenshots, and product history intact as a working reference.

While the starter remains in this repository, the Webcraft site publishes on Netlify and a dedicated GitHub Actions workflow publishes only `starter-template/` to GitHub Pages. The workflow stays outside the starter so the folder remains portable and can be extracted later without carrying this repository's deployment configuration.

## Feature layers

### Starlight foundation

Keep Starlight's normal project structure, sidebar, search, theme preference, Markdown authoring, and built-in components recognizable. A new user should be able to add a Markdown page before learning any custom component APIs.

### Reusable authoring examples

Use generic pages to demonstrate the features that make this project distinctive:

- Small, accessible MDX self-checks with explanatory feedback.
- Accessible video embeds that label third-party media, state caption status, link to the source, and allow an adjacent transcript.
- Compact screenshots that expand in place, with useful alternative text and captions.
- Reusable diagrams and figures for process, state, environment, and evidence concepts.
- A small footer or component override only where it demonstrates an extension point clearly.

Each example should include a short “when to use it,” “how it works,” and “remove it” note. Optional components should not become a requirement for writing ordinary docs.

### Content and accessibility checks

Show a simple quality workflow that a small documentation project can adopt:

- Validate internal links during the production build.
- Use Playwright for a few representative browser behaviors.
- Use Axe checks as a useful automated signal, alongside manual keyboard, responsive, and media review.
- Keep examples explicit about what each check does and does not prove.

The starter should build without credentials, accounts, a database, or a particular hosting provider. Keep integration and deployment choices separate from the reusable documentation patterns.

## Suggested starter contents

1. A generic landing page and a few short Markdown guides. **Included** in `starter-template/src/content/docs/`.
2. One page that demonstrates built-in Starlight features before adding custom components. **Included** in the landing and getting-started pages.
3. An "extensions" section with optional MDX examples and their source files. **Included** in `starter-template/src/content/docs/extensions/` and `starter-template/src/components/`.
4. A short setup guide explaining the baseline and added libraries. **Included** in `starter-template/README.md` and the getting-started page.
5. A quality guide with link validation, browser checks, accessibility limits, and instructions for removing each optional layer. **Included** in the quality-checks page and browser suite.

The preview is usable, while a standalone 1.0 release remains a future milestone. Continue refining the starter's documentation, compatibility notes, and maintenance expectations before deciding whether to extract it into its own repository.

## Discovery and submission

Starlight's [Getting Started guide](https://starlight.astro.build/getting-started/) presents the standard project template and points users to community plugins and themes for extensions. The [Community Content page](https://starlight.astro.build/resources/community-content/) accepts pull requests linking to recipes and guides; that looks like the best initial home for a starter walkthrough. The live course can be proposed separately for the [Starlight site showcase](https://starlight.astro.build/resources/showcase/).

These are submission targets, not an assumption of acceptance. The initial proposal should describe this as a community starter and tutorial, not as a new core feature or official Starlight distribution.

## 1.0 readiness checklist

- A fresh user sees generic content and can start writing without first understanding the extensions.
- Each optional feature has an isolated example and a clear removal path.
- Accessibility is built into examples and explained in plain language; automated checks are not presented as certification.
- The starter builds without secrets, private services, or application-specific accounts.
- The README distinguishes the Starlight foundation from project-specific additions.
- The live demo and starter link to each other but can be cloned, built, and maintained independently.
