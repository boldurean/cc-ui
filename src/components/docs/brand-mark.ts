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

const icon = { edge: 3, pitch: 7, light: 6 };

const fade = (id: string, top: string, bottom: string) =>
  `<linearGradient id="${id}" x2="0" y2="1"><stop stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/></linearGradient>`;

export const markSvg = (lit: readonly Pick<Light, 'part' | 'x' | 'y'>[]) =>
  [
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">',
    fade('tile', '#4d74f7', '#0d21a0'),
    fade('light', '#fff', '#dfe6ff'),
    fade('main', '#ff9330', '#ff6a00'),
    '<rect fill="url(#tile)" width="32" height="32" rx="8"/>',
    ...lit.map(
      ({ part, x, y }) =>
        `<rect fill="url(#${part === 'button' ? 'main' : 'light'})" x="${icon.edge + x * icon.pitch}" y="${icon.edge + y * icon.pitch}" width="${icon.light}" height="${icon.light}" rx="1.6"/>`
    ),
    '</svg>',
  ].join('');

export const loadingIcons = [lights, stepped].map(
  (lit) => `data:image/svg+xml,${encodeURIComponent(markSvg(lit))}`
);
