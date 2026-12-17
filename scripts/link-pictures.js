// The picture people see when somebody shares a link. A component shows its stamp and its name, every
// other page the mark of the site. Run `pnpm link-pictures` after a new component, a new name or a new
// stamp. It writes public/og.png, and one PNG for each page with scenes into public/og.
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { Resvg } from '@resvg/resvg-js';
import { frontmatter } from './skill-index.js';
import { pictureSvg, sitePictureSvg } from './link-picture.js';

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

const toPng = (svg) => new Resvg(svg, { font }).render().asPng();

await writeFile(
  new URL('../public/og.png', import.meta.url),
  toPng(
    sitePictureSvg({
      name: 'CC UI',
      lines: ['React components, and the', 'guidelines for using them well.'],
    })
  )
);

const slugs = (await readdir(new URL('scenes/', docs))).map((file) => file.replace(/\.mdx$/, ''));
await Promise.all(
  slugs.map(async (slug) => {
    const { title } = frontmatter(await readFile(new URL(`${slug}.mdx`, docs), 'utf8'));
    await writeFile(new URL(`${slug}.png`, out), toPng(pictureSvg({ slug, title, widthOf })));
  })
);
process.stdout.write(`public/og.png and ${slugs.length} pictures in public/og\n`);
