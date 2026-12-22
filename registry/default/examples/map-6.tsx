'use client';

import { defineChart, rect, text } from '@tanstack/charts';
import { decorative } from '@tanstack/charts/mark/decorative';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
import { useMemo, useState } from 'react';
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

const freeDesks = [2, 5, 6, 9, 13, 14, 17, 20, 23];
// Four rows of six. Two desks stand side by side, then comes a way to walk.
const desks = Array.from({ length: 24 }, (_, index) => {
  const column = index % 6;
  const row = Math.floor(index / 6);
  const left = column * 4.6 + Math.floor(column / 2) * 1.2;
  const top = row * 4 + Math.floor(row / 2) * 1.6;

  return {
    desk: index + 1,
    state: freeDesks.includes(index + 1) ? 'Free' : 'Taken',
    left,
    top,
    right: left + 4.6,
    bottom: top + 4,
    x: left + 2.3,
    y: top + 2,
  };
});
const states = [
  { state: 'Free', color: 'var(--chart-petrol)' },
  { state: 'Taken', color: 'var(--chart-soft)' },
];

const box = { x1: 'left', x2: 'right', y1: 'top', y2: 'bottom', inset: 1, radius: 4 } as const;

const chartOf = (picked: number) =>
  defineChart({
    marks: [
      rect(desks, {
        ...box,
        key: 'desk',
        color: 'state',
        states: [{ when: { focus: 'primary' }, style: { stroke: 'var(--ring)', strokeWidth: 2 } }],
      }),
      // The picked desk has a line around it.
      decorative(
        rect(
          desks.filter(({ desk }) => desk === picked),
          {
            ...box,
            inset: 3,
            radius: 2,
            fill: 'none',
            stroke: 'var(--color-white)',
            strokeWidth: 1.5,
          }
        )
      ),
      decorative(
        text(desks, {
          x: 'x',
          y: 'y',
          text: ({ desk }) => `${desk}`,
          key: 'desk',
          fill: ({ state }) => (state === 'Free' ? 'var(--color-white)' : 'var(--foreground)'),
          fontSize: 12,
          fontWeight: 500,
        })
      ),
    ],
    scales: {
      x: { scale: scaleLinear().domain([0, 30]), axis: false },
      y: { scale: scaleLinear().domain([17.6, 0]), axis: false },
    },
    color: { domain: states.map(({ state }) => state), range: states.map(({ color }) => color) },
    margin: 0,
    focusRing: false,
    tooltip: {
      use: tooltip,
      items: [
        { id: 'desk', label: 'Desk', text: ({ datum }) => `${datum.desk}` },
        { id: 'state', label: 'Today', text: ({ datum }) => datum.state },
      ],
    },
  });

export function Map6() {
  const [picked, setPicked] = useState(9);
  const definition = useMemo(() => chartOf(picked), [picked]);

  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>
          {freeDesks.length} of {desks.length} desks are free
        </CardTitle>
        <CardDescription>Floor 2, today. Press one to pick it</CardDescription>
      </CardHeader>
      <CardPanel>
        <Chart
          ariaLabel={`${desks.length} desks on floor 2. Free are ${freeDesks.join(', ')}`}
          definition={definition}
          height={172}
          initialWidth={286}
          onSelect={(point) => point?.datum.state === 'Free' && setPicked(point.datum.desk)}
        />
      </CardPanel>
      <CardFooter>
        <CardDescription className="flex gap-4">
          {states.map(({ state, color }) => (
            <span className="flex items-center gap-2" key={state}>
              <span
                aria-hidden="true"
                className="size-2 rounded-full"
                style={{ backgroundColor: color }}
              />
              {state}
            </span>
          ))}
        </CardDescription>
        <Button size="sm" variant="outline">
          Book desk {picked}
        </Button>
      </CardFooter>
    </Card>
  );
}
