import { defineChart } from '@tanstack/charts';
import { decorative } from '@tanstack/charts/mark/decorative';
import { polar, radialBarAngle } from '@tanstack/charts/polar';
import { scaleBand } from '@tanstack/charts/scales/band';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
import {
  Card,
  CardDescription,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Chart } from '@/registry/default/ui/charts';

const courses = [
  { course: 'Networks', done: 100, color: 'var(--chart-teal)' },
  { course: 'Security', done: 60, color: 'var(--chart-petrol)' },
  { course: 'First aid', done: 25, color: 'var(--chart-amber)' },
];

const scales = {
  angle: { scale: scaleLinear().domain([0, 100]) },
  radius: {
    scale: () => scaleBand<string>().padding(0.24),
    range: [
      ({ radius }: { radius: number }) => radius * 0.34,
      ({ radius }: { radius: number }) => radius,
    ] as const,
  },
};

const definition = defineChart({
  marks: [
    decorative(
      polar({
        scales,
        marks: [
          radialBarAngle(courses, {
            angle: () => 100,
            radius: 'course',
            fill: 'var(--muted)',
            cornerRadius: 'full',
          }),
        ],
      })
    ),
    polar({
      scales,
      marks: [
        radialBarAngle(courses, {
          angle: 'done',
          radius: 'course',
          color: 'course',
          cornerRadius: 'full',
        }),
      ],
    }),
  ],
  scales: { x: null, y: null },
  color: {
    domain: courses.map(({ course }) => course),
    range: courses.map(({ color }) => color),
  },
  margin: 0,
  focusRing: false,
  tooltip: {
    use: tooltip,
    items: [
      { field: 'course', label: 'Course' },
      { id: 'done', label: 'Done', text: ({ datum }) => `${datum.done}%` },
    ],
  },
});

export function PieChart18() {
  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Your courses</CardTitle>
        <CardDescription>Until the end of January</CardDescription>
      </CardHeader>
      <CardPanel className="flex flex-wrap items-center gap-x-5 gap-y-4">
        <Chart
          ariaLabel="How much of each course is done. Networks is finished"
          className="w-32"
          definition={definition}
          height={128}
          initialWidth={128}
        />
        <ul className="grid min-w-32 flex-1 gap-2 text-sm">
          {courses.map(({ course, done, color }) => (
            <li className="flex items-center gap-2" key={course}>
              <span
                aria-hidden="true"
                className="size-2 rounded-full"
                style={{ backgroundColor: color }}
              />
              {course}
              <span className="ms-auto text-muted-foreground tabular-nums">{done}%</span>
            </li>
          ))}
        </ul>
      </CardPanel>
    </Card>
  );
}
