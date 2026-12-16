'use client';

import { useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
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
import { Textarea } from '@/registry/default/ui/textarea';

const shifts = [
  {
    name: 'Michael Lever',
    initials: 'ML',
    color: 'bg-iris-500/12 text-iris-700 dark:bg-iris-400/16 dark:text-iris-300',
    shift: 'Early shift, Dublin',
    time: 'until 14:00',
  },
  {
    name: 'Anthony Quane',
    initials: 'AQ',
    color: 'bg-azure-500/12 text-azure-700 dark:bg-azure-400/16 dark:text-azure-300',
    shift: 'Late shift, Dublin',
    time: 'from 14:00',
  },
];

const Shifts = () => (
  <ul aria-label="Shifts">
    {shifts.map(({ name, initials, color, shift, time }) => (
      <li className="flex items-center gap-3 border-t py-1.5 first:border-t-0" key={name}>
        <Avatar aria-hidden="true" className="@max-3xs:hidden">
          <AvatarFallback className={color}>{initials}</AvatarFallback>
        </Avatar>
        <div className="min-w-0 flex-1">
          <p className="font-medium text-sm leading-5">{name}</p>
          <p className="text-muted-foreground text-xs leading-4">{shift}</p>
        </div>
        <p className="shrink-0 text-muted-foreground text-sm tabular-nums">{time}</p>
      </li>
    ))}
  </ul>
);

export function Textarea14() {
  const [note, setNote] = useState(
    'SW-480 in Hall 1 runs hot. The fan swap is booked for Wednesday, 09:00.'
  );
  const [handedOver, setHandedOver] = useState<string | null>(null);
  const isHandedOver = handedOver === note;

  return (
    <Card className="@container w-full max-w-82">
      <CardHeader>
        <CardTitle>Hand over the service desk</CardTitle>
      </CardHeader>
      <CardPanel className="flex flex-col gap-4">
        <Shifts />
        <Field>
          <FieldLabel>What is still open?</FieldLabel>
          <Textarea
            onChange={(event) => setNote(event.target.value)}
            placeholder="e.g. Port 12 in Hall 2 has no link"
            value={note}
          />
          <FieldDescription aria-live="polite">
            {note.trim() === ''
              ? 'Anthony Quane sees only the tickets.'
              : 'Anthony Quane sees it first at 14:00.'}
          </FieldDescription>
        </Field>
      </CardPanel>
      <CardFooter>
        <CardDescription aria-live="polite">
          {isHandedOver ? '3 tickets handed over' : '3 tickets go along'}
        </CardDescription>
        <Button disabled={isHandedOver} focusableWhenDisabled onClick={() => setHandedOver(note)}>
          Hand over
        </Button>
      </CardFooter>
    </Card>
  );
}
