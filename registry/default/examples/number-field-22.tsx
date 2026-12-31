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

const thisYear = 2026;
const fewestYears = 1;
const mostYears = 5;

const inYears = { style: 'unit', unit: 'year', unitDisplay: 'long' } as const;

export function NumberField22() {
  const id = useId();
  const [years, setYears] = useState<number | null>(3);

  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Extend support</CardTitle>
        <CardDescription>Support for the firewall FW-100 ends today.</CardDescription>
      </CardHeader>
      <CardPanel className="flex flex-col gap-4">
        <NumberField
          format={inYears}
          id={id}
          locale="en"
          max={mostYears}
          min={fewestYears}
          onValueChange={setYears}
          onValueCommitted={(next) => setYears(next ?? fewestYears)}
          value={years}
        >
          <Label htmlFor={id}>New time</Label>
          <NumberFieldGroup>
            <NumberFieldDecrement aria-label="Decrease new time" />
            <NumberFieldInput className="px-0" />
            <NumberFieldIncrement aria-label="Increase new time" />
          </NumberFieldGroup>
        </NumberField>
        <dl className="flex items-center justify-between gap-4 text-sm">
          <dt className="text-muted-foreground">Ends on</dt>
          <dd aria-live="polite" className="font-medium tabular-nums">
            15 December {thisYear + (years ?? fewestYears)}
          </dd>
        </dl>
      </CardPanel>
      <CardFooter className="justify-end">
        <Button variant="outline">Cancel</Button>
        <Button>Extend</Button>
      </CardFooter>
    </Card>
  );
}
