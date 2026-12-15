'use client';

import { InfoIcon } from 'lucide-react';
import { useRef } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from '@/registry/default/ui/input-group';
import {
  Popover,
  PopoverDescription,
  PopoverPopup,
  PopoverTitle,
  PopoverTrigger,
} from '@/registry/default/ui/popover';

const reasons = [
  { name: 'You use', value: '8 a day' },
  { name: 'A delivery takes', value: '5 days' },
];

const Pieces = ({ defaultValue }: { defaultValue: string }) => (
  <InputGroup>
    <InputGroupInput defaultValue={defaultValue} inputMode="numeric" />
    <InputGroupAddon align="inline-end">
      <InputGroupText>pieces</InputGroupText>
    </InputGroupAddon>
  </InputGroup>
);

const Why = () => (
  <>
    <PopoverTitle className="text-sm leading-5">How low is too low</PopoverTitle>
    <PopoverDescription className="mt-1">
      Below this number we remind you to order, so you never run out.
    </PopoverDescription>
    <dl className="mt-3 flex flex-col gap-1.5 border-t pt-3 text-sm">
      {reasons.map(({ name, value }) => (
        <div className="flex justify-between gap-4" key={name}>
          <dt className="text-muted-foreground">{name}</dt>
          <dd>{value}</dd>
        </div>
      ))}
      <div className="flex justify-between gap-4 font-semibold">
        <dt>Set at least</dt>
        <dd>40</dd>
      </div>
    </dl>
  </>
);

export function Popover10() {
  const labelRow = useRef<HTMLDivElement>(null);

  return (
    <div className="flex w-full max-w-82 flex-col gap-6">
      <Field className="items-stretch">
        <div className="flex h-5 items-center gap-1" ref={labelRow}>
          <FieldLabel>Smallest stock</FieldLabel>
          <Popover>
            <PopoverTrigger
              aria-label="Why the smallest stock matters"
              render={<Button size="icon-xs" variant="ghost" />}
            >
              <InfoIcon aria-hidden="true" />
            </PopoverTrigger>
            <PopoverPopup align="start" anchor={labelRow} className="w-72" side="top">
              <Why />
            </PopoverPopup>
          </Popover>
        </div>
        <Pieces defaultValue="40" />
      </Field>
      <Field className="items-stretch">
        <FieldLabel>Order up to</FieldLabel>
        <Pieces defaultValue="120" />
      </Field>
    </div>
  );
}
