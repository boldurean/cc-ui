export const frontmatter = (mdx) => {
  const head = /^---\n([\s\S]*?)\n---/.exec(mdx)?.[1] ?? '';
  const field = (name) => new RegExp(`^${name}:\\s*(.+)$`, 'm').exec(head)?.[1]?.trim() ?? '';
  return { title: field('title'), description: field('description') };
};

export const installItem = (mdx) =>
  /<Install\s+item="([\w-]+)"/.exec(mdx)?.[1] ??
  /shadcn@latest add https:\/\/cc-ui\.dev\/r\/(charts)\.json/.exec(mdx)?.[1];

const reexports = (list) =>
  list
    .split(',')
    .map((part) => part.trim())
    .filter((part) => part.length > 0 && !part.startsWith('type '))
    .map((part) => part.split(/\s+as\s+/).at(-1));

export const exportsOf = (source) => {
  const declared = [...source.matchAll(/^export (?:async )?(?:const|function) (\w+)/gm)].map(
    ([, name]) => name
  );
  const listed = [...source.matchAll(/^export \{([^}]*)\}/gm)].flatMap(([, list]) =>
    reexports(list)
  );
  return [...new Set([...declared, ...listed])];
};

const importLine = (names, path) =>
  names.length > 0 ? `import { ${names.join(', ')} } from '${path}'` : '';

export const componentEntry = ({ title, description, slug, item, module, names, siteUrl }) =>
  [
    `## ${title}`,
    '',
    description,
    '',
    `- Docs: ${siteUrl}/docs/${slug}.md`,
    item
      ? `- Install: \`npx shadcn@latest add ${siteUrl}/r/${item}.json\``
      : '- Install: nothing of its own. The page shows which parts to put together.',
    ...(names.length > 0
      ? [`- Import: \`${importLine(names, `@/components/ui/${module}`)}\``]
      : []),
  ].join('\n');

export const componentsIndex = (entries, siteUrl) =>
  [
    '# CC UI components',
    '',
    'Every component, generated from the docs and the registry: do not edit by hand. Read the',
    'Docs link for the guidelines, every prop, the parts and runnable examples before writing code.',
    `All components at once: \`npx shadcn@latest add ${siteUrl}/r/ui.json\`.`,
    `Our colors, corners and fonts, once: \`npx shadcn@latest add ${siteUrl}/r/style.json\`.`,
    '',
    ...entries.map((entry) => `${componentEntry({ ...entry, siteUrl })}\n`),
  ].join('\n');

const listOf = (pages, siteUrl) =>
  pages.map(
    ({ title, description, slug }) => `- [${title}](${siteUrl}/docs/${slug}.md): ${description}`
  );

export const foundationsIndex = (pages, siteUrl) =>
  [
    '# CC UI foundations',
    '',
    'The guidelines every component follows, generated from the docs: do not edit by hand.',
    '',
    ...listOf(pages, siteUrl),
    '',
  ].join('\n');

export const patternsIndex = (pages, siteUrl) =>
  [
    '# CC UI patterns',
    '',
    'Jobs that need several parts, generated from the docs: do not edit by hand. Read the page for the',
    'job first. It says which part to take when, the rules, and the code of a scene for each case.',
    '',
    ...listOf(pages, siteUrl),
    '',
  ].join('\n');

export const hooksIndex = (pages, siteUrl) =>
  [
    '# CC UI hooks',
    '',
    'Hooks for everyday work, generated from the docs: do not edit by hand. Use one of these before',
    'writing the same thing again. The first page lists the hooks that come with a component too.',
    '',
    ...listOf(pages, siteUrl),
    '',
  ].join('\n');
