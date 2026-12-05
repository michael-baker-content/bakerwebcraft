import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));

const lessons = [
  { slug: '01-model-behavior', source: '01-model-behavior.md' },
  { slug: '02-environments-and-access', source: '02-environments-and-access.md' },
  { slug: '03-evidence-and-tests', source: '03-evidence-and-tests.md' },
  { slug: '04-interface-and-visual-review', source: '04-interface-and-visual-review.md' },
  { slug: '05-release-and-handoff', source: '05-release-and-handoff.md' },
  { slug: 'course-capstone', source: 'capstone.md' },
];

function read(relativePath) {
  return readFileSync(path.join(root, relativePath), 'utf8');
}

function getFrontmatter(content, filePath) {
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
  assert.ok(match, `Missing frontmatter in ${filePath}`);

  return Object.fromEntries(
    match[1]
      .split(/\r?\n/)
      .flatMap((line) => {
        const field = line.match(/^(title|description):\s*(.*)$/);
        if (!field) return [];
        const value = field[2].trim();
        return [[field[1], value.replace(/^(['"])(.*)\1$/, '$2')]];
      }),
  );
}

const navigationFiles = [
  'src/content/docs/course-overview.mdx',
  'src/content/docs/index.mdx',
  'practical-security-solo-owners/index.md',
];

for (const { slug, source } of lessons) {
  const sourcePath = `practical-security-solo-owners/${source}`;
  const publishedPath = `src/content/docs/${slug}.mdx`;
  const sourceMeta = getFrontmatter(read(sourcePath), sourcePath);
  const publishedMeta = getFrontmatter(read(publishedPath), publishedPath);

  for (const field of ['title', 'description']) {
    assert.equal(
      publishedMeta[field],
      sourceMeta[field],
      `${field} differs between ${sourcePath} and ${publishedPath}`,
    );
  }

  const linkFiles = slug === 'course-capstone' ? [navigationFiles[0], navigationFiles[2]] : navigationFiles;
  for (const navigationPath of linkFiles) {
    assert.ok(
      read(navigationPath).includes(`/${slug}/`),
      `Missing /${slug}/ navigation link in ${navigationPath}`,
    );
  }
}

console.log('Course source metadata and navigation are in sync.');
