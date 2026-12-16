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
import { Checkbox } from '@/registry/default/ui/checkbox';
import { Field, FieldError, FieldLabel } from '@/registry/default/ui/field';
import { Fieldset, FieldsetLegend } from '@/registry/default/ui/fieldset';
import { Form } from '@/registry/default/ui/form';
import { Input } from '@/registry/default/ui/input';
import { Label } from '@/registry/default/ui/label';

const lines = [
  { id: 'name', label: 'Name', fix: 'Type a name', span: 'col-span-full' },
  { id: 'street', label: 'Street', fix: 'Type the street', span: 'col-span-full' },
  { id: 'postcode', label: 'Postcode', fix: 'Type the code', span: '' },
  { id: 'city', label: 'City', fix: 'Type the city', span: '' },
] as const;

type Address = Record<(typeof lines)[number]['id'], string>;

const dublin: Address = {
  name: 'Fergal Coffey',
  street: '8 Dock Road',
  postcode: 'D02',
  city: 'Dublin',
};

type AddressFieldsProps = { address: Address; onChange: (address: Address) => void };

const AddressFields = ({ address, onChange }: AddressFieldsProps) => (
  <div className="grid grid-cols-[6rem_minmax(0,1fr)] items-start gap-x-3 gap-y-4">
    {lines.map(({ id, label, fix, span }) => (
      <Field className={`min-w-0 ${span}`} key={id}>
        <FieldLabel>{label}</FieldLabel>
        <Input
          autoComplete="off"
          onValueChange={(value) => onChange({ ...address, [id]: value })}
          required
          value={address[id]}
        />
        <FieldError>{fix}</FieldError>
      </Field>
    ))}
  </div>
);

type DeliverToProps = AddressFieldsProps & { same: boolean; onSame: (same: boolean) => void };

// The checkbox stays outside the inner fieldset, so it can wake the fields up again.
const DeliverTo = ({ same, onSame, ...fields }: DeliverToProps) => (
  <Fieldset className="flex min-w-0 flex-col gap-4 border-s ps-6 @max-lg:border-s-0 @max-lg:border-t @max-lg:ps-0 @max-lg:pt-5">
    <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
      <FieldsetLegend className="text-sm leading-5">Deliver to</FieldsetLegend>
      <Label>
        <Checkbox checked={same} onCheckedChange={onSame} />
        Same as billing
      </Label>
    </div>
    <Fieldset aria-label="Delivery address" className="min-w-0" disabled={same}>
      <AddressFields {...fields} />
    </Fieldset>
  </Fieldset>
);

export function Fieldset8() {
  const [billing, setBilling] = useState(dublin);
  const [delivery, setDelivery] = useState<Address | null>(null);
  const [same, setSame] = useState(true);

  // The second address starts as a copy of the first. After that it keeps what people typed.
  const changeSame = (next: boolean) => {
    setSame(next);
    setDelivery(delivery ?? billing);
  };
  const reset = () => {
    setBilling(dublin);
    setDelivery(null);
    setSame(true);
  };

  return (
    <Card
      className="@container w-full max-w-2xl"
      render={<Form onSubmit={(event) => event.preventDefault()} />}
    >
      <CardHeader>
        <CardTitle>Order PO-48213</CardTitle>
        <CardDescription>2 rack servers, 1U · €6,840</CardDescription>
      </CardHeader>
      <CardPanel className="grid grid-cols-2 @max-lg:grid-cols-1 @max-lg:gap-y-5">
        <Fieldset className="flex min-w-0 flex-col gap-4 pe-6 @max-lg:pe-0">
          <FieldsetLegend className="text-sm leading-5">Billing</FieldsetLegend>
          <AddressFields address={billing} onChange={setBilling} />
        </Fieldset>
        <DeliverTo
          address={same ? billing : (delivery ?? billing)}
          onChange={setDelivery}
          onSame={changeSame}
          same={same}
        />
      </CardPanel>
      <CardFooter className="@max-sm:flex-wrap">
        <CardDescription aria-live="polite" className="@max-sm:basis-full @max-sm:py-1">
          {same ? 'One address for both' : 'Two addresses'}
        </CardDescription>
        <Button className="@max-sm:flex-1" onClick={reset} variant="outline">
          Cancel
        </Button>
        <Button className="@max-sm:flex-1" type="submit">
          Save addresses
        </Button>
      </CardFooter>
    </Card>
  );
}
