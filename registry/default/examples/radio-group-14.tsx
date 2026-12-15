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
import { Label } from '@/registry/default/ui/label';
import { Radio, RadioGroup } from '@/registry/default/ui/radio-group';

const people = {
  vasilii: {
    name: 'Vasilii',
    initials: 'VB',
    color: 'bg-cobalt-500/12 text-cobalt-700 dark:bg-cobalt-400/16 dark:text-cobalt-300',
    free: 'from 14:00',
    jobs: 'Two other jobs today, in Hall 1',
  },
  tim: {
    name: 'Tim',
    initials: 'TC',
    color: 'bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300',
    free: 'from 14:30',
    jobs: 'Three other jobs today, in Hall 1',
  },
  michael: {
    name: 'Michael',
    initials: 'ML',
    color: 'bg-iris-500/12 text-iris-700 dark:bg-iris-400/16 dark:text-iris-300',
    free: 'from 13:00',
    jobs: 'One other job today, on floor 2',
  },
  fergal: {
    name: 'Fergal',
    initials: 'FC',
    color: 'bg-ember-400/12 text-ember-700 dark:bg-ember-300/16 dark:text-ember-300',
    free: 'all day',
    jobs: 'No other job today',
  },
};

type PersonId = keyof typeof people;

const PersonTile = ({ id }: { id: PersonId }) => {
  const { name, initials, color } = people[id];

  return (
    <Label className="flex-col justify-center gap-2 rounded-lg border border-input py-3 has-data-checked:border-primary has-data-checked:ring-1 has-data-checked:ring-primary">
      <Avatar aria-hidden="true" className="[--avatar-size:--spacing(9)]">
        <AvatarFallback className={color}>{initials}</AvatarFallback>
      </Avatar>
      <span className="text-sm leading-5">{name}</span>
      <Radio value={id} />
    </Label>
  );
};

export function RadioGroup14() {
  const [owner, setOwner] = useState<PersonId>('michael');
  const { name, free, jobs } = people[owner];

  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle id="job-owner">Who takes this job?</CardTitle>
        <CardDescription>Laptop for a new starter, due 15:00</CardDescription>
      </CardHeader>
      <CardPanel className="flex flex-col gap-3.5">
        <RadioGroup
          aria-labelledby="job-owner"
          className="grid grid-cols-4 gap-2"
          onValueChange={(value) => setOwner(value as PersonId)}
          value={owner}
        >
          <PersonTile id="vasilii" />
          <PersonTile id="tim" />
          <PersonTile id="michael" />
          <PersonTile id="fergal" />
        </RadioGroup>
        <div aria-live="polite" className="rounded-lg bg-muted px-3 py-2.5">
          <p className="font-medium text-sm leading-5">
            {name} is free {free}
          </p>
          <p className="text-muted-foreground text-xs leading-4">{jobs}</p>
        </div>
      </CardPanel>
      <CardFooter>
        <CardDescription>{name} gets a message</CardDescription>
        <Button>Hand over</Button>
      </CardFooter>
    </Card>
  );
}
