import { barX, defineChart, text } from '@tanstack/charts';
import { decorative } from '@tanstack/charts/mark/decorative';
import { scaleBand } from '@tanstack/charts/scales/band';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
import { Badge } from '@/registry/default/ui/badge';
import { Chart } from '@/registry/default/ui/charts';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';

const servers = [
  { server: 'SRV-02, files', used: 7.5, size: 8 },
  { server: 'SRV-05, backups', used: 11.4, size: 16 },
  { server: 'SRV-01, mail', used: 2.1, size: 4 },
  { server: 'SRV-04, phones', used: 0.9, size: 4 },
  { server: 'SRV-03, web', used: 0.6, size: 2 },
];
const isAlmostFull = ({ used, size }: { used: number; size: number }) => used / size > 0.9;

const definition = defineChart({
  marks: [
    decorative(
      barX(servers, {
        x: 'size',
        y: 'server',
        fill: 'var(--chart-petrol)',
        fillOpacity: 0.12,
        maxThickness: 18,
        radius: 4,
      })
    ),
    barX(servers, {
      x: 'used',
      y: 'server',
      fill: (server) => (isAlmostFull(server) ? 'var(--chart-orange)' : 'var(--chart-petrol)'),
      maxThickness: 18,
      radius: 4,
    }),
    decorative(
      text(servers, {
        x: 'size',
        y: 'server',
        text: ({ used, size }) => `${used} of ${size} TB`,
        anchor: 'start',
        dx: 10,
        fontSize: 12,
        fontWeight: 500,
      })
    ),
  ],
  scales: {
    x: { scale: scaleLinear().domain([0, 16]), axis: false },
    y: { scale: () => scaleBand<string>().padding(0.2) },
  },
  margin: { top: 0, right: 92, bottom: 0 },
  focus: 'group-y',
  focusRing: false,
  tooltip: {
    use: tooltip,
    items: [
      { field: 'server', label: 'Server' },
      {
        id: 'free',
        label: 'Free',
        text: ({ datum }) => `${(datum.size - datum.used).toFixed(1)} TB`,
      },
      {
        id: 'share',
        label: 'In use',
        text: ({ datum }) => `${Math.round((datum.used / datum.size) * 100)}%`,
      },
    ],
  },
});

export function BarChart20() {
  return (
    <Frame className="w-full max-w-2xl">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-4 px-4 py-0">
        <FrameTitle>Room on the servers</FrameTitle>
        <Badge variant="warning">{servers.filter(isAlmostFull).length} almost full</Badge>
      </FrameHeader>
      <FramePanel className="p-4">
        <Chart
          ariaLabel="Used and free space on five servers. SRV-02 is almost full, 7.5 of 8 TB"
          definition={definition}
          height={190}
        />
      </FramePanel>
    </Frame>
  );
}
