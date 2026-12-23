import { d3Curve, defineChart, dot, link, text } from '@tanstack/charts';
import { decorative } from '@tanstack/charts/mark/decorative';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
import { curveBumpX } from 'd3-shape';
import { Button } from '@/registry/default/ui/button';
import { Chart } from '@/registry/default/ui/charts';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';

// Each service has a place, from the one people see to the one that keeps the data.
const services = [
  { name: 'Website', seconds: 4.6, x: 0, y: 0 },
  { name: 'App', seconds: 4.8, x: 0, y: 1 },
  { name: 'Mail', seconds: 0.3, x: 0, y: 2 },
  { name: 'Login', seconds: 4.4, x: 1, y: 0.5 },
  { name: 'Search', seconds: 4.2, x: 1, y: 1.5 },
  { name: 'Directory', seconds: 0.1, x: 2, y: 0 },
  { name: 'Database', seconds: 4, x: 2, y: 1 },
  { name: 'Files', seconds: 0.2, x: 2, y: 2 },
  { name: 'Storage', seconds: 0.1, x: 3, y: 1.5 },
].map((service) => ({ ...service, state: service.seconds > 1 ? 'Slow' : 'Fast' }));
const cause = 'Database';

const calls = [
  { from: 'Website', to: 'Login' },
  { from: 'App', to: 'Login' },
  { from: 'App', to: 'Search' },
  { from: 'Mail', to: 'Search' },
  { from: 'Login', to: 'Directory' },
  { from: 'Login', to: 'Database' },
  { from: 'Search', to: 'Database' },
  { from: 'Search', to: 'Files' },
  { from: 'Database', to: 'Storage' },
  { from: 'Files', to: 'Storage' },
].flatMap(({ from, to }) => {
  const start = services.find(({ name }) => name === from);
  const end = services.find(({ name }) => name === to);
  if (!start || !end) return [];

  return [
    {
      id: `${from} ${to}`,
      waits: start.state === 'Slow' && end.state === 'Slow',
      x1: start.x,
      y1: start.y,
      x2: end.x,
      y2: end.y,
    },
  ];
});

const definition = defineChart({
  marks: [
    decorative(
      link(calls, {
        x1: 'x1',
        y1: 'y1',
        x2: 'x2',
        y2: 'y2',
        key: 'id',
        curve: d3Curve(curveBumpX),
        stroke: ({ waits }) => (waits ? 'var(--chart-orange)' : 'var(--chart-soft)'),
        strokeWidth: 1.5,
      })
    ),
    decorative(
      dot(
        services.filter(({ name }) => name === cause),
        { x: 'x', y: 'y', r: 9, fill: 'none', stroke: 'var(--chart-orange)', strokeWidth: 1.5 }
      )
    ),
    dot(services, { x: 'x', y: 'y', key: 'name', r: 4.5, color: 'state' }),
    decorative(
      text(services, { x: 'x', y: 'y', text: 'name', key: 'name', dy: -17, fontSize: 12 })
    ),
  ],
  scales: {
    x: { scale: scaleLinear().domain([-0.25, 3.25]), axis: false },
    y: { scale: scaleLinear().domain([2.2, -0.35]), axis: false },
  },
  color: { domain: ['Fast', 'Slow'], range: ['var(--chart-petrol)', 'var(--chart-orange)'] },
  margin: 4,
  tooltip: {
    use: tooltip,
    items: [
      { id: 'service', label: 'Service', text: ({ datum }) => datum.name },
      { id: 'answer', label: 'Answers in', text: ({ datum }) => `${datum.seconds} s` },
    ],
  },
});

export function Network6() {
  return (
    <Frame className="@container w-full max-w-2xl">
      <FrameHeader className="h-12 flex-row items-center px-4 py-0">
        <FrameTitle>Why the login is slow</FrameTitle>
      </FrameHeader>
      <FramePanel className="grid @xl:grid-cols-[1fr_11rem] gap-5 p-4">
        <Chart
          ariaLabel="Nine services and who calls whom. The database is slow, and four services wait for it"
          definition={definition}
          height={230}
          initialWidth={434}
        />
        <div className="flex flex-col items-start gap-3 text-sm">
          <div>
            <p className="font-medium">{cause}</p>
            <p className="text-muted-foreground">Answers in 4 seconds</p>
          </div>
          <p className="text-muted-foreground">
            The login, the search, the website and the app wait for it.
          </p>
          <Button className="mt-auto" size="sm" variant="outline">
            Open the database
          </Button>
        </div>
      </FramePanel>
    </Frame>
  );
}
