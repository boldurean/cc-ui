// The CC UI mark (owner, 15 December 2026): the loader's 3 × 2 dots on a Cobalt tile, the flat twin
// of the glass mark for small sizes. At rest two dots are dim, as if caught mid-shimmer. While a
// page loads, the tab icon steps through the loading frames, a few lit and a few dim, as the loader
// does. Cobalt reads on light and dark tab bars alike, so one icon serves both.
export type MarkDot = { key: string; x: number; y: number };

const columns = [9, 16, 23];
const rows = [12.5, 19.5];

export const markDots: readonly MarkDot[] = rows.flatMap((y, row) =>
  columns.map((x, column) => ({ key: `${row}-${column}`, x, y }))
);

export const dotRadius = 3.2;

export const restOpacity: readonly number[] = [1, 0.4, 1, 0.4, 1, 1];

export const loadingFrames: readonly (readonly number[])[] = [
  [1, 0.25, 1, 0.25, 1, 1],
  [0.25, 1, 0.25, 1, 1, 0.25],
  [1, 1, 0.25, 0.25, 0.25, 1],
  [0.25, 0.25, 1, 1, 1, 0.25],
  [1, 0.25, 0.25, 1, 0.25, 1],
  [0.25, 1, 1, 0.25, 1, 0.25],
];

export const markSvg = (opacities: readonly number[]) =>
  [
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">',
    '<linearGradient id="t" x2="0" y2="1"><stop stop-color="#4c76f4"/><stop offset="1" stop-color="#0d21a0"/></linearGradient>',
    '<rect fill="url(#t)" width="32" height="32" rx="8"/>',
    ...markDots.map(
      ({ x, y }, index) =>
        `<circle fill="#fff" cx="${x}" cy="${y}" r="${dotRadius}" fill-opacity="${opacities.at(index) ?? 1}"/>`
    ),
    '</svg>',
  ].join('');

export const faviconHref = (opacities: readonly number[]) =>
  `data:image/svg+xml,${encodeURIComponent(markSvg(opacities))}`;
