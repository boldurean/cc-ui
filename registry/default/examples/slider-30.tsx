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
import {
  NumberField,
  NumberFieldGroup,
  NumberFieldInput,
} from '@/registry/default/ui/number-field';
import { Slider } from '@/registry/default/ui/slider';

const patchCable = { name: 'Patch cable, 3 m', count: 40, price: 4 };
const railKit = { name: 'Rail kit, 2U', count: 4, price: 5 };
const powerCable = { name: 'Power cable set', price: 12.5 };
const fixedLines = [patchCable, railKit];

// Nobody can order more than there is in stock.
const limits = { min: 1, max: 40 };

const euros = (amount: number) =>
  `€${amount.toLocaleString('en', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

type Line = typeof patchCable;

const sumOf = (lines: readonly Line[]) =>
  lines.reduce((sum, { count, price }) => sum + count * price, 0);

const LineFacts = ({ name, count, price }: Line) => (
  <div className="flex items-center justify-between gap-4 tabular-nums">
    <div>
      <p className="font-medium text-sm leading-5">{name}</p>
      <p className="text-muted-foreground text-xs leading-4">
        {count} × {euros(price)}
      </p>
    </div>
    <p className="font-medium text-sm">{euros(count * price)}</p>
  </div>
);

type AmountProps = { sets: number | null; onChange: (sets: number | null) => void };

const Amount = ({ sets, onChange }: AmountProps) => (
  <>
    <Slider
      {...limits}
      className="mt-4 **:data-[slot=slider-control]:min-w-0!"
      getAriaLabel={() => 'Power cable sets to order'}
      onValueChange={(value) => onChange(Number(value))}
      value={sets ?? limits.min}
    />
    <div className="mt-3 flex items-center gap-2">
      <NumberField
        {...limits}
        className="w-12"
        locale="en"
        onValueChange={onChange}
        onValueCommitted={(value) => onChange(value ?? limits.min)}
        size="sm"
        value={sets}
      >
        <NumberFieldGroup>
          <NumberFieldInput
            aria-label="Power cable sets to order"
            className="in-data-[size=sm]:px-1"
          />
        </NumberFieldGroup>
      </NumberField>
      <p className="font-medium text-sm">sets</p>
      <p className="ms-auto text-muted-foreground text-xs">{limits.max} in stock</p>
    </div>
  </>
);

export function Slider30() {
  const [sets, setSets] = useState<number | null>(24);
  const powerLine = { ...powerCable, count: sets ?? 0 };

  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Order for Leeds</CardTitle>
      </CardHeader>
      <CardPanel>
        <ul className="flex flex-col gap-3">
          <li>
            <LineFacts {...patchCable} />
          </li>
          <li className="rounded-xl bg-muted p-3">
            <LineFacts {...powerLine} />
            <Amount onChange={setSets} sets={sets} />
          </li>
          <li>
            <LineFacts {...railKit} />
          </li>
        </ul>
        <div className="mt-4 flex items-center justify-between gap-4 border-t pt-4">
          <p className="text-sm">Total</p>
          <p aria-live="polite" className="font-bold text-2xl leading-7 tabular-nums">
            {euros(sumOf([...fixedLines, powerLine]))}
          </p>
        </div>
      </CardPanel>
      <CardFooter>
        <CardDescription>{fixedLines.length + 1} parts</CardDescription>
        <Button>Place order</Button>
      </CardFooter>
    </Card>
  );
}
