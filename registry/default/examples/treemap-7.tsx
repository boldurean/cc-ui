import { defineChart } from '@tanstack/charts';
import { treemap } from '@tanstack/charts/hierarchy/treemap';
import { tooltip } from '@tanstack/charts/tooltip';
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

const room = 512;
const folders = [
  { path: 'Video', size: 180, state: 'Needed' },
  { path: 'Downloads', size: 97, state: 'Can go' },
  { path: 'Programs', size: 88, state: 'Needed' },
  { path: 'System', size: 52, state: 'Needed' },
  { path: 'Photos', size: 41, state: 'Needed' },
];
const used = folders.reduce((sum, { size }) => sum + size, 0);

const definition = defineChart({
  marks: [
    treemap(folders, {
      path: 'path',
      delimiter: '/',
      value: 'size',
      color: ({ data }) => data?.state ?? 'Needed',
      label: 'name',
      labelFill: ({ data }) =>
        data?.state === 'Can go' ? 'var(--color-black)' : 'var(--foreground)',
      labelFontSize: 12,
      labelFontWeight: 500,
      inset: 1,
      radius: 4,
      states: [{ when: { focus: 'unmatched' }, style: { opacity: 0.4 } }],
    }),
  ],
  scales: { x: null, y: null },
  color: { domain: ['Needed', 'Can go'], range: ['var(--chart-soft)', 'var(--chart-orange)'] },
  margin: 0,
  focusRing: false,
  tooltip: {
    use: tooltip,
    items: [
      { id: 'folder', label: 'Folder', text: ({ datum }) => datum.name },
      { id: 'size', label: 'Size', text: ({ datum }) => `${datum.value} GB` },
    ],
  },
});

export function Treemap7() {
  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Your disk is almost full</CardTitle>
        <CardDescription>
          {used} of {room} GB
        </CardDescription>
      </CardHeader>
      <CardPanel>
        <Chart
          ariaLabel={`Five folders by size, ${used} GB in all. The old downloads can go`}
          definition={definition}
          height={190}
          initialWidth={286}
        />
      </CardPanel>
      <CardFooter>
        <CardDescription>97 GB of old downloads</CardDescription>
        <Button size="sm" variant="outline">
          Clean up
        </Button>
      </CardFooter>
    </Card>
  );
}
