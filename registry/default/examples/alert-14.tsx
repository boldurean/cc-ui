'use client';

import { InfoIcon, TriangleAlertIcon } from 'lucide-react';
import { useState } from 'react';
import { Alert, AlertDescription, AlertTitle } from '@/registry/default/ui/alert';
import { Button } from '@/registry/default/ui/button';
import {
  Dialog,
  DialogClose,
  DialogFooter,
  DialogHeader,
  DialogPanel,
  DialogPopup,
  DialogTitle,
  DialogTrigger,
} from '@/registry/default/ui/dialog';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import {
  NumberField,
  NumberFieldGroup,
  NumberFieldInput,
} from '@/registry/default/ui/number-field';
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';

const stock = 340;
const soldPerWeek = 18;
const enough = 100;
const sites = ['Cork', 'Galway'];
const smallNumbers = ['', 'a', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'];

const lastsFor = (left: number) => {
  const weeks = Math.round(left / soldPerWeek);
  if (left === 0) return 'Order more before you move them all.';
  if (weeks === 0) return 'That lasts a few days.';
  return `That lasts about ${smallNumbers.at(weeks) ?? weeks} ${weeks === 1 ? 'week' : 'weeks'}.`;
};

const staysIn = (left: number) => {
  if (left === 0) return 'Nothing stays in Dublin';
  if (left >= enough) return `${left} stay in Dublin`;
  return `Only ${left} ${left === 1 ? 'stays' : 'stay'} in Dublin`;
};

const WhatStays = ({ left }: { left: number }) => (
  <Alert aria-live="polite" variant={left < enough ? 'warning' : 'default'}>
    {left < enough ? <TriangleAlertIcon aria-hidden="true" /> : <InfoIcon aria-hidden="true" />}
    <AlertTitle className="tabular-nums">{staysIn(left)}</AlertTitle>
    <AlertDescription>{lastsFor(left)}</AlertDescription>
  </Alert>
);

const SiteField = () => (
  <Field>
    <FieldLabel>From Dublin to</FieldLabel>
    <Select defaultValue="Cork">
      <SelectTrigger className="min-w-0">
        <SelectValue />
      </SelectTrigger>
      <SelectPopup>
        {sites.map((site) => (
          <SelectItem key={site} value={site}>
            {site}
          </SelectItem>
        ))}
      </SelectPopup>
    </Select>
  </Field>
);

type PiecesProps = { pieces: number | null; onChange: (pieces: number | null) => void };

const PiecesField = ({ pieces, onChange }: PiecesProps) => (
  <Field>
    <FieldLabel>Pieces</FieldLabel>
    <NumberField max={stock} min={0} onValueChange={onChange} value={pieces}>
      <NumberFieldGroup>
        <NumberFieldInput className="text-start" />
        <span className="shrink-0 self-center pe-3 text-muted-foreground">of {stock}</span>
      </NumberFieldGroup>
    </NumberField>
  </Field>
);

export function Alert14() {
  const [pieces, setPieces] = useState<number | null>(300);
  const moving = pieces ?? 0;

  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>Move patch cables…</DialogTrigger>
      <DialogPopup className="sm:max-w-md" showCloseButton={false}>
        <DialogHeader>
          <DialogTitle>Move patch cables</DialogTitle>
        </DialogHeader>
        <DialogPanel className="flex flex-col gap-4">
          <div className="grid grid-cols-[1fr_8.25rem] gap-3">
            <SiteField />
            <PiecesField onChange={setPieces} pieces={pieces} />
          </div>
          <WhatStays left={stock - moving} />
        </DialogPanel>
        <DialogFooter>
          <DialogClose render={<Button variant="outline" />}>Cancel</DialogClose>
          <DialogClose disabled={moving === 0} render={<Button />}>
            Move {moving}
          </DialogClose>
        </DialogFooter>
      </DialogPopup>
    </Dialog>
  );
}
