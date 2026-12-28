import { readdir, readFile, writeFile } from 'node:fs/promises';
import { chartFields, styleFields, tokenFields } from './registry-theme.js';
import { installItem } from './skill-index.js';

const itemsDir = new URL('../registry/items/', import.meta.url);
const typeOrder = {
  'registry:style': 0,
  'registry:font': 1,
  'registry:lib': 2,
  'registry:hook': 3,
  'registry:ui': 4,
};

const site = JSON.parse(await readFile(new URL('../registry/site.json', import.meta.url), 'utf8'));

const siteUrl = process.env.REGISTRY_URL ?? site.url;

const toUrl = (dependency) =>
  dependency.startsWith('@cc/') ? `${siteUrl}/r/${dependency.slice(4)}.json` : dependency;

const withUrls = (item) =>
  item.registryDependencies
    ? { ...item, registryDependencies: item.registryDependencies.map(toUrl) }
    : item;

const { dependencies: tested } = JSON.parse(
  await readFile(new URL('../package.json', import.meta.url), 'utf8')
);
const withVersion = (name) => {
  if (!/^\d/.test(tested[name] ?? '')) {
    throw new Error(`${name} needs an exact version in package.json, because components bring it.`);
  }

  return `${name}@${tested[name]}`;
};
const withVersions = (item) =>
  item.dependencies ? { ...item, dependencies: item.dependencies.map(withVersion) } : item;

const readStyles = (file) =>
  readFile(new URL(`../registry/default/styles/${file}`, import.meta.url), 'utf8');
const theme = await readStyles('cc.css');
const themes = {
  tokens: tokenFields(theme),
  style: styleFields(theme),
  charts: chartFields(await readStyles('charts.css')),
};
const withTheme = (item) => ({ ...item, ...themes[item.name] });

const docsDir = new URL('../content/docs/', import.meta.url);
const installPages = (
  await Promise.all(
    (await readdir(docsDir))
      .filter((file) => file.endsWith('.mdx'))
      .map(async (file) => [
        installItem(await readFile(new URL(file, docsDir), 'utf8')),
        file.slice(0, -'.mdx'.length),
      ])
  )
).filter(([item]) => item);
const pageOfItem = Object.fromEntries([
  ...installPages,
  ...installPages.filter(([item, page]) => item === page),
]);
const withDocs = (item) =>
  pageOfItem[item.name]
    ? {
        ...item,
        docs: `Guidelines, every prop and examples: ${siteUrl}/docs/${pageOfItem[item.name]}.md`,
      }
    : item;

const readItem = async (file) =>
  withDocs(
    withTheme(withVersions(withUrls(JSON.parse(await readFile(new URL(file, itemsDir), 'utf8')))))
  );
const byTypeThenName = (a, b) =>
  (typeOrder[a.type] ?? 9) - (typeOrder[b.type] ?? 9) || a.name.localeCompare(b.name);

const everyComponent = (items) => ({
  name: 'ui',
  type: 'registry:ui',
  title: 'All components',
  description:
    'Every CC UI component, with the helpers they use. The theme and the charts have commands of their own.',
  docs: `Add the theme and the fonts, and finish the setup: ${siteUrl}/docs/installation.md. For coding agents: ${siteUrl}/docs/agents.md`,
  registryDependencies: items
    .filter(({ type, name }) => type === 'registry:ui' && name !== 'charts')
    .map((item) => toUrl(`@cc/${item.name}`)),
});

const files = (await readdir(itemsDir)).filter((file) => file.endsWith('.json'));
const sourceItems = await Promise.all(files.map(readItem));
const items = [...sourceItems, everyComponent(sourceItems)].toSorted(byTypeThenName);

const registry = {
  $schema: 'https://ui.shadcn.com/schema/registry.json',
  name: 'cc-ui',
  homepage: site.url,
  items,
};

await writeFile(
  new URL('../registry.json', import.meta.url),
  `${JSON.stringify(registry, null, 2)}\n`
);
process.stdout.write(`registry.json: ${items.length} items\n`);
