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
import { Checkbox } from '@/registry/default/ui/checkbox';
import { CheckboxGroup } from '@/registry/default/ui/checkbox-group';
import { Label } from '@/registry/default/ui/label';

const teams = [
  {
    name: 'Service desk',
    people: [
      {
        name: 'Michael Lever',
        initials: 'ML',
        look: 'bg-iris-500/12 text-iris-700 dark:bg-iris-400/16 dark:text-iris-300',
      },
      {
        name: 'Anthony Quane',
        initials: 'AQ',
        look: 'bg-azure-500/12 text-azure-700 dark:bg-azure-400/16 dark:text-azure-300',
      },
    ],
  },
  {
    name: 'Field engineers',
    people: [
      {
        name: 'Tim Collins',
        initials: 'TC',
        look: 'bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300',
      },
      {
        name: 'Anton Klymko',
        initials: 'AK',
        look: 'bg-citron-400/12 text-citron-700 dark:bg-citron-300/16 dark:text-citron-300',
      },
    ],
  },
  {
    name: 'Purchasing',
    people: [
      {
        name: 'Fergal Coffey',
        initials: 'FC',
        look: 'bg-ember-400/12 text-ember-700 dark:bg-ember-300/16 dark:text-ember-300',
      },
    ],
  },
];

const usual = ['Service desk', 'Field engineers'];

const titleOf = (count: number) => {
  if (count === 0) return 'Nobody else can see it';
  return count === 1 ? '1 person can see it' : `${count} people can see it`;
};

type TeamsProps = { picked: string[]; onPick: (picked: string[]) => void };

const Teams = ({ picked, onPick }: TeamsProps) => (
  <div className="py-3 @max-sm:pt-0">
    <p className="text-muted-foreground text-xs leading-4" id="share-teams">
      Teams
    </p>
    <CheckboxGroup
      aria-labelledby="share-teams"
      className="mt-1.5 items-stretch gap-0"
      onValueChange={onPick}
      value={picked}
    >
      {teams.map(({ name, people }) => (
        <Label className="h-8.5 gap-2.5 font-normal" key={name}>
          <Checkbox value={name} />
          {name}
          <span className="ms-auto text-muted-foreground text-xs tabular-nums">
            {people.length}
            <span className="sr-only"> {people.length === 1 ? 'person' : 'people'}</span>
          </span>
        </Label>
      ))}
    </CheckboxGroup>
  </div>
);

const People = ({ picked }: { picked: string[] }) => {
  const people = teams.filter(({ name }) => picked.includes(name)).flatMap((team) => team.people);

  // As high as all five people, so the card keeps its size.
  return (
    <div className="min-h-54 rounded-xl bg-muted p-3">
      <p aria-live="polite" className="text-muted-foreground text-xs leading-4 tabular-nums">
        {titleOf(people.length)}
      </p>
      <ul aria-label="People who can see it" className="mt-1.5">
        {people.map(({ name, initials, look }) => (
          <li className="flex h-8.5 items-center gap-2 text-sm" key={name}>
            <Avatar aria-hidden="true" className="[--avatar-size:--spacing(6)]">
              <AvatarFallback className={`text-[.625rem] ${look}`}>{initials}</AvatarFallback>
            </Avatar>
            {name}
          </li>
        ))}
      </ul>
    </div>
  );
};

export function CheckboxGroup16() {
  const [picked, setPicked] = useState(usual);
  const [shared, setShared] = useState(false);

  const pick = (next: string[]) => {
    setPicked(next);
    setShared(false);
  };

  return (
    <Card className="@container w-full max-w-md">
      <CardHeader>
        <CardTitle>Share the plan of Hall 1</CardTitle>
      </CardHeader>
      <CardPanel className="grid grid-cols-2 gap-4 @max-sm:grid-cols-1 @max-sm:gap-2">
        <Teams onPick={pick} picked={picked} />
        <People picked={picked} />
      </CardPanel>
      <CardFooter>
        <CardDescription aria-live="polite">{shared && 'Shared'}</CardDescription>
        <Button onClick={() => pick(usual)} variant="ghost">
          Cancel
        </Button>
        <Button disabled={picked.length === 0} onClick={() => setShared(true)}>
          Share
        </Button>
      </CardFooter>
    </Card>
  );
}
