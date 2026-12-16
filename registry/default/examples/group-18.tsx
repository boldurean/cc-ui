'use client';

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
import { Form } from '@/registry/default/ui/form';
import { Group, GroupSeparator, GroupText } from '@/registry/default/ui/group';
import {
  NumberField,
  NumberFieldGroup,
  NumberFieldInput,
} from '@/registry/default/ui/number-field';

const prices = [5, 12.5, 24, 50, 85, 140, 285, 480];

type Price = number | null;
type PriceInputProps = {
  label: string;
  value: Price;
  wrong: boolean;
  onChange: (value: Price) => void;
};

const PriceInput = ({ label, value, wrong, onChange }: PriceInputProps) => (
  <NumberField
    className="min-w-0 flex-1 gap-0"
    locale="en"
    min={0}
    onValueChange={onChange}
    render={<NumberFieldGroup />}
    value={value}
  >
    <NumberFieldInput
      aria-describedby="price-note"
      aria-invalid={wrong || undefined}
      aria-label={label}
      className="text-left"
    />
  </NumberField>
);

export function Group18() {
  const [from, setFrom] = useState<Price>(20);
  const [to, setTo] = useState<Price>(150);

  // An empty field means no limit on that side.
  const low = from ?? 0;
  const high = to ?? Infinity;
  const wrong = low > high;
  const found = prices.filter((price) => price >= low && price <= high).length;

  const clear = () => {
    setFrom(null);
    setTo(null);
  };

  return (
    <Card
      className="w-full max-w-82"
      render={<Form onSubmit={(event) => event.preventDefault()} />}
    >
      <CardHeader>
        <CardTitle>Price</CardTitle>
        <CardDescription>What one piece costs</CardDescription>
      </CardHeader>
      <CardPanel className="flex flex-col gap-2">
        <Group aria-label="Price range" className="w-full">
          <GroupText>€</GroupText>
          <GroupSeparator />
          <PriceInput label="Lowest price in euros" onChange={setFrom} value={from} wrong={wrong} />
          <GroupSeparator />
          <GroupText>to</GroupText>
          <GroupSeparator />
          <PriceInput label="Highest price in euros" onChange={setTo} value={to} wrong={wrong} />
        </Group>
        <p
          aria-live="polite"
          className={`text-xs ${wrong ? 'text-destructive-foreground' : 'text-muted-foreground'}`}
          id="price-note"
        >
          {wrong
            ? 'The first price has to be the lower one'
            : `${found} of ${prices.length} parts fit`}
        </p>
      </CardPanel>
      <CardFooter className="justify-between">
        <Button disabled={from === null && to === null} onClick={clear} variant="ghost">
          Clear
        </Button>
        <Button disabled={found === 0} type="submit">
          Show parts
        </Button>
      </CardFooter>
    </Card>
  );
}
