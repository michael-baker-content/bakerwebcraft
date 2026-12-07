import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightLinksValidator from 'starlight-links-validator';

export default defineConfig({
  site: process.env.SITE || 'https://example.com',
  base: process.env.BASE_PATH || '/',
  vite: {
    // Keep Vite's env transform scoped to this nested starter instead of discovering
    // the live course's tsconfig above this project directory in CI.
    tsconfig: fileURLToPath(new URL('./tsconfig.json', import.meta.url)),
  },
  integrations: [
    starlight({
      title: 'Documentation Starter',
      disable404Route: true,
      description: 'A starter for clear, accessible project documentation.',
      customCss: ['./src/styles/custom.css'],
      components: {
        Header: './src/components/StarterHeader.astro',
        Search: './src/components/AccessibleSearch.astro',
      },
      // Relative links stay portable between the local root and GitHub Pages' repository base.
      plugins: [starlightLinksValidator({ errorOnRelativeLinks: false })],
      sidebar: [
        { label: 'Start here', items: ['index', 'getting-started'] },
        {
          label: 'Themes and plugins',
          items: [
            { label: 'Theme paths', slug: 'extensions/themes' },
            { label: 'Plugin paths', slug: 'extensions/community-plugins' },
          ],
        },
        {
          label: 'Optional extensions',
          items: [
            { label: 'Overview', slug: 'extensions' },
            { label: 'Interactive checks', slug: 'extensions/interactive-checks' },
            { label: 'Accessible media', slug: 'extensions/accessible-media' },
            { label: 'Images and figures', slug: 'extensions/images-and-figures' },
            { label: 'Quality checks', slug: 'extensions/quality-checks' },
          ],
        },
      ],
    }),
  ],
});
