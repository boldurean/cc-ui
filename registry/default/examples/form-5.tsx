'use client';

import { type FormEvent, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Field, FieldDescription, FieldError, FieldLabel } from '@/registry/default/ui/field';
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
import { SegmentedControl, SegmentedControlItem } from '@/registry/default/ui/segmented-control';
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';
import { Textarea } from '@/registry/default/ui/textarea';

const equipment = {
  laptop14: {
    name: 'Laptop, 14 inch',
    main: 'Laptop',
    price: 1140,
    extra: 'docking station',
    more: 95,
  },
  laptop16: {
    name: 'Laptop, 16 inch',
    main: 'Laptop',
    price: 1390,
    extra: 'docking station',
    more: 95,
  },
  monitor: {
    name: 'Monitor, 27 inch',
    main: 'Monitor',
    price: 310,
    extra: 'monitor arm',
    more: 65,
  },
} as const;

type EquipmentId = keyof typeof equipment;

const equipmentIds = Object.keys(equipment) as EquipmentId[];

const needs = [
  { id: 'week', name: 'This week' },
  { id: 'month', name: 'This month' },
  { id: 'later', name: 'No hurry' },
];

const euros = (amount: number) => `€${amount.toLocaleString('en')}`;

const EquipmentName = ({ id }: { id: EquipmentId }) => (
  <>
    {equipment[id].name}{' '}
    <span className="ms-1 text-muted-foreground">with {equipment[id].extra}</span>
  </>
);

type EquipmentFieldProps = { value: EquipmentId; onChange: (id: EquipmentId) => void };

const EquipmentField = ({ value, onChange }: EquipmentFieldProps) => (
  <Field className="min-w-0" name="equipment">
    <FieldLabel>Equipment</FieldLabel>
    <Select onValueChange={(id) => onChange(id ?? value)} value={value}>
      <SelectTrigger className="min-w-0">
        <SelectValue>{(id: EquipmentId) => <EquipmentName id={id} />}</SelectValue>
      </SelectTrigger>
      <SelectPopup>
        {equipmentIds.map((id) => (
          <SelectItem key={id} value={id}>
            <EquipmentName id={id} />
          </SelectItem>
        ))}
      </SelectPopup>
    </Select>
  </Field>
);

type PiecesFieldProps = { value: number | null; onChange: (pieces: number | null) => void };

const PiecesField = ({ value, onChange }: PiecesFieldProps) => (
  <Field name="pieces">
    <FieldLabel>Pieces</FieldLabel>
    <NumberField locale="en" max={20} min={1} onValueChange={onChange} required value={value}>
      <NumberFieldGroup>
        <NumberFieldDecrement aria-label="One less" />
        <NumberFieldInput />
        <NumberFieldIncrement aria-label="One more" />
      </NumberFieldGroup>
    </NumberField>
    <FieldError>Type how many</FieldError>
  </Field>
);

const NeededField = () => (
  <Fieldset className="flex min-w-0 flex-col gap-2">
    <FieldsetLegend className="font-medium text-sm leading-4">Needed</FieldsetLegend>
    <SegmentedControl
      className="w-full"
      render={<RadioGroupPrimitive defaultValue="week" name="needed" />}
    >
      {needs.map(({ id, name }) => (
        <SegmentedControlItem
          className="min-w-0 flex-1 @max-sm:px-1"
          key={id}
          render={<RadioPrimitive.Root value={id} />}
        >
          {name}
        </SegmentedControlItem>
      ))}
    </SegmentedControl>
  </Fieldset>
);

const Cost = ({ id, pieces }: { id: EquipmentId; pieces: number }) => {
  const { main, price, extra, more } = equipment[id];

  return (
    <p aria-live="polite" className="text-muted-foreground text-sm">
      <span className="me-2 font-semibold text-foreground tabular-nums">
        {euros((price + more) * pieces)}
      </span>
      {main} {euros(price * pieces)}, {extra} {euros(more * pieces)}
    </p>
  );
};

export function Form5() {
  const [id, setId] = useState<EquipmentId>('laptop14');
  const [pieces, setPieces] = useState<number | null>(1);
  const [answer, setAnswer] = useState('Vasilii Boldurean reads this first');

  const ask = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setAnswer('Sent. Vasilii Boldurean answers you by email');
  };

  return (
    <Form className="@container flex w-full max-w-md flex-col gap-5" onSubmit={ask}>
      <p className="font-bold font-heading text-xl leading-6">Ask for an order</p>
      <div className="grid grid-cols-[1fr_7.5rem] gap-x-3 gap-y-5 @max-sm:grid-cols-1">
        <EquipmentField onChange={setId} value={id} />
        <PiecesField onChange={setPieces} value={pieces} />
      </div>
      <NeededField />
      <Field name="why">
        <FieldLabel>Why</FieldLabel>
        <Textarea
          defaultValue="A new starter joins the service desk on Monday. Without a laptop they can’t answer tickets."
          required
        />
        <FieldError>Say in a few words why you need it</FieldError>
        <FieldDescription aria-live="polite">{answer}</FieldDescription>
      </Field>
      <div className="flex items-center justify-between gap-4">
        <Cost id={id} pieces={pieces ?? 0} />
        <Button type="submit">Ask Vasilii</Button>
      </div>
    </Form>
  );
}
