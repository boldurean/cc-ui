import { d3Curve, defineChart, dot, link, text } from '@tanstack/charts';
import { decorative } from '@tanstack/charts/mark/decorative';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
import { curveBumpX } from 'd3-shape';
import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Chart } from '@/registry/default/ui/charts';

const people = ['Tim Collins', 'Michael Lever', 'Fergal Coffey', 'Anthony Quane'];
const systems = ['Mail', 'Files', 'Phones', 'Backups'];
const skills = [
  { person: 'Tim Collins', system: 'Mail' },
  { person: 'Tim Collins', system: 'Phones' },
  { person: 'Michael Lever', system: 'Mail' },
  { person: 'Michael Lever', system: 'Files' },
  { person: 'Fergal Coffey', system: 'Files' },
  { person: 'Fergal Coffey', system: 'Phones' },
  { person: 'Anthony Quane', system: 'Phones' },
  { person: 'Anthony Quane', system: 'Backups' },
];
const knownBy = (name: string) => skills.filter(({ system }) => system === name);
const isWeak = (system: string) => knownBy(system).length === 1;

const lines = skills.map(({ person, system }) => ({
  id: `${person} ${system}`,
  weak: isWeak(system),
  x1: 0,
  y1: people.indexOf(person),
  x2: 1,
  y2: systems.indexOf(system),
}));
const left = people.map((name, y) => ({
  name,
  x: 0,
  y,
  state: 'Safe',
  others: skills.filter(({ person }) => person === name).map(({ system }) => system),
}));
const right = systems.map((name, y) => ({
  name,
  x: 1,
  y,
  state: isWeak(name) ? 'Weak' : 'Safe',
  others: knownBy(name).map(({ person }) => person),
}));

const definition = defineChart({
  marks: [
    decorative(
      link(lines, {
        x1: 'x1',
        y1: 'y1',
        x2: 'x2',
        y2: 'y2',
        key: 'id',
        curve: d3Curve(curveBumpX),
        stroke: ({ weak }) => (weak ? 'var(--chart-orange)' : 'var(--chart-soft)'),
        strokeWidth: 1.5,
      })
    ),
    dot([...left, ...right], { x: 'x', y: 'y', key: 'name', r: 4.5, color: 'state' }),
    decorative(text(left, { x: 'x', y: 'y', text: 'name', anchor: 'end', dx: -10, fontSize: 12 })),
    decorative(
      text(right, { x: 'x', y: 'y', text: 'name', anchor: 'start', dx: 10, fontSize: 12 })
    ),
  ],
  scales: {
    x: { scale: scaleLinear().domain([0, 1]), axis: false },
    y: { scale: scaleLinear().domain([3.3, -0.3]), axis: false },
  },
  color: { domain: ['Safe', 'Weak'], range: ['var(--chart-petrol)', 'var(--chart-orange)'] },
  margin: { top: 4, right: 62, bottom: 4, left: 96 },
  tooltip: {
    use: tooltip,
    items: [
      { id: 'name', label: 'Name', text: ({ datum }) => datum.name },
      {
        id: 'knows',
        label: 'Knows',
        text: ({ datum }) => (datum.x === 0 ? datum.others.join(', ') : null),
      },
      {
        id: 'known',
        label: 'Known by',
        text: ({ datum }) => (datum.x === 1 ? datum.others.join(', ') : null),
      },
    ],
  },
});

export function Network8() {
  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Who knows what</CardTitle>
        <CardDescription>Only one person knows the backups</CardDescription>
      </CardHeader>
      <CardPanel>
        <Chart
          ariaLabel="Four people and the four systems they know. Two or three know each one, but only one knows the backups"
          definition={definition}
          height={200}
          initialWidth={286}
        />
      </CardPanel>
      <CardFooter className="justify-end">
        <Button size="sm" variant="outline">
          Plan a training
        </Button>
      </CardFooter>
    </Card>
  );
}
