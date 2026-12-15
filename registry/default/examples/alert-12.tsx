'use client';

import { useState } from 'react';
import { Alert, AlertDescription, AlertTitle } from '@/registry/default/ui/alert';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';

const facts = [
  { name: 'Servers', value: '14' },
  { name: 'Weight', value: '196 kg' },
  { name: 'Floor', value: '3' },
];

// The picture takes the place of the icon, so the grid of the alert needs its first column back.
const Note = () => (
  <Alert className="grid-cols-[auto_1fr] gap-x-3 px-4" role="note">
    <Avatar aria-hidden="true" className="row-span-2 [--avatar-size:--spacing(7)]">
      <AvatarFallback className="bg-jade-500/12 text-[.625rem] text-jade-700 dark:bg-jade-400/16 dark:text-jade-300">
        TC
      </AvatarFallback>
    </Avatar>
    <AlertTitle className="flex items-baseline justify-between gap-3">
      Tim Collins
      <span className="font-normal text-muted-foreground text-xs tabular-nums">13:52</span>
    </AlertTitle>
    <AlertDescription>
      “The lift is broken. I need two people at the door to carry the servers up.”
    </AlertDescription>
  </Alert>
);

export function Alert12() {
  const [sent, setSent] = useState(false);

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Next visit, Dublin</CardTitle>
        <CardAction className="text-muted-foreground text-sm tabular-nums">15:30</CardAction>
      </CardHeader>
      <CardPanel className="flex flex-col gap-4">
        <Note />
        <dl className="grid grid-cols-3 gap-3 text-sm">
          {facts.map(({ name, value }) => (
            <div className="flex flex-col gap-0.5" key={name}>
              <dt className="text-muted-foreground text-xs">{name}</dt>
              <dd className="font-medium tabular-nums">{value}</dd>
            </div>
          ))}
        </dl>
      </CardPanel>
      <CardFooter>
        <CardDescription aria-live="polite">
          Michael and Fergal are {sent ? 'on the way' : 'free'}
        </CardDescription>
        <Button onClick={() => setSent(!sent)} variant="outline">
          {sent ? 'Call back' : 'Send both'}
        </Button>
      </CardFooter>
    </Card>
  );
}
