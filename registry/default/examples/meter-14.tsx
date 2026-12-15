'use client';

import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';
import { Meter, MeterIndicator, MeterTrack } from '@/registry/default/ui/meter';

const laptops = [
  { owner: 'Vasilii', charge: 92, low: false },
  { owner: 'Tim', charge: 64, low: false },
  { owner: 'Fergal', charge: 41, low: false },
  { owner: 'Michael', charge: 8, low: true },
];

type Laptop = (typeof laptops)[number];

const Battery = ({ owner, charge, low }: Laptop) => (
  <Meter
    aria-label={`Battery of ${owner}’s laptop`}
    className="w-auto items-center gap-0.5"
    getAriaValueText={() => (low ? `${charge}%, low` : `${charge}%`)}
    value={charge}
  >
    <span aria-hidden="true" className="h-1 w-4 rounded-full bg-foreground/18" />
    <div className="h-27 w-13 rounded-xl border-2 border-foreground/18 p-0.5 @max-sm:w-11">
      <MeterTrack className="flex h-full items-end rounded-md bg-foreground/4">
        <MeterIndicator
          className={low ? 'bg-destructive' : 'bg-muted-foreground/64'}
          style={{ height: `${charge}%`, width: '100%' }}
        />
      </MeterTrack>
    </div>
  </Meter>
);

const LaptopItem = (laptop: Laptop) => (
  <li className="flex flex-col items-center gap-2.5">
    <Battery {...laptop} />
    <div className="text-center">
      <p
        className={`font-semibold text-base leading-5 tabular-nums ${laptop.low ? 'text-destructive-foreground' : ''}`}
      >
        {laptop.charge}%
      </p>
      <p className="text-muted-foreground text-xs leading-4">{laptop.owner}</p>
    </div>
  </li>
);

export function Meter14() {
  const [told, setTold] = useState(false);

  return (
    <Frame className="@container w-full max-w-md">
      <FrameHeader className="h-12 flex-row items-center justify-between px-4 py-0">
        <FrameTitle>Laptops, Dublin</FrameTitle>
        <p className="text-muted-foreground text-sm">Checked just now</p>
      </FrameHeader>
      <FramePanel className="px-4">
        <ul className="grid grid-cols-4">
          {laptops.map((laptop) => (
            <LaptopItem key={laptop.owner} {...laptop} />
          ))}
        </ul>
      </FramePanel>
      <FrameFooter className="flex items-center justify-between gap-4 ps-4 pe-1 pt-2 pb-1">
        <p aria-live="polite" className="text-muted-foreground text-sm">
          {told ? 'Michael knows and will charge it' : 'Michael’s laptop lasts about 40 minutes'}
        </p>
        <Button onClick={() => setTold(!told)} variant="outline">
          {told ? 'Undo' : 'Tell Michael'}
        </Button>
      </FrameFooter>
    </Frame>
  );
}
