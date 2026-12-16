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
import { Field, FieldDescription, FieldError, FieldLabel } from '@/registry/default/ui/field';
import { Form } from '@/registry/default/ui/form';
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
} from '@/registry/default/ui/number-field';

const stock = 2410;
const price = 9;
const inStock = `${stock.toLocaleString('en')} packs in stock`;

const firstErrors = { packs: `Only ${inStock}.` };

type PacksFieldProps = { packs: number | null; onChange: (packs: number | null) => void };

// A typed number stays as it is, also above the limit, so people see what they asked for.
const PacksField = ({ packs, onChange }: PacksFieldProps) => (
  <Field name="packs">
    <FieldLabel>Packs</FieldLabel>
    <NumberField
      allowOutOfRange
      locale="en"
      max={stock}
      min={1}
      onValueChange={onChange}
      required
      value={packs}
    >
      <NumberFieldGroup>
        <NumberFieldDecrement aria-label="Decrease packs" />
        <NumberFieldInput />
        <NumberFieldIncrement aria-label="Increase packs" />
      </NumberFieldGroup>
    </NumberField>
    <div aria-live="polite" className="min-h-4">
      <FieldDescription className="data-invalid:hidden">{inStock}</FieldDescription>
      <FieldError>
        {(packs ?? 0) > stock ? `Only ${inStock}.` : 'Type how many packs you need.'}
      </FieldError>
    </div>
  </Field>
);

export function Field25() {
  const [packs, setPacks] = useState<number | null>(3000);

  return (
    <Card
      className="@container w-full max-w-82"
      render={
        <Form
          errors={firstErrors}
          onSubmit={(event) => event.preventDefault()}
          validationMode="onBlur"
        />
      }
    >
      <CardHeader>
        <CardTitle>Cage nuts, 100</CardTitle>
        <CardDescription>CN-018 · €{price} a pack</CardDescription>
      </CardHeader>
      <CardPanel className="flex flex-col gap-4">
        <PacksField onChange={setPacks} packs={packs} />
        <dl className="flex justify-between gap-4 border-t pt-4 text-sm">
          <dt className="text-muted-foreground">Total</dt>
          <dd aria-live="polite" className="font-semibold tabular-nums">
            €{((packs ?? 0) * price).toLocaleString('en')}
          </dd>
        </dl>
      </CardPanel>
      <CardFooter className="*:flex-1 @max-2xs:flex-col-reverse @max-2xs:*:w-full @max-2xs:*:flex-none">
        <Button onClick={() => setPacks(stock)} variant="outline">
          Take all {stock.toLocaleString('en')}
        </Button>
        <Button type="submit">Add to order</Button>
      </CardFooter>
    </Card>
  );
}
