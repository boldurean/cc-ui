import { barY, defineChart, link } from '@tanstack/charts';
import { decorative } from '@tanstack/charts/mark/decorative';
import { scaleBand } from '@tanstack/charts/scales/band';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
import { Chart } from '@/registry/default/ui/charts';

const prices = [
  ['Dec 1', 182, 189, 179, 186],
  ['Dec 2', 186, 194, 184, 192],
  ['Dec 3', 192, 195, 186, 188],
  ['Dec 4', 188, 191, 180, 182],
  ['Dec 7', 182, 190, 181, 189],
  ['Dec 8', 189, 199, 188, 197],
  ['Dec 9', 197, 206, 195, 204],
  ['Dec 10', 204, 207, 198, 200],
  ['Dec 11', 200, 203, 192, 194],
  ['Dec 14', 194, 202, 193, 201],
  ['Dec 15', 201, 211, 200, 209],
  ['Dec 16', 209, 214, 205, 212],
  ['Dec 17', 212, 213, 203, 206],
  ['Dec 18', 206, 217, 205, 215],
].map(([day, open, high, low, close]) => ({
  day: `${day}`,
  open: Number(open),
  high: Number(high),
  low: Number(low),
  close: Number(close),
}));
// A price that went up is a hollow box, so nobody has to tell green from orange.
const rises = ({ open, close }: (typeof prices)[number]) => close >= open;
const colorOf = (price: (typeof prices)[number]) =>
  rises(price) ? 'var(--chart-teal)' : 'var(--chart-orange)';

const definition = defineChart({
  marks: [
    decorative(
      link(prices, { x1: 'day', x2: 'day', y1: 'low', y2: 'high', key: 'day', stroke: colorOf })
    ),
    barY(prices, {
      x: 'day',
      y1: 'open',
      y2: 'close',
      fill: (price) => (rises(price) ? 'var(--background)' : colorOf(price)),
      stroke: colorOf,
      strokeWidth: 1.5,
      maxThickness: 14,
      radius: 2,
    }),
  ],
  scales: {
    x: {
      scale: () => scaleBand<string>().padding(0.3),
      axis: { ticks: { values: ['Dec 1', 'Dec 7', 'Dec 14', 'Dec 18'] } },
    },
    y: {
      scale: scaleLinear().domain([170, 220]),
      grid: true,
      axis: { ticks: { count: 5, format: (value) => `€${value}` } },
    },
  },
  focus: 'group-x',
  focusRing: false,
  tooltip: {
    use: tooltip,
    items: [
      { channel: 'x', label: 'Day' },
      { id: 'open', label: 'First', text: ({ datum }) => `€${datum.open}` },
      { id: 'high', label: 'Highest', text: ({ datum }) => `€${datum.high}` },
      { id: 'low', label: 'Lowest', text: ({ datum }) => `€${datum.low}` },
      { id: 'close', label: 'Last', text: ({ datum }) => `€${datum.close}` },
    ],
  },
});

export function CandlestickChart1() {
  return (
    <Chart
      ariaLabel="Price of a memory module on 14 days in December"
      definition={definition}
      height={280}
    />
  );
}
