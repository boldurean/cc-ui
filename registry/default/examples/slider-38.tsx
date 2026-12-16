'use client';

import { useRef, useState } from 'react';
import { Badge } from '@/registry/default/ui/badge';
import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Slider } from '@/registry/default/ui/slider';

// Unit 1 is at the bottom of the rack.
const devices = [
  { lowest: 1, size: 4 },
  { lowest: 5, size: 2 },
  { lowest: 7, size: 2 },
  { lowest: 9, size: 2 },
  { lowest: 11, size: 2 },
  { lowest: 41, size: 1 },
  { lowest: 42, size: 1 },
];
const rackUnits = 42;
const serverSize = 2;

const taken = devices.flatMap(({ lowest, size }) =>
  Array.from({ length: size }, (_, step) => lowest + step)
);
const stayFree = rackUnits - taken.length - serverSize;

const placeFrom = (lowest: number) => {
  const highest = lowest + serverSize - 1;
  const nextBelow = Math.max(0, ...taken.filter((unit) => unit < lowest));
  const nextAbove = Math.min(rackUnits + 1, ...taken.filter((unit) => unit > highest));

  return {
    units: `${lowest}–${highest}`,
    isFree: !taken.some((unit) => unit >= lowest && unit <= highest),
    below: lowest - 1 - nextBelow,
    above: nextAbove - highest - 1,
  };
};

// The rack stands on feet of 9.5 cm, and a unit is 4.445 cm high.
const heightOf = (unit: number) => Math.round(9.5 + (unit - 1) * 4.445);

const inUnits = (count: number) => `${count} ${count === 1 ? 'unit' : 'units'}`;

// Eight pixels for each unit. One of them stays free, so two devices never touch.
const unitHeight = 8;

type DeviceProps = { lowest: number; size: number; look: string };

const Device = ({ lowest, size, look }: DeviceProps) => (
  <span
    className={`absolute inset-x-1 rounded-xs ${look}`}
    style={{ bottom: (lowest - 1) * unitHeight, height: size * unitHeight - 1 }}
  />
);

type Place = ReturnType<typeof placeFrom>;
type PlaceProps = { lowest: number; place: Place };

const Rack = ({ lowest, place }: PlaceProps) => (
  <div
    aria-hidden="true"
    className="h-86 w-44 rounded-lg border bg-muted p-0.75 @max-sm:w-auto @max-sm:flex-1"
  >
    <div className="relative h-full">
      {devices.map((device) => (
        <Device key={device.lowest} {...device} look="bg-foreground/14" />
      ))}
      <Device
        look={place.isFree ? 'bg-primary' : 'bg-destructive'}
        lowest={lowest}
        size={serverSize}
      />
    </div>
  </div>
);

const PlaceFacts = ({ lowest, place }: PlaceProps) => {
  const facts = [
    { label: 'From the floor', value: `${heightOf(lowest)} cm` },
    { label: 'Free below', value: inUnits(place.below) },
    { label: 'Free above', value: inUnits(place.above) },
  ];

  return (
    <div
      aria-live="polite"
      className="flex min-w-0 flex-1 flex-col justify-center tabular-nums @max-sm:basis-full"
    >
      <p className="text-muted-foreground text-xs leading-4">Units</p>
      <div className="mt-1 mb-5 flex items-center justify-between gap-2">
        <p className="font-bold text-3xl leading-8">{place.units}</p>
        <Badge variant={place.isFree ? 'success' : 'error'}>
          {place.isFree ? 'Free' : 'Taken'}
        </Badge>
      </div>
      <dl className="text-sm">
        {facts.map(({ label, value }) => (
          <div className="flex h-10 items-center justify-between gap-2 border-t" key={label}>
            <dt className="text-muted-foreground">{label}</dt>
            <dd className="font-medium">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
};

const noteFor = ({ isFree, units }: Place, isPlanned: boolean) => {
  if (!isFree) return 'Move it to free units';
  return isPlanned ? `Planned for units ${units}` : `${stayFree} of ${rackUnits} units stay free`;
};

export function Slider38() {
  const slider = useRef<HTMLDivElement>(null);
  const [lowest, setLowest] = useState(18);
  const [planned, setPlanned] = useState<number>();
  const place = placeFrom(lowest);

  const putHere = () => {
    if (place.isFree) return setPlanned(lowest);
    slider.current?.querySelector('input')?.focus();
  };

  return (
    <Card className="@container w-full max-w-md">
      <CardHeader>
        <CardTitle>Rack server, 2U</CardTitle>
        <CardAction className="text-muted-foreground text-sm">Rack B2, Hall 1</CardAction>
      </CardHeader>
      <CardPanel className="flex flex-wrap gap-5">
        <Rack lowest={lowest} place={place} />
        {/* As tall as the units, so the thumb stays next to the server. */}
        <Slider
          className="h-84 shrink-0 self-center"
          getAriaLabel={() => 'Lowest unit of the server'}
          largeStep={5}
          max={rackUnits - serverSize + 1}
          min={1}
          onValueChange={(value) => setLowest(Number(value))}
          orientation="vertical"
          ref={slider}
          value={lowest}
        />
        <PlaceFacts lowest={lowest} place={place} />
      </CardPanel>
      <CardFooter>
        <CardDescription aria-live="polite" className="tabular-nums">
          {noteFor(place, planned === lowest)}
        </CardDescription>
        <Button onClick={putHere}>Put it here</Button>
      </CardFooter>
    </Card>
  );
}
