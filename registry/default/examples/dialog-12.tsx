'use client';

import { useState } from 'react';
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
import { Field, FieldCard, FieldDescription, FieldLabel } from '@/registry/default/ui/field';
import { Form } from '@/registry/default/ui/form';
import { Input } from '@/registry/default/ui/input';
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
} from '@/registry/default/ui/number-field';

const inStock = 460;

// The answer to what people typed. It is not a field, so it stays on white.
const Summary = ({ pieces }: { pieces: number }) => (
  <dl className="mt-5 grid grid-cols-[1fr_auto] gap-y-2 text-sm">
    <dt className="text-muted-foreground">Arrives in Bristol</dt>
    <dd className="text-end font-medium">Next working day</dd>
    <dt className="text-muted-foreground">Left in Leeds</dt>
    <dd className="text-end font-medium tabular-nums">{inStock - pieces} pieces</dd>
  </dl>
);

export const Dialog12 = () => {
  const [pieces, setPieces] = useState(120);

  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>Book transfer…</DialogTrigger>
      <DialogPopup className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>Book transfer</DialogTitle>
          <DialogDescription>
            The pieces leave Leeds on the next truck to Bristol.
          </DialogDescription>
        </DialogHeader>
        <Form className="contents" onSubmit={(event) => event.preventDefault()}>
          <DialogPanel>
            <FieldCard>
              <Field>
                <FieldLabel>Pieces</FieldLabel>
                <NumberField
                  max={inStock}
                  min={1}
                  onValueChange={(value) => setPieces(value ?? 0)}
                  value={pieces}
                >
                  <NumberFieldGroup>
                    <NumberFieldDecrement />
                    <NumberFieldInput />
                    <NumberFieldIncrement />
                  </NumberFieldGroup>
                </NumberField>
              </Field>
              <Field>
                <FieldLabel>Order number</FieldLabel>
                <Input placeholder="PO-48213" type="text" />
                <FieldDescription>Shown on the label of every box.</FieldDescription>
              </Field>
            </FieldCard>
            <Summary pieces={pieces} />
          </DialogPanel>
          <DialogFooter>
            <DialogClose render={<Button variant="ghost" />}>Cancel</DialogClose>
            <Button type="submit">Book transfer</Button>
          </DialogFooter>
        </Form>
      </DialogPopup>
    </Dialog>
  );
};
