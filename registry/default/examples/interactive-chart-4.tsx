'use client';

import { barY, defineChart } from '@tanstack/charts';
import { scaleBand } from '@tanstack/charts/scales/band';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
import { useMemo, useState } from 'react';
import { Chart } from '@/registry/default/ui/charts';
import { Listbox, ListboxItem, ListboxList } from '@/registry/default/ui/listbox';

const sites = [
  { site: 'Dublin', tickets: 318 },
  { site: 'Leeds', tickets: 181 },
  { site: 'Bristol', tickets: 128 },
  { site: 'Cork', tickets: 103 },
];

const chartOf = (picked: string) =>
  defineChart({
    marks: [
      barY(sites, {
        x: 'site',
        y: 'tickets',
        key: 'site',
        fill: ({ site }) => (site === picked ? 'var(--chart-petrol)' : 'var(--chart-soft)'),
        maxThickness: 36,
        radius: { end: 4 },
      }),
    ],
    scales: {
      x: { scale: () => scaleBand<string>().padding(0.2) },
      y: { scale: scaleLinear().domain([0, 400]), grid: true, axis: { ticks: { count: 2 } } },
    },
    focus: 'group-x',
    focusRing: false,
    tooltip: {
      use: tooltip,
      items: [
        { channel: 'x', label: 'Site' },
        { channel: 'y', label: 'Tickets' },
      ],
    },
  });

export function InteractiveChart4() {
  const [picked, setPicked] = useState('Leeds');
  const definition = useMemo(() => chartOf(picked), [picked]);

  return (
    <div className="grid w-full gap-4">
      <Chart
        ariaLabel={`Tickets in December by site, with ${picked} in color`}
        definition={definition}
        height={150}
        onSelect={(point) => point && setPicked(point.datum.site)}
      />
      <Listbox onValueChange={(value) => value && setPicked(value)} value={picked}>
        <ListboxList aria-label="Tickets in December by site">
          {sites.map(({ site, tickets }) => (
            <ListboxItem key={site} value={site}>
              <span className="flex justify-between gap-4 tabular-nums">
                {site}
                <span>{tickets} tickets</span>
              </span>
            </ListboxItem>
          ))}
        </ListboxList>
      </Listbox>
    </div>
  );
}
