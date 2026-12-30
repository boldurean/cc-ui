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

const { icons, pictures } = JSON.parse(
  await readFile(new URL('../registry/site.json', import.meta.url), 'utf8')
);
const scenes = new URL('../content/docs/scenes/', import.meta.url);
const out = new URL(`../public${pictures}/`, import.meta.url);
const logoPng = await readFile(
  new URL(`../public${icons}/icon-512.png`, import.meta.url),
  'base64'
);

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
        logoPng,
        name: 'CC UI',
        lines: ['React components, and the', 'guidelines for using them well.'],
      }),
  },
  ...slugs.map((slug) => ({ name: slug, svg: () => pictureSvg(slug) })),
];
const missing = all.filter(({ name }) => !there.has(`${name}.png`));
await Promise.all(missing.map(draw));
process.stdout.write(`${missing.length} new pictures in public${pictures}\n`);
