import { d3Curve, defineChart, link, rect, text } from '@tanstack/charts';
import { sankeyDiagram } from '@tanstack/charts/network/sankey';
import { tooltip } from '@tanstack/charts/tooltip';
import { curveBumpX } from 'd3-shape';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Chart } from '@/registry/default/ui/charts';

const answers = [
  { way: 'Chat', result: 'At once', questions: 78 },
  { way: 'Chat', result: 'Passed on', questions: 18 },
  { way: 'Mail', result: 'At once', questions: 34 },
  { way: 'Mail', result: 'Passed on', questions: 24 },
  { way: 'Phone', result: 'At once', questions: 26 },
  { way: 'Phone', result: 'Passed on', questions: 20 },
];
const sumOf = (rows: typeof answers) => rows.reduce((sum, { questions }) => sum + questions, 0);
const all = sumOf(answers);
const atOnce = sumOf(answers.filter(({ result }) => result === 'At once'));

const places = [...new Set(answers.flatMap(({ way, result }) => [way, result]))];
const colors = new Map([
  ['At once', 'var(--chart-teal)'],
  ['Passed on', 'var(--chart-amber)'],
]);
const colorOf = (id: string) => colors.get(id) ?? 'var(--chart-petrol)';

const definition = defineChart({
  marks: [
    sankeyDiagram({
      nodes: places.map((id) => ({ id })),
      links: answers,
      nodeKey: 'id',
      source: 'way',
      target: 'result',
      value: 'questions',
      nodeWidth: 8,
      nodePadding: 18,
      inset: { right: 92 },
      marks: (layout) =>
        [
          link(layout.links, {
            x1: 'x1',
            y1: 'y1',
            x2: 'x2',
            y2: 'y2',
            key: 'key',
            curve: d3Curve(curveBumpX),
            stroke: ({ targetNode }) => colorOf(targetNode.data.id),
            strokeOpacity: 0.24,
            strokeWidth: ({ width }) => Math.max(1, width),
            lineCap: 'butt',
          }),
          rect(layout.nodes, {
            x1: 'x0',
            x2: 'x1',
            y1: 'y0',
            y2: 'y1',
            key: 'key',
            inset: 0,
            radius: 2,
            color: ({ data }) => data.id,
          }),
          text(layout.nodes, {
            x: 'x1',
            y: 'y',
            text: ({ data, value }) => `${data.id} ${value}`,
            key: 'key',
            anchor: 'start',
            dx: 8,
            fontSize: 12,
            fontWeight: 500,
          }),
        ] as const,
    }),
  ],
  scales: { x: null, y: null },
  color: { domain: places, range: places.map(colorOf) },
  guides: false,
  tooltip: {
    use: tooltip,
    items: [
      {
        id: 'step',
        label: 'Step',
        text: ({ datum }) => (datum.kind === 'node' ? datum.data.id : null),
      },
      {
        id: 'way',
        label: 'By',
        text: ({ datum }) => (datum.kind === 'node' ? null : datum.data.way),
      },
      {
        id: 'result',
        label: 'Answer',
        text: ({ datum }) => (datum.kind === 'node' ? null : datum.data.result),
      },
      { id: 'amount', label: 'Questions', text: ({ datum }) => `${datum.value}` },
    ],
  },
});

export function Sankey5() {
  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>{Math.round((atOnce / all) * 100)}% solved at once</CardTitle>
        <CardDescription>{all} questions, last week</CardDescription>
      </CardHeader>
      <CardPanel>
        <Chart
          ariaLabel={`${all} questions from chat, mail and phone. ${atOnce} had an answer at once`}
          definition={definition}
          height={200}
          initialWidth={286}
        />
      </CardPanel>
      <CardFooter className="px-5 pb-3 text-muted-foreground text-sm">
        In the chat it is 81%
      </CardFooter>
    </Card>
  );
}
