'use client';

import { PencilIcon, PlusIcon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Dialog,
  DialogClose,
  DialogCreateHandle,
  DialogFooter,
  DialogHeader,
  DialogPanel,
  DialogPopup,
  DialogTitle,
  DialogTrigger,
} from '@/registry/default/ui/dialog';
import { Field, FieldError, FieldLabel } from '@/registry/default/ui/field';
import { Form } from '@/registry/default/ui/form';
import { Input } from '@/registry/default/ui/input';
import { Label } from '@/registry/default/ui/label';
import { Radio, RadioGroup } from '@/registry/default/ui/radio-group';

type Address = { id: string; name: string; street: string; note: string };

const known: Address[] = [
  {
    id: 'address-1',
    name: 'Dublin, warehouse',
    street: '4 Dock Lane, gate 2',
    note: 'Open 7:00 – 17:00, call first',
  },
  { id: 'address-2', name: 'Dublin, server room', street: '12 Canal Road', note: '' },
  { id: 'address-3', name: 'Cork, warehouse', street: '31 Mill Street', note: '' },
];

const blank: Address = { id: '', name: '', street: '', note: '' };

// The dialog stays outside the radio group, so arrow keys in its fields never move the choice.
const addressDialog = DialogCreateHandle<Address>();

const AddressTile = ({ address, picked }: { address: Address; picked: boolean }) => (
  <div className="relative rounded-xl border border-input bg-background has-data-checked:border-primary has-data-checked:ring-1 has-data-checked:ring-primary">
    <Label className="flex items-start gap-3 p-4">
      <Radio className="mt-0.5" value={address.id} />
      <span className="flex-1 pe-7">
        <span className="block text-sm leading-5">{address.name}</span>
        <span className="block font-normal text-muted-foreground text-xs leading-4.5">
          {address.street}
        </span>
        <span className="block font-normal text-muted-foreground text-xs leading-4.5 empty:hidden">
          {address.note}
        </span>
      </span>
    </Label>
    {picked && (
      <DialogTrigger
        handle={addressDialog}
        payload={address}
        render={
          <Button
            aria-label={`Edit ${address.name}`}
            className="absolute end-2.5 top-2.5"
            size="icon-sm"
            variant="ghost"
          />
        }
      >
        <PencilIcon aria-hidden="true" />
      </DialogTrigger>
    )}
  </div>
);

const AddressForm = ({
  address,
  onSave,
}: {
  address: Address;
  onSave: (next: Address) => void;
}) => (
  <Form
    className="contents"
    onFormSubmit={(values) => {
      onSave({ ...address, ...values });
      addressDialog.close();
    }}
  >
    <DialogPanel className="flex flex-col gap-4">
      <Field name="name">
        <FieldLabel>Name</FieldLabel>
        <Input defaultValue={address.name} placeholder="Cork, office" required />
        <FieldError>Give the address a name</FieldError>
      </Field>
      <Field name="street">
        <FieldLabel>Street and number</FieldLabel>
        <Input defaultValue={address.street} placeholder="8 River Street" required />
        <FieldError>Say where to go</FieldError>
      </Field>
      <Field name="note">
        <FieldLabel>Note for the driver</FieldLabel>
        <Input defaultValue={address.note} placeholder="Ring at the side door" />
      </Field>
    </DialogPanel>
    <DialogFooter>
      <DialogClose render={<Button variant="ghost" />}>Cancel</DialogClose>
      <Button type="submit">Save</Button>
    </DialogFooter>
  </Form>
);

export function RadioGroup15() {
  const [addresses, setAddresses] = useState(known);
  const [picked, setPicked] = useState('address-1');

  const save = (next: Address) => {
    const isNew = next.id === '';
    const id = isNew ? `address-${addresses.length + 1}` : next.id;
    const saved = { ...next, id };
    setAddresses(
      isNew ? [...addresses, saved] : addresses.map((old) => (old.id === id ? saved : old))
    );
    setPicked(id);
  };

  return (
    <div className="flex w-full max-w-82 flex-col gap-2">
      <p className="font-medium text-sm leading-5" id="send-to">
        Send to
      </p>
      <RadioGroup
        aria-labelledby="send-to"
        className="gap-2"
        onValueChange={(value) => setPicked(String(value))}
        value={picked}
      >
        {addresses.map((address) => (
          <AddressTile address={address} key={address.id} picked={address.id === picked} />
        ))}
      </RadioGroup>
      <DialogTrigger
        handle={addressDialog}
        payload={blank}
        render={
          <Button
            className="h-13 w-full justify-start gap-4 rounded-xl border-input border-dashed px-4 sm:h-13"
            variant="ghost"
          />
        }
      >
        <PlusIcon aria-hidden="true" />
        Add an address
      </DialogTrigger>
      <Dialog handle={addressDialog}>
        {({ payload = blank }) => (
          <DialogPopup className="sm:max-w-sm">
            <DialogHeader>
              <DialogTitle>{payload.id === '' ? 'Add an address' : 'Edit the address'}</DialogTitle>
            </DialogHeader>
            <AddressForm address={payload} onSave={save} />
          </DialogPopup>
        )}
      </Dialog>
    </div>
  );
}
