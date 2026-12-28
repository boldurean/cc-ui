'use client';

import { useState } from 'react';
import { addMinutes, lengthText, minutesBetween } from '@/registry/default/lib/time';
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
import { Textarea } from '@/registry/default/ui/textarea';
import { TimeField } from '@/registry/default/ui/time-field';

type Time = string | null;

export function TimeField15() {
  const [from, setFrom] = useState<Time>('13:10');
  const [until, setUntil] = useState<Time>('13:55');
  const length = from && until ? minutesBetween(from, until) : 0;

  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>T-2041, screen stays black</CardTitle>
      </CardHeader>
      <CardPanel className="flex flex-col gap-4">
        <div className="flex gap-3">
          <Field className="min-w-0 flex-1">
            <FieldLabel>From</FieldLabel>
            <TimeField locale="en-GB" onValueChange={setFrom} step={5} value={from} />
          </Field>
          <Field className="min-w-0 flex-1">
            <FieldLabel>Until</FieldLabel>
            <TimeField
              locale="en-GB"
              min={from ? addMinutes(from, 5) : undefined}
              noteFor={(time) => (from ? lengthText(minutesBetween(from, time)) : undefined)}
              onValueChange={setUntil}
              step={5}
              value={until}
            />
          </Field>
        </div>
        <Field>
          <FieldLabel>What was done</FieldLabel>
          <Textarea defaultValue="Changed the cable, then the docking station. The screen works again." />
        </Field>
      </CardPanel>
      <CardFooter className="justify-between">
        <CardDescription aria-live="polite">
          {length > 0 ? lengthText(length) : 'Both times are needed'}
        </CardDescription>
        <Button disabled={length === 0} focusableWhenDisabled>
          Add time
        </Button>
      </CardFooter>
    </Card>
  );
}
