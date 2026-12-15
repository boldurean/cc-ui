'use client';

import { useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import {
  Card,
  CardDescription,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import {
  Select,
  SelectItem,
  SelectLabel,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';

// Open tickets of each person without the one on this card.
const people = {
  VB: {
    name: 'Vasilii Boldurean',
    open: 5,
    tone: 'bg-cobalt-500/12 text-cobalt-700 dark:bg-cobalt-400/16 dark:text-cobalt-300',
  },
  TC: {
    name: 'Tim Collins',
    open: 1,
    tone: 'bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300',
  },
  ML: {
    name: 'Michael Lever',
    open: 6,
    tone: 'bg-iris-500/12 text-iris-700 dark:bg-iris-400/16 dark:text-iris-300',
  },
  FC: {
    name: 'Fergal Coffey',
    open: 2,
    tone: 'bg-ember-400/12 text-ember-700 dark:bg-ember-300/16 dark:text-ember-300',
  },
};

type PersonId = keyof typeof people;

const personIds = Object.keys(people) as PersonId[];

const Person = ({ id }: { id: PersonId }) => (
  <span className="flex min-w-0 items-center gap-2">
    <Avatar aria-hidden="true">
      <AvatarFallback className={`font-semibold text-[.5625rem] ${people[id].tone}`}>
        {id}
      </AvatarFallback>
    </Avatar>
    <span className="truncate">{people[id].name}</span>
  </span>
);

export function Avatar21() {
  const [owner, setOwner] = useState<PersonId>('ML');

  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Broken disk in rack B2</CardTitle>
        <CardDescription>Opened today at 9:12</CardDescription>
      </CardHeader>
      <CardPanel className="flex items-center justify-between gap-4">
        <Select onValueChange={(next) => setOwner(next ?? owner)} value={owner}>
          <SelectLabel className="mb-0! font-normal text-muted-foreground">Owner</SelectLabel>
          <SelectTrigger className="w-fit min-w-0 [--avatar-size:--spacing(5)]">
            <SelectValue>{(id: PersonId) => <Person id={id} />}</SelectValue>
          </SelectTrigger>
          <SelectPopup
            align="end"
            alignItemWithTrigger={false}
            className="w-70 max-w-(--available-width) [--avatar-size:--spacing(6)]"
          >
            {personIds.map((id) => (
              <SelectItem className="py-1.5" key={id} value={id}>
                <span className="flex items-center justify-between gap-3">
                  <Person id={id} />
                  <span className="shrink-0 text-muted-foreground text-xs tabular-nums">
                    {people[id].open + (id === owner ? 1 : 0)} open
                  </span>
                </span>
              </SelectItem>
            ))}
          </SelectPopup>
        </Select>
      </CardPanel>
    </Card>
  );
}
