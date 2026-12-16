'use client';

import { useId, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Label } from '@/registry/default/ui/label';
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
  const id = useId();
  const [pieces, setPieces] = useState<number | null>(120);
  const ordered = pieces ?? 0;

  return (
    <Card className="@container w-full max-w-82">
      <CardHeader>
        <CardTitle>Patch cable, 3 m</CardTitle>
        <CardDescription>PC-204 · {inEuros(cable.price)} each</CardDescription>
      </CardHeader>
      <CardPanel>
        <div className="flex flex-col items-start gap-2 border-t pt-4">
          <Label htmlFor={id}>Pieces</Label>
          <div className="flex w-full items-center justify-between gap-3">
            <NumberField
              className="w-32 shrink-0 @max-xs:w-28"
              id={id}
              locale="en"
              max={cable.stock}
              min={0}
              onValueChange={setPieces}
              value={pieces}
            >
              <NumberFieldGroup>
                <NumberFieldDecrement aria-label="Decrease pieces" />
                <NumberFieldInput className="px-0" />
                <NumberFieldIncrement aria-label="Increase pieces" />
              </NumberFieldGroup>
            </NumberField>
            <div aria-live="polite" className="text-right tabular-nums">
              <p className="font-bold text-xl leading-6">{inEuros(ordered * cable.price)}</p>
              <p className="text-muted-foreground text-xs leading-4">
                {ordered} × {inEuros(cable.price)}
              </p>
            </div>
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
