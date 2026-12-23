import { areaY, defineChart, dot, lineY } from '@tanstack/charts';
import { focusDisabled } from '@tanstack/charts/focus/disabled';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { Chart } from '@/registry/default/ui/charts';
import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/registry/default/ui/table';

const chartOf = (values: number[], color: string) => {
  const points = values.map((value, index) => ({ index, value }));
  const low = Math.min(...values);
  const high = Math.max(...values);
  const room = (high - low) * 0.2;

  return defineChart({
    marks: [
      areaY(points, { x: 'index', y: 'value', y1: low - room, fill: color, fillOpacity: 0.12 }),
      lineY(points, { x: 'index', y: 'value', stroke: color, strokeWidth: 1.5 }),
      dot(points.slice(-1), { x: 'index', y: 'value', r: 2.5, fill: color }),
    ],
    scales: {
      x: { scale: scaleLinear, axis: false },
      y: { scale: scaleLinear().domain([low - room, high + room]), axis: false },
    },
    margin: 4,
    focus: focusDisabled,
    keyboard: false,
  });
};

// The line of a server that needs help is orange.
const servers = [
  { name: 'SRV-01', work: 'Mail', shares: [42, 44, 41, 47, 45, 49, 46, 52, 50, 48, 51, 49] },
  { name: 'SRV-02', work: 'Files', shares: [58, 61, 60, 66, 69, 72, 75, 79, 83, 86, 90, 94] },
  { name: 'SRV-03', work: 'Print', shares: [22, 19, 24, 21, 20, 23, 18, 22, 21, 19, 20, 21] },
  { name: 'SRV-04', work: 'Backups', shares: [71, 64, 68, 55, 59, 48, 51, 42, 44, 38, 36, 33] },
  { name: 'SRV-05', work: 'Phones', shares: [31, 33, 52, 34, 32, 55, 33, 35, 58, 34, 31, 36] },
].map(({ shares, ...server }) => {
  const now = shares.at(-1) ?? 0;

  return {
    ...server,
    now,
    before: shares.at(0) ?? 0,
    definition: chartOf(shares, now > 90 ? 'var(--chart-orange)' : 'var(--chart-petrol)'),
  };
});

export function Sparkline2() {
  return (
    <Frame className="@container w-full max-w-2xl">
      <FrameHeader className="h-12 flex-row items-center px-4 py-0">
        <FrameTitle>Memory in use</FrameTitle>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <Table aria-label="Memory in use on five servers">
          <TableHeader>
            <TableRow>
              <TableHead>Server</TableHead>
              <TableHead className="@max-md:hidden">Work</TableHead>
              <TableHead className="w-35">Last 12 hours</TableHead>
              <TableHead className="text-right">Now</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {servers.map(({ name, work, now, before, definition }) => (
              <TableRow key={name}>
                <TableCell className="font-medium">{name}</TableCell>
                <TableCell className="@max-md:hidden text-muted-foreground">{work}</TableCell>
                <TableCell className="py-2">
                  <Chart
                    ariaLabel={`${name}, from ${before}% to ${now}%`}
                    className="w-30"
                    definition={definition}
                    height={28}
                    initialWidth={120}
                  />
                </TableCell>
                <TableCell className="text-right font-medium">{now}%</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </FramePanel>
      <FrameFooter className="px-4 py-3 text-muted-foreground text-sm">
        SRV-02 is almost full
      </FrameFooter>
    </Frame>
  );
}
