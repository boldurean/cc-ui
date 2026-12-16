'use client';

import { InfoIcon } from 'lucide-react';
import { useId, useState } from 'react';
import { cn } from 'cn';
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

const stock = 18;

const StockNote = ({ left }: { left: number }) => (
  <div
    className={cn(
      'flex gap-2 rounded-lg px-3 py-2.5 text-sm',
      left === 0 ? 'bg-warning/16 text-warning-foreground' : 'bg-muted text-muted-foreground'
    )}
  >
    <InfoIcon aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
    <p aria-live="polite">
      {left === 0
        ? `Dublin has only ${stock}. More come on Thursday.`
        : `Dublin has ${stock}. After this, ${left} ${left === 1 ? 'is' : 'are'} left.`}
    </p>
  </div>
);

export function NumberField16() {
  const id = useId();
  const [pieces, setPieces] = useState<number | null>(stock);

  return (
    <Card className="@container w-full max-w-md">
      <CardHeader>
        <CardTitle>SSD, 960 GB</CardTitle>
        <CardDescription>
          For floor 2<span className="@max-xs:hidden">, today</span>
        </CardDescription>
        <CardAction className="self-center">
          <NumberField
            className="w-32"
            id={id}
            locale="en"
            max={stock}
            min={0}
            onValueChange={setPieces}
            value={pieces}
          >
            <Label htmlFor={id}>Pieces</Label>
            <NumberFieldGroup>
              <NumberFieldDecrement aria-label="Decrease pieces" />
              <NumberFieldInput className="px-0" />
              <NumberFieldIncrement aria-label="Increase pieces" />
            </NumberFieldGroup>
          </NumberField>
        </CardAction>
      </CardHeader>
      <CardPanel>
        <StockNote left={stock - (pieces ?? 0)} />
      </CardPanel>
      <CardFooter>
        <CardDescription>Need more today?</CardDescription>
        <Button variant="outline">Ask Cork</Button>
      </CardFooter>
    </Card>
  );
}
