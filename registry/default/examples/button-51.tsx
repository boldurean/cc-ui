'use client';

import { MinusIcon, PlusIcon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';

const parts = [
  { id: 'PC-204', name: 'Patch cable, 3 m', price: 4 },
  { id: 'SH-100', name: 'Shelf, 1U', price: 20 },
  { id: 'RK-220', name: 'Rail kit, 2U', price: 5 },
];

const most = 99;
const firstCounts: Record<string, number> = { 'PC-204': 2, 'SH-100': 1 };

type PartRowProps = {
  part: (typeof parts)[number];
  count: number;
  onCount: (count: number) => void;
};

// Both buttons keep their focus when they are off, so people on a keyboard never lose their place.
const PartRow = ({ part: { name, price }, count, onCount }: PartRowProps) => (
  <li className="flex items-center gap-3 border-t py-3 first:border-t-0 first:pt-0 last:pb-0">
    <div className="min-w-0 flex-1">
      <p className="truncate font-medium text-sm leading-5">{name}</p>
      <p className="text-muted-foreground text-xs leading-4">€{price}</p>
    </div>
    <div className="flex shrink-0 items-center gap-1">
      <Button
        aria-label={`One less: ${name}`}
        className="data-disabled:pointer-events-none"
        disabled={count === 0}
        focusableWhenDisabled
        onClick={() => onCount(count - 1)}
        size="icon-sm"
        variant="outline"
      >
        <MinusIcon aria-hidden="true" />
      </Button>
      <span aria-live="polite" className="w-7 text-center font-medium text-sm tabular-nums">
        {count}
      </span>
      <Button
        aria-label={`One more: ${name}`}
        className="data-disabled:pointer-events-none"
        disabled={count === most}
        focusableWhenDisabled
        onClick={() => onCount(count + 1)}
        size="icon-sm"
        variant="outline"
      >
        <PlusIcon aria-hidden="true" />
      </Button>
    </div>
  </li>
);

export function Button51() {
  const [counts, setCounts] = useState(firstCounts);
  const countOf = (id: string) => counts[id] ?? 0;
  const picked = parts.reduce((sum, { id }) => sum + countOf(id), 0);
  const cost = parts.reduce((sum, { id, price }) => sum + countOf(id) * price, 0);
  const noun = picked === 1 ? 'part' : 'parts';

  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Parts for rack B4</CardTitle>
        <CardDescription>All in stock in Dublin</CardDescription>
      </CardHeader>
      <CardPanel>
        <ul>
          {parts.map((part) => (
            <PartRow
              count={countOf(part.id)}
              key={part.id}
              onCount={(count) => setCounts({ ...counts, [part.id]: count })}
              part={part}
            />
          ))}
        </ul>
      </CardPanel>
      <CardFooter>
        <Button className="flex-1 tabular-nums" disabled={picked === 0}>
          {picked === 0 ? 'Add parts' : `Add ${picked} ${noun}, €${cost.toLocaleString('en')}`}
        </Button>
      </CardFooter>
    </Card>
  );
}
