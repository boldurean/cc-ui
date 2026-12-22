'use client';

import { defineChart, lineY } from '@tanstack/charts';
import { controlledSignal } from '@tanstack/charts/interaction/signal';
import { type ZoomXChange, type ZoomXWindow, zoomX } from '@tanstack/charts/interaction/zoom';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { scaleUtc } from '@tanstack/charts/scales/time';
import { useMemo, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Chart } from '@/registry/default/ui/charts';

const day = (index: number) => new Date(Date.UTC(2026, 0, 1 + index));
const alerts = Array.from({ length: 350 }, (_, index) => ({
  date: day(index),
  count: Math.round(
    34 + Math.sin(index / 9) * 14 + Math.sin(index / 47) * 11 + Math.sin(index * 2.3) * 6
  ),
}));
const year: ZoomXWindow<Date> = { start: day(0), end: day(349) };

type View = { days: ZoomXWindow<Date>; svgAnimation: false | { duration: number } };

// Under the fingers of people the chart answers at once. Only the button sends it on a way of its own.
const byHand = (days: ZoomXWindow<Date>): View => ({ days, svgAnimation: false });
const byButton = (days: ZoomXWindow<Date>): View => ({ days, svgAnimation: { duration: 400 } });

const chartOf = ({ days, svgAnimation }: View, onChange: (next: ZoomXWindow<Date>) => void) =>
  defineChart({
    svgAnimation,
    marks: [lineY(alerts, { x: 'date', y: 'count', strokeWidth: 1.5 })],
    scales: {
      x: { scale: scaleUtc().domain([days.start, days.end]), axis: { ticks: { count: 5 } } },
      y: { scale: scaleLinear().domain([0, 80]), grid: true, axis: { ticks: { count: 4 } } },
    },
    controls: [
      zoomX({
        window: controlledSignal<ZoomXWindow<Date>, ZoomXChange<Date>>(days, onChange),
        extent: [year.start, year.end],
        scaleExtent: [1, 24],
        // Without a key the wheel goes on scrolling the page.
        wheelActivation: 'modifier',
        ariaLabel: 'Days to look at',
      }),
    ],
    clip: true,
  });

export function InteractiveChart2() {
  const [view, setView] = useState(byHand(year));
  const definition = useMemo(() => chartOf(view, (days) => setView(byHand(days))), [view]);

  return (
    <div className="grid w-full gap-3">
      <div className="flex items-center justify-between gap-3">
        <p className="text-muted-foreground text-sm">
          Pinch, or hold Ctrl or ⌘ and scroll, to zoom in.
        </p>
        <Button onClick={() => setView(byButton(year))} size="sm" variant="outline">
          Whole year
        </Button>
      </div>
      <Chart ariaLabel="Alerts on each day of 2026" definition={definition} height={240} />
    </div>
  );
}
