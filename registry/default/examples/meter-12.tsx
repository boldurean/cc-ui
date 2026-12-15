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
import { Meter, MeterIndicator, MeterTrack } from '@/registry/default/ui/meter';

const part = { stock: 40, room: 200, reorderAt: 60, perDay: 8, deliveryDays: 4 };
const missing = part.room - part.stock;
const reorderMark = { left: `${(part.reorderAt / part.room) * 100}%` };

const facts = [
  { label: `Lasts, at ${part.perDay} a day`, value: `${part.stock / part.perDay} days` },
  { label: 'Hartmann delivers in', value: `${part.deliveryDays} days` },
];

const StockMeter = () => (
  <div className="relative pb-5">
    <Meter
      aria-label="Power cable sets in stock"
      getAriaValueText={() => `${part.stock} of ${part.room}, reorder at ${part.reorderAt}`}
      max={part.room}
      value={part.stock}
    >
      <MeterTrack className="h-2.5 rounded-full">
        <MeterIndicator className="rounded-full bg-warning" />
      </MeterTrack>
    </Meter>
    <span
      aria-hidden="true"
      className="absolute -top-1.25 h-5 w-0.5 -translate-x-1/2 rounded-full bg-foreground"
      style={reorderMark}
    />
    <p
      className="absolute bottom-0 -translate-x-1/2 whitespace-nowrap font-medium text-xs leading-4"
      style={reorderMark}
    >
      Reorder at {part.reorderAt}
    </p>
  </div>
);

export function Meter12() {
  const [ordered, setOrdered] = useState(false);

  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Power cable set</CardTitle>
        <CardAction className="text-muted-foreground text-sm">PW-112</CardAction>
      </CardHeader>
      <CardPanel className="flex flex-col gap-4">
        <p className="flex items-baseline gap-2 text-muted-foreground text-sm">
          <span className="font-bold text-3xl text-foreground tabular-nums">{part.stock}</span>
          of {part.room} in stock
        </p>
        <StockMeter />
        <dl className="flex flex-col gap-2 border-t pt-3 text-sm">
          {facts.map(({ label, value }) => (
            <div className="flex justify-between gap-4" key={label}>
              <dt className="text-muted-foreground">{label}</dt>
              <dd className="shrink-0 font-medium tabular-nums">{value}</dd>
            </div>
          ))}
        </dl>
      </CardPanel>
      <CardFooter>
        <CardDescription aria-live="polite">
          {ordered
            ? `${missing} arrive in ${part.deliveryDays} days`
            : `${part.reorderAt - part.stock} under the mark`}
        </CardDescription>
        <Button onClick={() => setOrdered(!ordered)} variant={ordered ? 'outline' : 'default'}>
          {ordered ? 'Undo' : `Order ${missing}`}
        </Button>
      </CardFooter>
    </Card>
  );
}
