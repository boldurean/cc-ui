// The CC UI mark (owner, 10 December 2026, Paper board "Logo" A): the loader's 3 × 2 dots on an
// ink tile. At rest two dots are dim, as if caught mid-shimmer. While a page loads, the tab icon
// steps through the loading frames, a few lit and a few dim, as the loader does.
export type MarkDot = { key: string; x: number; y: number };

const columns = [9, 16, 23];
const rows = [12.5, 19.5];

export const markDots: readonly MarkDot[] = rows.flatMap((y, row) =>
  columns.map((x, column) => ({ key: `${row}-${column}`, x, y }))
);

export const restOpacity: readonly number[] = [1, 0.4, 1, 0.4, 1, 1];

export const loadingFrames: readonly (readonly number[])[] = [
  [1, 0.25, 1, 0.25, 1, 1],
  [0.25, 1, 0.25, 1, 1, 0.25],
  [1, 1, 0.25, 0.25, 0.25, 1],
  [0.25, 0.25, 1, 1, 1, 0.25],
  [1, 0.25, 0.25, 1, 0.25, 1],
  [0.25, 1, 1, 0.25, 1, 0.25],
];

// Light pages get a dark tile with white dots, dark pages the reverse, like the mark in the sidebar.
// 'auto' carries both and lets the browser pick: it is for the static file, before the page knows
// its theme.
export type MarkTheme = 'auto' | 'light' | 'dark';

const lightInk = '.t{fill:#2a2a2b}.d{fill:#fff}';
const darkInk = '.t{fill:#eff1f4}.d{fill:#151618}';

const inks: Record<MarkTheme, string> = {
  auto: `${lightInk}@media (prefers-color-scheme:dark){${darkInk}}`,
  light: lightInk,
  dark: darkInk,
};

export const markSvg = (opacities: readonly number[], theme: MarkTheme = 'auto') =>
  [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><style>${inks[theme]}</style>`,
    '<rect class="t" width="32" height="32" rx="8"/>',
    ...markDots.map(
      ({ x, y }, index) =>
        `<circle class="d" cx="${x}" cy="${y}" r="2.5" fill-opacity="${opacities.at(index) ?? 1}"/>`
    ),
    '</svg>',
  ].join('');

export const faviconHref = (opacities: readonly number[], theme: MarkTheme = 'auto') =>
  `data:image/svg+xml,${encodeURIComponent(markSvg(opacities, theme))}`;
