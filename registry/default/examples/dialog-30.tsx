'use client';

import { CircleCheckIcon, InfoIcon, TriangleAlertIcon } from 'lucide-react';
import { type FormEvent, useState } from 'react';
import { Alert, AlertDescription, AlertTitle } from '@/registry/default/ui/alert';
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
import { Field, FieldError, FieldLabel } from '@/registry/default/ui/field';
import { Form } from '@/registry/default/ui/form';
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
} from '@/registry/default/ui/number-field';

const price = 4;

const looks = {
  open: { variant: 'default', icon: InfoIcon },
  same: { variant: 'success', icon: CircleCheckIcon },
  off: { variant: 'warning', icon: TriangleAlertIcon },
} as const;

const resultOf = (counted: number | null, expected: number) => {
  if (counted === null)
    return { look: looks.open, title: 'Not counted yet', note: 'Write the number above.' };
  if (counted === expected)
    return { look: looks.same, title: 'Same as expected', note: 'Nothing to look into.' };

  const gap = Math.abs(counted - expected);
  return {
    look: looks.off,
    title: `${gap.toLocaleString('en')} ${counted < expected ? 'fewer' : 'more'} than expected`,
    note: `That is €${(gap * price).toLocaleString('en')} of stock. Count again?`,
  };
};

type CountProps = { counted: number | null; expected: number };

// Every result has a title and one line, so the buttons below never move.
const Result = ({ counted, expected }: CountProps) => {
  const { look, title, note } = resultOf(counted, expected);
  const { variant, icon: Icon } = look;

  return (
    <Alert aria-live="polite" role="note" variant={variant}>
      <Icon aria-hidden="true" />
      <AlertTitle className="tabular-nums">{title}</AlertTitle>
      <AlertDescription className="tabular-nums">{note}</AlertDescription>
    </Alert>
  );
};

const Fact = ({ name, children }: { name: string; children: string }) => (
  <div className="flex justify-between gap-4">
    <dt className="text-muted-foreground">{name}</dt>
    <dd className="font-medium tabular-nums">{children}</dd>
  </div>
);

type CountedProps = { value: number | null; onChange: (value: number | null) => void };

const Counted = ({ value, onChange }: CountedProps) => (
  <Field>
    <FieldLabel>Counted</FieldLabel>
    <NumberField locale="en" min={0} onValueChange={onChange} required value={value}>
      <NumberFieldGroup>
        <NumberFieldDecrement aria-label="Decrease count" />
        <NumberFieldInput />
        <NumberFieldIncrement aria-label="Increase count" />
      </NumberFieldGroup>
    </NumberField>
    <FieldError>Write how many you counted</FieldError>
  </Field>
);

export function Dialog30() {
  const [open, setOpen] = useState(false);
  const [shelf, setShelf] = useState({ expected: 340, counted: '2 September' });
  // The count lives outside the popup, so a press beside the dialog loses nothing.
  const [counted, setCounted] = useState<number | null>(332);
  // It ends with Save count or Cancel, and the next one starts when the dialog opens again.
  const [ended, setEnded] = useState<'saved' | 'canceled' | null>(null);

  const handleOpenChange = (next: boolean) => {
    setOpen(next);
    if (!next || ended === null) return;
    if (ended === 'saved') setShelf({ expected: counted ?? 0, counted: '15 December' });
    setCounted(null);
    setEnded(null);
  };
  const save = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setOpen(false);
    setEnded('saved');
  };

  return (
    <Dialog onOpenChange={handleOpenChange} open={open}>
      <DialogTrigger render={<Button variant="outline" />}>Count shelf…</DialogTrigger>
      <DialogPopup className="sm:max-w-96" showCloseButton={false}>
        <DialogHeader>
          <DialogTitle>Count shelf B3</DialogTitle>
          <DialogDescription>Patch cable, 3 m, PC-204, Leeds</DialogDescription>
        </DialogHeader>
        <Form className="contents" onSubmit={save}>
          <DialogPanel className="flex flex-col gap-5">
            <dl className="flex flex-col gap-2 rounded-lg bg-muted px-3.5 py-3 text-sm">
              <Fact name="Expected">{shelf.expected.toLocaleString('en')}</Fact>
              <Fact name="Last count">{shelf.counted}</Fact>
            </dl>
            <Counted onChange={setCounted} value={counted} />
            <Result counted={counted} expected={shelf.expected} />
          </DialogPanel>
          <DialogFooter>
            <DialogClose onClick={() => setEnded('canceled')} render={<Button variant="ghost" />}>
              Cancel
            </DialogClose>
            <Button type="submit">Save count</Button>
          </DialogFooter>
        </Form>
      </DialogPopup>
    </Dialog>
  );
}
