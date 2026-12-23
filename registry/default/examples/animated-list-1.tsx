'use client';

import { XIcon } from 'lucide-react';
import { useState } from 'react';
import { AnimatedList, AnimatedListItem } from '@/registry/default/ui/animated-list';
import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';

const things = [
  { name: 'Laptop, 14 inch', price: 1140 },
  { name: 'Docking station', price: 95 },
  { name: 'Monitor, 27 inch', price: 320 },
  { name: 'Headset', price: 80 },
];

const inEuros = (amount: number) => `€${amount.toLocaleString('en')}`;

export function AnimatedList1() {
  const [removed, setRemoved] = useState<string[]>([]);
  const left = things.filter(({ name }) => !removed.includes(name));
  const total = left.reduce((sum, { price }) => sum + price, 0);

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Order for Anton Klymko</CardTitle>
        <CardDescription aria-live="polite" className="tabular-nums">
          {left.length} of {things.length} things, {inEuros(total)}
        </CardDescription>
      </CardHeader>
      <CardPanel className="min-h-52">
        <AnimatedList aria-label="Things in the order">
          {left.map(({ name, price }) => (
            <AnimatedListItem
              className="flex min-h-11 items-center gap-3 border-b py-1.5 text-sm"
              key={name}
            >
              <span className="min-w-0 flex-1 truncate font-medium">{name}</span>
              <span className="text-muted-foreground tabular-nums">{inEuros(price)}</span>
              <Button
                aria-label={`Remove ${name}`}
                onClick={() => setRemoved([...removed, name])}
                size="icon-sm"
                variant="ghost"
              >
                <XIcon aria-hidden="true" />
              </Button>
            </AnimatedListItem>
          ))}
        </AnimatedList>
      </CardPanel>
      <CardFooter className="justify-end">
        <Button
          disabled={removed.length === 0}
          focusableWhenDisabled
          onClick={() => setRemoved(removed.slice(0, -1))}
          variant="outline"
        >
          Put the last one back
        </Button>
      </CardFooter>
    </Card>
  );
}
