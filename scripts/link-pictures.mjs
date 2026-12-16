// The picture people see when somebody shares a link to a component: its name, and a wall of stamps
// with its own one in Cobalt. Run `pnpm link-pictures` after a new component, a new name or a new
// stamp. It writes one PNG for each page with scenes into public/og.
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { Resvg } from '@resvg/resvg-js';
import { frontmatter } from './skill-index.mjs';
import { pictureSvg } from './link-picture.mjs';

const { resolve } = createRequire(import.meta.url);
const fontFile = (weight) =>
  resolve(`@expo-google-fonts/inter-tight/${weight}/InterTight_${weight}.ttf`);
const font = {
  loadSystemFonts: false,
  defaultFontFamily: 'Inter Tight',
  fontFiles: [fontFile('600SemiBold'), fontFile('700Bold')],
};

const widthOf = (text, size) =>
  new Resvg(
    `<svg xmlns="http://www.w3.org/2000/svg" width="2000" height="200"><text x="0" y="150" font-family="Inter Tight" font-weight="700" font-size="${size}">${text}</text></svg>`,
    { font }
  ).getBBox()?.width ?? 0;

const docs = new URL('../content/docs/', import.meta.url);
const out = new URL('../public/og/', import.meta.url);

await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });

const slugs = (await readdir(new URL('scenes/', docs))).map((file) => file.replace(/\.mdx$/, ''));
await Promise.all(
  slugs.map(async (slug) => {
    const { title } = frontmatter(await readFile(new URL(`${slug}.mdx`, docs), 'utf8'));
    const picture = new Resvg(pictureSvg({ slug, title, widthOf }), { font }).render().asPng();
    await writeFile(new URL(`${slug}.png`, out), picture);
  })
);
process.stdout.write(`public/og: ${slugs.length} pictures\n`);
