'use client';

import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Meter, MeterIndicator, MeterLabel, MeterTrack } from '@/registry/default/ui/meter';
import { Slider } from '@/registry/default/ui/slider';

const disk = 960;
const step = 20;
const used = { data: 416, backup: 192 };

// Neither side gets smaller than what is on it already.
const smallest = Math.ceil(used.data / step) * step;
const largest = Math.floor((disk - used.backup) / step) * step;
const keepInside = (size: number) => Math.min(largest, Math.max(smallest, size));

const noteFor = (data: number, isSplit: boolean) => {
  if (isSplit) return 'The disk is split';
  if (data === smallest) return 'Data needs this much';
  if (data === largest) return 'Backup needs this much';
  return 'Nothing is left over';
};

type ShareProps = { name: string; size: number };

const Share = ({ name, size }: ShareProps) => (
  <div className="last:text-right">
    <p className="text-muted-foreground text-xs leading-4">{name}</p>
    <p className="font-bold text-xl leading-7 tabular-nums">{size} GB</p>
  </div>
);

const Level = ({ name, size, full }: ShareProps & { full: number }) => {
  const words = `${full} GB full, ${size - full} GB free`;

  return (
    <Meter getAriaValueText={() => words} max={size} value={full}>
      <div className="flex items-baseline justify-between gap-2">
        <MeterLabel>{name}</MeterLabel>
        <span aria-hidden="true" className="text-muted-foreground text-xs tabular-nums">
          {words}
        </span>
      </div>
      <MeterTrack className="h-1.5 rounded-full">
        {/* Follows the thumb at once, without a ride of its own. */}
        <MeterIndicator className="rounded-full bg-muted-foreground/64 transition-none" />
      </MeterTrack>
    </Meter>
  );
};

export function Slider34() {
  const [data, setData] = useState(640);
  const [split, setSplit] = useState<number>();
  const backup = disk - data;

  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>SSD, {disk} GB</CardTitle>
        <CardDescription>SD-018 in rack C3</CardDescription>
      </CardHeader>
      <CardPanel className="pt-4!">
        <div className="mb-2 flex justify-between gap-4">
          <Share name="Data" size={data} />
          <Share name="Backup" size={backup} />
        </div>
        <Slider
          className="**:data-[slot=slider-control]:min-w-0!"
          format={{ style: 'unit', unit: 'gigabyte' }}
          getAriaLabel={() => 'Space for data'}
          largeStep={100}
          locale="en"
          max={disk}
          onValueChange={(value) => setData(keepInside(Number(value)))}
          step={step}
          value={data}
        />
        <div className="mt-7 flex flex-col gap-4 border-t pt-5">
          <Level full={used.data} name="Data" size={data} />
          <Level full={used.backup} name="Backup" size={backup} />
        </div>
      </CardPanel>
      <CardFooter>
        <CardDescription aria-live="polite">{noteFor(data, split === data)}</CardDescription>
        <Button onClick={() => setSplit(data)}>Split the disk</Button>
      </CardFooter>
    </Card>
  );
}
