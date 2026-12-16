'use client';

import { type FormEvent, useState } from 'react';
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
import { Field, FieldLabel } from '@/registry/default/ui/field';
import { Form } from '@/registry/default/ui/form';
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
} from '@/registry/default/ui/number-field';
import { Separator } from '@/registry/default/ui/separator';
import { Slider } from '@/registry/default/ui/slider';

const total = 120;
const courierPrice = 38;

type ShareProps = { site: string; value: number; onValueChange: (value: number) => void };

const Share = ({ site, value, onValueChange }: ShareProps) => (
  <Field className="flex-1">
    <FieldLabel>{site}</FieldLabel>
    <NumberField
      max={total}
      min={0}
      onValueChange={(next) => onValueChange(next ?? 0)}
      value={value}
    >
      <NumberFieldGroup>
        <NumberFieldDecrement />
        <NumberFieldInput />
        <NumberFieldIncrement />
      </NumberFieldGroup>
    </NumberField>
  </Field>
);

const Fact = ({ name, children }: { name: string; children: string }) => (
  <div className="flex justify-between gap-4">
    <dt className="text-muted-foreground">{name}</dt>
    <dd className="text-end font-medium tabular-nums">{children}</dd>
  </div>
);

export const Dialog18 = () => {
  const [open, setOpen] = useState(false);
  // One number holds the whole split, so the two fields and the slider can never disagree.
  const [leeds, setLeeds] = useState(80);
  const bristol = total - leeds;

  const split = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setOpen(false);
  };

  return (
    <Dialog onOpenChange={setOpen} open={open}>
      <DialogTrigger render={<Button variant="outline" />}>Split delivery…</DialogTrigger>
      <DialogPopup className="sm:max-w-105" showCloseButton={false}>
        <DialogHeader>
          <DialogTitle>Split the delivery</DialogTitle>
          <DialogDescription>{total} laptops between two sites.</DialogDescription>
        </DialogHeader>
        <Form className="contents" onSubmit={split}>
          <DialogPanel className="flex flex-col gap-5">
            <div className="flex gap-3">
              <Share onValueChange={setLeeds} site="Leeds" value={leeds} />
              <Share
                onValueChange={(value) => setLeeds(total - value)}
                site="Bristol"
                value={bristol}
              />
            </div>
            <Slider
              getAriaLabel={() => 'Laptops for Leeds'}
              max={total}
              onValueChange={(value) => setLeeds(Number(value))}
              value={leeds}
            />
            <Separator />
            <dl className="flex flex-col gap-2 text-sm">
              <Fact name="To Leeds">{leeds > 0 ? 'Our truck' : 'Nothing'}</Fact>
              <Fact name="To Bristol">{bristol > 0 ? 'Express courier' : 'Nothing'}</Fact>
              <Fact name="Extra cost">{bristol > 0 ? `€${courierPrice}.00` : 'None'}</Fact>
            </dl>
          </DialogPanel>
          <DialogFooter>
            <DialogClose render={<Button variant="ghost" />}>Cancel</DialogClose>
            <Button type="submit">Split delivery</Button>
          </DialogFooter>
        </Form>
      </DialogPopup>
    </Dialog>
  );
};
