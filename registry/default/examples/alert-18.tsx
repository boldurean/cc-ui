'use client';

import { HistoryIcon, TriangleAlertIcon } from 'lucide-react';
import { useState } from 'react';
import { Alert, AlertDescription, AlertTitle } from '@/registry/default/ui/alert';
import { Button } from '@/registry/default/ui/button';
import { Card, CardFooter, CardHeader, CardPanel, CardTitle } from '@/registry/default/ui/card';
import { Field, FieldDescription, FieldError, FieldLabel } from '@/registry/default/ui/field';
import { Form } from '@/registry/default/ui/form';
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

const parts = {
  'Rail kit, 1U': { many: 'rail kits', supplier: 'Hartmann', price: 12.5 },
  'SSD, 960 GB': { many: 'SSDs', supplier: 'Northlink', price: 50 },
  'Patch cable, 3 m': { many: 'patch cables', supplier: 'Hartmann', price: 4 },
} as const;

const sites = {
  Dublin: {
    last: { id: 'PO-48190', day: '8 December' },
    stock: { 'Rail kit, 1U': 0, 'SSD, 960 GB': 18, 'Patch cable, 3 m': 340 },
  },
  Cork: {
    last: { id: 'PO-48183', day: '4 December' },
    stock: { 'Rail kit, 1U': 14, 'SSD, 960 GB': 6, 'Patch cable, 3 m': 0 },
  },
  Leeds: {
    last: { id: 'PO-48176', day: '2 December' },
    stock: { 'Rail kit, 1U': 96, 'SSD, 960 GB': 24, 'Patch cable, 3 m': 60 },
  },
  Bristol: {
    last: { id: 'PO-48171', day: '1 December' },
    stock: { 'Rail kit, 1U': 8, 'SSD, 960 GB': 0, 'Patch cable, 3 m': 44 },
  },
} as const;

type Part = keyof typeof parts;
type Site = keyof typeof sites;
type Order = { part: Part; site: Site; pieces: number | null };

const partNames = Object.keys(parts) as Part[];
const siteNames = Object.keys(sites) as Site[];

const coming = [
  { id: 'PO-48207', part: 'Rail kit, 1U', site: 'Dublin', pieces: 12, day: 'on Friday' },
  { id: 'PO-48210', part: 'SSD, 960 GB', site: 'Bristol', pieces: 20, day: 'on Thursday' },
  { id: 'PO-48221', part: 'Patch cable, 3 m', site: 'Cork', pieces: 240, day: 'on 22 December' },
];

const sameOrder = ({ part, site }: Order) =>
  coming.find((order) => order.part === part && order.site === site);

const wordsFor = (order: Order) => {
  const { many, supplier } = parts[order.part];
  const { last } = sites[order.site];
  const same = sameOrder(order);

  return same === undefined
    ? {
        id: last.id,
        title: `No ${many} are on their way`,
        text: `The last order to ${order.site} came on ${last.day}.`,
      }
    : {
        id: same.id,
        title: `${same.pieces} ${many} are on their way`,
        text: `${supplier} brings them to ${order.site} ${same.day}.`,
      };
};

// The note stays when there is no such order, so the button below never moves.
const SameOrder = ({ order }: { order: Order }) => {
  const { id, title, text } = wordsFor(order);
  const twice = sameOrder(order) !== undefined;

  return (
    <Alert aria-live="polite" variant={twice ? 'warning' : 'default'}>
      {twice ? <TriangleAlertIcon aria-hidden="true" /> : <HistoryIcon aria-hidden="true" />}
      <AlertTitle>{title}</AlertTitle>
      <AlertDescription className="gap-2">
        {text}
        <Button className="self-start" size="xs" variant="outline">
          See {id}
        </Button>
      </AlertDescription>
    </Alert>
  );
};

type PickProps<Name extends string> = {
  label: string;
  hint: string;
  options: Name[];
  value: Name;
  onPick: (value: Name) => void;
};

const Pick = <Name extends string>({ label, hint, options, value, onPick }: PickProps<Name>) => (
  <Field className="min-w-0">
    <FieldLabel>{label}</FieldLabel>
    <Select onValueChange={(next) => onPick(next ?? value)} value={value}>
      <SelectTrigger className="min-w-0">
        <SelectValue />
      </SelectTrigger>
      <SelectPopup>
        {options.map((option) => (
          <SelectItem key={option} value={option}>
            {option}
          </SelectItem>
        ))}
      </SelectPopup>
    </Select>
    <FieldDescription>{hint}</FieldDescription>
  </Field>
);

type FieldsProps = { order: Order; onChange: (change: Partial<Order>) => void };

const PiecesField = ({ order: { part, site, pieces }, onChange }: FieldsProps) => {
  const stock = sites[site].stock[part];

  return (
    <Field className="min-w-0">
      <FieldLabel>Pieces</FieldLabel>
      <NumberField
        locale="en"
        max={999}
        min={1}
        onValueChange={(next) => onChange({ pieces: next })}
        required
        value={pieces}
      >
        <NumberFieldGroup>
          <NumberFieldInput className="text-start" />
        </NumberFieldGroup>
      </NumberField>
      <FieldDescription className="data-invalid:hidden">
        {stock === 0 ? 'None left here' : `${stock} left here`}
      </FieldDescription>
      <FieldError>Type a number</FieldError>
    </Field>
  );
};

const euros = (amount: number) =>
  `€${amount.toLocaleString('en', { maximumFractionDigits: 2, minimumFractionDigits: 2 })}`;

export function Alert18() {
  const [order, setOrder] = useState<Order>({ part: 'Rail kit, 1U', site: 'Dublin', pieces: 12 });
  const { supplier, price } = parts[order.part];
  const change = (next: Partial<Order>) => setOrder({ ...order, ...next });

  return (
    <Card
      className="w-full max-w-82"
      render={<Form onSubmit={(event) => event.preventDefault()} />}
    >
      <CardHeader>
        <CardTitle>New order</CardTitle>
      </CardHeader>
      <CardPanel className="flex flex-col gap-4">
        <Pick
          hint={`${supplier}, ${euros(price)} each`}
          label="Part"
          onPick={(part) => change({ part })}
          options={partNames}
          value={order.part}
        />
        <div className="grid grid-cols-2 gap-3">
          <PiecesField onChange={change} order={order} />
          <Pick
            hint="By 22 December"
            label="Send to"
            onPick={(site) => change({ site })}
            options={siteNames}
            value={order.site}
          />
        </div>
        <SameOrder order={order} />
      </CardPanel>
      <CardFooter>
        <p aria-live="polite" className="flex-1 px-3 font-semibold text-sm tabular-nums">
          {euros((order.pieces ?? 0) * price)}
        </p>
        <Button type="submit">
          {sameOrder(order) === undefined ? 'Place order' : 'Order anyway'}
        </Button>
      </CardFooter>
    </Card>
  );
}
