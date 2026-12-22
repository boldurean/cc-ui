'use client';

import { areaY, barY, defineChart, lineY } from '@tanstack/charts';
import { focusDisabled } from '@tanstack/charts/focus/disabled';
import { type BrushRange, type BrushXChange, brushX } from '@tanstack/charts/interaction/brush';
import { controlledSignal } from '@tanstack/charts/interaction/signal';
import { decorative } from '@tanstack/charts/mark/decorative';
import { scaleBand } from '@tanstack/charts/scales/band';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
import { useMemo, useState } from 'react';
import { Chart } from '@/registry/default/ui/charts';
import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';
import { RadioGroupPrimitive, RadioPrimitive } from '@/registry/default/ui/radio-group';
import { SegmentedControl, SegmentedControlItem } from '@/registry/default/ui/segmented-control';

const year = [
  252, 206, 247, 286, 236, 273, 305, 248, 279, 303, 239, 265, 282, 213, 236, 250, 181, 205, 220,
  153, 183, 202, 142, 179, 204, 151, 196, 227, 179, 229, 262, 217, 268, 299, 252, 300, 326, 274,
  316, 334, 275, 311, 322, 256, 288, 294, 226, 257, 261, 194, 229, 236,
].map((tickets, index) => ({ tickets, week: index + 1 }));
const weeks = year.map(({ week }) => week);
type Weeks = BrushRange<number>;

const spans = [
  { name: 'Month', length: 4 },
  { name: 'Quarter', length: 13 },
  { name: 'Year', length: 52 },
];
const spanOf = ({ start, end }: Weeks) =>
  spans.find(({ length }) => length === end - start + 1)?.name ?? null;
/** As many weeks as asked for, up to the same last week where there is room for them. */
const withSpan = ({ end }: Weeks, length: number): Weeks => {
  const last = Math.max(end, length);
  return { start: last - length + 1, end: last };
};

type View = { range: Weeks; svgAnimation: false | { duration: number } };
// While people drag the window the bars answer at once. Only a button sends them on a way of their own.
const byHand = (range: Weeks): View => ({ range, svgAnimation: false });
const byButton = (range: Weeks): View => ({ range, svgAnimation: { duration: 400 } });

const detailOf = (rows: typeof year, svgAnimation: View['svgAnimation']) =>
  defineChart(
    ({ width }) => ({
      marks: [
        barY(rows, {
          x: 'week',
          y: 'tickets',
          key: 'week',
          fill: 'var(--chart-petrol)',
          maxThickness: 36,
          radius: { end: 4 },
        }),
      ],
      scales: {
        x: {
          scale: () => scaleBand<number>().padding(0.25),
          // Each word takes about 28 px. With less room only every other week has its number.
          axis: {
            ticks: {
              values: rows
                .map(({ week }) => week)
                .filter((_, index) => index % Math.ceil((rows.length * 28) / width) === 0),
            },
          },
        },
        y: { scale: scaleLinear().domain([0, 400]), grid: true, axis: { ticks: { count: 2 } } },
      },
    }),
    {
      svgAnimation,
      focus: 'group-x',
      focusRing: false,
      tooltip: {
        use: tooltip,
        items: [
          { channel: 'x', label: 'Week' },
          { channel: 'y', label: 'Tickets' },
        ],
      },
    }
  );

const overviewOf = (range: Weeks, onChange: (next: Weeks) => void) =>
  defineChart({
    marks: [
      decorative(
        areaY(year, { x: 'week', y: 'tickets', fill: 'var(--chart-petrol)', fillOpacity: 0.12 })
      ),
      lineY(year, {
        x: 'week',
        y: 'tickets',
        stroke: 'var(--chart-petrol)',
        strokeWidth: 1.25,
      }),
    ],
    scales: {
      x: { scale: scaleLinear().domain([1, 52]), axis: false },
      y: { scale: scaleLinear().domain([0, 400]), axis: false },
    },
    margin: 0,
    focus: focusDisabled,
    keyboard: false,
    controls: [
      brushX({
        range: controlledSignal<Weeks, BrushXChange<number>>(range, onChange),
        values: weeks,
        format: (week) => `Week ${week}`,
        ariaLabel: 'Weeks to look at',
        startAriaLabel: 'From',
        endAriaLabel: 'To',
      }),
    ],
  });

export function MultipleCharts9() {
  const [{ range, svgAnimation }, setView] = useState(byHand({ start: 30, end: 42 }));
  const rows = useMemo(
    () => year.filter(({ week }) => week >= range.start && week <= range.end),
    [range]
  );
  const detail = useMemo(() => detailOf(rows, svgAnimation), [rows, svgAnimation]);
  const overview = useMemo(() => overviewOf(range, (next) => setView(byHand(next))), [range]);
  const mean = Math.round(rows.reduce((sum, { tickets }) => sum + tickets, 0) / rows.length);
  const words = `Weeks ${range.start} to ${range.end}, ${mean} tickets a week`;

  return (
    <Frame className="w-full max-w-2xl">
      <FrameHeader className="min-h-12 flex-row flex-wrap items-center justify-between gap-x-4 gap-y-1 ps-4 pe-2 py-2">
        <FrameTitle>A year of tickets</FrameTitle>
        <SegmentedControl
          aria-label="How many weeks"
          render={
            <RadioGroupPrimitive
              onValueChange={(value) => setView(byButton(withSpan(range, Number(value))))}
              value={spans.find(({ name }) => name === spanOf(range))?.length ?? null}
            />
          }
          size="sm"
        >
          {spans.map(({ name, length }) => (
            <SegmentedControlItem key={name} render={<RadioPrimitive.Root value={length} />}>
              {name}
            </SegmentedControlItem>
          ))}
        </SegmentedControl>
      </FrameHeader>
      <FramePanel className="grid gap-3 p-4">
        <Chart ariaLabel={words} definition={detail} height={180} />
        {/* The two sides of the window are as tall as the strip, not taller. */}
        <Chart
          ariaLabel="Tickets in all 52 weeks. Move the window to pick some"
          className="rounded-lg bg-muted [&_.handle]:[height:100%] [&_.handle]:[y:0px]"
          definition={overview}
          height={48}
        />
      </FramePanel>
      <FrameFooter aria-live="polite" className="px-4 py-3 text-muted-foreground text-sm">
        {words}
      </FrameFooter>
    </Frame>
  );
}
