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
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
} from '@/registry/default/ui/number-field';

const cable = { price: 4, stock: 340 };

const inEuros = (amount: number) => `€${amount.toLocaleString('en', { minimumFractionDigits: 2 })}`;

export function NumberField11() {
  const [pieces, setPieces] = useState<number | null>(120);
  const ordered = pieces ?? 0;

  return (
    <Card className="@container w-full max-w-82">
      <CardHeader>
        <CardTitle>Patch cable, 3 m</CardTitle>
        <CardDescription>PC-204 · {inEuros(cable.price)} each</CardDescription>
      </CardHeader>
      <CardPanel>
        <div className="flex items-center justify-between gap-3 border-t pt-4">
          <NumberField
            className="w-32 shrink-0 @max-xs:w-28"
            locale="en"
            max={cable.stock}
            min={0}
            onValueChange={setPieces}
            value={pieces}
          >
            <NumberFieldGroup>
              <NumberFieldDecrement />
              <NumberFieldInput aria-label="Pieces" className="px-0" />
              <NumberFieldIncrement />
            </NumberFieldGroup>
          </NumberField>
          <div aria-live="polite" className="text-right tabular-nums">
            <p className="font-bold text-xl leading-6">{inEuros(ordered * cable.price)}</p>
            <p className="text-muted-foreground text-xs leading-4">
              {ordered} × {inEuros(cable.price)}
            </p>
          </div>
        </div>
      </CardPanel>
      <CardFooter>
        <CardDescription>{cable.stock} in stock</CardDescription>
        <Button disabled={ordered === 0}>Add to order</Button>
      </CardFooter>
    </Card>
  );
}
