'use client';

import { barY, colorLegend, colorLegendItems, defineChart } from '@tanstack/charts';
import { scaleBand } from '@tanstack/charts/scales/band';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
import { Chart } from '@/registry/default/ui/charts';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/registry/default/ui/table';
import { Tabs, TabsList, TabsPanel, TabsTab } from '@/registry/default/ui/tabs';

const sites = [
  { site: 'Dublin', Laptops: 214, Screens: 188, Phones: 96 },
  { site: 'Leeds', Laptops: 131, Screens: 117, Phones: 42 },
  { site: 'Bristol', Laptops: 98, Screens: 84, Phones: 51 },
  { site: 'Cork', Laptops: 62, Screens: 57, Phones: 23 },
];
const kinds = ['Laptops', 'Screens', 'Phones'] as const;
const devices = sites.flatMap((row) =>
  kinds.map((kind) => ({ site: row.site, kind, count: row[kind] }))
);

const definition = defineChart({
  marks: [
    barY(devices, {
      x: 'site',
      y: 'count',
      color: 'kind',
      maxThickness: 48,
      radius: { end: 4 },
      stroke: 'var(--background)',
      strokeWidth: 1,
    }),
  ],
  scales: {
    x: { scale: () => scaleBand<string>().padding(0.3) },
    y: { scale: scaleLinear().domain([0, 500]), grid: true, axis: { ticks: { count: 5 } } },
  },
  color: { legend: colorLegend({ items: colorLegendItems({ justify: 'start', gap: 16 }) }) },
  focus: 'group-x',
  focusRing: false,
  tooltip,
});

const Numbers = () => (
  <Table>
    <TableHeader>
      <TableRow>
        <TableHead>Site</TableHead>
        {kinds.map((kind) => (
          <TableHead className="text-end" key={kind}>
            {kind}
          </TableHead>
        ))}
        <TableHead className="text-end">Total</TableHead>
      </TableRow>
    </TableHeader>
    <TableBody>
      {sites.map((row) => (
        <TableRow key={row.site}>
          <TableCell className="font-medium">{row.site}</TableCell>
          {kinds.map((kind) => (
            <TableCell className="text-end" key={kind}>
              {row[kind]}
            </TableCell>
          ))}
          <TableCell className="text-end font-medium">
            {kinds.reduce((sum, kind) => sum + row[kind], 0)}
          </TableCell>
        </TableRow>
      ))}
    </TableBody>
  </Table>
);

export function BarChart15() {
  return (
    <Tabs className="w-full max-w-2xl" defaultValue="chart">
      <Frame className="w-full">
        <FrameHeader className="h-12 flex-row items-center justify-between gap-4 px-4 py-0">
          <FrameTitle>Devices by site</FrameTitle>
          <div className="shrink-0">
            <TabsList>
              <TabsTab value="chart">Chart</TabsTab>
              <TabsTab value="table">Table</TabsTab>
            </TabsList>
          </div>
        </FrameHeader>
        <FramePanel className="min-h-73 p-4">
          <TabsPanel value="chart">
            <Chart
              ariaLabel="Laptops, screens and phones at four sites"
              definition={definition}
              height={260}
            />
          </TabsPanel>
          <TabsPanel value="table">
            <Numbers />
          </TabsPanel>
        </FramePanel>
      </Frame>
    </Tabs>
  );
}
