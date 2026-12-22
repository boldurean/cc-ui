'use client';

import { areaY, defineChart, lineY } from '@tanstack/charts';
import { crosshair } from '@tanstack/charts/crosshair';
import { decorative } from '@tanstack/charts/mark/decorative';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { scalePoint } from '@tanstack/charts/scales/point';
import { tooltip } from '@tanstack/charts/tooltip';
import { useMemo, useState } from 'react';
import { Chart } from '@/registry/default/ui/charts';
import { RadioGroupPrimitive, RadioPrimitive } from '@/registry/default/ui/radio-group';
import { SegmentedControl, SegmentedControlItem } from '@/registry/default/ui/segmented-control';

const months = ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const sites = {
  Dublin: [212, 188, 246, 291, 274, 318],
  Leeds: [164, 171, 158, 182, 196, 181],
  Bristol: [121, 98, 134, 117, 142, 128],
  Cork: [74, 81, 69, 92, 88, 103],
};
type Site = keyof typeof sites;

const chartOf = (site: Site) => {
  const tickets = months.map((month, index) => ({ month, count: sites[site].at(index) ?? 0 }));

  return defineChart({
    // Every site has the same months, so one line can turn into the next.
    svgAnimation: { duration: 400, easing: 'ease-out' },
    marks: [
      crosshair({ x: true, y: false }),
      decorative(
        areaY(tickets, { x: 'month', y: 'count', fill: 'var(--chart-petrol)', fillOpacity: 0.12 })
      ),
      lineY(tickets, { x: 'month', y: 'count', stroke: 'var(--chart-petrol)' }),
    ],
    scales: {
      x: { scale: () => scalePoint<string>() },
      y: { scale: scaleLinear().domain([0, 400]), grid: true, axis: { ticks: { count: 4 } } },
    },
    focus: 'nearest-x',
    tooltip: {
      use: tooltip,
      items: [
        { channel: 'x', label: 'Month' },
        { channel: 'y', label: 'Tickets' },
      ],
    },
  });
};

export function LineChart10() {
  const [site, setSite] = useState<Site>('Dublin');
  const definition = useMemo(() => chartOf(site), [site]);

  return (
    <div className="grid w-full gap-4">
      <SegmentedControl
        aria-label="Site"
        className="justify-self-start"
        render={
          <RadioGroupPrimitive onValueChange={(value) => setSite(value as Site)} value={site} />
        }
        size="sm"
      >
        {Object.keys(sites).map((name) => (
          <SegmentedControlItem key={name} render={<RadioPrimitive.Root value={name} />}>
            {name}
          </SegmentedControlItem>
        ))}
      </SegmentedControl>
      <Chart
        ariaLabel={`New tickets in ${site} from July to December`}
        definition={definition}
        height={240}
      />
    </div>
  );
}
