'use client';

import { useState } from 'react';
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
import { Label } from '@/registry/default/ui/label';
import { Radio, RadioGroup } from '@/registry/default/ui/radio-group';

const laptop = 1140;

const ways = {
  truck: { name: 'Our own truck', note: 'Thursday, 17 December', price: 0, sum: 'With delivery' },
  courier: { name: 'Courier', note: 'Tomorrow before noon', price: 38, sum: 'With delivery' },
  pickup: { name: 'Pick up in Dublin', note: 'Today until 16:00', price: 0, sum: 'In total' },
};

type Way = keyof typeof ways;

const euros = (amount: number) => `€${amount.toLocaleString('en')}`;

const WayTile = ({ id }: { id: Way }) => {
  const { name, note, price } = ways[id];

  return (
    <Label className="items-start gap-2.5 rounded-lg border border-input p-3 has-data-checked:border-primary has-data-checked:ring-1 has-data-checked:ring-primary">
      <Radio className="mt-0.5" value={id} />
      <span className="flex-1">
        <span className="block text-sm leading-5">{name}</span>
        <span className="block font-normal text-muted-foreground text-xs leading-4">{note}</span>
      </span>
      <span className="text-sm leading-5 tabular-nums">{price === 0 ? 'Free' : euros(price)}</span>
    </Label>
  );
};

export function RadioGroup11() {
  const [way, setWay] = useState<Way>('courier');
  const { price, sum } = ways[way];

  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle id="delivery-way">Delivery</CardTitle>
        <CardAction className="text-muted-foreground text-sm">Laptop, {euros(laptop)}</CardAction>
      </CardHeader>
      <CardPanel>
        <RadioGroup
          aria-labelledby="delivery-way"
          className="gap-2"
          onValueChange={(value) => setWay(value as Way)}
          value={way}
        >
          <WayTile id="truck" />
          <WayTile id="courier" />
          <WayTile id="pickup" />
        </RadioGroup>
      </CardPanel>
      <CardFooter>
        <CardDescription aria-live="polite" className="flex flex-wrap gap-x-2">
          {sum}
          <span className="font-semibold text-foreground tabular-nums">
            {euros(laptop + price)}
          </span>
        </CardDescription>
        <Button>Place order</Button>
      </CardFooter>
    </Card>
  );
}
