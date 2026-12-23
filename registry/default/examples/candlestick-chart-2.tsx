import { barY, defineChart, link, ruleY } from '@tanstack/charts';
import { decorative } from '@tanstack/charts/mark/decorative';
import { scaleBand } from '@tanstack/charts/scales/band';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
import { Badge } from '@/registry/default/ui/badge';
import { Button } from '@/registry/default/ui/button';
import { Chart } from '@/registry/default/ui/charts';
import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';

const limit = 200;
const weeks = [
  { week: 'Oct 5', first: 164, high: 171, low: 161, last: 169 },
  { week: 'Oct 12', first: 169, high: 174, low: 165, last: 167 },
  { week: 'Oct 19', first: 167, high: 170, low: 158, last: 160 },
  { week: 'Oct 26', first: 160, high: 168, low: 157, last: 166 },
  { week: 'Nov 2', first: 166, high: 179, low: 165, last: 177 },
  { week: 'Nov 9', first: 177, high: 183, low: 172, last: 175 },
  { week: 'Nov 16', first: 175, high: 188, low: 174, last: 186 },
  { week: 'Nov 23', first: 186, high: 190, low: 178, last: 181 },
  { week: 'Nov 30', first: 181, high: 195, low: 179, last: 192 },
  { week: 'Dec 7', first: 192, high: 207, low: 188, last: 194 },
  { week: 'Dec 14', first: 194, high: 217, low: 193, last: 215 },
];
// A price that went up is a hollow box, so nobody has to tell green from orange.
const rises = ({ first, last }: (typeof weeks)[number]) => last >= first;
const colorOf = (price: (typeof weeks)[number]) =>
  rises(price) ? 'var(--chart-teal)' : 'var(--chart-orange)';

const definition = defineChart({
  marks: [
    ruleY([limit], { stroke: 'var(--muted-foreground)', strokeDasharray: '4 3' }),
    decorative(
      link(weeks, { x1: 'week', x2: 'week', y1: 'low', y2: 'high', key: 'week', stroke: colorOf })
    ),
    barY(weeks, {
      x: 'week',
      y1: 'first',
      y2: 'last',
      fill: (price) => (rises(price) ? 'var(--background)' : colorOf(price)),
      stroke: colorOf,
      strokeWidth: 1.5,
      maxThickness: 16,
      radius: 2,
    }),
  ],
  scales: {
    x: {
      scale: () => scaleBand<string>().padding(0.3),
      axis: { ticks: { values: ['Oct 5', 'Nov 2', 'Nov 30', 'Dec 14'] } },
    },
    y: {
      scale: scaleLinear().domain([150, 220]),
      grid: true,
      axis: { ticks: { values: [160, 180, 200, 220], format: (price) => `€${price}` } },
    },
  },
  focus: 'group-x',
  focusRing: false,
  tooltip: {
    use: tooltip,
    items: [
      { channel: 'x', label: 'Week of' },
      { id: 'first', label: 'First', text: ({ datum }) => `€${datum.first}` },
      { id: 'high', label: 'Highest', text: ({ datum }) => `€${datum.high}` },
      { id: 'low', label: 'Lowest', text: ({ datum }) => `€${datum.low}` },
      { id: 'last', label: 'Last', text: ({ datum }) => `€${datum.last}` },
    ],
  },
});

export function CandlestickChart2() {
  return (
    <Frame className="w-full max-w-2xl">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-4 px-4 py-0">
        <FrameTitle>Memory, 32 GB</FrameTitle>
        <p className="flex items-center gap-2">
          <span className="font-semibold tabular-nums">€215</span>
          <Badge variant="warning">+11% this week</Badge>
        </p>
      </FrameHeader>
      <FramePanel className="p-4">
        <Chart
          ariaLabel="Price of a memory module by week since October. It went over €200 in December"
          definition={definition}
          height={240}
        />
      </FramePanel>
      <FrameFooter className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 ps-4 pe-1 pt-2 pb-1 text-sm">
        <span className="text-muted-foreground">We buy below €{limit}, the dashed line</span>
        <Button className="ms-auto" size="sm" variant="outline">
          Tell me when it is below
        </Button>
      </FrameFooter>
    </Frame>
  );
}
