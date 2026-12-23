import { barY, defineChart, link } from '@tanstack/charts';
import { decorative } from '@tanstack/charts/mark/decorative';
import { scaleBand } from '@tanstack/charts/scales/band';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
import { Badge } from '@/registry/default/ui/badge';
import { Chart } from '@/registry/default/ui/charts';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';

const floor = 720;
// The first, the highest, the lowest and the last price of each day, and how many were sold.
const days = [
  [1010, 1010, 1001, 1001, 32],
  [1001, 1004, 971, 980, 57],
  [980, 989, 959, 967, 49],
  [967, 969, 954, 962, 48],
  [962, 973, 919, 934, 80],
  [934, 937, 907, 913, 52],
  [913, 914, 888, 904, 54],
  [904, 933, 900, 922, 35],
  [922, 934, 909, 927, 25],
  [927, 928, 896, 912, 62],
  [912, 917, 902, 903, 39],
  [903, 905, 884, 885, 61],
  [885, 891, 871, 883, 25],
  [883, 908, 878, 900, 34],
  [900, 920, 897, 914, 28],
  [914, 922, 893, 908, 41],
  [908, 930, 904, 915, 25],
  [915, 929, 908, 916, 18],
  [916, 932, 902, 930, 23],
  [930, 938, 910, 923, 38],
  [923, 935, 904, 905, 43],
  [905, 921, 895, 909, 18],
  [909, 929, 895, 917, 25],
  [917, 932, 900, 902, 64],
].map(([first = 0, high = 0, low = 0, last = 0, sold = 0], index) => ({
  day: `Nov ${index + 1}`,
  first,
  high,
  low,
  last,
  sold,
}));
const saved = (days.at(0)?.first ?? 0) - (days.at(-1)?.last ?? 0);

// A price that went up is a hollow box, so nobody has to tell green from orange.
const rises = ({ first, last }: (typeof days)[number]) => last >= first;
const colorOf = (price: (typeof days)[number]) =>
  rises(price) ? 'var(--chart-teal)' : 'var(--chart-orange)';
const euros = (price: number) => `€${price.toLocaleString('en')}`;

const definition = defineChart({
  marks: [
    // The gray bars stand on the floor of the same chart. They show a shape, the tooltip the number.
    decorative(
      barY(days, {
        x: 'day',
        y1: () => floor,
        y2: ({ sold }) => floor + sold,
        fill: 'var(--chart-soft)',
        maxThickness: 14,
        radius: 2,
      })
    ),
    decorative(
      link(days, { x1: 'day', x2: 'day', y1: 'low', y2: 'high', key: 'day', stroke: colorOf })
    ),
    barY(days, {
      x: 'day',
      y1: 'first',
      y2: 'last',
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
      axis: { ticks: { values: ['Nov 1', 'Nov 8', 'Nov 16', 'Nov 24'] } },
    },
    y: {
      scale: scaleLinear().domain([floor, 1060]),
      grid: true,
      axis: { ticks: { values: [800, 900, 1000], format: euros } },
    },
  },
  focus: 'group-x',
  focusRing: false,
  tooltip: {
    use: tooltip,
    items: [
      { channel: 'x', label: 'Day' },
      { id: 'first', label: 'First', text: ({ datum }) => euros(datum.first) },
      { id: 'last', label: 'Last', text: ({ datum }) => euros(datum.last) },
      { id: 'sold', label: 'Sold', text: ({ datum }) => `${datum.sold}` },
    ],
  },
});

export function CandlestickChart5() {
  return (
    <Frame className="w-full max-w-2xl">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-4 px-4 py-0">
        <FrameTitle>Laptop LT-14 in November</FrameTitle>
        <Badge variant="success">€{saved} cheaper</Badge>
      </FrameHeader>
      <FramePanel className="p-4">
        <Chart
          ariaLabel={`Price of a laptop on ${days.length} days, and how many were sold. It is ${saved} euros cheaper now`}
          definition={definition}
          height={250}
        />
        <p className="mt-3 flex items-center gap-2 text-muted-foreground text-sm">
          <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-(--chart-soft)" />
          Sold on that day. More people buy when the price falls.
        </p>
      </FramePanel>
    </Frame>
  );
}
