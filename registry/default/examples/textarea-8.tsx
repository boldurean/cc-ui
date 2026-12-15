'use client';

import { useState } from 'react';
import { Card, CardAction, CardHeader, CardPanel, CardTitle } from '@/registry/default/ui/card';
import { Field, FieldDescription, FieldLabel } from '@/registry/default/ui/field';
import { Textarea } from '@/registry/default/ui/textarea';

const limit = 120;
const almostFull = 10;

const firstNote =
  'Ring at gate 2. The lift is broken, so please leave both servers by the stairs and not in the hall. Thank you.';

const Counter = ({ used }: { used: number }) => (
  <p
    aria-live="polite"
    className={`shrink-0 tabular-nums ${limit - used <= almostFull ? 'font-medium text-warning-foreground' : 'text-muted-foreground'}`}
  >
    {used} of {limit}
  </p>
);

export function Textarea8() {
  const [note, setNote] = useState(firstNote);

  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Truck to Dublin</CardTitle>
        <CardAction className="text-muted-foreground text-sm">Thursday, 9:30</CardAction>
      </CardHeader>
      <CardPanel>
        <Field>
          <FieldLabel>Note for the field engineer</FieldLabel>
          <Textarea
            maxLength={limit}
            onChange={(event) => setNote(event.target.value)}
            value={note}
          />
          <div className="flex w-full justify-between gap-4 text-xs">
            <FieldDescription>Prints on the delivery note</FieldDescription>
            <Counter used={note.length} />
          </div>
        </Field>
      </CardPanel>
    </Card>
  );
}
