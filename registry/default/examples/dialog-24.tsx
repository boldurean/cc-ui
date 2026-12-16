'use client';

import { useId, useState } from 'react';
import { Badge } from '@/registry/default/ui/badge';
import { Button } from '@/registry/default/ui/button';
import {
  Dialog,
  DialogClose,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogPanel,
  DialogPopup,
  DialogTitle,
  DialogTrigger,
} from '@/registry/default/ui/dialog';
import { Label } from '@/registry/default/ui/label';
import { Radio, RadioGroup } from '@/registry/default/ui/radio-group';

const count = 200;

const quotes = {
  hartmann: {
    name: 'Hartmann',
    plus: '4 days faster',
    price: 6,
    facts: { Arrives: 'Fri 18 December', Warranty: '3 years', Returns: '30 days' },
  },
  northlink: {
    name: 'Northlink',
    plus: '€60 cheaper',
    price: 5.7,
    facts: { Arrives: 'Tue 22 December', Warranty: '5 years', Returns: '14 days' },
  },
};

type QuoteId = keyof typeof quotes;

const quoteIds = Object.keys(quotes) as QuoteId[];

// The label reaches over the whole card, so a press anywhere on it picks the quote.
const QuoteCard = ({ id }: { id: QuoteId }) => {
  const factsId = useId();
  const { name, plus, price, facts } = quotes[id];

  return (
    <div className="relative flex flex-col gap-4 rounded-xl border border-input p-4 transition-colors has-data-checked:border-primary has-data-checked:bg-primary/4 dark:has-data-checked:bg-primary/16">
      <div className="flex items-center justify-between gap-2">
        <Label className="after:absolute after:inset-0 after:cursor-pointer after:rounded-[inherit]">
          <Radio aria-describedby={factsId} value={id} />
          {name}
        </Label>
        <Badge variant="secondary">{plus}</Badge>
      </div>
      <div className="flex flex-col gap-3" id={factsId}>
        <p className="flex items-baseline gap-2 tabular-nums">
          <span className="font-bold font-heading text-3xl leading-9">
            €{(count * price).toLocaleString('en')}
          </span>
          <span className="text-muted-foreground text-sm">€{price.toFixed(2)} each</span>
        </p>
        <dl className="flex flex-col gap-2 border-t pt-3.5 text-sm leading-5">
          {Object.entries(facts).map(([fact, value]) => (
            <div className="flex justify-between gap-3" key={fact}>
              <dt className="text-muted-foreground">{fact}</dt>
              <dd className="text-end font-medium tabular-nums">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
};

export function Dialog24() {
  const [picked, setPicked] = useState<QuoteId>('hartmann');

  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>Compare quotes…</DialogTrigger>
      <DialogPopup className="sm:max-w-148" showCloseButton={false}>
        <DialogHeader>
          <DialogTitle>Compare two quotes</DialogTitle>
          <DialogDescription>
            {count} fiber cables, 3 m, for Hall 2. The work starts on Monday 21 December.
          </DialogDescription>
        </DialogHeader>
        <DialogPanel>
          <RadioGroup
            aria-label="Quotes"
            className="grid gap-3 sm:grid-cols-2"
            onValueChange={(value) => setPicked(value as QuoteId)}
            value={picked}
          >
            {quoteIds.map((id) => (
              <QuoteCard id={id} key={id} />
            ))}
          </RadioGroup>
        </DialogPanel>
        <DialogFooter>
          <DialogClose render={<Button variant="ghost" />}>Cancel</DialogClose>
          {/* As wide as the longer name, so Cancel keeps its place. */}
          <DialogClose render={<Button className="sm:min-w-35" />}>
            Choose {quotes[picked].name}
          </DialogClose>
        </DialogFooter>
      </DialogPopup>
    </Dialog>
  );
}
