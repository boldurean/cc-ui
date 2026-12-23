'use client';

import { defineChart, rect, text } from '@tanstack/charts';
import { decorative } from '@tanstack/charts/mark/decorative';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Chart } from '@/registry/default/ui/charts';
import {
  Frame,
  FrameDescription,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';

// Each room is a box with its corners in meters.
const rooms = [
  { room: 'Oak', until: '15:00', state: 'Free', box: [0, 0, 8, 7] },
  { room: 'Birch', until: '14:30', state: 'Taken', box: [8, 0, 17, 7] },
  { room: 'Maple', until: '16:30', state: 'Free', box: [17, 0, 22, 7] },
  { room: 'Willow', until: '17:00', state: 'Taken', box: [22, 0, 30, 7] },
  { room: 'Hall', until: '', state: 'Hall', box: [0, 7, 30, 10] },
  { room: 'Pine', until: '15:00', state: 'Taken', box: [0, 10, 13, 18] },
  { room: 'Elm', until: '14:15', state: 'Taken', box: [13, 10, 20, 18] },
  { room: 'Alder', until: '18:00', state: 'Free', box: [20, 10, 30, 18] },
].map(({ box: [left = 0, top = 0, right = 0, bottom = 0], ...room }) => ({
  ...room,
  left,
  top,
  right,
  bottom,
  x: (left + right) / 2,
  y: (top + bottom) / 2,
}));

const definition = defineChart({
  marks: [
    rect(rooms, {
      x1: 'left',
      x2: 'right',
      y1: 'top',
      y2: 'bottom',
      key: 'room',
      inset: 1,
      radius: 4,
      color: 'state',
      states: [{ when: { focus: 'primary' }, style: { stroke: 'var(--ring)', strokeWidth: 2 } }],
    }),
    decorative(
      text(rooms, {
        x: 'x',
        y: 'y',
        text: 'room',
        key: 'room',
        fill: ({ state }) => (state === 'Free' ? 'var(--color-white)' : 'var(--foreground)'),
        fontSize: 12,
        fontWeight: 500,
      })
    ),
  ],
  scales: {
    x: { scale: scaleLinear().domain([0, 30]), axis: false },
    y: { scale: scaleLinear().domain([18, 0]), axis: false },
  },
  color: {
    domain: ['Free', 'Taken', 'Hall'],
    range: ['var(--chart-petrol)', 'var(--chart-soft)', 'var(--muted)'],
  },
  margin: 0,
  focusRing: false,
  tooltip: {
    use: tooltip,
    items: [
      { field: 'room', label: 'Room' },
      { field: 'state', label: 'Now' },
      { id: 'until', label: 'Until', text: ({ datum }) => datum.until || null },
    ],
  },
});

const free = rooms.filter(({ state }) => state === 'Free');

const FreeRooms = ({ picked }: { picked: string }) => (
  <div className="flex h-full flex-col gap-3 text-sm">
    <p className="font-medium">Free now</p>
    <ul className="grid gap-1.5">
      {free.map(({ room, until }) => (
        <li className="flex justify-between gap-4" key={room}>
          <span className={room === picked ? 'font-medium' : undefined}>{room}</span>
          <span className="text-muted-foreground tabular-nums">until {until}</span>
        </li>
      ))}
    </ul>
    <Button className="mt-auto self-start" size="sm" variant="outline">
      Book {picked}
    </Button>
  </div>
);

export function Map2() {
  const [picked, setPicked] = useState('Alder');

  return (
    <Frame className="@container w-full max-w-2xl">
      <FrameHeader className="px-4">
        <FrameTitle>Find a room</FrameTitle>
        <FrameDescription>Floor 2, now. Press a free room to pick it</FrameDescription>
      </FrameHeader>
      <FramePanel className="grid @xl:grid-cols-[1fr_11rem] gap-5 p-4">
        <Chart
          ariaLabel="Eight rooms on floor 2. Oak, Maple and Alder are free now"
          definition={definition}
          height={260}
          initialWidth={434}
          onSelect={(point) => point?.datum.state === 'Free' && setPicked(point.datum.room)}
        />
        <div aria-live="polite">
          <FreeRooms picked={picked} />
        </div>
      </FramePanel>
    </Frame>
  );
}
