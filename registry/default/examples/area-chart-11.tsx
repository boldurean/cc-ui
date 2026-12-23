import { areaY, defineChart, ruleY } from '@tanstack/charts';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { scalePoint } from '@tanstack/charts/scales/point';
import { tooltip } from '@tanstack/charts/tooltip';
import { Chart } from '@/registry/default/ui/charts';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';

const limit = 20;
const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const services = [
  {
    service: 'Servers',
    color: 'var(--chart-petrol)',
    spent: [6.1, 6.3, 6.2, 6.8, 7.1, 7.4, 7.6, 7.9, 8.2, 8.6, 8.9, 9.2],
  },
  {
    service: 'Storage',
    color: 'var(--chart-teal)',
    spent: [2.2, 2.4, 2.7, 2.9, 3.2, 3.6, 3.9, 4.3, 4.6, 5, 5.3, 5.7],
  },
  {
    service: 'Backups',
    color: 'var(--chart-amber)',
    spent: [1.2, 1.2, 1.5, 1.6, 1.8, 2, 2.1, 2.4, 2.6, 2.9, 3.2, 3.5],
  },
];
const costs = services.flatMap(({ service, spent }) =>
  spent.map((thousands, index) => ({ service, thousands, month: months.at(index) ?? '' }))
);

const definition = defineChart({
  marks: [
    areaY(costs, { x: 'month', y: 'thousands', color: 'service', fillOpacity: 1 }),
    ruleY([limit], { stroke: 'var(--foreground)', strokeDasharray: '4 4' }),
  ],
  scales: {
    x: {
      scale: () => scalePoint<string>().domain(months),
      axis: { ticks: { values: ['Jan', 'Mar', 'May', 'Jul', 'Sep', 'Nov'] } },
    },
    y: {
      scale: scaleLinear().domain([0, 24]),
      grid: true,
      axis: { ticks: { values: [0, 10, 20], format: (thousands) => `€${thousands}k` } },
    },
  },
  color: {
    domain: services.map(({ service }) => service),
    range: services.map(({ color }) => color),
  },
  focus: 'group-x',
  tooltip: {
    use: tooltip,
    items: ['x', 'group', { channel: 'y', text: ({ datum }) => `€${datum.thousands}k` }],
  },
});

export function AreaChart11() {
  return (
    <Frame className="@container w-full max-w-2xl">
      <FrameHeader className="h-12 flex-row items-center px-4 py-0">
        <FrameTitle>Cloud costs, 2026</FrameTitle>
      </FrameHeader>
      <FramePanel className="grid @xl:grid-cols-[1fr_12rem] items-center gap-x-6 gap-y-4 p-4">
        <Chart
          ariaLabel={`Costs of servers, storage and backups by month. All together stay below €${limit}k`}
          definition={definition}
          height={230}
          initialWidth={410}
        />
        <div className="grid gap-4 text-sm">
          <ul aria-label="Costs in December" className="grid gap-2">
            {services.toReversed().map(({ service, color, spent }) => (
              <li className="flex items-center gap-2" key={service}>
                <span
                  aria-hidden="true"
                  className="size-2 rounded-full"
                  style={{ backgroundColor: color }}
                />
                {service}
                <span className="ms-auto tabular-nums">€{spent.at(-1)}k</span>
              </li>
            ))}
          </ul>
          <p className="text-muted-foreground">
            Below the limit of €{limit}k. Storage grew the most.
          </p>
        </div>
      </FramePanel>
    </Frame>
  );
}
