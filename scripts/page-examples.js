// Few files instead of hundreds. Behind some networks a browser gets only six files at a time, so a
// page of sixty small files takes seconds, however little they weigh. So all examples of a docs page
// go into one file, and the parts and icons they share into one file each. Which example stands on
// which page is read from the pages themselves.
import { readdirSync, readFileSync } from 'node:fs';

const namesIn = (folder, ending) =>
  readdirSync(folder)
    .filter((file) => file.endsWith(ending))
    .map((file) => file.slice(0, -ending.length));

/** The known examples a page names, each one once, in the order of the page. */
export const examplesIn = (text, examples) => {
  const known = new Set(examples);
  return [...new Set([...text.matchAll(/"([\w-]+)"/g)].map((match) => match.at(1)))].filter(
    (name) => known.has(name)
  );
};

// Some examples stand on two pages. They live with the page they are named after.
const isNamedAfter = (example, page) => example.startsWith(`${page}-`);

/** The page an example lives with, from a map of pages to their examples. */
export const homeOf = (example, pages) => {
  const showing = Object.keys(pages)
    .filter((page) => pages[page].includes(example))
    .toSorted((a, b) => b.length - a.length);

  return showing.find((page) => isNamedAfter(example, page)) ?? showing.at(0);
};

// The guides, then the pages with the scenes of each component.
const pagesIn = (root) => [
  ...namesIn(`${root}/content/docs`, '.mdx'),
  ...namesIn(`${root}/content/docs/scenes`, '.mdx').map((page) => `scenes/${page}`),
];

export const readPageExamples = (root) => {
  const examples = namesIn(`${root}/registry/default/examples`, '.tsx');

  return Object.fromEntries(
    pagesIn(root)
      .map((page) => [
        page,
        examplesIn(readFileSync(`${root}/content/docs/${page}.mdx`, 'utf8'), examples),
      ])
      .filter(([, names]) => names.length > 0)
  );
};

/** Pages to the examples that live with them. Each example stands here once. */
export const homesOf = (pages) =>
  Object.groupBy([...new Set(Object.values(pages).flat())], (name) => homeOf(name, pages));

const listId = 'virtual:page-examples';
const pageId = /^virtual:page-examples\/([\w/-]+)$/;

// Which files a page needs, and how to get each of them.
const listModule = (pages) => {
  const homes = homesOf(pages);
  const neededBy = (names) => [...new Set(names.map((name) => homeOf(name, pages)))];
  const loaders = Object.keys(homes).map(
    (home) => `${JSON.stringify(home)}: () => import('${listId}/${home}')`
  );
  const homeOfEach = Object.entries(homes).flatMap(([home, names]) =>
    names.map((name) => [name, home])
  );
  const needs = Object.entries(pages).map(([page, names]) => [page, neededBy(names)]);
  const counts = Object.entries(pages).map(([page, names]) => [page, names.length]);

  return [
    `export const loaders = { ${loaders.join(', ')} };`,
    `export const homes = ${JSON.stringify(Object.fromEntries(homeOfEach))};`,
    `export const needs = ${JSON.stringify(Object.fromEntries(needs))};`,
    `export const counts = ${JSON.stringify(Object.fromEntries(counts))};`,
  ].join('\n');
};

// The examples of one page: each with its component and its code.
const pageModule = (names) => {
  const file = (name) => `/registry/default/examples/${name}.tsx`;
  const imports = names.flatMap((name, index) => [
    `import * as module${index} from '${file(name)}';`,
    `import code${index} from '${file(name)}?raw';`,
  ]);
  const entries = names.map(
    (name, index) =>
      `${JSON.stringify(name)}: { component: Object.values(module${index})[0], code: code${index} }`
  );

  return [...imports, `export const examples = { ${entries.join(', ')} };`].join('\n');
};

/** Gives the app the modules virtual:page-examples and virtual:page-examples/<page>. */
export const pageExamples = (root) => ({
  name: 'page-examples',
  resolveId: (id) => (id === listId || pageId.test(id) ? `\0${id}` : undefined),
  load(id) {
    const name = id.startsWith('\0') ? id.slice(1) : '';
    const page = pageId.exec(name)?.at(1);
    if (name !== listId && !page) return undefined;

    pagesIn(root).forEach((file) => this.addWatchFile(`${root}/content/docs/${file}.mdx`));
    const pages = readPageExamples(root);
    return page ? pageModule(homesOf(pages)[page] ?? []) : listModule(pages);
  },
});

const partPaths = /\/registry\/default\/(ui|lib)\/|\/node_modules\/(@base-ui|@floating-ui)\//;
const iconPaths = /\/node_modules\/lucide-react\//;
const docsPage = /\/src\/routes\/docs\/\$\.tsx\?tsr-split=component$/;

/** The files a module is loaded for: the start of the site, a page, or the examples of a page. */
const startsOf = (id, infoOf, seen = new Set()) => {
  if (seen.has(id)) return [];
  seen.add(id);
  const { isEntry, dynamicImporters, importers } = infoOf(id);
  const above = importers.flatMap((importer) => startsOf(importer, infoOf, seen));
  return isEntry || dynamicImporters.length > 0 ? [id, ...above] : above;
};

// A part this many files ask for goes into the common file. With fewer, a page of scenes needs sixty
// small files. With more, every guide loads parts it never shows.
const often = 30;

/** What a part is needed for decides its file: every page, every page of the docs, many examples, or
 *  only a few, and then the bundler keeps it next to them. */
export const groupOf = (id, context) => {
  if (id.includes('?raw') || !(partPaths.test(id) || iconPaths.test(id))) return null;
  const infoOf = (module) => context.getModuleInfo(module);
  const starts = startsOf(id, infoOf);
  if (starts.some((start) => infoOf(start).isEntry)) return 'start';
  if (starts.some((start) => docsPage.test(start))) return 'docs-parts';
  if (iconPaths.test(id)) return 'icons';
  return starts.length >= often ? 'often-parts' : null;
};

/** The parts and the icons in a few files, so a page loads only what it needs of them. */
export const fileGroups = { includeDependenciesRecursively: false, groups: [{ name: groupOf }] };
