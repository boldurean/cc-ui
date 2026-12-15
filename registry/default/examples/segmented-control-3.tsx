'use client';

import { useState } from 'react';
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import {
  NumberField,
  NumberFieldGroup,
  NumberFieldInput,
} from '@/registry/default/ui/number-field';
import { RadioGroupPrimitive, RadioPrimitive } from '@/registry/default/ui/radio-group';
import { SegmentedControl, SegmentedControlItem } from '@/registry/default/ui/segmented-control';

const perKilo = { kg: 1, lb: 2.204_62 };
const otherUnit = { kg: 'lb', lb: 'kg' } as const;
const liftLimit = 750;

type Unit = keyof typeof perKilo;

const inUnit = (kilos: number, unit: Unit) => Math.round(kilos * perKilo[unit]);
const weight = (kilos: number, unit: Unit) => `${inUnit(kilos, unit).toLocaleString('en')} ${unit}`;

const UnitControl = ({ unit, onChange }: { unit: Unit; onChange: (unit: Unit) => void }) => (
  <SegmentedControl
    aria-label="Unit"
    className="h-9 shrink-0 sm:h-8"
    render={<RadioGroupPrimitive onValueChange={(value) => onChange(value as Unit)} value={unit} />}
  >
    {Object.keys(perKilo).map((id) => (
      <SegmentedControlItem
        className="h-full w-10 sm:h-full"
        key={id}
        render={<RadioPrimitive.Root value={id} />}
      >
        {id}
      </SegmentedControlItem>
    ))}
  </SegmentedControl>
);

export function SegmentedControl3() {
  // The weight stays in kilos, so going back and forth never rounds it away.
  const [kilos, setKilos] = useState<number | null>(480);
  const [unit, setUnit] = useState<Unit>('kg');
  const tooHeavy = (kilos ?? 0) > liftLimit;

  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Weigh the rack</CardTitle>
        <CardAction className="text-muted-foreground text-sm">3 of 6</CardAction>
      </CardHeader>
      <CardPanel>
        <div className="flex items-end gap-2">
          <Field className="min-w-0 flex-1">
            <FieldLabel>Weight</FieldLabel>
            <NumberField
              format={{ maximumFractionDigits: 0 }}
              locale="en"
              min={0}
              onValueChange={(value) => setKilos(value === null ? null : value / perKilo[unit])}
              value={kilos === null ? null : inUnit(kilos, unit)}
            >
              <NumberFieldGroup>
                <NumberFieldInput className="text-start" />
              </NumberFieldGroup>
            </NumberField>
          </Field>
          <UnitControl onChange={setUnit} unit={unit} />
        </div>
        <p aria-live="polite" className="mt-2 text-muted-foreground text-xs leading-4">
          {kilos === null ? 'Read it off the scale' : `Same as ${weight(kilos, otherUnit[unit])}`}
        </p>
      </CardPanel>
      <CardFooter className="py-3">
        <CardDescription
          aria-live="polite"
          className={tooHeavy ? 'text-destructive-foreground' : undefined}
        >
          {tooHeavy ? 'Too heavy, the lift takes' : 'The lift takes'}
        </CardDescription>
        <p className="px-3 font-medium text-sm tabular-nums">{weight(liftLimit, unit)}</p>
      </CardFooter>
    </Card>
  );
}
