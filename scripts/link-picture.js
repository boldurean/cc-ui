// Draws the pictures for shared links as SVG. Pure text in, text out: link-pictures.js turns them
// into PNGs.
//
// Teams, WhatsApp and others cut the middle out, down to a square, so everything that counts stands
// there. What is left and right of it may go.
import { stamps } from './link-stamps.js';

const cobalt = '#0D21A0';
const grounds = {
  gray: {
    tile: '#F3F3F4',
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

const picture = { width: 1200, height: 630 };
const middle = picture.width / 2;

/** The part every app shows. */
export const square = { from: 285, to: 915 };

const tile = { width: 248, height: 168, round: 26 };

const painted = (shapes, parts) =>
  shapes
    .replace(/data-part="(\w+)"/g, (_, part) =>
      part === 'plate' ? `fill="${parts.plate}" filter="url(#lift)"` : `fill="${parts[part]}"`
    )
    .replace(/data-stroke="(\w+)"/g, (_, part) => `stroke="${parts[part]}"`);

const tileAt = (slug, { x, y }, { tile: ground, parts }) =>
  `<g transform="translate(${x} ${y}) scale(${wall.scale})" clip-path="url(#tile)"><rect width="${tile.width}" height="${tile.height}" fill="${ground}"/>${painted(stamps[slug], parts)}</g>`;

// The component stands in the center of a wall of others. Every second column sits half a tile lower,
// and the wall runs out of the picture on all sides.
const wall = { scale: 1.3, gap: 24 };
const cell = {
  width: tile.width * wall.scale + wall.gap,
  height: tile.height * wall.scale + wall.gap,
};
const around = [-2, -1, 0, 1, 2];

const spotAt = (column, row) => ({
  x: middle + column * cell.width - (tile.width * wall.scale) / 2,
  y:
    picture.height / 2 +
    (row + (column % 2 === 0 ? 0 : 0.5)) * cell.height -
    (tile.height * wall.scale) / 2,
});
const isSeen = ({ x, y }) =>
  x < picture.width &&
  x + tile.width * wall.scale > 0 &&
  y < picture.height &&
  y + tile.height * wall.scale > 0;

const center = spotAt(0, 0);
const spots = around
  .flatMap((column) => around.map((row) => spotAt(column, row)))
  .filter((spot) => isSeen(spot) && !(spot.x === center.x && spot.y === center.y));

// They come from all over the list, the same ones each time. A step that divides the length of the list
// would walk in a circle and show the same few twice.
const neighborOf = (slug, index) => {
  const others = Object.keys(stamps).filter((other) => other !== slug);
  const step = others.length % 7 === 0 ? 5 : 7;
  const start = Object.keys(stamps).indexOf(slug);
  return others[(start + (index + 1) * step) % others.length];
};

const textAt = (text, { y, size, weight, color }) =>
  `<text x="${middle}" y="${y}" text-anchor="middle" font-family="Inter Tight" font-weight="${weight}" font-size="${size}" letter-spacing="${-0.03 * size}" fill="${color}">${text}</text>`;

const svg = (defs, shapes) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${picture.width}" height="${picture.height}" viewBox="0 0 ${picture.width} ${picture.height}">
<defs>${defs}</defs>
${shapes}
</svg>`;

/** A component: its own stamp in Cobalt, one among many. The name stands next to the picture anyway. */
export const pictureSvg = (slug) =>
  svg(
    `<clipPath id="tile"><rect width="${tile.width}" height="${tile.height}" rx="${tile.round}"/></clipPath>
<filter id="lift" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="5" stdDeviation="7" flood-color="#000000" flood-opacity="0.09"/></filter>`,
    `<rect width="${picture.width}" height="${picture.height}" fill="#FFFFFF"/>
${spots.map((spot, index) => tileAt(neighborOf(slug, index), spot, grounds.gray)).join('')}
${tileAt(slug, center, grounds.cobalt)}`
  );

// The mark of the site: six dots in two rows, two of them resting.
const dot = { radius: 56, apart: 100, top: 130 };
const dots = [
  [0, 0, 'lit'],
  [1, 0, 'resting'],
  [2, 0, 'lit'],
  [0, 1, 'resting'],
  [1, 1, 'lit'],
  [2, 1, 'lit'],
];
const dotLooks = {
  lit: 'fill="url(#lit)" filter="url(#drop)"',
  resting: 'fill="#FFFFFF" fill-opacity="0.28" stroke="#FFFFFF" stroke-opacity="0.4"',
};
const dotAt = ([column, row, look]) =>
  `<circle cx="${middle + (column - 1) * dot.apart}" cy="${dot.top + row * dot.apart}" r="${dot.radius}" ${dotLooks[look]}/>`;
const drawnLast = ([, , look]) => (look === 'lit' ? 1 : 0);

/** Every other page: the mark, the name and what the site is. */
export const sitePictureSvg = ({ name, lines }) =>
  svg(
    `<linearGradient id="ground" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#4C76F4"/><stop offset="1" stop-color="${cobalt}"/></linearGradient>
<linearGradient id="lit" x1="0" y1="0" x2="0" y2="1"><stop offset="0.3" stop-color="#FFFFFF"/><stop offset="1" stop-color="#E3E8FA"/></linearGradient>
<filter id="drop" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="4" stdDeviation="6" flood-color="#04114C" flood-opacity="0.35"/></filter>`,
    `<rect width="${picture.width}" height="${picture.height}" fill="url(#ground)"/>
${dots
  .toSorted((a, b) => drawnLast(a) - drawnLast(b))
  .map(dotAt)
  .join('')}
${textAt(name, { y: 420, size: 92, weight: 700, color: '#FFFFFF' })}
${lines.map((line, index) => textAt(line, { y: 492 + index * 44, size: 34, weight: 600, color: '#DCE4FF' })).join('\n')}`
  );
