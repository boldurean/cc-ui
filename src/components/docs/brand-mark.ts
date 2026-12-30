export type Light = {
  part: 'button' | 'loader' | 'switch' | 'cursor' | 'radio' | 'check';
  x: number;
  y: number;
  step: readonly [right: number, down: number];
};

export const lights: readonly Light[] = [
  { part: 'button', x: 2, y: 0, step: [0, 1] },
  { part: 'loader', x: 0, y: 1, step: [1, 0] },
  { part: 'switch', x: 3, y: 1, step: [0, 0] },
  { part: 'cursor', x: 0, y: 2, step: [0, 0] },
  { part: 'radio', x: 3, y: 2, step: [-1, 0] },
  { part: 'check', x: 1, y: 3, step: [0, -1] },
];

export const places = Array.from({ length: 16 }, (_, index) => ({
  x: index % 4,
  y: Math.floor(index / 4),
}));

const stepped = lights.map(({ step: [right, down], x, y, ...light }) => ({
  ...light,
  x: x + right,
  y: y + down,
}));

const icon = { edge: 2, light: 3 };
const colors = { ground: '#0d21a0', light: '#fff', main: '#ff7900' };

export const markSvg = (lit: readonly Pick<Light, 'part' | 'x' | 'y'>[]) =>
  [
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16">',
    `<rect fill="${colors.ground}" width="16" height="16" rx="4"/>`,
    ...lit.map(
      ({ part, x, y }) =>
        `<rect fill="${part === 'button' ? colors.main : colors.light}" x="${icon.edge + x * icon.light}" y="${icon.edge + y * icon.light}" width="${icon.light}" height="${icon.light}"/>`
    ),
    '</svg>',
  ].join('');

export const loadingIcons = [lights, stepped].map(
  (lit) => `data:image/svg+xml,${encodeURIComponent(markSvg(lit))}`
);
