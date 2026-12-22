import { barX, defineChart, text } from '@tanstack/charts';
import { decorative } from '@tanstack/charts/mark/decorative';
import { scaleBand } from '@tanstack/charts/scales/band';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tickX } from '@tanstack/charts/tick';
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

const projects = [
  { project: 'New office in Cork', done: 78, plan: 70 },
  { project: 'New phones', done: 45, plan: 60 },
  { project: 'December update', done: 88, plan: 85 },
  { project: 'Move of the backups', done: 30, plan: 55 },
  { project: 'New intranet', done: 62, plan: 60 },
];
const isLate = ({ done, plan }: { done: number; plan: number }) => done < plan;

const definition = defineChart({
  marks: [
    decorative(
      barX(projects, {
        x: () => 100,
        y: 'project',
        fill: 'var(--chart-petrol)',
        fillOpacity: 0.1,
        maxThickness: 16,
        radius: 4,
      })
    ),
    barX(projects, {
      x: 'done',
      y: 'project',
      fill: (project) => (isLate(project) ? 'var(--chart-orange)' : 'var(--chart-petrol)'),
      maxThickness: 8,
      radius: 3,
    }),
    decorative(
      tickX(projects, {
        x: 'plan',
        y: 'project',
        key: 'project',
        stroke: 'var(--foreground)',
        strokeWidth: 2,
        length: 24,
      })
    ),
    decorative(
      text(projects, {
        x: () => 100,
        y: 'project',
        text: ({ done }) => `${done}%`,
        anchor: 'start',
        dx: 10,
        fontSize: 12,
        fontWeight: 600,
      })
    ),
  ],
  scales: {
    x: {
      scale: scaleLinear().domain([0, 100]),
      axis: { ticks: { values: [0, 50, 100], format: (share) => `${share}%` } },
    },
    y: { scale: () => scaleBand<string>().padding(0.2) },
  },
  margin: { right: 44 },
  focus: 'group-y',
  focusRing: false,
  tooltip: {
    use: tooltip,
    items: [
      { field: 'project', label: 'Project' },
      { id: 'plan', label: 'Plan for today', text: ({ datum }) => `${datum.plan}%` },
      { id: 'done', label: 'Done', text: ({ datum }) => `${datum.done}%` },
    ],
  },
});

export function BarChart27() {
  return (
    <Frame className="w-full max-w-2xl">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-4 px-4 py-0">
        <FrameTitle>Are the projects on time</FrameTitle>
        <Badge variant="warning">{projects.filter(isLate).length} are late</Badge>
      </FrameHeader>
      <FramePanel className="p-4">
        <Chart
          ariaLabel="Five projects against the plan for today. New phones and Move of the backups are late"
          definition={definition}
          height={230}
        />
      </FramePanel>
      <FrameFooter className="flex items-center justify-between gap-4 ps-4 pe-1 pt-2 pb-1 text-muted-foreground text-sm">
        The line is where each one should be today
        <Button size="sm" variant="outline">
          Open the late ones
        </Button>
      </FrameFooter>
    </Frame>
  );
}
