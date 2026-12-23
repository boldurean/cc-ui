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

const definition = defineChart({
  marks: [
    polar({
      scales: { angle: null, radius: null },
      marks: [
        radialArc(pie(devices, { value: 'count' }), {
          innerRadius: 0,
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

export function PieChart1() {
  return <Chart ariaLabel="Devices by kind" definition={definition} height={280} />;
}
