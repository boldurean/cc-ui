'use client';

import { Radio as RadioPrimitive } from '@base-ui/react/radio';
import { RadioGroup as RadioGroupPrimitive } from '@base-ui/react/radio-group';
import { barY, defineChart } from '@tanstack/charts';
import { downloadChartImage, downloadChartSvg } from '@tanstack/charts/export';
import { focusDisabled } from '@tanstack/charts/focus/disabled';
import { scaleBand } from '@tanstack/charts/scales/band';
import { scaleLinear } from '@tanstack/charts/scales/linear';
import { DownloadIcon } from 'lucide-react';
import { useRef, useState } from 'react';
import { chartPicture } from '@/registry/default/lib/chart-picture';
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
import { SegmentedControl, SegmentedControlItem } from '@/registry/default/ui/segmented-control';
import { toastManager } from '@/registry/default/ui/toast';

const sites = [
  { site: 'Dublin', tickets: 318 },
  { site: 'Leeds', tickets: 181 },
  { site: 'Bristol', tickets: 128 },
  { site: 'Cork', tickets: 103 },
];
const title = 'New tickets by site';

const definition = defineChart({
  marks: [barY(sites, { x: 'site', y: 'tickets', maxThickness: 32, radius: { end: 4 } })],
  scales: {
    x: { scale: scaleBand },
    y: { scale: scaleLinear().domain([0, 400]), grid: true, axis: { ticks: { count: 2 } } },
  },
  focus: focusDisabled,
  keyboard: false,
});

const failed = () => toastManager.add({ title: 'The picture could not be made', type: 'error' });
const asImage = (width: number) => (picture: Element) => {
  const scale = width / Number(picture.getAttribute('width'));
  return downloadChartImage(picture, 'new-tickets.png', { scale }).catch(failed);
};

const kinds = {
  Slide: { about: '1,600 px wide, for a slide', save: asImage(1600) },
  Mail: { about: '800 px wide, for a mail', save: asImage(800) },
  Print: {
    about: 'Sharp at every size',
    save: (picture: Element) => downloadChartSvg(picture, 'new-tickets.svg'),
  },
};
type Kind = keyof typeof kinds;

export function MultipleCharts11() {
  const box = useRef<HTMLDivElement>(null);
  const [kind, setKind] = useState<Kind>('Slide');
  const { about, save } = kinds[kind];

  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Save the chart</CardTitle>
        <CardDescription aria-live="polite">{about}</CardDescription>
      </CardHeader>
      <CardPanel className="grid gap-3">
        <SegmentedControl
          aria-label="What it is for"
          className="justify-self-start"
          render={
            <RadioGroupPrimitive onValueChange={(value) => setKind(value as Kind)} value={kind} />
          }
          size="sm"
        >
          {Object.keys(kinds).map((name) => (
            <SegmentedControlItem key={name} render={<RadioPrimitive.Root value={name} />}>
              {name}
            </SegmentedControlItem>
          ))}
        </SegmentedControl>
        <div className="grid gap-1.5 rounded-md border px-4 py-3" ref={box}>
          <p className="font-semibold text-foreground text-xs">{title}</p>
          <Chart
            ariaLabel="New tickets by site. Dublin has the most, 318"
            definition={definition}
            height={120}
            initialWidth={252}
          />
        </div>
      </CardPanel>
      <CardFooter className="justify-end">
        <Button
          onClick={() => box.current && save(chartPicture(box.current, { title }))}
          size="sm"
          variant="outline"
        >
          <DownloadIcon aria-hidden="true" />
          Save picture
        </Button>
      </CardFooter>
    </Card>
  );
}
