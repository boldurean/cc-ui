import { barY, defineChart, tickY } from '@tanstack/charts';
import { decorative } from '@tanstack/charts/mark/decorative';
import { scaleBand } from '@tanstack/charts/scales/band';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
import { Badge } from '@/registry/default/ui/badge';
import { Chart } from '@/registry/default/ui/charts';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';

const months = [
  { month: 'Jul', spent: 18.2, budget: 22 },
  { month: 'Aug', spent: 16.4, budget: 22 },
  { month: 'Sep', spent: 27.9, budget: 24 },
  { month: 'Oct', spent: 21.3, budget: 24 },
  { month: 'Nov', spent: 23.1, budget: 24 },
  { month: 'Dec', spent: 28.6, budget: 26 },
];
const over = months.filter(({ spent, budget }) => spent > budget);
const left = months.reduce((sum, { spent, budget }) => sum + budget - spent, 0);
const euros = (thousands: number) => `€${Math.round(thousands * 1000).toLocaleString('en')}`;

const definition = defineChart({
  marks: [
    barY(months, {
      x: 'month',
      y: 'spent',
      fill: ({ spent, budget }) => (spent > budget ? 'var(--chart-orange)' : 'var(--chart-petrol)'),
      maxThickness: 40,
      radius: { end: 4 },
    }),
    decorative(
      tickY(months, {
        x: 'month',
        y: 'budget',
        key: 'month',
        stroke: 'var(--foreground)',
        strokeWidth: 2,
      })
    ),
  ],
  scales: {
    x: { scale: () => scaleBand<string>().padding(0.3) },
    y: {
      scale: scaleLinear().domain([0, 32]),
      grid: true,
      axis: { ticks: { count: 4, format: (thousands) => `€${thousands}k` } },
    },
  },
  focus: 'group-x',
  focusRing: false,
  tooltip: {
    use: tooltip,
    items: [
      { channel: 'x', label: 'Month' },
      { id: 'spent', label: 'Spent', text: ({ datum }) => euros(datum.spent) },
      { id: 'budget', label: 'Budget', text: ({ datum }) => euros(datum.budget) },
    ],
  },
});

export function BarChart13() {
  return (
    <Frame className="w-full max-w-2xl">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-4 px-4 py-0">
        <FrameTitle>Hardware costs</FrameTitle>
        <Badge variant="warning">{over.length} months over budget</Badge>
      </FrameHeader>
      <FramePanel className="grid gap-4 p-4">
        <Chart
          ariaLabel="Hardware costs by month against the budget. September and December are over it"
          definition={definition}
          height={240}
        />
        <p className="flex flex-wrap items-center gap-x-5 gap-y-1 text-muted-foreground text-sm">
          <span className="flex items-center gap-2">
            <span aria-hidden="true" className="h-0.5 w-4 bg-foreground" />
            Budget of the month
          </span>
          <span className="flex items-center gap-2">
            <span aria-hidden="true" className="size-2 rounded-full bg-(--chart-orange)" />
            Over it
          </span>
          <span className="ms-auto max-sm:ms-0">{euros(left)} left since July</span>
        </p>
      </FramePanel>
    </Frame>
  );
}
