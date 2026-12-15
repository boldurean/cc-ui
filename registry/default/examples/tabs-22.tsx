'use client';

import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/registry/default/ui/card';
import { Tabs, TabsList, TabsPanel, TabsTab } from '@/registry/default/ui/tabs';

const moves = [
  { change: '−12', left: 340, name: 'Taken by Michael Lever', when: 'Today, 9:12' },
  { change: '−8', left: 352, name: 'Taken by Fergal Coffey', when: 'Yesterday, 15:40' },
  { change: '+120', left: 360, name: 'Came from Hartmann', when: '10 December, 11:05' },
];

const details = [
  { label: 'Length', value: '3 m' },
  { label: 'Color', value: 'Gray' },
  { label: 'In a box', value: '40 cables' },
];

const prices = [
  { label: '1 to 39', value: '€4.80 each' },
  { label: '40 to 199', value: '€4.40 each' },
  { label: '200 and more', value: '€4.00 each' },
];

const Facts = ({ facts }: { facts: typeof details }) => (
  <dl>
    {facts.map(({ label, value }) => (
      <div
        className="flex items-center justify-between gap-4 border-t px-5 py-4.5 text-sm first:border-t-0"
        key={label}
      >
        <dt className="text-muted-foreground">{label}</dt>
        <dd className="font-medium tabular-nums">{value}</dd>
      </div>
    ))}
  </dl>
);

const Moves = () => (
  <ul>
    {moves.map(({ change, left, name, when }) => (
      <li
        className="flex items-center gap-4 border-t px-5 py-2.5 text-sm first:border-t-0"
        key={when}
      >
        <div className="min-w-0 flex-1">
          <p className="font-medium leading-5">{name}</p>
          <p className="text-muted-foreground text-xs leading-4">{when}</p>
        </div>
        <div className="flex shrink-0 @max-sm:flex-col gap-x-4 text-right tabular-nums">
          <p className="font-medium leading-5">{change}</p>
          <p className="@max-sm:text-xs text-muted-foreground @max-sm:leading-4 leading-5 @sm:w-15">
            {left} left
          </p>
        </div>
      </li>
    ))}
  </ul>
);

export function Tabs22() {
  const [asked, setAsked] = useState(false);

  return (
    <Card className="@container w-full max-w-md">
      <CardHeader className="gap-y-0 pb-1.5">
        <CardTitle>Patch cable, 3 m</CardTitle>
        <CardDescription className="text-xs leading-4">PC-204, shelf B4</CardDescription>
      </CardHeader>
      <Tabs className="gap-0" defaultValue="moves">
        <div className="border-b px-2.5">
          <TabsList aria-label="Patch cable, 3 m" variant="underline">
            <TabsTab value="details">Details</TabsTab>
            <TabsTab value="prices">Prices</TabsTab>
            <TabsTab value="moves">In and out</TabsTab>
          </TabsList>
        </div>
        <TabsPanel value="details">
          <Facts facts={details} />
        </TabsPanel>
        <TabsPanel value="prices">
          <Facts facts={prices} />
        </TabsPanel>
        <TabsPanel value="moves">
          <Moves />
        </TabsPanel>
      </Tabs>
      <CardFooter>
        <CardDescription aria-live="polite">
          {asked ? 'Tim Collins counts today' : '240 more come today'}
        </CardDescription>
        <Button onClick={() => setAsked(!asked)} variant="outline">
          {asked ? 'Undo' : 'Count again'}
        </Button>
      </CardFooter>
    </Card>
  );
}
