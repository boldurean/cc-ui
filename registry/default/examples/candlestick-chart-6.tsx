import { barY, defineChart, link, ruleY, text } from '@tanstack/charts';
import { decorative } from '@tanstack/charts/mark/decorative';
import { scaleBand } from '@tanstack/charts/scales/band';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
import { Chart } from '@/registry/default/ui/charts';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';

const short = new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric', timeZone: 'UTC' });
// The first, the highest, the lowest and the last rate of each week since June 29.
const weeks = [
  [1.06, 1.072, 1.051, 1.062],
  [1.062, 1.075, 1.051, 1.07],
  [1.07, 1.072, 1.06, 1.062],
  [1.062, 1.066, 1.059, 1.06],
  [1.06, 1.066, 1.054, 1.064],
  [1.064, 1.086, 1.061, 1.084],
  [1.084, 1.099, 1.073, 1.098],
  [1.098, 1.108, 1.09, 1.091],
  [1.091, 1.111, 1.089, 1.111],
  [1.111, 1.127, 1.105, 1.125],
  [1.125, 1.128, 1.115, 1.127],
  [1.127, 1.152, 1.123, 1.145],
  [1.145, 1.149, 1.138, 1.146],
  [1.146, 1.159, 1.138, 1.155],
  [1.155, 1.159, 1.141, 1.152],
  [1.152, 1.169, 1.15, 1.165],
  [1.165, 1.176, 1.157, 1.17],
  [1.17, 1.181, 1.169, 1.179],
  [1.179, 1.182, 1.176, 1.18],
  [1.18, 1.182, 1.165, 1.171],
  [1.171, 1.178, 1.163, 1.168],
  [1.168, 1.174, 1.163, 1.172],
  [1.172, 1.18, 1.147, 1.158],
  [1.158, 1.161, 1.146, 1.15],
  [1.15, 1.152, 1.139, 1.151],
  [1.151, 1.18, 1.148, 1.171],
].map(([first = 0, high = 0, low = 0, last = 0], index) => ({
  week: short.format(Date.UTC(2026, 5, 29 + index * 7)),
  first,
  high,
  low,
  last,
}));
const months = new Map([
  ['Jun 29', 'Jul'],
  ['Aug 31', 'Sep'],
  ['Oct 26', 'Nov'],
  ['Dec 21', 'Now'],
]);
const now = weeks.slice(-1);
const eurosFor = (dollars: number, rate = 1) => Math.round(dollars / rate);

// A rate that went up is a hollow box, so nobody has to tell green from orange.
const rises = ({ first, last }: (typeof weeks)[number]) => last >= first;
const colorOf = (rate: (typeof weeks)[number]) =>
  rises(rate) ? 'var(--chart-teal)' : 'var(--chart-orange)';
const dollars = (rate: number) => `$${rate.toFixed(2)}`;

const definition = defineChart({
  marks: [
    ruleY(
      now.map(({ last }) => last),
      { stroke: 'var(--muted-foreground)', strokeDasharray: '4 4' }
    ),
    decorative(
      link(weeks, { x1: 'week', x2: 'week', y1: 'low', y2: 'high', key: 'week', stroke: colorOf })
    ),
    barY(weeks, {
      x: 'week',
      y1: 'first',
      y2: 'last',
      fill: (rate) => (rises(rate) ? 'var(--background)' : colorOf(rate)),
      stroke: colorOf,
      strokeWidth: 1.5,
      maxThickness: 11,
      radius: 2,
    }),
    decorative(
      text(now, {
        x: 'week',
        y: 'last',
        text: ({ last }) => dollars(last),
        anchor: 'start',
        dx: 12,
        fontSize: 12,
        fontWeight: 600,
      })
    ),
  ],
  margin: { right: 40 },
  scales: {
    x: {
      scale: () => scaleBand<string>().padding(0.3),
      axis: { ticks: { values: [...months.keys()], format: (week) => months.get(week) ?? week } },
    },
    y: {
      scale: scaleLinear().domain([1, 1.24]),
      grid: true,
      axis: { ticks: { values: [1, 1.1, 1.2], format: dollars } },
    },
  },
  focus: 'group-x',
  focusRing: false,
  tooltip: {
    use: tooltip,
    items: [
      { channel: 'x', label: 'Week of' },
      { id: 'last', label: 'One euro', text: ({ datum }) => dollars(datum.last) },
      {
        id: 'laptop',
        label: 'Laptop of $1,000',
        text: ({ datum }) => `€${eurosFor(1000, datum.last)}`,
      },
    ],
  },
});

export function CandlestickChart6() {
  return (
    <Frame className="w-full max-w-2xl">
      <FrameHeader className="h-12 flex-row items-center px-4 py-0">
        <FrameTitle>One euro in dollars</FrameTitle>
      </FrameHeader>
      <FramePanel className="grid gap-4 p-4">
        <p className="text-muted-foreground text-sm">
          <span className="me-2 font-bold text-2xl text-foreground tabular-nums">
            €{eurosFor(1000, now.at(0)?.last)}
          </span>
          for a laptop of $1,000. In July it was €{eurosFor(1000, weeks.at(0)?.first)}
        </p>
        <Chart
          ariaLabel="How many dollars one euro buys, by week since July. It went from 1.06 to 1.17"
          definition={definition}
          height={230}
        />
      </FramePanel>
    </Frame>
  );
}
