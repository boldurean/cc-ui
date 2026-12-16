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
import { Group, GroupSeparator } from '@/registry/default/ui/group';
import { Label } from '@/registry/default/ui/label';
import {
  NumberField,
  NumberFieldGroup,
  NumberFieldInput,
} from '@/registry/default/ui/number-field';
import { RadioGroupPrimitive, RadioPrimitive } from '@/registry/default/ui/radio-group';
import { SegmentedControl, SegmentedControlItem } from '@/registry/default/ui/segmented-control';

const inOneKilo = { kg: 1, lb: 2.20462 };
const units = ['kg', 'lb'] as const;
const room = 45;

type Unit = (typeof units)[number];
type Weight = { amount: number | null; unit: Unit };

const toOneDigit = (amount: number) => Math.round(amount * 10) / 10;

const convert = ({ amount, unit }: Weight, to: Unit) =>
  amount === null || unit === to ? amount : toOneDigit((amount / inOneKilo[unit]) * inOneKilo[to]);

const weightNote = (left: number, unit: Unit) =>
  left < 0 ? `${-left} ${unit} too much for rack B4` : `Leaves room for ${left} ${unit} in rack B4`;

const UnitSwitch = ({ unit, onPick }: { unit: Unit; onPick: (unit: Unit) => void }) => (
  <SegmentedControl
    aria-label="Unit"
    className="shrink-0 border border-input before:hidden"
    render={<RadioGroupPrimitive onValueChange={(value) => onPick(value as Unit)} value={unit} />}
    size="sm"
  >
    {units.map((name) => (
      <SegmentedControlItem key={name} render={<RadioPrimitive.Root value={name} />}>
        {name}
      </SegmentedControlItem>
    ))}
  </SegmentedControl>
);

export function Group21() {
  // The weight stays as people typed it, so switching back and forth never changes it.
  const [weight, setWeight] = useState<Weight>({ amount: 18.5, unit: 'kg' });
  const [unit, setUnit] = useState<Unit>('kg');

  const amount = convert(weight, unit);
  const left = toOneDigit(room * inOneKilo[unit] - (amount ?? 0));

  return (
    <Card
      className="w-full max-w-82"
      render={<Form onSubmit={(event) => event.preventDefault()} />}
    >
      <CardHeader>
        <CardTitle>Add a server</CardTitle>
        <CardDescription>2U high, goes into rack B4</CardDescription>
      </CardHeader>
      <CardPanel className="flex flex-col gap-2">
        <Label htmlFor="server-weight">Weight</Label>
        <Group aria-label="Weight and unit" className="w-full">
          <NumberField
            className="min-w-0 flex-1 gap-0"
            format={{ maximumFractionDigits: 1 }}
            id="server-weight"
            locale="en"
            min={0}
            onValueChange={(typed) => setWeight({ amount: typed, unit })}
            render={<NumberFieldGroup />}
            value={amount}
          >
            <NumberFieldInput
              aria-describedby="weight-note"
              aria-invalid={left < 0 || undefined}
              className="text-left"
            />
          </NumberField>
          <GroupSeparator />
          <UnitSwitch onPick={setUnit} unit={unit} />
        </Group>
        <p
          aria-live="polite"
          className={`text-xs ${left < 0 ? 'text-destructive-foreground' : 'text-muted-foreground'}`}
          id="weight-note"
        >
          {weightNote(left, unit)}
        </p>
      </CardPanel>
      <CardFooter className="justify-end">
        <Button disabled={amount === null || left < 0} type="submit">
          Add server
        </Button>
      </CardFooter>
    </Card>
  );
}
