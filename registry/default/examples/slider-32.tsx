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

const stock = 12;
const highest = 50;

const facts = [
  { label: 'Each order', value: '40 kits' },
  { label: 'From Hartmann', value: '€200.00' },
  { label: 'Comes in', value: '2 days' },
];

const positionOf = (kits: number) => ({ left: `${(kits / highest) * 100}%` });

// The marks stand where the middle of the thumb can go, so it is right above the stock at 12.
const Scale = ({ isBelow }: { isBelow: boolean }) => (
  <div className="relative mx-3 mt-2 h-6.5 text-xs leading-4 sm:mx-2.5">
    {[0, highest].map((kits) => (
      <span
        aria-hidden="true"
        className="absolute bottom-0 -translate-x-1/2 text-muted-foreground tabular-nums"
        key={kits}
        style={positionOf(kits)}
      >
        {kits}
      </span>
    ))}
    <p
      className={`absolute bottom-0 flex -translate-x-1/2 flex-col items-center gap-1 whitespace-nowrap font-medium transition-colors before:h-1.5 before:w-0.5 before:rounded-full ${isBelow ? 'text-warning-foreground before:bg-warning' : 'text-muted-foreground before:bg-foreground/24'}`}
      style={positionOf(stock)}
    >
      {stock} in stock
    </p>
  </div>
);

const noteFor = (isSaved: boolean, isBelow: boolean) => {
  if (isSaved) return 'Saved';
  return isBelow ? 'First order today' : 'No order today';
};

export function Slider32() {
  const [point, setPoint] = useState(20);
  const [saved, setSaved] = useState<number>();
  const isBelow = stock < point;

  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Rail kit, 2U</CardTitle>
        <CardDescription>RK-220 in Dublin</CardDescription>
        <CardAction aria-live="polite">
          <Badge variant={isBelow ? 'warning' : 'success'}>{isBelow ? 'Below' : 'Enough'}</Badge>
        </CardAction>
      </CardHeader>
      <CardPanel className="pt-4!">
        <div className="mb-3 flex items-end justify-between gap-4">
          <p className="font-medium text-sm leading-5">Order when under</p>
          <p className="font-bold text-3xl leading-8 tabular-nums">
            {point} <span className="font-normal text-muted-foreground text-sm">kits</span>
          </p>
        </div>
        <Slider
          className="**:data-[slot=slider-control]:min-w-0!"
          getAriaLabel={() => 'Order when there are fewer kits than'}
          max={highest}
          onValueChange={(value) => setPoint(Number(value))}
          value={point}
        />
        <Scale isBelow={isBelow} />
        <dl className="mt-6 text-sm tabular-nums">
          {facts.map(({ label, value }) => (
            <div
              className="flex items-center justify-between gap-4 border-t py-2.5 last:pb-0"
              key={label}
            >
              <dt className="text-muted-foreground">{label}</dt>
              <dd className="font-medium">{value}</dd>
            </div>
          ))}
        </dl>
      </CardPanel>
      <CardFooter>
        <CardDescription aria-live="polite">{noteFor(saved === point, isBelow)}</CardDescription>
        <Button onClick={() => setSaved(point)}>Save</Button>
      </CardFooter>
    </Card>
  );
}
