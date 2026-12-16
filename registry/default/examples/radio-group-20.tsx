'use client';

import { useState } from 'react';
import { Avatar, AvatarFallback, AvatarGroup } from '@/registry/default/ui/avatar';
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

const michael = {
  initials: 'ML',
  color: 'bg-iris-500/12 text-iris-700 dark:bg-iris-400/16 dark:text-iris-300',
};

const anthony = {
  initials: 'AQ',
  color: 'bg-azure-500/12 text-azure-700 dark:bg-azure-400/16 dark:text-azure-300',
};

const levels = {
  low: {
    name: 'Low',
    note: 'The next day',
    dot: 'bg-muted-foreground/64',
    people: [michael],
    news: 'One person gets an email',
    who: 'Michael Lever, tomorrow at 08:00',
    action: 'Report as low',
  },
  high: {
    name: 'High',
    note: 'Within 4 hours',
    dot: 'bg-warning',
    people: [michael, anthony],
    news: 'Two people get a message',
    who: 'Michael Lever and Anthony Quane',
    action: 'Report as high',
  },
  outage: {
    name: 'Outage',
    note: 'We call now',
    dot: 'bg-destructive',
    people: [michael, anthony],
    news: 'Two people get a call',
    who: 'Michael Lever and Anthony Quane',
    action: 'Report the outage',
  },
};

type Level = keyof typeof levels;

// A tile with the words at the bottom. In a narrow place it is a row: dot, words, radio.
const LevelTile = ({ id }: { id: Level }) => {
  const { name, note, dot } = levels[id];

  return (
    <Label className="grid grid-cols-[1fr_auto] gap-x-2.5 gap-y-6 rounded-lg border border-input p-3 font-normal has-data-checked:border-primary has-data-checked:ring-1 has-data-checked:ring-primary @max-sm:grid-cols-[auto_1fr_auto]">
      <span aria-hidden="true" className={`size-2.5 rounded-full ${dot}`} />
      <Radio className="@max-sm:col-start-3" value={id} />
      <span className="col-span-2 @max-sm:col-span-1 @max-sm:col-start-2 @max-sm:row-start-1">
        <span className="block font-medium text-sm leading-5">{name}</span>
        <span className="block text-muted-foreground text-xs leading-4">{note}</span>
      </span>
    </Label>
  );
};

const WhoHears = ({ level }: { level: Level }) => {
  const { people, news, who } = levels[level];

  return (
    <div aria-live="polite" className="flex min-h-14 items-center gap-3 rounded-lg bg-muted px-3">
      {/* As wide as two people, so the words keep their place. */}
      <div aria-hidden="true" className="w-13 shrink-0 @max-xs:hidden">
        <AvatarGroup className="[--avatar-size:--spacing(7)]" topmost="last">
          {people.map(({ initials, color }) => (
            <Avatar key={initials}>
              <AvatarFallback className={`text-[.625rem] ${color}`}>{initials}</AvatarFallback>
            </Avatar>
          ))}
        </AvatarGroup>
      </div>
      <div>
        <p className="font-medium text-sm leading-5">{news}</p>
        <p className="text-muted-foreground text-xs leading-4">{who}</p>
      </div>
    </div>
  );
};

export function RadioGroup20() {
  const [level, setLevel] = useState<Level>('outage');

  return (
    <Card className="@container w-full max-w-md">
      <CardHeader>
        <CardTitle id="how-bad">How bad is it?</CardTitle>
        <CardDescription>SRV-0412 in Dublin does not answer</CardDescription>
      </CardHeader>
      <CardPanel className="flex flex-col gap-4">
        <RadioGroup
          aria-labelledby="how-bad"
          className="grid grid-cols-3 gap-2 @max-sm:grid-cols-1"
          onValueChange={(value) => setLevel(value as Level)}
          value={level}
        >
          <LevelTile id="low" />
          <LevelTile id="high" />
          <LevelTile id="outage" />
        </RadioGroup>
        <WhoHears level={level} />
      </CardPanel>
      <CardFooter className="justify-end @max-xs:flex-col-reverse @max-xs:items-stretch">
        <Button onClick={() => setLevel('outage')} variant="outline">
          Cancel
        </Button>
        {/* As wide as its longest name, so Cancel stays in its place. */}
        <Button className="min-w-39 sm:min-w-34">{levels[level].action}</Button>
      </CardFooter>
    </Card>
  );
}
