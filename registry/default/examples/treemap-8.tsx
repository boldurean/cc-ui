import { defineChart } from '@tanstack/charts';
import { treemap } from '@tanstack/charts/hierarchy/treemap';
import { tooltip } from '@tanstack/charts/tooltip';
import { Button } from '@/registry/default/ui/button';
import { Chart } from '@/registry/default/ui/charts';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';

const uses = [
  { use: 'Most people use it', color: 'var(--chart-petrol)', label: 'var(--color-white)' },
  { use: 'About half do', color: 'var(--chart-soft)', label: 'var(--foreground)' },
  { use: 'Only a few do', color: 'var(--chart-orange)', label: 'var(--color-black)' },
];
const [most, half, few] = uses.map(({ use }) => use);
const programs = [
  { path: 'Office', cost: 48, use: most },
  { path: 'Drawing', cost: 22, use: few },
  { path: 'Video calls', cost: 18, use: most },
  { path: 'Chat', cost: 14, use: half },
  { path: 'Backup', cost: 12, use: most },
  { path: 'Passwords', cost: 9, use: most },
  { path: 'Diagrams', cost: 8, use: few },
  { path: 'Notes', cost: 5, use: half },
];
const wasted = programs.reduce((sum, { cost, use }) => sum + (use === few ? cost : 0), 0);

const definition = defineChart({
  marks: [
    treemap(programs, {
      path: 'path',
      delimiter: '/',
      value: 'cost',
      color: ({ data }) => data?.use ?? '',
      label: 'name',
      labelFill: ({ data }) =>
        uses.find(({ use }) => use === data?.use)?.label ?? 'var(--foreground)',
      labelFontSize: 12,
      labelFontWeight: 500,
      inset: 1,
      radius: 4,
      states: [{ when: { focus: 'unmatched' }, style: { opacity: 0.4 } }],
    }),
  ],
  scales: { x: null, y: null },
  color: { domain: uses.map(({ use }) => use), range: uses.map(({ color }) => color) },
  margin: 0,
  focusRing: false,
  tooltip: {
    use: tooltip,
    items: [
      { id: 'program', label: 'Program', text: ({ datum }) => datum.name },
      { id: 'cost', label: 'Cost', text: ({ datum }) => `€${datum.value}k a year` },
      { id: 'use', label: 'Use', text: ({ datum }) => datum.data?.use ?? null },
    ],
  },
});

export function Treemap8() {
  return (
    <Frame className="@container w-full max-w-2xl">
      <FrameHeader className="h-12 flex-row items-center px-4 py-0">
        <FrameTitle>Programs we pay for</FrameTitle>
      </FrameHeader>
      <FramePanel className="grid @xl:grid-cols-[1fr_12rem] items-center gap-5 p-4">
        <Chart
          ariaLabel={`Eight programs by cost. ${wasted},000 euros go to programs few people open`}
          definition={definition}
          height={230}
          initialWidth={420}
        />
        <div className="grid justify-items-start gap-4 text-sm">
          <p className="text-muted-foreground">
            <span className="block font-bold text-2xl text-foreground tabular-nums">
              €{wasted}k
            </span>
            a year for programs few people open
          </p>
          <ul className="grid gap-1.5">
            {uses.map(({ use, color }) => (
              <li className="flex items-center gap-2" key={use}>
                <span
                  aria-hidden="true"
                  className="size-2 rounded-full"
                  style={{ backgroundColor: color }}
                />
                {use}
              </li>
            ))}
          </ul>
          <Button size="sm" variant="outline">
            See who does
          </Button>
        </div>
      </FramePanel>
    </Frame>
  );
}
