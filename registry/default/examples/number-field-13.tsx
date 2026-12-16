'use client';

import { useId, useState } from 'react';
import { Badge } from '@/registry/default/ui/badge';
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
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
} from '@/registry/default/ui/number-field';

const inPieces = (amount: number) => `${amount} ${amount === 1 ? 'piece' : 'pieces'}`;

const Difference = ({ amount }: { amount: number }) => {
  if (amount === 0) return <Badge variant="secondary">No difference</Badge>;
  if (amount < 0) return <Badge variant="error">−{inPieces(Math.abs(amount))}</Badge>;
  return <Badge variant="success">+{inPieces(amount)}</Badge>;
};

export function NumberField13() {
  const id = useId();
  const [saved, setSaved] = useState(96);
  const [counted, setCounted] = useState<number | null>(92);
  const difference = (counted ?? saved) - saved;

  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Fiber cable, 3 m</CardTitle>
        <CardAction className="text-muted-foreground text-sm">Shelf B4</CardAction>
      </CardHeader>
      <CardPanel className="flex flex-col gap-4">
        <NumberField id={id} locale="en" min={0} onValueChange={setCounted} value={counted}>
          <Label htmlFor={id}>Pieces on the shelf</Label>
          <NumberFieldGroup className="rounded-xl before:rounded-[calc(var(--radius-xl)-1px)]">
            <NumberFieldDecrement
              aria-label="Decrease pieces"
              className="rounded-s-[calc(var(--radius-xl)-1px)] px-4"
            />
            <NumberFieldInput className="h-11.5 px-0 font-bold text-2xl leading-11.5 sm:h-11.5 sm:leading-11.5" />
            <NumberFieldIncrement
              aria-label="Increase pieces"
              className="rounded-e-[calc(var(--radius-xl)-1px)] px-4"
            />
          </NumberFieldGroup>
        </NumberField>
        <div aria-live="polite" className="flex items-center justify-between gap-3">
          <p className="text-muted-foreground text-sm">It was {saved}</p>
          <Difference amount={difference} />
        </div>
      </CardPanel>
      <CardFooter>
        <CardDescription>Counted by Vasilii</CardDescription>
        <Button
          disabled={difference === 0}
          onClick={() => setSaved(saved + difference)}
          variant="outline"
        >
          Correct
        </Button>
      </CardFooter>
    </Card>
  );
}
