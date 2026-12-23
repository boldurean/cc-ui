import { defineChart } from '@tanstack/charts';
import { geoShape } from '@tanstack/charts/geo';
import { geoIdentity } from 'd3-geo';
import { Chart } from '@/registry/default/ui/charts';
import { still } from './still';

const rooms = [
  { room: 'Server room', step: 5, box: [0, 0, 9, 7] },
  { room: 'Help desk', step: 3, box: [9.4, 0, 18, 7] },
  { room: 'Workshop', step: 4, box: [18.4, 0, 30, 7] },
  { room: 'Hall', step: 1, box: [0, 7.4, 30, 10] },
  { room: 'Stock', step: 3, box: [0, 10.4, 13, 18] },
  { room: 'Meeting room', step: 1, box: [13.4, 10.4, 20, 18] },
  { room: 'Training room', step: 2, box: [20.4, 10.4, 30, 18] },
].map(({ room, step, box: [left = 0, top = 0, right = 0, bottom = 0] }) => ({
  type: 'Feature' as const,
  properties: { room, step: `${step}` },
  geometry: {
    type: 'Polygon' as const,
    coordinates: [
      [
        [left, top],
        [left, bottom],
        [right, bottom],
        [right, top],
        [left, top],
      ],
    ],
  },
}));

const floorIn = (range: readonly string[]) =>
  defineChart({
    marks: [
      geoShape(rooms, {
        projection: { type: geoIdentity, fit: 'data', inset: 2 },
        key: ({ properties }) => properties.room,
        color: ({ properties }) => properties.step,
      }),
    ],
    scales: { x: null, y: null },
    color: { domain: ['1', '2', '3', '4', '5'], range },
    ...still,
  });
const brightFloor = floorIn(
  ['sky', 'orange', 'teal', 'amber', 'petrol'].map((name) => `var(--chart-${name})`)
);
const shadedFloor = floorIn(
  [10, 28, 50, 74, 100].map(
    (part) => `color-mix(in oklab, var(--chart-petrol) ${part}%, var(--background))`
  )
);

export const BrightFloor = () => (
  <Chart
    ariaLabel="A floor where every step has another color"
    className="w-full"
    definition={brightFloor}
    height={190}
  />
);
export const ShadedFloor = () => (
  <Chart
    ariaLabel="A floor in shades of one color"
    className="w-full"
    definition={shadedFloor}
    height={190}
  />
);
