import { defineChart, dot, rect } from '@tanstack/charts';
import { decorative } from '@tanstack/charts/mark/decorative';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
import { Button } from '@/registry/default/ui/button';
import { Chart } from '@/registry/default/ui/charts';
import {
  Frame,
  FrameDescription,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';

const oldFrom = 4;
const weakBelow = 60;
const laptops = [
  [0.4, 99],
  [0.7, 97],
  [1.1, 96],
  [1.3, 91],
  [1.8, 93],
  [2.1, 88],
  [2.4, 90],
  [2.6, 82],
  [2.9, 85],
  [3.2, 79],
  [3.4, 71],
  [3.7, 76],
  [4.1, 74],
  [4.4, 57],
  [4.7, 68],
  [5.1, 52],
  [5.3, 63],
  [5.6, 47],
  [6.2, 41],
  [6.6, 44],
].map(([age = 0, health = 0], index) => ({
  id: `LT-${1042 + index}`,
  age,
  health,
  state: age >= oldFrom && health < weakBelow ? 'Replace' : 'Keep',
}));
const weak = laptops.filter(({ state }) => state === 'Replace');

const definition = defineChart({
  marks: [
    decorative(
      rect([{ from: oldFrom, to: 7, low: 30, high: weakBelow }], {
        x1: 'from',
        x2: 'to',
        y1: 'low',
        y2: 'high',
        fill: 'var(--chart-orange)',
        fillOpacity: 0.08,
        radius: 4,
      })
    ),
    dot(laptops, { x: 'age', y: 'health', key: 'id', color: 'state', r: 5 }),
  ],
  scales: {
    x: {
      scale: scaleLinear().domain([0, 7]),
      axis: { label: 'Age in years', ticks: { count: 7 } },
    },
    y: {
      scale: scaleLinear().domain([30, 100]),
      grid: true,
      axis: { ticks: { count: 4, format: (health) => `${health}%` } },
    },
  },
  color: { domain: ['Keep', 'Replace'], range: ['var(--chart-petrol)', 'var(--chart-orange)'] },
  tooltip: {
    use: tooltip,
    items: [
      { field: 'id', label: 'Laptop' },
      { id: 'age', label: 'Age', text: ({ datum }) => `${datum.age} years` },
      { id: 'health', label: 'Battery', text: ({ datum }) => `${datum.health}%` },
    ],
  },
});

export function ScatterChart7() {
  return (
    <Frame className="w-full max-w-2xl">
      <FrameHeader className="px-4">
        <FrameTitle>Laptops and their batteries</FrameTitle>
        <FrameDescription>
          Older than {oldFrom} years and below {weakBelow}% is time for a new one
        </FrameDescription>
      </FrameHeader>
      <FramePanel className="p-4">
        <Chart
          ariaLabel={`Battery health of 20 laptops by age. ${weak.length} are old and weak`}
          definition={definition}
          height={260}
        />
      </FramePanel>
      <FrameFooter className="flex items-center justify-between gap-4 ps-4 pe-1 pt-2 pb-1 text-sm">
        <span className="text-muted-foreground">{weak.length} laptops to replace</span>
        <Button size="sm" variant="outline">
          Order {weak.length} laptops
        </Button>
      </FrameFooter>
    </Frame>
  );
}
