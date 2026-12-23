'use client';

import { barX, defineChart, text } from '@tanstack/charts';
import { decorative } from '@tanstack/charts/mark/decorative';
import { scaleBand } from '@tanstack/charts/scales/band';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
import { useMemo, useState } from 'react';
import { Chart } from '@/registry/default/ui/charts';
import { RadioGroupPrimitive, RadioPrimitive } from '@/registry/default/ui/radio-group';
import { SegmentedControl, SegmentedControlItem } from '@/registry/default/ui/segmented-control';

const reasons = [
  { reason: 'Password forgotten', Week: 31, Month: 148, Year: 1240 },
  { reason: 'Laptop is slow', Week: 38, Month: 96, Year: 870 },
  { reason: 'No Wi-Fi', Week: 12, Month: 71, Year: 1015 },
  { reason: 'Printer is stuck', Week: 19, Month: 54, Year: 390 },
  { reason: 'Screen stays black', Week: 6, Month: 22, Year: 205 },
];
const spans = ['Week', 'Month', 'Year'] as const;
type Span = (typeof spans)[number];

const chartOf = (span: Span) => {
  const longestFirst = reasons
    .map(({ reason, [span]: tickets }) => ({ reason, tickets }))
    .toSorted((a, b) => b.tickets - a.tickets);

  return defineChart({
    // The reason is the key of a bar, so it goes to its new place instead of turning into another one.
    svgAnimation: { duration: 400, easing: 'ease-out' },
    marks: [
      barX(longestFirst, {
        x: 'tickets',
        y: 'reason',
        key: 'reason',
        maxThickness: 16,
        radius: { end: 4 },
      }),
      decorative(
        text(longestFirst, {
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
    focus: 'group-y',
    focusRing: false,
    tooltip: {
      use: tooltip,
      items: [
        { channel: 'y', label: 'Reason' },
        { channel: 'x', label: 'Tickets' },
      ],
    },
  });
};

export function BarChart16() {
  const [span, setSpan] = useState<Span>('Month');
  const definition = useMemo(() => chartOf(span), [span]);

  return (
    <div className="grid w-full gap-4">
      <SegmentedControl
        aria-label="Time to count"
        className="justify-self-start"
        render={
          <RadioGroupPrimitive onValueChange={(value) => setSpan(value as Span)} value={span} />
        }
        size="sm"
      >
        {spans.map((name) => (
          <SegmentedControlItem key={name} render={<RadioPrimitive.Root value={name} />}>
            {name}
          </SegmentedControlItem>
        ))}
      </SegmentedControl>
      <Chart
        ariaLabel={`Reasons for tickets this ${span.toLowerCase()}`}
        definition={definition}
        height={200}
      />
    </div>
  );
}
