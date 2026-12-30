'use client';

import { defineChart } from '@tanstack/charts';
import { decorative } from '@tanstack/charts/mark/decorative';
import { pie, polar, radialArc } from '@tanstack/charts/polar';
import { useMemo, useState } from 'react';
import { Chart } from '@/registry/default/ui/charts';
import { RadioGroupPrimitive, RadioPrimitive } from '@/registry/default/ui/radio-group';
import { ScrollArea } from '@/registry/default/ui/scroll-area';
import { SegmentedControl, SegmentedControlItem } from '@/registry/default/ui/segmented-control';

const devices = [
  { kind: 'Laptops', count: 412 },
  { kind: 'Screens', count: 318 },
  { kind: 'Phones', count: 196 },
  { kind: 'Printers', count: 41 },
];
const total = devices.reduce((sum, { count }) => sum + count, 0);
const colors = [
  'var(--chart-petrol)',
  'var(--chart-orange)',
  'var(--chart-amber)',
  'var(--chart-teal)',
];

const slices = pie(devices, { value: 'count' });

const chartOf = (picked: string) =>
  defineChart({
    svgAnimation: { duration: 300, easing: 'ease-out' },
    marks: [
      polar({
        scales: { angle: null, radius: null },
        marks: [
          radialArc(slices, {
            innerRadius: ({ radius }) => radius * 0.62,
            outerRadius: ({ radius }) => radius * 0.92,
            color: 'kind',
            key: 'kind',
            stroke: 'var(--background)',
            strokeWidth: 2,
            opacity: 0.4,
          }),
        ],
      }),
      decorative(
        polar({
          scales: { angle: null, radius: null },
          marks: [
            radialArc(
              slices.filter(({ kind }) => kind === picked),
              {
                innerRadius: ({ radius }) => radius * 0.62,
                outerRadius: ({ radius }) => radius,
                color: 'kind',
                key: () => 'picked',
                stroke: 'var(--background)',
                strokeWidth: 2,
              }
            ),
          ],
        })
      ),
    ],
    scales: { x: null, y: null },
    color: { domain: devices.map(({ kind }) => kind), range: colors },
    guides: false,
    focusRing: false,
  });

export function PieChart10() {
  const [picked, setPicked] = useState('Laptops');
  const definition = useMemo(() => chartOf(picked), [picked]);
  const count = devices.find(({ kind }) => kind === picked)?.count ?? 0;

  return (
    <div className="grid w-full grid-cols-1 justify-items-center gap-4">
      <ScrollArea className="h-auto w-auto max-w-full" scrollFade>
        <SegmentedControl
          aria-label="Kind of device"
          render={
            <RadioGroupPrimitive
              onValueChange={(value) => setPicked(String(value))}
              value={picked}
            />
          }
          size="sm"
        >
          {devices.map(({ kind }) => (
            <SegmentedControlItem key={kind} render={<RadioPrimitive.Root value={kind} />}>
              {kind}
            </SegmentedControlItem>
          ))}
        </SegmentedControl>
      </ScrollArea>
      <div className="relative w-60">
        <Chart
          ariaLabel="Devices by kind, 967 in all"
          definition={definition}
          height={240}
          initialWidth={240}
          onSelect={(point) => point && setPicked(point.datum.kind)}
        />
        <p
          aria-live="polite"
          className="pointer-events-none absolute inset-0 grid place-content-center text-center"
        >
          <span className="font-semibold text-2xl tabular-nums">{count}</span>
          <span className="text-muted-foreground text-xs">
            {Math.round((count / total) * 100)}% of all
          </span>
        </p>
      </div>
    </div>
  );
}
