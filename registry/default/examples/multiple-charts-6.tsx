'use client';

import { defineChart, lineY } from '@tanstack/charts';
import { controlledSignal } from '@tanstack/charts/interaction/signal';
import { interactiveColorLegend } from '@tanstack/charts/legend';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { scalePoint } from '@tanstack/charts/scales/point';
import { tooltip } from '@tanstack/charts/tooltip';
import { useMemo, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Chart } from '@/registry/default/ui/charts';
import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';

const months = ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const sites = [
  { site: 'Dublin', color: 'var(--chart-petrol)', counts: [212, 188, 246, 291, 274, 318] },
  { site: 'Leeds', color: 'var(--chart-orange)', counts: [164, 171, 158, 182, 196, 181] },
  { site: 'Bristol', color: 'var(--chart-teal)', counts: [121, 98, 134, 117, 142, 128] },
  { site: 'Cork', color: 'var(--chart-amber)', counts: [74, 81, 69, 92, 88, 103] },
];
const names = sites.map(({ site }) => site);
const tickets = sites.flatMap(({ site, counts }) =>
  counts.map((count, index) => ({ site, count, month: months.at(index) ?? '' }))
);

const chartOf = (shown: readonly string[], onChange: (next: readonly string[]) => void) =>
  defineChart({
    // A line fades in and out. The others stay where they are.
    svgAnimation: { duration: 200, easing: 'ease-out' },
    marks: [lineY(tickets, { x: 'month', y: 'count', color: 'site' })],
    scales: {
      x: { scale: () => scalePoint<string>().domain(months) },
      // The scale stays the same, so the other lines do not jump when one goes.
      y: { scale: scaleLinear().domain([0, 350]), grid: true, axis: { ticks: { count: 4 } } },
    },
    color: {
      domain: names,
      range: sites.map(({ color }) => color),
      legend: interactiveColorLegend({
        placement: 'top',
        visible: controlledSignal(shown, (next) => onChange(next)),
        ariaLabel: 'Sites in the chart',
        emptyLabel: 'All sites are hidden',
      }),
    },
    focus: 'group-x',
    tooltip,
  });

const wordsFor = (hidden: string[]) => {
  if (hidden.length === 0) return 'All sites are there';
  if (hidden.length === 1) return `${hidden.at(0)} is hidden`;
  return `${hidden.slice(0, -1).join(', ')} and ${hidden.at(-1)} are hidden`;
};

export function MultipleCharts6() {
  const [shown, setShown] = useState<readonly string[]>(['Dublin', 'Leeds', 'Cork']);
  const definition = useMemo(() => chartOf(shown, setShown), [shown]);
  const hidden = names.filter((name) => !shown.includes(name));

  return (
    <Frame className="w-full max-w-2xl">
      <FrameHeader className="h-12 flex-row items-center px-4 py-0">
        <FrameTitle>New tickets by site</FrameTitle>
      </FrameHeader>
      <FramePanel className="p-4">
        <Chart
          ariaLabel={`New tickets from July to December in ${shown.join(', ')}`}
          definition={definition}
          height={280}
        />
      </FramePanel>
      <FrameFooter className="flex items-center justify-between gap-4 ps-4 pe-1 pt-2 pb-1 text-muted-foreground text-sm">
        {wordsFor(hidden)}
        <Button
          disabled={hidden.length === 0}
          onClick={() => setShown(names)}
          size="sm"
          variant="outline"
        >
          Show all
        </Button>
      </FrameFooter>
    </Frame>
  );
}
