'use client';

import { useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Button } from '@/registry/default/ui/button';
import { Listbox, ListboxItem, ListboxLabel, ListboxList } from '@/registry/default/ui/listbox';

const people = [
  {
    name: 'Tim Collins',
    role: 'Field engineer',
    initials: 'TC',
    color: 'bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300',
  },
  {
    name: 'Anton Klymko',
    role: 'Field engineer',
    initials: 'AK',
    color: 'bg-citron-400/12 text-citron-700 dark:bg-citron-300/16 dark:text-citron-300',
  },
  {
    name: 'Michael Lever',
    role: 'Service desk',
    initials: 'ML',
    color: 'bg-iris-500/12 text-iris-700 dark:bg-iris-400/16 dark:text-iris-300',
  },
  {
    name: 'Anthony Quane',
    role: 'Service desk',
    initials: 'AQ',
    color: 'bg-azure-500/12 text-azure-700 dark:bg-azure-400/16 dark:text-azure-300',
  },
  {
    name: 'Fergal Coffey',
    role: 'Purchasing',
    initials: 'FC',
    color: 'bg-ember-400/12 text-ember-700 dark:bg-ember-300/16 dark:text-ember-300',
  },
];

type Person = (typeof people)[number];

const PersonLine = ({ name, role, initials, color }: Person) => (
  <span className="flex items-center gap-2">
    <Avatar aria-hidden="true" className="[--avatar-size:--spacing(7)]">
      <AvatarFallback className={`text-[.625rem] ${color}`}>{initials}</AvatarFallback>
    </Avatar>
    <span className="min-w-0">
      <span className="block">{name}</span>
      <span className="block text-muted-foreground text-xs">{role}</span>
    </span>
  </span>
);

const countText = (count: number) => {
  if (count === 0) return 'Nobody picked yet';
  return `${count} ${count === 1 ? 'person' : 'people'} picked`;
};

export function Listbox15() {
  const [picked, setPicked] = useState(['Tim Collins', 'Anton Klymko']);

  return (
    <div className="w-full max-w-82">
      <Listbox multiple onValueChange={setPicked} value={picked}>
        <ListboxLabel className="flex-col items-start gap-1">
          Give the job to
          <span className="font-normal text-muted-foreground text-xs">
            Build rack B4 in Hall 1, Friday
          </span>
        </ListboxLabel>
        <ListboxList>
          {people.map((person) => (
            <ListboxItem key={person.name} label={person.name} value={person.name}>
              <PersonLine {...person} />
            </ListboxItem>
          ))}
        </ListboxList>
      </Listbox>
      <div className="mt-4 flex items-center justify-between gap-3">
        <p aria-live="polite" className="text-muted-foreground text-xs tabular-nums">
          {countText(picked.length)}
        </p>
        <Button disabled={picked.length === 0}>Assign</Button>
      </div>
    </div>
  );
}
