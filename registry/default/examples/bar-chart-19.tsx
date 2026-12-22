import { barX, defineChart, text } from '@tanstack/charts';
import { decorative } from '@tanstack/charts/mark/decorative';
import { scaleBand } from '@tanstack/charts/scales/band';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tickX } from '@tanstack/charts/tick';
import { tooltip } from '@tanstack/charts/tooltip';
import { Badge } from '@/registry/default/ui/badge';
import { Chart } from '@/registry/default/ui/charts';
import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';

const goals = [
  { goal: 'First answer in 10 min', done: 82, promised: 80 },
  { goal: 'Solved in a day', done: 64, promised: 75 },
  { goal: 'Solved without a call back', done: 91, promised: 85 },
  { goal: 'People are happy', done: 88, promised: 90 },
];
const isShort = ({ done, promised }: { done: number; promised: number }) => done < promised;
const reached = goals.filter((goal) => !isShort(goal)).length;

const definition = defineChart({
  marks: [
    decorative(
      barX(goals, {
        x: () => 100,
        y: 'goal',
        fill: 'var(--chart-petrol)',
        fillOpacity: 0.1,
        maxThickness: 16,
        radius: 4,
      })
    ),
    barX(goals, {
      x: 'done',
      y: 'goal',
      fill: (goal) => (isShort(goal) ? 'var(--chart-orange)' : 'var(--chart-petrol)'),
      maxThickness: 8,
      radius: 3,
    }),
    decorative(
      tickX(goals, {
        x: 'promised',
        y: 'goal',
        key: 'goal',
        stroke: 'var(--foreground)',
        strokeWidth: 2,
        length: 24,
      })
    ),
    decorative(
      text(goals, {
        x: () => 100,
        y: 'goal',
        text: ({ done }) => `${done}%`,
        anchor: 'start',
        dx: 10,
        fontSize: 12,
        fontWeight: 600,
      })
    ),
  ],
  scales: {
    x: { scale: scaleLinear().domain([0, 100]), axis: false },
    y: { scale: () => scaleBand<string>().padding(0.2) },
  },
  margin: { top: 0, right: 44, bottom: 0, left: 142 },
  focus: 'group-y',
  focusRing: false,
  tooltip: {
    use: tooltip,
    items: [
      { field: 'goal', label: 'Goal' },
      { id: 'promised', label: 'Promised', text: ({ datum }) => `${datum.promised}%` },
      { id: 'done', label: 'Done', text: ({ datum }) => `${datum.done}%` },
    ],
  },
});

export function BarChart19() {
  return (
    <Frame className="w-full max-w-2xl">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-4 px-4 py-0">
        <FrameTitle>Help desk in December</FrameTitle>
        <Badge variant="warning">
          {reached} of {goals.length} goals reached
        </Badge>
      </FrameHeader>
      <FramePanel className="p-4">
        <Chart
          ariaLabel="Four goals of the help desk. Solved in a day and People are happy are not reached"
          definition={definition}
          height={170}
        />
      </FramePanel>
      <FrameFooter className="px-4 py-3 text-muted-foreground text-sm">
        The black line is the goal. Orange bars are not there yet.
      </FrameFooter>
    </Frame>
  );
}
