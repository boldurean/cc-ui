import { colorLegend, colorLegendItems, defineChart } from '@tanstack/charts';
import { geoShape } from '@tanstack/charts/geo';
import { tooltip } from '@tanstack/charts/tooltip';
import { geoIdentity } from 'd3-geo';
import { Chart } from '@/registry/default/ui/charts';

const levels = ['Free', 'Half full', 'Full'];
// Each room is a shape with corners in meters, the same GeoJSON a map of the world is made of.
const rooms = [
  { room: 'Server room', use: 'Full', box: [0, 0, 9, 7] },
  { room: 'Help desk', use: 'Half full', box: [9.4, 0, 18, 7] },
  { room: 'Workshop', use: 'Full', box: [18.4, 0, 30, 7] },
  { room: 'Hall', use: 'Free', box: [0, 7.4, 30, 10] },
  { room: 'Stock', use: 'Half full', box: [0, 10.4, 13, 18] },
  { room: 'Meeting room', use: 'Free', box: [13.4, 10.4, 20, 18] },
  { room: 'Training room', use: 'Half full', box: [20.4, 10.4, 30, 18] },
].map(({ room, use, box: [left = 0, top = 0, right = 0, bottom = 0] }) => ({
  type: 'Feature' as const,
  properties: { room, use },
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

const definition = defineChart({
  marks: [
    geoShape(rooms, {
      projection: { type: geoIdentity, fit: 'data', inset: 4 },
      key: ({ properties }) => properties.room,
      color: ({ properties }) => properties.use,
      states: [{ when: { focus: 'primary' }, style: { stroke: 'var(--ring)', strokeWidth: 2 } }],
    }),
  ],
  scales: { x: null, y: null },
  color: {
    domain: levels,
    range: [14, 45, 100].map(
      (part) => `color-mix(in oklab, var(--chart-petrol) ${part}%, var(--background))`
    ),
    legend: colorLegend({ items: colorLegendItems({ justify: 'start', gap: 16 }) }),
  },
  focusRing: false,
  tooltip: {
    use: tooltip,
    items: [
      { id: 'room', label: 'Room', text: ({ datum }) => datum.properties.room },
      { id: 'use', label: 'State', text: ({ datum }) => datum.properties.use },
    ],
  },
});

export function Map1() {
  return (
    <Chart
      ariaLabel="How full the rooms on the ground floor are"
      definition={definition}
      height={300}
    />
  );
}
