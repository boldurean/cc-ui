// Draws one picture for a shared link as SVG. Pure text in, text out: link-pictures.mjs turns it
// into a PNG.
import { stamps } from './link-stamps.mjs';

const cobalt = '#0D21A0';
const grounds = {
  gray: {
    tile: '#F6F6F6',
    parts: {
      soft: '#DFE0E4',
      strong: '#C4C7CC',
      inside: '#FFFFFF',
      plate: '#FFFFFF',
      line: '#E4E5E9',
      key: '#C4C7CC',
    },
  },
  cobalt: {
    tile: cobalt,
    parts: {
      soft: '#5B69BF',
      strong: '#FFFFFF',
      inside: cobalt,
      plate: '#FFFFFF',
      line: '#DCDEE6',
      key: cobalt,
    },
  },
};

const tile = { width: 248, height: 168, gap: 20, round: 26 };

const painted = (shapes, parts) =>
  shapes
    .replace(/data-part="(\w+)"/g, (_, part) =>
      part === 'plate' ? `fill="${parts.plate}" filter="url(#lift)"` : `fill="${parts[part]}"`
    )
    .replace(/data-stroke="(\w+)"/g, (_, part) => `stroke="${parts[part]}"`);

const tileAt = (slug, x, y, { tile: ground, parts }) =>
  `<g transform="translate(${x} ${y})" clip-path="url(#tile)"><rect width="${tile.width}" height="${tile.height}" fill="${ground}"/>${painted(stamps[slug], parts)}</g>`;

// Three columns, the middle one half a tile higher. The component stands second in the middle, in
// full view. The last column runs out of the picture, so the wall goes on.
const place = { x: 500, y: [24, -70, 24] };
const perColumn = [4, 4, 4];
const own = { column: 1, row: 1 };
const step = 7;

const spots = perColumn.flatMap((count, column) =>
  Array.from({ length: count }, (_, row) => ({
    x: place.x + column * (tile.width + tile.gap),
    y: place.y[column] + row * (tile.height + tile.gap),
    isOwn: column === own.column && row === own.row,
  }))
);

// Its neighbors come from all over the list, the same ones each time.
const neighborsOf = (slug) => {
  const all = Object.keys(stamps);
  const start = all.indexOf(slug);
  return spots.map((_, index) => all[(start + (index + 1) * step) % all.length]);
};

const wall = (slug) => {
  const neighbors = neighborsOf(slug);
  return spots
    .map(({ x, y, isOwn }, index) =>
      isOwn ? tileAt(slug, x, y, grounds.cobalt) : tileAt(neighbors[index], x, y, grounds.gray)
    )
    .join('');
};

// A name of two words takes two lines, and the longest word sets the size.
const room = 396;
const largest = 104;
const sizeFor = (words, widthOf) =>
  Math.min(largest, ...words.map((word) => Math.floor((room / widthOf(word, 100)) * 100)));

const textAt = (text, y, size, weight, color) =>
  `<text x="72" y="${y}" font-family="Inter Tight" font-weight="${weight}" font-size="${size}" letter-spacing="${-0.03 * size}" fill="${color}">${text}</text>`;

export const pictureSvg = ({ slug, title, widthOf }) => {
  const words = title.split(' ');
  const size = sizeFor(words, widthOf);
  const last = 552;
  const name = words.map((word, index) =>
    textAt(word, last - (words.length - 1 - index) * size * 1.02, size, 700, '#2A2A2B')
  );

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<defs>
<clipPath id="tile"><rect width="${tile.width}" height="${tile.height}" rx="${tile.round}"/></clipPath>
<filter id="lift" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="5" stdDeviation="7" flood-color="#000000" flood-opacity="0.09"/></filter>
</defs>
<rect width="1200" height="630" fill="#FFFFFF"/>
${wall(slug)}
${textAt('CC UI', 104, 36, 600, '#585B5F')}
${name.join('\n')}
</svg>`;
};
