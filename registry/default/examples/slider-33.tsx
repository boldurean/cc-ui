'use client';

import { useState } from 'react';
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

const speeds = { min: 20, max: 100, step: 5 };
const speedBefore = 45;
const warmestSafe = 27;

// Faster fans bring in cooler air, and they are louder and need more power.
const airAt = (speed: number) => 30.5 - speed / 10;
const noiseAt = (speed: number) => 40 + speed / 5;
const powerAt = (speed: number) => Math.round(speed * 1.5);

const AirState = ({ degrees }: { degrees: number }) =>
  degrees > warmestSafe ? (
    <Badge variant="warning">Too warm</Badge>
  ) : (
    <Badge variant="success">Safe</Badge>
  );

const factRow = 'flex h-10 items-center gap-2 border-t';
const factValue = 'w-16 text-right font-medium';

const Facts = ({ speed }: { speed: number }) => (
  <dl aria-live="polite" className="text-sm tabular-nums">
    <div className={factRow}>
      <dt className="flex-1 text-muted-foreground">Air going in</dt>
      <dd className="contents">
        <AirState degrees={airAt(speed)} />
        <span className={factValue}>{airAt(speed).toFixed(1)} °C</span>
      </dd>
    </div>
    <div className={factRow}>
      <dt className="flex-1 text-muted-foreground">Noise</dt>
      <dd className={factValue}>{noiseAt(speed)} dB</dd>
    </div>
    <div className={`${factRow} -mb-2.5`}>
      <dt className="flex-1 text-muted-foreground">Power</dt>
      <dd className={factValue}>{powerAt(speed)} W</dd>
    </div>
  </dl>
);

export function Slider33() {
  const [speed, setSpeed] = useState(60);

  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Fans in rack C3</CardTitle>
        <CardAction className="text-muted-foreground text-sm">Hall 2</CardAction>
      </CardHeader>
      <CardPanel>
        <p className="mt-3 text-center font-bold text-5xl leading-14 tabular-nums">
          {speed}
          <span className="ms-0.5 font-medium text-muted-foreground text-xl">%</span>
        </p>
        <Slider
          {...speeds}
          className="mt-4 **:data-[slot=slider-control]:min-w-0!"
          format={{ style: 'unit', unit: 'percent' }}
          getAriaLabel={() => 'Fan speed'}
          locale="en"
          onValueChange={(value) => setSpeed(Number(value))}
          value={speed}
        />
        <p className="mt-2 mb-6 flex justify-between gap-4 text-muted-foreground text-xs leading-4">
          <span>Quiet, {speeds.min}%</span>
          <span>Fast, {speeds.max}%</span>
        </p>
        <Facts speed={speed} />
      </CardPanel>
      <CardFooter>
        <CardDescription>Was {speedBefore}%</CardDescription>
        <Button
          disabled={speed === speedBefore}
          onClick={() => setSpeed(speedBefore)}
          variant="outline"
        >
          Put it back
        </Button>
      </CardFooter>
    </Card>
  );
}
