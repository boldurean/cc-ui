'use client';

import { barX, defineChart, text } from '@tanstack/charts';
import { decorative } from '@tanstack/charts/mark/decorative';
import { scaleBand } from '@tanstack/charts/scales/band';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { useMemo, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Chart } from '@/registry/default/ui/charts';
import {
  Frame,
  FrameDescription,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';

const reasons = [
  {
    reason: 'Password forgotten',
    tickets: 148,
    minutes: 6,
    fix: 'Offer a reset link on the sign-in page',
  },
  {
    reason: 'Laptop is slow',
    tickets: 96,
    minutes: 41,
    fix: 'Replace laptops older than five years',
  },
  { reason: 'No Wi-Fi', tickets: 71, minutes: 18, fix: 'Add an access point on floor 3' },
  { reason: 'Printer is stuck', tickets: 54, minutes: 12, fix: 'Put a guide next to the printer' },
  {
    reason: 'Screen stays black',
    tickets: 22,
    minutes: 25,
    fix: 'Send a spare cable with each dock',
  },
];

const chartOf = (picked: string) =>
  defineChart({
    marks: [
      barX(reasons, {
        x: 'tickets',
        y: 'reason',
        fill: ({ reason }) => (reason === picked ? 'var(--chart-petrol)' : 'var(--chart-soft)'),
        maxThickness: 18,
        radius: { end: 4 },
      }),
      decorative(
        text(reasons, {
          x: 'tickets',
          y: 'reason',
          text: 'tickets',
          key: 'reason',
          anchor: 'start',
          dx: 8,
          fontSize: 12,
          fontWeight: 500,
        })
      ),
    ],
    scales: {
      x: { scale: scaleLinear, axis: false },
      y: { scale: scaleBand },
    },
    margin: { left: 112 },
    focus: 'group-y',
    focusRing: false,
  });

const Details = ({ reason, tickets, minutes, fix }: (typeof reasons)[number]) => (
  <div className="flex h-full flex-col gap-3 text-sm">
    <p className="font-medium">{reason}</p>
    <p className="text-muted-foreground">
      {tickets} tickets, {minutes} minutes each. That is {Math.round((tickets * minutes) / 60)}{' '}
      hours a month.
    </p>
    <p className="text-muted-foreground">{fix}.</p>
    <Button className="mt-auto self-start" size="sm" variant="outline">
      Show tickets
    </Button>
  </div>
);

export function BarChart12() {
  const [picked, setPicked] = useState('Laptop is slow');
  const definition = useMemo(() => chartOf(picked), [picked]);
  const details = reasons.find(({ reason }) => reason === picked);

  return (
    <Frame className="@container w-full max-w-2xl">
      <FrameHeader className="px-4">
        <FrameTitle>Why people write to us</FrameTitle>
        <FrameDescription>Press a bar to see more about it</FrameDescription>
      </FrameHeader>
      <FramePanel className="grid @xl:grid-cols-[1fr_12rem] gap-5 p-4">
        <Chart
          ariaLabel="Tickets by reason in December"
          definition={definition}
          height={200}
          initialWidth={418}
          onSelect={(point) => point && setPicked(point.datum.reason)}
        />
        <div aria-live="polite">{details ? <Details {...details} /> : null}</div>
      </FramePanel>
    </Frame>
  );
}
