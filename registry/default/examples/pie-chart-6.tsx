import { colorLegend, colorLegendItems, defineChart } from '@tanstack/charts';
import { tooltip } from '@tanstack/charts/tooltip';
import { waffleY } from '@tanstack/charts/waffle';
import { Chart } from '@/registry/default/ui/charts';

// One square is one laptop out of a hundred.
const laptops = [
  { state: 'In use', share: 71 },
  { state: 'In stock', share: 16 },
  { state: 'In repair', share: 8 },
  { state: 'Lost', share: 5 },
];

const definition = defineChart({
  marks: [
    waffleY(laptops, {
      y: 'share',
      color: 'state',
      key: 'state',
      columns: 20,
      gap: 3,
      radius: 3,
      states: [{ when: { focus: 'unmatched' }, style: { opacity: 0.4 } }],
    }),
  ],
  scales: { x: null, y: null },
  color: { legend: colorLegend({ items: colorLegendItems({ justify: 'start', gap: 16 }) }) },
  focusRing: false,
  tooltip: {
    use: tooltip,
    items: [{ id: 'share', label: 'Share', text: ({ datum }) => `${datum.share}%` }],
  },
});

export function PieChart6() {
  return (
    <Chart
      ariaLabel="Where a hundred laptops are"
      className="max-w-md"
      definition={definition}
      height={170}
    />
  );
}
