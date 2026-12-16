'use client';

import { CornerDownLeftIcon, FileTextIcon } from 'lucide-react';
import { useState } from 'react';
import {
  Autocomplete,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteList,
  AutocompletePopup,
} from '@/registry/default/ui/autocomplete';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Button } from '@/registry/default/ui/button';
import {
  Dialog,
  DialogClose,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogPanel,
  DialogPopup,
  DialogTitle,
  DialogTrigger,
} from '@/registry/default/ui/dialog';
import { Field, FieldDescription, FieldError, FieldLabel } from '@/registry/default/ui/field';
import { Form } from '@/registry/default/ui/form';
import { Frame, FramePanel } from '@/registry/default/ui/frame';
import { Kbd } from '@/registry/default/ui/kbd';

type Person = { email: string; name: string; initials: string; color: string };

const people: Person[] = [
  {
    email: 'tim.collins@example.com',
    name: 'Tim Collins',
    initials: 'TC',
    color: 'bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300',
  },
  {
    email: 'michael.lever@example.com',
    name: 'Michael Lever',
    initials: 'ML',
    color: 'bg-iris-500/12 text-iris-700 dark:bg-iris-400/16 dark:text-iris-300',
  },
  {
    email: 'fergal.coffey@example.com',
    name: 'Fergal Coffey',
    initials: 'FC',
    color: 'bg-ember-400/12 text-ember-700 dark:bg-ember-300/16 dark:text-ember-300',
  },
  {
    email: 'anthony.quane@example.com',
    name: 'Anthony Quane',
    initials: 'AQ',
    color: 'bg-azure-500/12 text-azure-700 dark:bg-azure-400/16 dark:text-azure-300',
  },
  {
    email: 'anton.klymko@example.com',
    name: 'Anton Klymko',
    initials: 'AK',
    color: 'bg-citron-400/12 text-citron-700 dark:bg-citron-300/16 dark:text-citron-300',
  },
];

const personAt = (address: string) => people.find(({ email }) => email === address);

// Our own ending comes first, then the ones of the suppliers.
const endings = ['example.com', 'hartmann.example', 'northlink.example'];

const addressesFor = (text: string) => {
  const [name = '', typed] = text.split('@');
  if (name === '' || typed === undefined) return [];
  return endings
    .filter((ending) => ending.startsWith(typed) && ending !== typed)
    .map((ending) => `${name}@${ending}`);
};

const nameOf = (address: string) => personAt(address)?.name ?? address;

const problemWith = (address: string, required: boolean) => {
  if (address === '') return required ? 'Say who gets the note' : null;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address) ? null : 'Finish the address after the @';
};

const GoesTo = ({ address }: { address: string }) => {
  const person = personAt(address);
  if (person === undefined) return null;
  return (
    <>
      <Avatar aria-hidden="true" className="[--avatar-size:--spacing(5)]">
        <AvatarFallback className={`${person.color} text-[.5rem]`}>
          {person.initials}
        </AvatarFallback>
      </Avatar>
      Goes to {person.name}
    </>
  );
};

type AddressFieldProps = {
  label: string;
  value: string;
  required?: boolean;
  onChange: (next: string) => void;
};

const AddressField = ({ label, value, required = false, onChange }: AddressFieldProps) => {
  const [asked, setAsked] = useState(false);
  const addresses = addressesFor(value);
  const open = asked && addresses.length > 0;

  return (
    <Field validate={(address) => problemWith(String(address), required)}>
      <FieldLabel>{label}</FieldLabel>
      <Autocomplete
        autoHighlight
        filter={null}
        items={addresses}
        limit={1}
        onOpenChange={setAsked}
        onValueChange={(next) => onChange(next.trim())}
        open={open}
        value={value}
      >
        <AutocompleteInput
          // Home and End fail in an input of type email, so this only picks the keyboard of a phone.
          inputMode="email"
          onKeyDown={(event) => {
            // With the list closed, Escape closes the dialog and keeps the address.
            if (!open) event.preventBaseUIHandler();
          }}
          placeholder="e.g. tim.collins@example.com"
        />
        <AutocompletePopup>
          <AutocompleteList>
            {(address: string) => (
              <AutocompleteItem className="justify-between gap-3" key={address} value={address}>
                <span className="min-w-0 truncate">
                  <span className="font-semibold">{value}</span>
                  {address.slice(value.length)}
                </span>
                <Kbd aria-hidden="true" className="bg-foreground/8 pointer-coarse:hidden">
                  <CornerDownLeftIcon />
                </Kbd>
              </AutocompleteItem>
            )}
          </AutocompleteList>
        </AutocompletePopup>
      </Autocomplete>
      <div className="flex min-h-5 items-center gap-2 text-muted-foreground text-xs">
        {value === '' && (
          <FieldDescription className="data-invalid:hidden">
            After the @ the ending comes by itself
          </FieldDescription>
        )}
        <FieldError />
        <GoesTo address={value} />
      </div>
    </Field>
  );
};

type NoteFormProps = {
  to: string;
  copy: string;
  onTo: (next: string) => void;
  onCopy: (next: string) => void;
  onSend: () => void;
};

const NoteForm = ({ to, copy, onTo, onCopy, onSend }: NoteFormProps) => (
  <Form className="contents" onFormSubmit={onSend}>
    <DialogPanel className="flex flex-col gap-3">
      <AddressField label="To" onChange={onTo} required value={to} />
      <AddressField label="Copy to" onChange={onCopy} value={copy} />
    </DialogPanel>
    <DialogFooter>
      <DialogClose render={<Button variant="ghost" />}>Cancel</DialogClose>
      <Button type="submit">Send note</Button>
    </DialogFooter>
  </Form>
);

const note = 'PO-48213, 2 rack servers, 1U';

export function Autocomplete24() {
  const [open, setOpen] = useState(false);
  // Both addresses live outside the dialog, so they are still there when people come back.
  const [to, setTo] = useState('michael.lever@example.com');
  const [copy, setCopy] = useState('');
  const [sent, setSent] = useState('');

  const sendNote = () => {
    setSent(
      `Sent to ${[to, copy]
        .filter((address) => address !== '')
        .map(nameOf)
        .join(' and ')}`
    );
    setOpen(false);
  };

  return (
    <Frame className="w-full max-w-md">
      <FramePanel className="flex items-center gap-3 px-4 py-3">
        <FileTextIcon aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
        <div className="min-w-0 flex-1">
          <p className="font-medium text-sm leading-5">Delivery note</p>
          <p aria-live="polite" className="text-muted-foreground text-xs leading-4">
            {sent === '' ? note : sent}
          </p>
        </div>
        <Dialog onOpenChange={setOpen} open={open}>
          <DialogTrigger render={<Button variant="outline" />}>Send…</DialogTrigger>
          <DialogPopup className="sm:max-w-sm" showCloseButton={false}>
            <DialogHeader>
              <DialogTitle>Send the delivery note</DialogTitle>
              <DialogDescription>{note}</DialogDescription>
            </DialogHeader>
            <NoteForm copy={copy} onCopy={setCopy} onSend={sendNote} onTo={setTo} to={to} />
          </DialogPopup>
        </Dialog>
      </FramePanel>
    </Frame>
  );
}
