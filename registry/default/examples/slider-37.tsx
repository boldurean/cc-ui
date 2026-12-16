'use client';

import { useState } from 'react';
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

const racks = [
  { name: 'A1', power: 4.2 },
  { name: 'A2', power: 6.8 },
  { name: 'A3', power: 3.1 },
  { name: 'A4', power: 5.4 },
  { name: 'A5', power: 7.5 },
  { name: 'A6', power: 2.6 },
];
const highest = 10;

const inKilowatts = (power: number) => `${power.toFixed(1)} kW`;
const shareOf = (power: number) => `${(power / highest) * 100}%`;

// The bars start and end where the middle of the thumb can go, so the line meets the thumb.
const scale = 'mx-3 sm:mx-2.5';
const columns = 'grid grid-cols-[2.25rem_minmax(0,1fr)_4rem]';

type RackProps = (typeof racks)[number] & { limit: number };

const Rack = ({ name, power, limit }: RackProps) => {
  const isOver = power > limit;

  return (
    <li className={`${columns} h-12 items-center text-sm @max-sm:h-10`}>
      <span className="text-muted-foreground">{name}</span>
      <span aria-hidden="true" className={scale}>
        <span
          className={`block h-4 rounded-sm transition-colors ${isOver ? 'bg-warning' : 'bg-foreground/12'}`}
          style={{ width: shareOf(power) }}
        />
      </span>
      <span className={`text-right tabular-nums ${isOver ? 'font-semibold' : ''}`}>
        {inKilowatts(power)}
        {isOver && <span className="sr-only">, over the limit</span>}
      </span>
    </li>
  );
};

const LimitLine = ({ limit }: { limit: number }) => (
  <div aria-hidden="true" className={`${columns} pointer-events-none absolute inset-0`}>
    <div className={`relative col-start-2 ${scale}`}>
      <span
        className="absolute inset-y-0 -translate-x-1/2 border-foreground border-s-[1.5px] border-dashed"
        style={{ left: shareOf(limit) }}
      />
    </div>
  </div>
);

type LimitProps = { limit: number; onChange: (limit: number) => void };

const LimitSlider = ({ limit, onChange }: LimitProps) => (
  <div className={columns}>
    <div className="col-start-2">
      <Slider
        className="**:data-[slot=slider-control]:min-w-0!"
        getAriaLabel={() => 'Warn above'}
        getAriaValueText={(_, value) => inKilowatts(value)}
        largeStep={2}
        max={highest}
        onValueChange={(value) => onChange(Number(value))}
        step={0.5}
        value={limit}
      />
      <div className="mt-2.5 flex flex-wrap items-center justify-between gap-y-1 text-muted-foreground text-xs leading-4">
        <span>0 kW</span>
        <span className="flex justify-center whitespace-nowrap font-semibold text-foreground text-sm leading-5 tabular-nums @max-sm:order-last @max-sm:w-full">
          Warn above {inKilowatts(limit)}
        </span>
        <span>{highest} kW</span>
      </div>
    </div>
  </div>
);

export function Slider37() {
  const [limit, setLimit] = useState(6);
  const [saved, setSaved] = useState<number>();
  const over = racks.filter(({ power }) => power > limit).length;

  return (
    <Card className="@container w-full max-w-md">
      <CardHeader>
        <CardTitle>Power per rack</CardTitle>
        <CardAction className="text-muted-foreground text-sm">Hall 1, now</CardAction>
      </CardHeader>
      <CardPanel>
        <div className="relative pb-3">
          <ul>
            {racks.map((rack) => (
              <Rack key={rack.name} {...rack} limit={limit} />
            ))}
          </ul>
          <LimitLine limit={limit} />
        </div>
        <LimitSlider limit={limit} onChange={setLimit} />
      </CardPanel>
      <CardFooter>
        <CardDescription aria-live="polite" className="tabular-nums">
          {saved === limit ? 'The limit is set' : `${over} of ${racks.length} racks would warn now`}
        </CardDescription>
        <Button onClick={() => setSaved(limit)}>Set the limit</Button>
      </CardFooter>
    </Card>
  );
}
