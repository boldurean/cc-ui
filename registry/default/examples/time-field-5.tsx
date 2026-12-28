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
import { TimeField } from '@/registry/default/ui/time-field';

type Time = string | null;

export function TimeField5() {
  const [start, setStart] = useState<Time>('09:30');
  const [end, setEnd] = useState<Time>('12:00');
  const [isSaved, setIsSaved] = useState(false);
  const length = start && end ? minutesBetween(start, end) : 0;
  const lengthTo = (time: string) => (start ? lengthText(minutesBetween(start, time)) : undefined);
  const moveStart = (next: Time) => {
    setStart(next);
    setIsSaved(false);
    if (next && length > 0) setEnd(addMinutes(next, length));
  };
  const moveEnd = (next: Time) => {
    setEnd(next);
    setIsSaved(false);
  };

  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Swap a disk in Dublin</CardTitle>
        <CardDescription>Thu, 17 December</CardDescription>
      </CardHeader>
      <CardPanel className="flex gap-3">
        <Field className="min-w-0 flex-1">
          <FieldLabel>Start</FieldLabel>
          <TimeField locale="en-GB" onValueChange={moveStart} value={start} />
        </Field>
        <Field className="min-w-0 flex-1">
          <FieldLabel>End</FieldLabel>
          <TimeField
            locale="en-GB"
            min={start ? addMinutes(start, 15) : undefined}
            noteFor={lengthTo}
            onValueChange={moveEnd}
            value={end}
          />
        </Field>
      </CardPanel>
      <CardFooter className="justify-between">
        <CardDescription aria-live="polite">
          {length > 0 ? lengthText(length) : 'No end yet'}
        </CardDescription>
        <Button disabled={length === 0} focusableWhenDisabled onClick={() => setIsSaved(true)}>
          {isSaved ? 'Saved' : 'Save visit'}
        </Button>
      </CardFooter>
    </Card>
  );
}
