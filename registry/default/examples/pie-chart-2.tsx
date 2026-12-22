import { colorLegend, colorLegendItems, defineChart } from '@tanstack/charts';
import { pie, polar, radialArc } from '@tanstack/charts/polar';
import { tooltip } from '@tanstack/charts/tooltip';
import { Chart } from '@/registry/default/ui/charts';

const devices = [
  { kind: 'Laptops', count: 412 },
  { kind: 'Screens', count: 318 },
  { kind: 'Phones', count: 196 },
  { kind: 'Printers', count: 41 },
];
const total = devices.reduce((sum, { count }) => sum + count, 0);

const definition = defineChart({
  marks: [
    polar({
      scales: { angle: null, radius: null },
      marks: [
        radialArc(pie(devices, { value: 'count' }), {
          innerRadius: ({ radius }) => radius * 0.64,
          color: 'kind',
          key: 'kind',
          // The part gives the tooltip its title and its color.
          z: 'kind',
          stroke: 'var(--background)',
          strokeWidth: 2,
          states: [{ when: { focus: 'unmatched' }, style: { opacity: 0.4 } }],
        }),
      ],
    }),
  ],
  scales: { x: null, y: null },
  // The legend stands in the space below, so the ring keeps its middle at half of 248 px.
  margin: { top: 0, right: 0, bottom: 32, left: 0 },
  color: {
    legend: colorLegend({
      items: colorLegendItems({ justify: 'center', gap: 16 }),
      placement: 'bottom',
    }),
  },
  focusRing: false,
  tooltip: {
    use: tooltip,
    items: [{ field: 'count', label: 'Devices' }],
  },
});

export function PieChart2() {
  return (
    <div className="relative">
      <Chart ariaLabel="Devices by kind, 967 in all" definition={definition} height={280} />
      <div className="pointer-events-none absolute inset-x-0 top-0 grid h-62 place-content-center text-center">
        <span className="font-semibold text-2xl tabular-nums">{total}</span>
        <span className="text-muted-foreground text-xs">devices</span>
      </div>
    </div>
  );
}
