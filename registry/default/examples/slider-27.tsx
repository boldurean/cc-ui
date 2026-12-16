'use client';

import { useState } from 'react';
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

const coldest = 15;
const warmest = 33;
const measured = { low: 21.2, high: 26.2 };

const position = (degrees: number) => `${((degrees - coldest) / (warmest - coldest)) * 100}%`;

const findWarning = (low: number, high: number) => {
  if (measured.high > high) return 'Too warm around 22:00';
  if (measured.low < low) return 'Too cold around 14:30';
  return null;
};

type BandProps = { low: number; high: number };

const BandLabels = ({ low, high }: BandProps) => (
  <div aria-hidden="true" className="relative my-3 h-27 w-6 sm:my-2.5">
    {Object.entries({ low, high }).map(([end, degrees]) => (
      <span
        className="absolute end-0 translate-y-1/2 font-medium text-xs leading-4 tabular-nums"
        key={end}
        style={{ bottom: position(degrees) }}
      >
        {degrees}°
      </span>
    ))}
  </div>
);

const History = ({ low, high }: BandProps) => (
  <div className="min-w-0 flex-1 pt-3 sm:pt-2.5">
    <div className="relative h-27">
      <div
        className="absolute inset-x-0 border-primary/24 border-y bg-primary/6"
        style={{ bottom: position(low), top: `calc(100% - ${position(high)})` }}
      />
      <svg
        aria-label={`Temperature of the last 24 hours, from ${measured.low} to ${measured.high} °C`}
        className="absolute inset-0 size-full overflow-visible fill-none stroke-muted-foreground"
        preserveAspectRatio="none"
        role="img"
        viewBox="0 0 232 108"
      >
        <path
          d="M0 65C16 65 26 71 44 71C62 71 72 66 86 63C100 60 102 41 112 41C122 41 124 60 138 64C154 69 170 67 186 62C202 57 214 63 232 63"
          strokeLinecap="round"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <span
        aria-hidden="true"
        className="absolute end-0 size-1.75 translate-x-1/2 translate-y-1/2 rounded-full bg-foreground"
        style={{ bottom: position(22.5) }}
      />
    </div>
    <p
      aria-hidden="true"
      className="mt-3 flex justify-between text-muted-foreground text-xs leading-4 tabular-nums"
    >
      <span>10:00</span>
      <span>22:00</span>
      <span>Now</span>
    </p>
  </div>
);

export function Slider27() {
  const [band, setBand] = useState<number | readonly number[]>([18, 27]);
  const [low = coldest, high = warmest] = [band].flat();
  const warning = findWarning(low, high);

  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Server room, Dublin</CardTitle>
        <CardAction aria-live="polite" className="font-medium text-sm tabular-nums">
          {low} – {high} °C
        </CardAction>
      </CardHeader>
      <CardPanel className="flex gap-2">
        <BandLabels high={high} low={low} />
        {/* Taller than the chart by one thumb, so the middle of a thumb meets its line. */}
        <Slider
          className="h-33 shrink-0 sm:h-32 **:data-[slot=slider-control]:min-h-0!"
          getAriaLabel={(index) => (index === 0 ? 'Lowest temperature' : 'Highest temperature')}
          getAriaValueText={(_, value) => `${value} °C`}
          max={warmest}
          min={coldest}
          minStepsBetweenValues={3}
          onValueChange={setBand}
          orientation="vertical"
          value={[low, high]}
        />
        <History high={high} low={low} />
      </CardPanel>
      <CardFooter className="py-3">
        <CardDescription
          aria-live="polite"
          className={warning ? 'text-destructive-foreground' : undefined}
        >
          {warning ?? 'Last 24 hours'}
        </CardDescription>
        <p className="px-3 font-medium text-sm tabular-nums">
          {measured.low} – {measured.high} °C
        </p>
      </CardFooter>
    </Card>
  );
}
