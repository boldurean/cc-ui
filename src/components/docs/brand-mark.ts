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

export type Look = 'light' | 'dark';
type Fade = readonly [top: string, bottom: string];

const looks: Record<Look, { tile: Fade; edge: Fade }> = {
  light: { tile: ['#4d74f7', '#0d21a0'], edge: ['#86a1ff', '#2439bd'] },
  dark: { tile: ['#1d2030', '#0b0c14'], edge: ['#7f8bbd', '#30364f'] },
};

const icon = { edge: 3, pitch: 7, light: 6 };

const fade = (id: string, [top, bottom]: Fade) =>
  `<linearGradient id="${id}" x2="0" y2="1"><stop stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/></linearGradient>`;

export const markSvg = (look: Look, lit: readonly Pick<Light, 'part' | 'x' | 'y'>[] = lights) =>
  [
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">',
    fade('tile', looks[look].tile),
    fade('edge', looks[look].edge),
    fade('light', ['#fff', '#dfe6ff']),
    fade('main', ['#ff9330', '#ff6a00']),
    '<rect fill="url(#tile)" stroke="url(#edge)" x=".5" y=".5" width="31" height="31" rx="7.5"/>',
    ...lit.map(
      ({ part, x, y }) =>
        `<rect fill="url(#${part === 'button' ? 'main' : 'light'})" x="${icon.edge + x * icon.pitch}" y="${icon.edge + y * icon.pitch}" width="${icon.light}" height="${icon.light}" rx="1.6"/>`
    ),
    '</svg>',
  ].join('');

const asUrl = (svg: string) => `data:image/svg+xml,${encodeURIComponent(svg)}`;

export const loadingIcons = [lights, stepped].map((lit) => ({
  light: asUrl(markSvg('light', lit)),
  dark: asUrl(markSvg('dark', lit)),
}));
