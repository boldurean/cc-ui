'use client';

import { useState } from 'react';
import { Badge } from '@/registry/default/ui/badge';
import { Button } from '@/registry/default/ui/button';
import { Separator } from '@/registry/default/ui/separator';

const states = {
  moving: { name: 'On its way', tone: 'info', day: 'Due Fri 18 Dec', action: 'Receive' },
  received: { name: 'Received', tone: 'success', day: 'Came Tue 15 Dec', action: 'Undo' },
} as const;

type State = keyof typeof states;

const nextState = { moving: 'received', received: 'moving' } as const;

const factsOf = (state: State) => [
  { name: 'Supplier', value: 'Hartmann' },
  { name: 'Ordered', value: '3 parts' },
  { name: 'Total', value: '€898.00' },
  { name: 'Delivery', value: states[state].day },
];

// In a narrow place the facts stand under each other, so the lines between them go.
const Facts = ({ state }: { state: State }) => (
  <dl className="flex gap-3 @max-sm:flex-col @max-sm:gap-1 text-sm leading-5">
    {factsOf(state).map(({ name, value }) => (
      <div className="group" key={name}>
        <dt className="sr-only">{name}</dt>
        <dd className="flex gap-3 whitespace-nowrap tabular-nums">
          <Separator className="@max-sm:hidden group-first:hidden" orientation="vertical" />
          {value}
        </dd>
      </div>
    ))}
  </dl>
);

export function Separator4() {
  const [state, setState] = useState<State>('moving');
  const { name, tone, action } = states[state];

  return (
    <div className="@container w-full max-w-md rounded-2xl border bg-background p-4 shadow-xs/5">
      <div className="flex items-start justify-between gap-4 pb-3">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <p className="font-heading font-semibold text-xl leading-8">PO-48213</p>
          <span aria-live="polite" className="inline-flex">
            <Badge variant={tone}>{name}</Badge>
          </span>
        </div>
        <Button onClick={() => setState(nextState[state])} variant="outline">
          {action}
        </Button>
      </div>
      <Facts state={state} />
    </div>
  );
}
