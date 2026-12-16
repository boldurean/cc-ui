'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Card, CardPanel } from '@/registry/default/ui/card';
import { Skeleton } from '@/registry/default/ui/skeleton';

const numbers = [
  {
    id: 'tickets',
    name: 'Open tickets',
    amount: 27,
    note: '3 more than yesterday',
    bars: { amount: 'w-9', note: 'w-29' },
  },
  {
    id: 'parcels',
    name: 'Late parcels',
    amount: 2,
    note: 'Both from Northlink',
    bars: { amount: 'w-4.5', note: 'w-25' },
  },
  {
    id: 'racks',
    name: 'Racks free',
    amount: 14,
    note: 'Out of 62 racks',
    bars: { amount: 'w-9', note: 'w-20' },
  },
];

type Metric = (typeof numbers)[number];

const answerTime = 900;

const NumberCard = ({ metric, here }: { metric: Metric; here: boolean }) => {
  const { name, amount, note, bars } = metric;

  return (
    <Card aria-busy={!here} render={<li />}>
      <CardPanel className="flex flex-col gap-0.5">
        <p className="text-muted-foreground text-sm leading-5">{name}</p>
        <div className="flex h-8.5 items-center font-bold text-3xl tabular-nums">
          {here ? amount : <Skeleton className={`h-5.5 ${bars.amount}`} />}
        </div>
        <div className="flex h-4 items-center text-muted-foreground text-xs">
          {here ? note : <Skeleton className={`h-2 rounded-full ${bars.note}`} />}
        </div>
      </CardPanel>
    </Card>
  );
};

export function Skeleton13() {
  // The first number is here already. The others wait for a press, so there is time to look.
  const [arrived, setArrived] = useState(1);
  const [asking, setAsking] = useState(false);
  const all = arrived === numbers.length;

  // Every number comes on its own, as from three different services.
  useEffect(() => {
    if (!asking || all) return undefined;
    const answer = window.setTimeout(() => setArrived(arrived + 1), answerTime);
    return () => window.clearTimeout(answer);
  }, [asking, all, arrived]);

  const load = () => {
    setArrived(asking ? 0 : arrived);
    setAsking(true);
  };

  return (
    <div className="@container flex w-full max-w-2xl flex-col items-center gap-4">
      <ul aria-label="Today" className="grid w-full gap-4 @xl:grid-cols-3">
        {numbers.map((metric, place) => (
          <NumberCard here={place < arrived} key={metric.id} metric={metric} />
        ))}
      </ul>
      <Button onClick={load} size="sm" variant="outline">
        {asking ? 'Load them again' : 'Load the rest'}
      </Button>
      <output className="sr-only">
        {all ? 'All numbers are here' : `${arrived} of ${numbers.length} numbers are here`}
      </output>
    </div>
  );
}
