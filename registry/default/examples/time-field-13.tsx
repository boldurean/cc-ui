'use client';

import { useState } from 'react';
import { timeOf } from '@/registry/default/lib/time';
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

const timeNow = () => {
  const now = new Date();
  return timeOf(now.getHours() * 60 + now.getMinutes());
};

export function TimeField13() {
  const [time, setTime] = useState<string | null>('16:12');
  const [saved, setSaved] = useState<string | null>(null);
  const isSaved = time !== null && saved === time;

  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Parcel from Hartmann</CardTitle>
        <CardDescription>PO-48213, 2 boxes</CardDescription>
      </CardHeader>
      <CardPanel>
        <Field>
          <FieldLabel>Came at</FieldLabel>
          <div className="flex w-full items-start gap-2">
            <TimeField className="flex-1" locale="en-GB" onValueChange={setTime} value={time} />
            <Button onClick={() => setTime(timeNow())} variant="outline">
              Now
            </Button>
          </div>
        </Field>
      </CardPanel>
      <CardFooter className="justify-between">
        <CardDescription>Taken by Vasilii Boldurean</CardDescription>
        <Button
          disabled={time === null || isSaved}
          focusableWhenDisabled
          onClick={() => setSaved(time)}
        >
          {isSaved ? 'Saved' : 'Save'}
        </Button>
      </CardFooter>
    </Card>
  );
}
