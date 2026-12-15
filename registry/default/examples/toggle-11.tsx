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
import { Toggle } from '@/registry/default/ui/toggle';

const slots = [
  { id: 'patch', name: 'Patch panel', units: 1 },
  { id: 'switch', name: 'Switch', units: 1 },
  { id: 'free-top', name: null, units: 2 },
  { id: 'server-1', name: 'Server 1', units: 2 },
  { id: 'server-2', name: 'Server 2', units: 2 },
  { id: 'free-bottom', name: null, units: 1 },
  { id: 'power', name: 'Battery', units: 1 },
];

type Slot = (typeof slots)[number];

const countUnits = (list: readonly Slot[]) => list.reduce((sum, { units }) => sum + units, 0);
const unitsInAll = countUnits(slots);
const unitsFree = countUnits(slots.filter(({ name }) => name === null));

const Device = ({ name, units }: Slot) => (
  <li
    className="flex items-center justify-between rounded-sm border bg-background px-2 text-xs"
    style={{ gridRowEnd: `span ${units}` }}
  >
    {name}
    <span className="text-muted-foreground tabular-nums">{units}U</span>
  </li>
);

const FreeSlot = ({ units, marked }: { units: number; marked: boolean }) => (
  <li
    className={`flex items-center justify-between rounded-sm border border-dashed px-2 text-xs transition-colors ${marked ? 'border-success/50 bg-success/8 text-success-foreground dark:bg-success/16' : 'border-transparent'}`}
    style={{ gridRowEnd: `span ${units}` }}
  >
    {marked ? 'Free' : <span className="sr-only">Empty</span>}
    {marked && <span className="tabular-nums">{units}U</span>}
  </li>
);

export function Toggle11() {
  const [marked, setMarked] = useState(false);

  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Wall rack 2</CardTitle>
        <CardDescription>Dublin, hall 1</CardDescription>
        <CardAction>
          <Toggle onPressedChange={setMarked} pressed={marked} variant="outline">
            Free units
          </Toggle>
        </CardAction>
      </CardHeader>
      <CardPanel>
        <ul
          aria-label="Wall rack 2, from top to bottom"
          className="grid auto-rows-[--spacing(5)] gap-0.5 rounded-lg border bg-muted p-1.5"
        >
          {slots.map((slot) =>
            slot.name === null ? (
              <FreeSlot key={slot.id} marked={marked} units={slot.units} />
            ) : (
              <Device key={slot.id} {...slot} />
            )
          )}
        </ul>
      </CardPanel>
      <CardFooter className="py-2.5">
        <CardDescription aria-live="polite" className="tabular-nums">
          {marked
            ? `${unitsFree} of ${unitsInAll} units free`
            : `${unitsInAll - unitsFree} of ${unitsInAll} units in use`}
        </CardDescription>
      </CardFooter>
    </Card>
  );
}
