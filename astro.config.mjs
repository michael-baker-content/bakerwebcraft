import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightLinksValidator from 'starlight-links-validator';
import starlightVideos from 'starlight-videos';

export default defineConfig({
  site: process.env.URL,
  integrations: [
    starlight({
      title: 'Practical Security for Solo Website Owners',
      favicon: '/favicon.svg',
      description:
        'A practical five-part course on safer releases, useful tests, and security-minded interface design.',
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
      customCss: ['./src/styles/custom.css'],
      plugins: [starlightVideos(), starlightLinksValidator()],
      sidebar: [
        { label: 'Start here', items: ['course-overview'] },
        {
          label: 'The course',
          items: [
            '01-model-behavior',
            '02-environments-and-access',
            '03-evidence-and-tests',
            '04-interface-and-visual-review',
            '05-release-and-handoff',
          ],
        },
      ],
    }),
  ],
});
