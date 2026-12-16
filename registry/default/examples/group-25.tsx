'use client';

import { useId, useRef, useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Button } from '@/registry/default/ui/button';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { Group, GroupSeparator } from '@/registry/default/ui/group';
import { Label } from '@/registry/default/ui/label';
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';

// What each person has open besides this ticket.
const people = {
  AQ: {
    first: 'Anthony',
    last: 'Quane',
    others: 5,
    color: 'bg-azure-500/12 text-azure-700 dark:bg-azure-400/16 dark:text-azure-300',
  },
  AK: {
    first: 'Anton',
    last: 'Klymko',
    others: 2,
    color: 'bg-citron-400/12 text-citron-700 dark:bg-citron-300/16 dark:text-citron-300',
  },
  ML: {
    first: 'Michael',
    last: 'Lever',
    others: 3,
    color: 'bg-iris-500/12 text-iris-700 dark:bg-iris-400/16 dark:text-iris-300',
  },
  TC: {
    first: 'Tim',
    last: 'Collins',
    others: 4,
    color: 'bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300',
  },
};

type Person = keyof typeof people;

const ids: Person[] = ['AQ', 'AK', 'ML', 'TC'];
const items = ids.map((id) => ({ value: id, label: `${people[id].first} ${people[id].last}` }));

const PersonName = ({ person, lastName = '' }: { person: Person; lastName?: string }) => (
  <span className="flex items-center gap-1.5">
    <Avatar aria-hidden="true" className="text-[.5625rem] [--avatar-size:--spacing(5)]">
      <AvatarFallback className={people[person].color}>{person}</AvatarFallback>
    </Avatar>
    <span>
      {people[person].first}
      <span className={lastName}> {people[person].last}</span>
    </span>
  </span>
);

type AssignProps = { owner: Person; onAssign: (person: Person) => void };

const AssignField = ({ owner, onAssign }: AssignProps) => {
  const id = useId();
  const group = useRef<HTMLDivElement>(null);
  const [next, setNext] = useState<Person>('ML');

  return (
    <div className="flex flex-col items-start gap-2">
      <Label htmlFor={id}>New owner</Label>
      <Group aria-label="Assign the ticket" className="w-full" ref={group}>
        <Select items={items} onValueChange={(person) => setNext(person ?? next)} value={next}>
          <SelectTrigger className="min-w-0 flex-1" id={id}>
            <SelectValue>
              {() => <PersonName lastName="@max-2xs:sr-only" person={next} />}
            </SelectValue>
          </SelectTrigger>
          <SelectPopup alignItemWithTrigger={false} anchor={group}>
            {ids.map((person) => (
              <SelectItem key={person} value={person}>
                <span className="flex items-center justify-between gap-4">
                  <PersonName person={person} />
                  <span className="text-muted-foreground text-xs tabular-nums">
                    {people[person].others + (person === owner ? 1 : 0)} open
                  </span>
                </span>
              </SelectItem>
            ))}
          </SelectPopup>
        </Select>
        <GroupSeparator />
        <Button
          disabled={next === owner}
          focusableWhenDisabled
          onClick={() => onAssign(next)}
          variant="outline"
        >
          Assign
        </Button>
      </Group>
    </div>
  );
};

export function Group25() {
  const [owner, setOwner] = useState<Person>('AQ');

  return (
    <Frame className="@container w-full max-w-82">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-3 px-4 py-0">
        <FrameTitle>TK-5127</FrameTitle>
        <p className="whitespace-nowrap text-muted-foreground text-sm">Opened at 10:20</p>
      </FrameHeader>
      <FramePanel className="flex flex-col gap-3.5 p-4">
        <div>
          <p className="font-semibold text-base leading-5">Core switch does not boot</p>
          <p className="text-muted-foreground text-xs leading-4">SW-480, Dublin, Hall 2</p>
        </div>
        <dl
          aria-live="polite"
          className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-sm"
        >
          <dt className="text-muted-foreground">Now with</dt>
          <dd>
            <PersonName person={owner} />
          </dd>
        </dl>
        <AssignField onAssign={setOwner} owner={owner} />
      </FramePanel>
    </Frame>
  );
}
