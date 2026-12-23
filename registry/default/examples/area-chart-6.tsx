import { areaY, defineChart, lineY, ruleY } from '@tanstack/charts';
import { decorative } from '@tanstack/charts/mark/decorative';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Chart } from '@/registry/default/ui/charts';

const used = [51, 53, 56, 58, 61, 63, 67, 69, 72, 75, 79, 82].map((share, week) => ({
  week: week - 11,
  share,
}));
// It grows by about 3.6% a week, so the line reaches the top in five weeks.
const ahead = [82, 85.6, 89.2, 92.8, 96.4, 100].map((share, week) => ({ week, share }));

const definition = defineChart({
  marks: [
    ruleY([100], { stroke: 'var(--chart-orange)', strokeDasharray: '4 3' }),
    decorative(areaY(used, { x: 'week', y: 'share', fillOpacity: 0.12 })),
    decorative(
      lineY(ahead, {
        x: 'week',
        y: 'share',
        stroke: 'var(--chart-petrol)',
        strokeDasharray: '4 3',
        lineCap: 'butt',
      })
    ),
    lineY(used, { x: 'week', y: 'share', stroke: 'var(--chart-petrol)' }),
  ],
  scales: {
    x: {
      scale: scaleLinear().domain([-11, 5]),
      axis: {
        ticks: {
          values: [-10, 0, 5],
          format: (week) =>
            week === 0 ? 'Today' : `${week > 0 ? '+' : '−'}${Math.abs(week)} weeks`,
        },
      },
    },
    y: {
      scale: scaleLinear().domain([0, 105]),
      grid: true,
      axis: { ticks: { values: [0, 50, 100], format: (share) => `${share}%` } },
    },
  },
  focus: 'nearest-x',
  tooltip: {
    use: tooltip,
    items: [{ id: 'share', label: 'Full', text: ({ datum }) => `${datum.share}%` }],
  },
});

export function AreaChart6() {
  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Backup storage</CardTitle>
        <CardAction className="font-semibold text-sm tabular-nums">82%</CardAction>
        <CardDescription>Full in about 5 weeks</CardDescription>
      </CardHeader>
      <CardPanel>
        <Chart
          ariaLabel="Backup storage grew from 51% to 82% in 12 weeks, and is full in about 5 more"
          definition={definition}
          height={160}
          initialWidth={286}
        />
      </CardPanel>
      <CardFooter className="justify-end">
        <Button size="sm" variant="outline">
          Order disks
        </Button>
      </CardFooter>
    </Card>
  );
}
