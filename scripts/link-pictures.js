// The picture people see when somebody shares a link. A component shows its stamp among others, every
// other page the mark of the site. Run `pnpm link-pictures` after a new component or a new stamp. It
// writes site.png, and one PNG for each page with scenes, into the folder `pictures` names in
// registry/site.json.
//
// Teams and others keep a picture for days, even when the query of its address changes. So a new look
// needs a new folder: raise the number in registry/site.json and in public/_redirects.
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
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

await rm(new URL('../public/og/', import.meta.url), { recursive: true, force: true });
await mkdir(out, { recursive: true });

const write = (name, svg) =>
  writeFile(new URL(`${name}.png`, out), new Resvg(svg, { font }).render().asPng());

const slugs = (await readdir(scenes)).map((file) => file.replace(/\.mdx$/, ''));
await Promise.all([
  write(
    'site',
    sitePictureSvg({
      name: 'CC UI',
      lines: ['React components, and the', 'guidelines for using them well.'],
    })
  ),
  ...slugs.map((slug) => write(slug, pictureSvg(slug))),
]);
process.stdout.write(`${slugs.length + 1} pictures in public${pictures}\n`);
