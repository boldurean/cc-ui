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

export const pictureSvg = (slug) =>
  svg(
    `<clipPath id="tile"><rect width="${tile.width}" height="${tile.height}" rx="${tile.round}"/></clipPath>
<filter id="lift" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="5" stdDeviation="7" flood-color="#000000" flood-opacity="0.09"/></filter>`,
    `<rect width="${picture.width}" height="${picture.height}" fill="#FFFFFF"/>
${spots.map((spot, index) => tileAt(neighborOf(slug, index), spot, grounds.gray)).join('')}
${tileAt(slug, center, grounds.cobalt)}`
  );

const logo = { size: 268, top: 58 };

export const sitePictureSvg = ({ logoPng, name, lines }) =>
  svg(
    `<filter id="lift" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="6" stdDeviation="7" flood-color="#050F5A" flood-opacity="0.2"/></filter>`,
    `<rect width="${picture.width}" height="${picture.height}" fill="#FFFFFF"/>
<image x="${middle - logo.size / 2}" y="${logo.top}" width="${logo.size}" height="${logo.size}" filter="url(#lift)" href="data:image/png;base64,${logoPng}"/>
${textAt(name, { y: 432, size: 92, weight: 700, color: '#18191B' })}
${lines.map((line, index) => textAt(line, { y: 502 + index * 44, size: 34, weight: 600, color: '#6B6F76' })).join('\n')}`
  );
