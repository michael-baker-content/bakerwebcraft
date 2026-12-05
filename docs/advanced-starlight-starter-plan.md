# Advanced Starlight Starter: 1.0 direction

**Status:** working prototype deployed from `starter-template/` to GitHub Pages. It remains nested in the course repository and is not yet a standalone 1.0 release. This file records the direction and readiness criteria.

## Positioning

**Start with the Starlight docs experience you know. Add accessible interactions, rich media, reusable MDX components, and checks for links and accessibility when your project needs them.**

The goal is a community-built, copyable starter for people who want to move beyond a basic Starlight site without replacing Starlight's familiar authoring and navigation model. It should make the core easy to recognize and each extension easy to understand, keep, or remove.

## Keep the demo and starter distinct

- **This repository stays the live demonstration.** It uses the Practical Security course and Sketchlet as a real, advanced example.
- **The future starter should be a separate, generic project.** Use placeholder documentation and small, standalone examples rather than Sketchlet or Workshop Desk content.
- **The demo explains why a feature is useful; the starter shows how to reuse it.** Link between them without making either one depend on the other.

This separation gives users a clean starting point while keeping the detailed course, screenshots, and product history intact as a working reference.

For the prototype phase, the course stays on Netlify and a dedicated GitHub Actions workflow publishes only `starter-template/` to this repository's GitHub Pages site. The workflow lives in the repository root, outside the starter, so the template remains portable and can later be extracted without carrying this deployment configuration.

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

1. A generic landing page and a few short Markdown guides. **Prototyped** in `starter-template/src/content/docs/`.
2. One page that demonstrates built-in Starlight features before adding custom components. **Prototyped** in the landing and getting-started pages.
3. An "extensions" section with the optional MDX examples and their source files. **Prototyped** in `starter-template/src/content/docs/extensions/` and `starter-template/src/components/`.
4. A short setup guide explaining the baseline and the added libraries. **Prototyped** in `starter-template/README.md` and the getting-started page.
5. A quality guide with link validation, browser checks, accessibility limits, and instructions for removing each optional layer. **Prototyped** in the quality-checks page and browser suite.

This is a reviewable scaffold, not yet a released or extracted template. Its next step is to install and build it from inside `starter-template/`, run its browser checks, and refine any version or content issues before extracting it into a standalone repository.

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
