'use client';

import { cn } from 'cn';
import { CheckIcon } from 'lucide-react';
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
import { Field, FieldDescription, FieldLabel } from '@/registry/default/ui/field';
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
} from '@/registry/default/ui/number-field';

// The server goes in at the bottom of the free place, so what is left stays in one piece.
const freePlace = { lowest: 17, units: 6 };
const smallest = 1;

const topOf = (height: number) => freePlace.lowest + height - 1;

const looks = {
  device: 'bg-background text-muted-foreground',
  free: 'border-foreground/20 border-dashed text-muted-foreground',
  new: 'border-primary bg-primary font-medium text-primary-foreground',
} as const;

type Slot = { id: string; name: string; top: number; units: number; look: keyof typeof looks };

const rackWith = (height: number): Slot[] => {
  const left = freePlace.units - height;
  const slots: Slot[] = [
    { id: 'firewall', name: 'Firewall', top: 24, units: 1, look: 'device' },
    { id: 'switch', name: 'Core switch', top: 23, units: 1, look: 'device' },
    { id: 'free', name: `${left} U free`, top: 22, units: left, look: 'free' },
    { id: 'new', name: `GPU server, ${height}U`, top: topOf(height), units: height, look: 'new' },
    { id: 'server', name: 'Rack server, 2U', top: 16, units: 2, look: 'device' },
  ];
  return slots.filter(({ units }) => units > 0);
};

// One unit is 24 px with the gap below it, so the rack keeps its height whatever goes in.
const Rack = ({ height }: { height: number }) => (
  <ul
    aria-label="Rack A1"
    className="flex min-w-0 flex-1 flex-col gap-0.5 rounded-lg bg-muted p-1 text-xs tabular-nums @max-sm:flex-none"
  >
    {rackWith(height).map(({ id, name, top, units, look }) => (
      <li
        className={cn(
          'flex items-center justify-between gap-2 rounded-sm border px-2.5',
          looks[look]
        )}
        key={id}
        style={{ height: units * 24 - 2 }}
      >
        <span>{name}</span>
        <span className="font-normal">U {top}</span>
      </li>
    ))}
  </ul>
);

type HeightFieldProps = { height: number | null; onChange: (height: number | null) => void };

const HeightField = ({ height, onChange }: HeightFieldProps) => (
  <Field className="w-full">
    <FieldLabel>Height in U</FieldLabel>
    <NumberField
      locale="en"
      max={freePlace.units}
      min={smallest}
      onValueChange={onChange}
      onValueCommitted={(next) => onChange(next ?? smallest)}
      value={height}
    >
      <NumberFieldGroup>
        <NumberFieldDecrement aria-label="Decrease height" />
        <NumberFieldInput className="px-0" />
        <NumberFieldIncrement aria-label="Increase height" />
      </NumberFieldGroup>
    </NumberField>
    <FieldDescription>Rack A1 has {freePlace.units} U free.</FieldDescription>
  </Field>
);

export function NumberField20() {
  const [typedHeight, setTypedHeight] = useState<number | null>(4);
  const height = typedHeight ?? smallest;
  const left = freePlace.units - height;

  return (
    <Card className="@container w-full max-w-md">
      <CardHeader>
        <CardTitle>Place for a GPU server</CardTitle>
        <CardDescription>Rack A1, Hall 1</CardDescription>
      </CardHeader>
      <CardPanel className="flex items-start gap-8 @max-sm:flex-col @max-sm:items-stretch @max-sm:gap-5">
        <div className="flex w-40 shrink-0 flex-col gap-5 @max-sm:w-full @max-sm:gap-3">
          <HeightField height={typedHeight} onChange={setTypedHeight} />
          <p
            aria-live="polite"
            className="flex items-center gap-2 font-medium text-sm tabular-nums"
          >
            <CheckIcon aria-hidden="true" className="size-4 shrink-0 text-success-foreground" />
            {left === 0 ? 'Fits exactly' : `Fits, ${left} U left`}
          </p>
        </div>
        <Rack height={height} />
      </CardPanel>
      <CardFooter className="@max-sm:flex-wrap @max-sm:justify-end">
        <CardDescription
          aria-live="polite"
          className="tabular-nums @max-sm:basis-full @max-sm:py-1"
        >
          U {freePlace.lowest}
          {height > 1 && ` to U ${topOf(height)}`}
        </CardDescription>
        <Button variant="ghost">Cancel</Button>
        <Button>Hold the place</Button>
      </CardFooter>
    </Card>
  );
}
