import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightLinksValidator from 'starlight-links-validator';
import starlightVideos from 'starlight-videos';

export default defineConfig({
  site: process.env.URL || 'https://astro-starlight-social-drawing-course.netlify.app',
  integrations: [
    starlight({
      title: 'Webcraft',
      disable404Route: true,
      favicon: '/favicon.svg',
      description:
        "Practical web-building classes, from foundational skills to safer websites and dependable releases.",
      editLink: {
        baseUrl: 'https://github.com/michael-baker-content/starlight-docs/edit/main/',
      },
      social: [
        {
          icon: 'github',
          label: 'GitHub',
          href: 'https://github.com/michael-baker-content/starlight-docs',
        },
      ],
      components: {
        Footer: './src/components/SiteFooter.astro',
        Search: './src/components/AccessibleSearch.astro',
      },
      customCss: ['./src/styles/custom.css'],
      plugins: [starlightVideos(), starlightLinksValidator()],
      sidebar: [
        { label: 'Preparing for Webcraft', items: ['preparing-for-webcraft'] },
        { label: 'Start here', items: ['course-overview', 'prerequisites'] },
        {
          label: 'Workshop lessons',
          items: [
            '01-model-behavior',
            '02-environments-and-access',
            '03-evidence-and-tests',
            '04-interface-and-visual-review',
            '05-release-and-handoff',
          ],
        },
        { label: 'Capstone practice', items: ['course-capstone'] },
      ],
    }),
  ],
});
