'use client';

import { useId, useState } from 'react';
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
import { Label } from '@/registry/default/ui/label';
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';
import { Textarea } from '@/registry/default/ui/textarea';

const limit = 120;
const almostFull = 20;

const firstNote =
  'Dock 2 is full until 14:00. Leave both servers in Hall 1, next to rack A1, and text me when the van has left.';

const people = {
  tim: {
    name: 'Tim Collins',
    initials: 'TC',
    color: 'bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300',
  },
  anton: {
    name: 'Anton Klymko',
    initials: 'AK',
    color: 'bg-citron-400/12 text-citron-700 dark:bg-citron-300/16 dark:text-citron-300',
  },
  michael: {
    name: 'Michael Lever',
    initials: 'ML',
    color: 'bg-iris-500/12 text-iris-700 dark:bg-iris-400/16 dark:text-iris-300',
  },
};

type PersonId = keyof typeof people;

const options = Object.entries(people).map(([value, { name }]) => ({ label: name, value }));

const Person = ({ id }: { id: PersonId }) => {
  const { name, initials, color } = people[id];
  return (
    <span className="flex min-w-0 items-center gap-2">
      <Avatar aria-hidden="true" className="[--avatar-size:--spacing(5)]">
        <AvatarFallback className={`text-[.5rem] ${color}`}>{initials}</AvatarFallback>
      </Avatar>
      <span className="truncate">{name}</span>
    </span>
  );
};

type PersonFieldProps = { person: PersonId; onChange: (person: PersonId) => void };

const PersonField = ({ person, onChange }: PersonFieldProps) => {
  const id = useId();
  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor={id}>To</Label>
      <Select items={options} onValueChange={(next) => onChange(next as PersonId)} value={person}>
        <SelectTrigger id={id}>
          <SelectValue>{(value: PersonId) => <Person id={value} />}</SelectValue>
        </SelectTrigger>
        <SelectPopup>
          {options.map(({ value }) => (
            <SelectItem key={value} value={value}>
              <Person id={value as PersonId} />
            </SelectItem>
          ))}
        </SelectPopup>
      </Select>
    </div>
  );
};

// The count stands next to the label, not inside it, so the name of the field stays the same.
const Count = ({ used }: { used: number }) => (
  <FieldDescription
    aria-live="polite"
    className={`shrink-0 tabular-nums ${limit - used <= almostFull ? 'font-medium text-warning-foreground' : ''}`}
  >
    <span aria-hidden="true">
      {used} / {limit}
    </span>
    <span className="sr-only">
      {used} of {limit} characters
    </span>
  </FieldDescription>
);

const NoteField = ({ note, onChange }: { note: string; onChange: (note: string) => void }) => (
  <Field>
    <div className="flex w-full items-center justify-between gap-4">
      <FieldLabel>Handover note</FieldLabel>
      <Count used={note.length} />
    </div>
    <Textarea
      maxLength={limit}
      onChange={(event) => onChange(event.target.value)}
      placeholder="e.g. Ring at gate 2"
      value={note}
    />
  </Field>
);

export function Label3() {
  const [person, setPerson] = useState<PersonId>('tim');
  const [note, setNote] = useState(firstNote);
  const [owner, setOwner] = useState<PersonId | null>(null);

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Hand over the ticket</CardTitle>
      </CardHeader>
      <CardPanel className="flex flex-col gap-5">
        <PersonField onChange={setPerson} person={person} />
        <NoteField note={note} onChange={setNote} />
      </CardPanel>
      <CardFooter>
        {/* Two tight lines are no taller than the button, so a long name moves nothing. */}
        <CardDescription aria-live="polite" className="leading-4">
          {owner === null ? 'Still with you' : `Now with ${people[owner].name}`}
        </CardDescription>
        <Button onClick={() => setOwner(person)}>Hand over</Button>
      </CardFooter>
    </Card>
  );
}
