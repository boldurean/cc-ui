'use client';

import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';

const lines = [
  { name: '12 docks', amount: 1140 },
  { name: 'Delivery', amount: 38 },
];

const total = lines.reduce((sum, { amount }) => sum + amount, 0);
const inEuros = (amount: number) => `€${amount.toLocaleString('en')}`;

const OrderLines = () => (
  <dl className="flex flex-col gap-2.5 bg-muted/72 px-5 py-4 text-sm">
    {lines.map(({ name, amount }) => (
      <div className="flex justify-between gap-4" key={name}>
        <dt className="text-muted-foreground">{name}</dt>
        <dd className="tabular-nums">{inEuros(amount)}</dd>
      </div>
    ))}
  </dl>
);

// The little bar at the foot of a phone.
const HomeBar = () => (
  <span aria-hidden="true" className="mx-auto mt-2 h-1 w-28 rounded-full bg-foreground/16" />
);

export function Button50() {
  const [isDraft, setIsDraft] = useState(false);

  return (
    <div className="w-full max-w-80 overflow-hidden rounded-3xl border bg-background">
      <OrderLines />
      <div className="flex flex-col gap-2 border-t px-4 pt-4 pb-2">
        <p className="flex items-baseline justify-between gap-4 px-1 pb-2">
          <span className="font-medium text-sm">Total</span>
          <span className="font-semibold text-2xl tabular-nums leading-8">{inEuros(total)}</span>
        </p>
        <Button className="w-full" size="xl">
          Place order
        </Button>
        <Button className="w-full" onClick={() => setIsDraft(!isDraft)} size="xl" variant="ghost">
          {isDraft ? 'Back to the order' : 'Save as draft'}
        </Button>
        <p aria-live="polite" className="text-center text-muted-foreground text-xs leading-4">
          {isDraft ? 'Saved, you can order it later' : 'Arrives Thursday, 17 December'}
        </p>
        <HomeBar />
      </div>
    </div>
  );
}
