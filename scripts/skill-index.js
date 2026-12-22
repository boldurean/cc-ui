// Builds the reference indexes of the cc-ui agent skill from the docs and the registry, so the skill
// never drifts from them. Pure text in, text out: build-skill.js reads the files and writes these.

// The title and description in a page's frontmatter.
export const frontmatter = (mdx) => {
  const head = /^---\n([\s\S]*?)\n---/.exec(mdx)?.[1] ?? '';
  const field = (name) => new RegExp(`^${name}:\\s*(.+)$`, 'm').exec(head)?.[1]?.trim() ?? '';
  return { title: field('title'), description: field('description') };
};

// The registry item a page installs, from its <Install item="…" /> tag. The page of one kind of
// chart has no item of its own, so it writes the command for all charts out.
export const installItem = (mdx) =>
  /<Install\s+item="([\w-]+)"/.exec(mdx)?.[1] ??
  /shadcn@latest add https:\/\/cc-ui\.dev\/r\/(charts)\.json/.exec(mdx)?.[1];

const reexports = (list) =>
  list
    .split(',')
    .map((part) => part.trim())
    .filter((part) => part.length > 0 && !part.startsWith('type '))
    .map((part) => part.split(/\s+as\s+/).at(-1));

// The runtime names a component file exports: functions, constants and re-exports, types left out.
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

// One section per component page: what it is for, where its full docs are, how to install and
// import it. The import lists every name the file exports.
export const componentEntry = ({ title, description, slug, item, module, names, siteUrl }) =>
  [
    `## ${title}`,
    '',
    description,
    '',
    `- Docs: ${siteUrl}/docs/${slug}.md`,
    ...(item ? [`- Install: \`npx shadcn@latest add ${siteUrl}/r/${item}.json\``] : []),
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
    '',
    ...entries.map((entry) => `${componentEntry({ ...entry, siteUrl })}\n`),
  ].join('\n');

export const foundationsIndex = (pages, siteUrl) =>
  [
    '# CC UI foundations',
    '',
    'The guidelines every component follows, generated from the docs: do not edit by hand.',
    '',
    ...pages.map(
      ({ title, description, slug }) => `- [${title}](${siteUrl}/docs/${slug}.md): ${description}`
    ),
    '',
  ].join('\n');
