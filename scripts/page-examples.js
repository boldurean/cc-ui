import { readdirSync, readFileSync } from 'node:fs';

const namesIn = (folder, ending) =>
  readdirSync(folder)
    .filter((file) => file.endsWith(ending))
    .map((file) => file.slice(0, -ending.length));

export const examplesIn = (text, examples) => {
  const known = new Set(examples);
  return [...new Set([...text.matchAll(/["']([\w-]+)["']/g)].map((match) => match.at(1)))].filter(
    (name) => known.has(name)
  );
};

const isNamedAfter = (example, page) => example.startsWith(`${page}-`);
const isBorrowed = (example, page) => !page.startsWith('scenes/') && !isNamedAfter(example, page);

export const everyPieceOnOnePage = 'components';
const alone = 'alone/';

export const homeOf = (example, pages) => {
  if (pages[everyPieceOnOnePage]?.includes(example)) return `${alone}${example}`;

  const showing = Object.keys(pages)
    .filter((page) => pages[page].includes(example))
    .toSorted((a, b) => b.length - a.length);

  const own = showing.find((page) => isNamedAfter(example, page));
  if (own) return own;
  const hasScene = showing.some((page) => page.startsWith('scenes/'));
  return hasScene && showing.some((page) => isBorrowed(example, page))
    ? `${alone}${example}`
    : showing.at(0);
};

const pagesIn = (root) => [
  ...namesIn(`${root}/content/docs`, '.mdx'),
  ...namesIn(`${root}/content/docs/scenes`, '.mdx').map((page) => `scenes/${page}`),
];

const textOf = (root, page) =>
  page === everyPieceOnOnePage
    ? `${root}/src/components/docs/kit/pieces.ts`
    : `${root}/content/docs/${page}.mdx`;

export const readPageExamples = (root) => {
  const examples = namesIn(`${root}/registry/default/examples`, '.tsx');

  return Object.fromEntries(
    pagesIn(root)
      .map((page) => [page, examplesIn(readFileSync(textOf(root, page), 'utf8'), examples)])
      .filter(([, names]) => names.length > 0)
  );
};

export const homesOf = (pages) =>
  Object.groupBy([...new Set(Object.values(pages).flat())], (name) => homeOf(name, pages));

const listId = 'virtual:page-examples';
const pageId = /^virtual:page-examples\/([\w/-]+)$/;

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

export const pageExamples = (root) => ({
  name: 'page-examples',
  resolveId: (id) => (id === listId || pageId.test(id) ? `\0${id}` : undefined),
  load(id) {
    const name = id.startsWith('\0') ? id.slice(1) : '';
    const page = pageId.exec(name)?.at(1);
    if (name !== listId && !page) return undefined;

    pagesIn(root).forEach((shown) => this.addWatchFile(textOf(root, shown)));
    const pages = readPageExamples(root);
    return page ? pageModule(homesOf(pages)[page] ?? []) : listModule(pages);
  },
});

const partPaths = /\/registry\/default\/(ui|lib)\/|\/node_modules\/(@base-ui|@floating-ui)\//;
const iconPaths = /\/node_modules\/lucide-react\//;
const docsPage = /\/src\/routes\/docs\/\$\.tsx\?tsr-split=component$/;

const startsOf = (id, infoOf, seen = new Set()) => {
  if (seen.has(id)) return [];
  seen.add(id);
  const { isEntry, dynamicImporters, importers } = infoOf(id);
  const above = importers.flatMap((importer) => startsOf(importer, infoOf, seen));
  return isEntry || dynamicImporters.length > 0 ? [id, ...above] : above;
};

const often = 30;

export const groupOf = (id, context) => {
  if (id.includes('?raw') || !(partPaths.test(id) || iconPaths.test(id))) return null;
  const infoOf = (module) => context.getModuleInfo(module);
  const starts = startsOf(id, infoOf);
  if (starts.some((start) => infoOf(start).isEntry)) return 'start';
  if (starts.some((start) => docsPage.test(start))) return 'docs-parts';
  if (iconPaths.test(id)) return 'icons';
  return starts.length >= often ? 'often-parts' : null;
};

export const fileGroups = { includeDependenciesRecursively: false, groups: [{ name: groupOf }] };
