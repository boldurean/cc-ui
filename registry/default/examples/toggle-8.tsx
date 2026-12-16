'use client';

import { BellIcon } from 'lucide-react';
import { useState } from 'react';
import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
} from '@/registry/default/ui/avatar';
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Toggle } from '@/registry/default/ui/toggle';

const facts = [
  { name: 'Where', value: 'Dublin, rack B4' },
  { name: 'Opened', value: 'Today, 9:12' },
  { name: 'Works on it', value: 'Tim Collins' },
];

const me = {
  initials: 'VB',
  color: 'bg-cobalt-500/12 text-cobalt-700 dark:bg-cobalt-400/16 dark:text-cobalt-300',
};
const others = [
  {
    initials: 'TC',
    color: 'bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300',
  },
  {
    initials: 'ML',
    color: 'bg-iris-500/12 text-iris-700 dark:bg-iris-400/16 dark:text-iris-300',
  },
];
const othersInAll = 7;

const Watchers = ({ people }: { people: readonly (typeof me)[] }) => (
  <AvatarGroup
    aria-hidden="true"
    className="*:text-[.625rem] [--avatar-overlap:--spacing(1)] [--avatar-size:--spacing(6)]"
  >
    {people.map(({ initials, color }) => (
      <Avatar key={initials}>
        <AvatarFallback className={color}>{initials}</AvatarFallback>
      </Avatar>
    ))}
    <AvatarGroupCount>+{othersInAll - others.length}</AvatarGroupCount>
  </AvatarGroup>
);

export function Toggle8() {
  const [watching, setWatching] = useState(false);

  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Switch is down</CardTitle>
        <CardDescription>Ticket 4827</CardDescription>
        <CardAction>
          <Toggle onPressedChange={setWatching} pressed={watching} variant="outline">
            <BellIcon aria-hidden="true" className={watching ? 'fill-current' : undefined} />
            Watching
            <span className="tabular-nums">{watching ? othersInAll + 1 : othersInAll}</span>
          </Toggle>
        </CardAction>
      </CardHeader>
      <CardPanel>
        <dl className="grid gap-2 text-sm">
          {facts.map(({ name, value }) => (
            <div className="flex justify-between gap-4" key={name}>
              <dt className="text-muted-foreground">{name}</dt>
              <dd className="text-end">{value}</dd>
            </div>
          ))}
        </dl>
      </CardPanel>
      <CardFooter className="ps-3">
        <Watchers people={watching ? [me, ...others] : others} />
        <CardDescription aria-live="polite" className="text-end">
          {watching ? `You and ${othersInAll} more` : `${othersInAll} people watch`}
        </CardDescription>
      </CardFooter>
    </Card>
  );
}
