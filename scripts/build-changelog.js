// Writes content/docs/changelog.mdx from the Change log at the end of every docs page, and the names
// of all changes, which the sidebar compares with what a reader has seen. The registry build runs it,
// so CI fails when the committed files are stale. The numbers on the introduction are counted here too.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { changeIds, changeRows, changelogPage } from './changelog.js';
import { countsOf, withCounts } from './counts.js';
import { frontmatter } from './skill-index.js';

const docsDir = new URL('../content/docs/', import.meta.url);
const files = (await readdir(docsDir)).filter(
  (file) => file.endsWith('.mdx') && file !== 'changelog.mdx'
);

const pages = await Promise.all(
  files.map(async (file) => {
    const mdx = await readFile(new URL(file, docsDir), 'utf8');
    return {
      title: frontmatter(mdx).title,
      slug: file.slice(0, -'.mdx'.length),
      rows: changeRows(mdx),
    };
  })
);
const logged = pages.filter(({ rows }) => rows.length > 0);

await writeFile(new URL('changelog.mdx', docsDir), changelogPage(logged));
await writeFile(
  new URL('../src/lib/changes.json', import.meta.url),
  JSON.stringify(changeIds(logged), null, 2)
);
process.stdout.write(
  `changelog.mdx: ${logged.reduce((sum, { rows }) => sum + rows.length, 0)} changes from ${logged.length} pages\n`
);

const scenesDir = new URL('scenes/', docsDir);
const sceneFiles = (await readdir(scenesDir)).filter((file) => file.endsWith('.mdx'));
const counts = countsOf(
  await Promise.all(sceneFiles.map((file) => readFile(new URL(file, scenesDir), 'utf8')))
);
const introduction = new URL('index.mdx', docsDir);
await writeFile(introduction, withCounts(await readFile(introduction, 'utf8'), counts));
process.stdout.write(`index.mdx: ${counts.components} components, ${counts.scenes} scenes\n`);
