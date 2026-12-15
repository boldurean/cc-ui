'use client';

import { useState } from 'react';
import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
} from '@/registry/default/ui/avatar';
import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Popover, PopoverPopup, PopoverTrigger } from '@/registry/default/ui/popover';

const you = {
  name: 'Vasilii Boldurean',
  initials: 'VB',
  tone: 'bg-cobalt-500/12 text-cobalt-700 dark:bg-cobalt-400/16 dark:text-cobalt-300',
};

const others = [
  {
    name: 'Omar Haddad',
    initials: 'OH',
    tone: 'bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300',
  },
  {
    name: 'Lena Brook',
    initials: 'LB',
    tone: 'bg-iris-500/12 text-iris-700 dark:bg-iris-400/16 dark:text-iris-300',
  },
  {
    name: 'Ana Costa',
    initials: 'AC',
    tone: 'bg-ember-400/12 text-ember-700 dark:bg-ember-300/16 dark:text-ember-300',
  },
];

const more = ['Tomas Berg', 'Ines Duarte', 'Paul Shaw'];
const places = 8;

// The span keeps the count the last child of the group, also while the list is open.
const MorePeople = () => (
  <span className="inline-flex rounded-full">
    <Popover>
      <PopoverTrigger
        delay={150}
        openOnHover
        render={
          <AvatarGroupCount
            className="cursor-pointer text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background"
            render={<button aria-label={`${more.length} more people`} type="button" />}
          />
        }
      >
        +{more.length}
      </PopoverTrigger>
      <PopoverPopup
        align="start"
        aria-label="Also in the crew"
        className="min-w-32 *:data-[slot=popover-viewport]:py-2 *:data-[slot=popover-viewport]:[--viewport-inline-padding:--spacing(3)]"
      >
        <ul className="flex flex-col gap-1 text-sm">
          {more.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      </PopoverPopup>
    </Popover>
  </span>
);

export function Avatar19() {
  const [joined, setJoined] = useState(true);
  const faces = joined ? [you, ...others] : others;
  const left = places - faces.length - more.length;

  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Server move, Dublin</CardTitle>
        <CardDescription>Saturday 19 December, 8:00 – 14:00</CardDescription>
      </CardHeader>
      <CardPanel>
        <AvatarGroup className="[--avatar-size:--spacing(10)]" topmost="last">
          {faces.map(({ initials, name, tone }) => (
            <Avatar key={initials}>
              <AvatarFallback className={tone}>
                <span aria-hidden="true">{initials}</span>
                <span className="sr-only">{name}</span>
              </AvatarFallback>
            </Avatar>
          ))}
          <MorePeople />
        </AvatarGroup>
      </CardPanel>
      <CardFooter>
        <CardDescription aria-live="polite">
          {left} {left === 1 ? 'place' : 'places'} left
        </CardDescription>
        <Button onClick={() => setJoined(!joined)} variant="outline">
          {joined ? 'Leave' : 'Join'}
        </Button>
      </CardFooter>
    </Card>
  );
}
