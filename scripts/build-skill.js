import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import {
  componentsIndex,
  exportsOf,
  foundationsIndex,
  frontmatter,
  hooksIndex,
  installItem,
  patternsIndex,
} from './skill-index.js';

const root = new URL('../', import.meta.url);
const read = (path) => readFile(new URL(path, root), 'utf8');
const site = JSON.parse(await read('registry/site.json'));
const meta = JSON.parse(await read('content/docs/meta.json'));

const groupOf = (name) => {
  const after = meta.pages.slice(meta.pages.indexOf(`---${name}---`) + 1);
  const end = after.findIndex((page) => page.startsWith('---'));
  return end < 0 ? after : after.slice(0, end);
};
const foundationSlugs = groupOf('Foundations');
const patternSlugs = groupOf('Patterns');
const hookSlugs = groupOf('Hooks');
const charts = new Set(groupOf('Charts'));
const listed = new Set(meta.pages.filter((page) => !charts.has(page)));

const slugs = (await readdir(new URL('content/docs/', root)))
  .filter((file) => file.endsWith('.mdx'))
  .map((file) => file.slice(0, -'.mdx'.length));

const page = async (slug) => ({ slug, mdx: await read(`content/docs/${slug}.mdx`) });

const component = async (item) => {
  if (!item) return { module: undefined, names: [] };
  const { files = [] } = JSON.parse(await read(`registry/items/${item}.json`));
  const file = files.find(({ type }) => type === 'registry:ui')?.path;
  if (!file) return { module: undefined, names: [] };
  return {
    module: file
      .split('/')
      .at(-1)
      .replace(/\.tsx$/, ''),
    names: exportsOf(await read(file)),
  };
};

const componentPages = await Promise.all(
  slugs
    .filter((slug) => !listed.has(slug))
    .map(async (slug) => {
      const { mdx } = await page(slug);
      const item = installItem(mdx);
      return { ...frontmatter(mdx), slug, item, ...(await component(item)) };
    })
);
const byTitle = (a, b) => a.title.localeCompare(b.title);

const wordsOf = async (slug) => ({ ...frontmatter((await page(slug)).mdx), slug });
const foundationPages = await Promise.all(foundationSlugs.map(wordsOf));
const patternPages = await Promise.all(patternSlugs.map(wordsOf));
const hookPages = await Promise.all(hookSlugs.map(wordsOf));

const out = new URL('skills/cc-ui/references/', root);
await mkdir(out, { recursive: true });
await writeFile(
  new URL('components.md', out),
  componentsIndex(componentPages.toSorted(byTitle), site.url)
);
await writeFile(new URL('foundations.md', out), foundationsIndex(foundationPages, site.url));
await writeFile(new URL('patterns.md', out), patternsIndex(patternPages, site.url));
await writeFile(new URL('hooks.md', out), hooksIndex(hookPages, site.url));
process.stdout.write(
  `skills/cc-ui: ${componentPages.length} components, ${foundationPages.length} foundations, ${patternPages.length} patterns, ${hookPages.length} pages about hooks\n`
);
