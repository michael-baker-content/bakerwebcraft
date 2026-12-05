# Practical Security for Solo Website Owners

A five-part Astro Starlight course for developers building and maintaining small websites.

Repository: https://github.com/michael-baker-content/starlight-docs

## Requirements

Use Node.js 22.23.4 or newer, then install the project dependencies:

```sh
npm install
```

## Local development

```sh
npm run dev
```

## Production build

```sh
npm run build
```

The production build validates internal Markdown and MDX links with Starlight Links Validator.

## Course content

The published pages live in `src/content/docs/`. The original course source files are kept in `practical-security-solo-owners/`; site-ready copies live under `src/content/docs/`. Update the published copies when changing course content.

Starlight Videos is configured for YouTube course videos. Add a `video` frontmatter block to a lesson once its video URL is available.

The GitHub edit links in Starlight currently target the `main` branch.

## Deploy to Netlify

The `netlify.toml` file configures Netlify to run `npm run build` and publish the generated `dist/` directory. Netlify can deploy this static Astro site without an adapter.

In Netlify, import the GitHub repository `michael-baker-content/starlight-docs` and deploy the `main` branch. Netlify will build and publish new commits automatically. Netlify's `URL` build environment variable supplies the deployed site URL to Astro.
