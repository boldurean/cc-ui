// Writes the reference indexes of the cc-ui agent skill in skills/cc-ui/references from the docs
// and the registry. The registry build runs it, so CI fails when the committed indexes are stale.
import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import {
  componentsIndex,
  exportsOf,
  foundationsIndex,
  frontmatter,
  installItem,
} from './skill-index.js';

const root = new URL('../', import.meta.url);
const read = (path) => readFile(new URL(path, root), 'utf8');
const site = JSON.parse(await read('registry/site.json'));
const meta = JSON.parse(await read('content/docs/meta.json'));

// meta.json lists the setup pages, then the Foundations, then "..." for every component page. The
// charts are listed by name, to keep them in one group. They are components all the same.
const separators = meta.pages.filter((page) => page.startsWith('---'));
const between = (start, end) =>
  meta.pages.slice(meta.pages.indexOf(start) + 1, end ? meta.pages.indexOf(end) : undefined);
const foundationSlugs = between(separators.at(0), separators.at(1));
const charts = new Set(between(separators.at(2)));
const listed = new Set(meta.pages.filter((page) => !charts.has(page)));

const slugs = (await readdir(new URL('content/docs/', root)))
  .filter((file) => file.endsWith('.mdx'))
  .map((file) => file.slice(0, -'.mdx'.length));

const page = async (slug) => ({ slug, mdx: await read(`content/docs/${slug}.mdx`) });

// The component file an item installs, as an import path and the names it exports.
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

const foundationPages = await Promise.all(
  foundationSlugs.map(async (slug) => ({ ...frontmatter((await page(slug)).mdx), slug }))
);

const out = new URL('skills/cc-ui/references/', root);
await mkdir(out, { recursive: true });
await writeFile(
  new URL('components.md', out),
  componentsIndex(componentPages.toSorted(byTitle), site.url)
);
await writeFile(new URL('foundations.md', out), foundationsIndex(foundationPages, site.url));
process.stdout.write(
  `skills/cc-ui: ${componentPages.length} components, ${foundationPages.length} foundations\n`
);
