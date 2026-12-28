'use client';

import { useState } from 'react';
import { lengthText, minutesBetween } from '@/registry/default/lib/time';
import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import { RadioGroupPrimitive, RadioPrimitive } from '@/registry/default/ui/radio-group';
import { SegmentedControl, SegmentedControlItem } from '@/registry/default/ui/segmented-control';
import { TimeField } from '@/registry/default/ui/time-field';

const parts = [
  { name: 'Morning', from: '08:00', until: '12:00' },
  { name: 'Afternoon', from: '12:00', until: '18:00' },
  { name: 'All day', from: '08:00', until: '18:00' },
];
const [morning] = parts;

type Range = { from: string | null; until: string | null };

const partOf = ({ from, until }: Range) =>
  parts.find((part) => part.from === from && part.until === until)?.name ?? null;

export function TimeField6() {
  const [range, setRange] = useState<Range>({ from: '08:00', until: '12:00' });
  const { from, until } = range;
  const pick = (name: unknown) => {
    const part = parts.find((one) => one.name === name) ?? morning;
    if (part) setRange({ from: part.from, until: part.until });
  };

  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Delivery window</CardTitle>
        <CardDescription>PO-48213, 12 docking stations</CardDescription>
      </CardHeader>
      <CardPanel className="flex flex-col gap-4">
        <SegmentedControl
          aria-label="Part of the day"
          className="w-full *:flex-1"
          render={<RadioGroupPrimitive onValueChange={pick} value={partOf(range)} />}
        >
          {parts.map(({ name }) => (
            <SegmentedControlItem key={name} render={<RadioPrimitive.Root value={name} />}>
              {name}
            </SegmentedControlItem>
          ))}
        </SegmentedControl>
        <div className="flex gap-3">
          <Field className="min-w-0 flex-1">
            <FieldLabel>From</FieldLabel>
            <TimeField
              locale="en-GB"
              max="18:00"
              min="08:00"
              onValueChange={(time) => setRange({ ...range, from: time })}
              value={from}
            />
          </Field>
          <Field className="min-w-0 flex-1">
            <FieldLabel>Until</FieldLabel>
            <TimeField
              locale="en-GB"
              max="18:00"
              min={from ?? '08:00'}
              onValueChange={(time) => setRange({ ...range, until: time })}
              value={until}
            />
          </Field>
        </div>
      </CardPanel>
      <CardFooter className="justify-between">
        <CardDescription aria-live="polite">
          {from && until ? lengthText(minutesBetween(from, until)) : 'Both times are needed'}
        </CardDescription>
        <Button disabled={!from || !until} focusableWhenDisabled>
          Save window
        </Button>
      </CardFooter>
    </Card>
  );
}
