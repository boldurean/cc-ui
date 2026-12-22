import { defineChart, dot, text } from '@tanstack/charts';
import { decorative } from '@tanstack/charts/mark/decorative';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
import { Chart } from '@/registry/default/ui/charts';

const sites = [
  { site: 'Dublin', people: 420, tickets: 310, devices: 610 },
  { site: 'Leeds', people: 280, tickets: 260, devices: 390 },
  { site: 'Cork', people: 150, tickets: 84, devices: 210 },
  { site: 'Galway', people: 90, tickets: 112, devices: 120 },
  { site: 'York', people: 210, tickets: 141, devices: 260 },
];

const definition = defineChart({
  marks: [
    dot(sites, {
      x: 'people',
      y: 'tickets',
      // The size of a circle is its area, so the radius grows with the square root.
      r: ({ devices }) => Math.sqrt(devices) * 1.8,
      fillOpacity: 0.24,
      stroke: 'var(--chart-petrol)',
      strokeWidth: 1.5,
    }),
    decorative(
      text(sites, { x: 'people', y: 'tickets', text: 'site', fontSize: 12, fontWeight: 500 })
    ),
  ],
  scales: {
    x: {
      scale: scaleLinear().domain([0, 500]),
      axis: { label: 'People at the site', ticks: { count: 5 } },
    },
    y: {
      scale: scaleLinear().domain([0, 400]),
      grid: true,
      axis: { label: 'Tickets', ticks: { count: 4 } },
    },
  },
  tooltip: { use: tooltip, items: ['x', 'y', { field: 'devices', label: 'Devices' }] },
});

export function ScatterChart2() {
  return (
    <Chart
      ariaLabel="People, tickets and devices at five sites"
      definition={definition}
      height={300}
    />
  );
}
