'use client';

import { barY, defineChart } from '@tanstack/charts';
import { scaleBand } from '@tanstack/charts/scales/band';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { tooltip } from '@tanstack/charts/tooltip';
import { useRef } from 'react';
import { chartPicture, copyPicture } from '@/registry/default/lib/chart-picture';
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
import { toastManager } from '@/registry/default/ui/toast';

const sites = [
  { site: 'Dublin', tickets: 318 },
  { site: 'Leeds', tickets: 181 },
  { site: 'Bristol', tickets: 128 },
  { site: 'Cork', tickets: 103 },
];
const words = {
  title: 'New tickets by site',
  description: '730 in December',
  source: 'Help desk, December 23, 2026',
};

const definition = defineChart({
  marks: [barY(sites, { x: 'site', y: 'tickets', maxThickness: 32, radius: { end: 4 } })],
  scales: {
    x: { scale: scaleBand },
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

const copied = () => toastManager.add({ title: 'Picture copied', type: 'success' });
const failed = () => toastManager.add({ title: 'The picture could not be copied', type: 'error' });

export function MultipleCharts10() {
  const box = useRef<HTMLDivElement>(null);
  const copy = () =>
    box.current && copyPicture(chartPicture(box.current, words)).then(copied, failed);

  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>{words.title}</CardTitle>
        <CardDescription>{words.description}</CardDescription>
      </CardHeader>
      <CardPanel ref={box}>
        <Chart
          ariaLabel="New tickets by site. Dublin has the most, 318"
          definition={definition}
          height={190}
          initialWidth={286}
        />
      </CardPanel>
      <CardFooter>
        <CardDescription>Dublin has the most</CardDescription>
        <Button onClick={copy} size="sm" variant="outline">
          Copy picture
        </Button>
      </CardFooter>
    </Card>
  );
}
