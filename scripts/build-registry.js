// Joins registry/items/*.json into registry.json, so parallel branches never edit one shared file.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { themeFields } from './registry-theme.js';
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

// Items name each other as @cc/<item> in their sources. The built registry writes full URLs to
// our own site instead, so the CLI never resolves @cc through shadcn's public index, where anyone
// could claim the name (dependency confusion).
// REGISTRY_URL points the built items at another host, such as the dev server for a local trial.
const siteUrl = process.env.REGISTRY_URL ?? site.url;

const toUrl = (dependency) =>
  dependency.startsWith('@cc/') ? `${siteUrl}/r/${dependency.slice(4)}.json` : dependency;

const withUrls = (item) =>
  item.registryDependencies
    ? { ...item, registryDependencies: item.registryDependencies.map(toUrl) }
    : item;

// Packages get the exact version we tested with, read from our own package.json, so an app never
// ends up with one that a component was not made for.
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

// The style item carries the theme as data, read from the one stylesheet the docs site loads too.
// The charts bring their own colors the same way, so an app without charts never gets them.
const readStyles = async (file) =>
  themeFields(
    await readFile(new URL(`../registry/default/styles/${file}`, import.meta.url), 'utf8')
  );
const themes = { style: await readStyles('cc.css'), charts: await readStyles('charts.css') };
const withTheme = (item) => ({ ...item, ...themes[item.name] });

// Each item names its docs page in Markdown. The CLI prints it after it installs the item, so the
// person or the agent who ran the command knows where the guidelines, props and examples are.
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
// Every kind of chart installs the same item. The page with the name of the item comes last, so it wins.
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

// One item that installs every component in one command, built from the list so it never goes stale.
// What brings a large package stays out of it and has a command of its own: the charts with TanStack
// Charts, and the animated parts with Motion.
const withOwnCommand = ['charts', 'animated-list', 'animated-steps'];
const everyComponent = (items) => ({
  name: 'ui',
  type: 'registry:ui',
  title: 'All components',
  description:
    'Every CC UI component, with the theme and the helpers they use. Charts and the animated parts have their own commands.',
  docs: `Add the fonts and finish the setup: ${siteUrl}/docs/installation.md. For coding agents: ${siteUrl}/docs/agents.md`,
  registryDependencies: items
    .filter(({ type, name }) => type === 'registry:ui' && !withOwnCommand.includes(name))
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
