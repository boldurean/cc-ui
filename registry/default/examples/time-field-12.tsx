'use client';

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
import { Field, FieldLabel } from '@/registry/default/ui/field';
import { TimeField } from '@/registry/default/ui/time-field';
import { ToggleGroup, ToggleGroupItem } from '@/registry/default/ui/toggle-group';

const now = '16:15';
const nextDays = [
  { day: 'Tue', date: '15 December' },
  { day: 'Wed', date: '16 December' },
  { day: 'Thu', date: '17 December' },
  { day: 'Fri', date: '18 December' },
  { day: 'Mon', date: '21 December' },
  { day: 'Tue', date: '22 December' },
];
const weekdays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];

const nextFor = (days: string[], time: string) => {
  const next = nextDays.find(
    ({ day, date }) => days.includes(day) && (date !== '15 December' || time > now)
  );
  return next ? `Next on ${next.day}, ${next.date}` : 'Pick a day';
};

export function TimeField12() {
  const [days, setDays] = useState(['Mon', 'Wed', 'Fri']);
  const [time, setTime] = useState<string | null>('07:30');

  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Stock report</CardTitle>
        <CardDescription>Goes to Fergal Coffey</CardDescription>
      </CardHeader>
      <CardPanel className="flex flex-col gap-4">
        <ToggleGroup
          aria-label="Days"
          className="w-full gap-1 *:min-w-0 *:flex-1 *:px-0"
          multiple
          onValueChange={setDays}
          value={days}
        >
          {weekdays.map((day) => (
            <ToggleGroupItem key={day} value={day}>
              {day}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
        <Field>
          <FieldLabel>Send at</FieldLabel>
          <TimeField locale="en-GB" onValueChange={setTime} value={time} />
        </Field>
      </CardPanel>
      <CardFooter className="justify-between">
        <CardDescription aria-live="polite">
          {time ? nextFor(days, time) : 'No time yet'}
        </CardDescription>
        <Button disabled={time === null || days.length === 0} focusableWhenDisabled>
          Save
        </Button>
      </CardFooter>
    </Card>
  );
}
