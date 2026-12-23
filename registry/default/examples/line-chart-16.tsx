import { defineChart, dot, lineY, text } from '@tanstack/charts';
import { decorative } from '@tanstack/charts/mark/decorative';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { scalePoint } from '@tanstack/charts/scales/point';
import { tooltip } from '@tanstack/charts/tooltip';
import { Badge } from '@/registry/default/ui/badge';
import { Chart } from '@/registry/default/ui/charts';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const sums = {
  2025: [18, 39, 64, 92, 118, 141, 158, 181, 214, 243, 268, 280],
  2026: [22, 51, 80, 112, 149, 178, 203, 236, 271, 304, 330, 342],
};
const pointsOf = (year: keyof typeof sums) =>
  sums[year].map((laptops, index) => ({
    year: `${year}`,
    laptops,
    month: months.at(index) ?? '',
  }));
const before = pointsOf(2025);
const now = pointsOf(2026);
const sumNow = now.at(-1)?.laptops ?? 0;
const sumBefore = before.at(-1)?.laptops ?? 0;

// The name of a year stands at the end of its line, so the chart needs no legend.
const endOf = (points: typeof now, fill: string, fontWeight: number) => [
  decorative(dot(points.slice(-1), { x: 'month', y: 'laptops', r: 4, fill })),
  decorative(
    text(points.slice(-1), {
      x: 'month',
      y: 'laptops',
      text: 'year',
      anchor: 'start',
      dx: 10,
      fontSize: 12,
      fontWeight,
    })
  ),
];

const definition = defineChart({
  marks: [
    lineY(before, { x: 'month', y: 'laptops', z: 'year', stroke: 'var(--chart-gray)' }),
    lineY(now, {
      x: 'month',
      y: 'laptops',
      z: 'year',
      stroke: 'var(--chart-petrol)',
      strokeWidth: 2.5,
    }),
    ...endOf(before, 'var(--chart-gray)', 400),
    ...endOf(now, 'var(--chart-petrol)', 600),
  ],
  scales: {
    x: {
      scale: () => scalePoint<string>().domain(months),
      axis: { ticks: { values: ['Jan', 'Mar', 'May', 'Jul', 'Sep', 'Nov'] } },
    },
    y: { scale: scaleLinear().domain([0, 400]), grid: true, axis: { ticks: { count: 4 } } },
  },
  margin: { right: 44 },
  focus: 'group-x',
  tooltip,
});

export function LineChart16() {
  return (
    <Frame className="w-full max-w-2xl">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-4 px-4 py-0">
        <FrameTitle>Laptops handed out</FrameTitle>
        <Badge variant="success">+{Math.round((sumNow / sumBefore - 1) * 100)}%</Badge>
      </FrameHeader>
      <FramePanel className="grid gap-4 p-4">
        <p className="flex items-baseline gap-1.5 text-muted-foreground text-sm">
          <span className="font-bold text-3xl text-foreground tabular-nums">{sumNow}</span>
          so far, {sumNow - sumBefore} more than last year
        </p>
        <Chart
          ariaLabel="Laptops handed out since January, 2026 against 2025"
          definition={definition}
          height={230}
        />
      </FramePanel>
    </Frame>
  );
}
