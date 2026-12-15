'use client';

import { cn } from 'cn';
import { type FormEvent, useState } from 'react';
import { Button, buttonVariants } from '@/registry/default/ui/button';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Field, FieldError, FieldLabel } from '@/registry/default/ui/field';
import { Fieldset, FieldsetLegend } from '@/registry/default/ui/fieldset';
import { Form } from '@/registry/default/ui/form';
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
} from '@/registry/default/ui/number-field';
import { RadioGroupPrimitive, RadioPrimitive } from '@/registry/default/ui/radio-group';
import { Textarea } from '@/registry/default/ui/textarea';

const reasons = ['Broken', 'Lost', 'Used', 'Miscounted'];

const Difference = ({ amount }: { amount: number }) => {
  if (amount === 0) return <span>The same</span>;

  return (
    <span
      className={cn(
        'font-medium tabular-nums',
        amount < 0 ? 'text-destructive-foreground' : 'text-success-foreground'
      )}
    >
      {amount < 0 ? '−' : '+'}
      {Math.abs(amount)}
    </span>
  );
};

type CountFieldProps = {
  counted: number | null;
  known: number;
  onChange: (counted: number | null) => void;
};

const CountField = ({ counted, known, onChange }: CountFieldProps) => (
  <Field name="counted">
    <FieldLabel>Counted now</FieldLabel>
    <NumberField
      locale="en"
      max={999}
      min={0}
      onValueChange={onChange}
      required
      size="lg"
      value={counted}
    >
      <NumberFieldGroup>
        <NumberFieldDecrement aria-label="One less" />
        <NumberFieldInput className="font-semibold text-xl" />
        <NumberFieldIncrement aria-label="One more" />
      </NumberFieldGroup>
    </NumberField>
    <p
      aria-live="polite"
      className="flex w-full items-center justify-between gap-4 text-muted-foreground text-xs"
    >
      <span>The system says {known}</span>
      {counted === null ? null : <Difference amount={counted - known} />}
    </p>
    <FieldError>Type what you counted</FieldError>
  </Field>
);

// One reason is always chosen, so these are radios that look like buttons.
const ReasonField = () => (
  <Fieldset className="flex min-w-0 flex-col gap-2">
    <FieldsetLegend className="font-medium text-sm leading-4">What happened</FieldsetLegend>
    <RadioGroupPrimitive
      className="flex flex-wrap gap-1.5"
      defaultValue={reasons.at(0)}
      name="reason"
    >
      {reasons.map((reason) => (
        <RadioPrimitive.Root
          className={cn(
            buttonVariants({ size: 'sm', variant: 'outline' }),
            'data-checked:border-primary data-checked:bg-primary/8 data-checked:text-primary'
          )}
          key={reason}
          value={reason}
        >
          {reason}
        </RadioPrimitive.Root>
      ))}
    </RadioGroupPrimitive>
  </Fieldset>
);

export function Form7() {
  const [known, setKnown] = useState(96);
  const [counted, setCounted] = useState<number | null>(92);
  const [saved, setSaved] = useState(false);

  // After a save the system knows the new number, so nothing differs anymore.
  const save = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (counted === null) return;
    setKnown(counted);
    setSaved(true);
  };

  return (
    <Form className="w-full max-w-82" onSubmit={save}>
      <Card>
        <CardHeader>
          <CardTitle>Fiber cable, 3 m</CardTitle>
          <CardDescription>FC-210 · Shelf B4, Dublin</CardDescription>
        </CardHeader>
        <CardPanel className="flex flex-col gap-5">
          <CountField counted={counted} known={known} onChange={setCounted} />
          <ReasonField />
          <Field name="note">
            <FieldLabel>
              Note <span className="font-normal text-muted-foreground">if you like</span>
            </FieldLabel>
            <Textarea defaultValue="Four ends cracked when the box fell" />
          </Field>
        </CardPanel>
        <CardFooter>
          <CardDescription aria-live="polite">
            {saved && counted === known ? 'Saved' : ''}
          </CardDescription>
          <Button type="button" variant="outline">
            Cancel
          </Button>
          <Button type="submit">Save {counted}</Button>
        </CardFooter>
      </Card>
    </Form>
  );
}
