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
import {
  NumberField,
  NumberFieldGroup,
  NumberFieldInput,
} from '@/registry/default/ui/number-field';
import { Slider } from '@/registry/default/ui/slider';

const stock = 96;
const usedPerDay = 10;
const deliveryDays = 3;
const levels = { min: 0, max: 200, step: 10 };

const inDays = (days: number) => `${days} ${days === 1 ? 'day' : 'days'}`;

const stockNote = (level: number, saved: boolean) => {
  if (saved) return `Saved, we order at ${level}`;
  if (level >= stock) return `${stock} in stock, time to order`;
  return `${stock} in stock now`;
};

export function Slider25() {
  const [level, setLevel] = useState<number | null>(80);
  const [savedLevel, setSavedLevel] = useState<number | null>(null);
  const days = Math.floor((level ?? 0) / usedPerDay);
  const tooShort = days < deliveryDays;

  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Reorder level</CardTitle>
        <CardAction className="text-muted-foreground text-sm">Fiber cable, 3 m</CardAction>
      </CardHeader>
      <CardPanel>
        <div className="flex items-center gap-4">
          <Slider
            {...levels}
            className="min-w-0 flex-1 **:data-[slot=slider-control]:min-w-0!"
            getAriaLabel={() => 'Reorder level'}
            onValueChange={(value) => setLevel(Number(value))}
            value={level ?? 0}
          />
          <NumberField
            {...levels}
            className="w-16"
            locale="en"
            onValueChange={setLevel}
            value={level}
          >
            <NumberFieldGroup>
              <NumberFieldInput aria-label="Reorder level" />
            </NumberFieldGroup>
          </NumberField>
        </div>
        <dl aria-live="polite" className="mt-4 flex flex-col gap-2 border-t pt-4 text-sm">
          <div className="flex justify-between gap-4">
            <dt className="text-muted-foreground">Lasts, at {usedPerDay} a day</dt>
            <dd className={`font-medium ${tooShort ? 'text-destructive-foreground' : ''}`}>
              {inDays(days)}
              {tooShort && ', too short'}
            </dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted-foreground">Hartmann needs</dt>
            <dd className="font-medium">{inDays(deliveryDays)}</dd>
          </div>
        </dl>
      </CardPanel>
      <CardFooter>
        <CardDescription aria-live="polite">
          {stockNote(level ?? 0, level !== null && level === savedLevel)}
        </CardDescription>
        <Button onClick={() => setSavedLevel(level)} variant="outline">
          Save
        </Button>
      </CardFooter>
    </Card>
  );
}
