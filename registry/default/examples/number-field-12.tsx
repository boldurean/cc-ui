'use client';

import { useId, useState } from 'react';
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Label } from '@/registry/default/ui/label';
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
} from '@/registry/default/ui/number-field';

const loaded = 6;

// Two pallets stand side by side, and the truck fills up from the cab to the door.
const places = Array.from({ length: 16 }, (_, place) => ({
  place,
  x: 42 + Math.floor(place / 2) * 30,
  y: 8 + (place % 2) * 30,
}));

const placeLook = (place: number, yours: number) => {
  if (place < loaded) return 'fill-foreground/24';
  if (place < loaded + yours) return 'fill-primary';
  return 'fill-background stroke-input';
};

const Truck = ({ yours }: { yours: number }) => (
  <svg aria-hidden="true" className="w-full" viewBox="0 0 286 72">
    <g className="fill-muted stroke-input">
      <path d="M30.5 8.5h-18a12 12 0 0 0-12 12v31a12 12 0 0 0 12 12h18z" />
      <path d="M12.5 18.5v35" strokeLinecap="round" />
      <rect height="71" rx="8" width="251" x="34.5" y="0.5" />
    </g>
    {places.map(({ place, x, y }) => (
      <rect
        className={placeLook(place, yours)}
        height="25"
        key={place}
        rx="4.5"
        width="25"
        x={x + 0.5}
        y={y + 0.5}
      />
    ))}
  </svg>
);

export function NumberField12() {
  const id = useId();
  const [pallets, setPallets] = useState<number | null>(7);
  const yours = pallets ?? 0;
  const left = places.length - loaded - yours;

  return (
    <Card className="@container w-full max-w-82">
      <CardHeader>
        <CardTitle>Truck to Dublin</CardTitle>
        <CardAction className="text-muted-foreground text-sm">Today, 14:00</CardAction>
      </CardHeader>
      <CardPanel className="flex flex-col gap-4">
        <Truck yours={yours} />
        <div className="flex items-center justify-between gap-3">
          <div>
            <Label className="leading-5 sm:leading-5" htmlFor={id}>
              Your pallets
            </Label>
            <p className="text-muted-foreground text-xs leading-4">{loaded} others are loaded</p>
          </div>
          <NumberField
            className="w-32 shrink-0 @max-xs:w-28"
            id={id}
            locale="en"
            max={places.length - loaded}
            min={0}
            onValueChange={setPallets}
            value={pallets}
          >
            <NumberFieldGroup>
              <NumberFieldDecrement aria-label="Decrease your pallets" />
              <NumberFieldInput className="px-0" />
              <NumberFieldIncrement aria-label="Increase your pallets" />
            </NumberFieldGroup>
          </NumberField>
        </div>
      </CardPanel>
      <CardFooter className="py-3 pe-5">
        <CardDescription>{places.length} places in all</CardDescription>
        <p aria-live="polite" className="font-medium text-sm">
          {left === 0 ? 'Full' : `${left} left`}
        </p>
      </CardFooter>
    </Card>
  );
}
