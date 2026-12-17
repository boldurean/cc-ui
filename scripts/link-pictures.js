// The picture people see when somebody shares a link. A component shows its stamp among others, every
// other page the mark of the site. Run `pnpm link-pictures` after a new component. It writes site.png,
// and one PNG for each page with scenes, into the folder `pictures` names in registry/site.json. The
// ones that are there already stay as they are, or a new stamp would change the wall on all of them.
//
// Teams and others keep a picture for days, even when the query of its address changes. So a new look
// needs a new folder: raise the number in registry/site.json and in public/_redirects.
import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { Resvg } from '@resvg/resvg-js';
import { pictureSvg, sitePictureSvg } from './link-picture.js';

const { resolve } = createRequire(import.meta.url);
const fontFile = (weight) =>
  resolve(`@expo-google-fonts/inter-tight/${weight}/InterTight_${weight}.ttf`);
const font = {
  loadSystemFonts: false,
  defaultFontFamily: 'Inter Tight',
  fontFiles: [fontFile('600SemiBold'), fontFile('700Bold')],
};

const { pictures } = JSON.parse(
  await readFile(new URL('../registry/site.json', import.meta.url), 'utf8')
);
const scenes = new URL('../content/docs/scenes/', import.meta.url);
const out = new URL(`../public${pictures}/`, import.meta.url);

await mkdir(out, { recursive: true });
const there = new Set(await readdir(out));

const draw = ({ name, svg }) =>
  writeFile(new URL(`${name}.png`, out), new Resvg(svg(), { font }).render().asPng());

const slugs = (await readdir(scenes)).map((file) => file.replace(/\.mdx$/, ''));
const all = [
  {
    name: 'site',
    svg: () =>
      sitePictureSvg({
        name: 'CC UI',
        lines: ['React components, and the', 'guidelines for using them well.'],
      }),
  },
  ...slugs.map((slug) => ({ name: slug, svg: () => pictureSvg(slug) })),
];
const missing = all.filter(({ name }) => !there.has(`${name}.png`));
await Promise.all(missing.map(draw));
process.stdout.write(`${missing.length} new pictures in public${pictures}\n`);
