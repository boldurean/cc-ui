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
import { Field, FieldDescription, FieldLabel } from '@/registry/default/ui/field';
import { TimeField } from '@/registry/default/ui/time-field';

const now = '16:15';
const dayOf = (time: string) => {
  if (time > now) return 'Today, 15 December';
  return time < '06:00' ? 'In the night to Wednesday, 16 December' : 'Tomorrow, 16 December';
};

export function TimeField9() {
  const [time, setTime] = useState<string | null>('02:00');
  const [planned, setPlanned] = useState<string | null>(null);
  const isPlanned = time !== null && planned === time;

  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Restart 3 servers</CardTitle>
        <CardDescription>Hall 1, rack A4</CardDescription>
      </CardHeader>
      <CardPanel>
        <Field>
          <FieldLabel>Restart at</FieldLabel>
          <TimeField locale="en-GB" onValueChange={setTime} value={time} />
          {time && <FieldDescription>{dayOf(time)}</FieldDescription>}
        </Field>
      </CardPanel>
      <CardFooter className="justify-between">
        <CardDescription aria-live="polite">
          {time ? `In ${lengthText(minutesBetween(now, time))}` : 'No time yet'}
        </CardDescription>
        <Button
          disabled={time === null || isPlanned}
          focusableWhenDisabled
          onClick={() => setPlanned(time)}
        >
          {isPlanned ? 'Planned' : 'Plan restart'}
        </Button>
      </CardFooter>
    </Card>
  );
}
