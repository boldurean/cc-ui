'use client';

import { type FormEvent, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Checkbox } from '@/registry/default/ui/checkbox';
import { CheckboxGroup } from '@/registry/default/ui/checkbox-group';
import { Field, FieldItem, FieldLabel } from '@/registry/default/ui/field';
import { Fieldset, FieldsetLegend } from '@/registry/default/ui/fieldset';
import { Form } from '@/registry/default/ui/form';
import { FramePanel } from '@/registry/default/ui/frame';
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from '@/registry/default/ui/input-group';
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';

const states = [
  { id: 'waiting', name: 'Waits for you', orders: 3 },
  { id: 'moving', name: 'On its way', orders: 8 },
  { id: 'received', name: 'Received', orders: 21 },
];

const suppliers = ['All suppliers', 'Hartmann', 'Northlink'] as const;

type Supplier = (typeof suppliers)[number];
type Order = { state: string; supplier: Supplier; total: number };
type Filters = { states: string[]; supplier: Supplier; from: string; to: string };

const totals = [1140, 360, 480, 200, 2280, 95, 840, 1235];

// The list behind the filters: 32 orders, every third one from Hartmann.
const orders: Order[] = states.flatMap(({ id, orders: count }) =>
  Array.from({ length: count }, (_, place) => ({
    state: id,
    supplier: place % 3 === 0 ? 'Hartmann' : 'Northlink',
    total: totals.at(place % totals.length) ?? 0,
  }))
);

const noFilters: Filters = { states: [], supplier: 'All suppliers', from: '', to: '' };

const hasSupplier = ({ supplier }: Filters, order: Order) =>
  supplier === 'All suppliers' || order.supplier === supplier;

const hasTotal = ({ from, to }: Filters, order: Order) =>
  order.total >= Number(from) && (to === '' || order.total <= Number(to));

// No state ticked means that the state does not matter.
const hasState = ({ states: ticked }: Filters, order: Order) =>
  ticked.length === 0 || ticked.includes(order.state);

const orderCount = (count: number) => `${count} ${count === 1 ? 'order' : 'orders'}`;

type FilterProps = { filters: Filters; onChange: (filters: Filters) => void };

const StateFilter = ({ filters, onChange }: FilterProps) => {
  const others = orders.filter((order) => hasSupplier(filters, order) && hasTotal(filters, order));

  return (
    <Field name="states" render={(props) => <Fieldset {...props} />}>
      <FieldsetLegend className="font-medium text-sm leading-4">State</FieldsetLegend>
      <CheckboxGroup
        className="w-full pt-1"
        onValueChange={(next) => onChange({ ...filters, states: next })}
        value={filters.states}
      >
        {states.map(({ id, name }) => (
          <FieldItem className="w-full" key={id}>
            <FieldLabel className="flex-1 font-normal">
              <Checkbox value={id} />
              {name}
              <span className="ms-auto text-muted-foreground tabular-nums">
                {others.filter((order) => order.state === id).length}
              </span>
            </FieldLabel>
          </FieldItem>
        ))}
      </CheckboxGroup>
    </Field>
  );
};

const SupplierFilter = ({ filters, onChange }: FilterProps) => (
  <Field name="supplier">
    <FieldLabel>Supplier</FieldLabel>
    <Select
      onValueChange={(next) => onChange({ ...filters, supplier: next ?? filters.supplier })}
      value={filters.supplier}
    >
      <SelectTrigger>
        <SelectValue />
      </SelectTrigger>
      <SelectPopup>
        {suppliers.map((supplier) => (
          <SelectItem key={supplier} value={supplier}>
            {supplier}
          </SelectItem>
        ))}
      </SelectPopup>
    </Select>
  </Field>
);

type EurosProps = { label: string; hint: string; value: string; onChange: (value: string) => void };

const Euros = ({ label, hint, value, onChange }: EurosProps) => (
  <InputGroup>
    <InputGroupAddon>
      <InputGroupText>€</InputGroupText>
    </InputGroupAddon>
    <InputGroupInput
      aria-label={label}
      inputMode="numeric"
      onChange={(event) => onChange(event.target.value.replaceAll(/\D/g, ''))}
      placeholder={`e.g. ${hint}`}
      value={value}
    />
  </InputGroup>
);

const TotalFilter = ({ filters, onChange }: FilterProps) => (
  <Fieldset className="flex min-w-0 flex-col gap-2">
    <FieldsetLegend className="font-medium text-sm leading-4">Total from – to</FieldsetLegend>
    <div className="flex items-center gap-2">
      <Euros
        hint="200"
        label="Total from"
        onChange={(from) => onChange({ ...filters, from })}
        value={filters.from}
      />
      <span aria-hidden="true" className="text-muted-foreground">
        –
      </span>
      <Euros
        hint="900"
        label="Total to"
        onChange={(to) => onChange({ ...filters, to })}
        value={filters.to}
      />
    </div>
  </Fieldset>
);

export function Form10() {
  const [filters, setFilters] = useState<Filters>({ ...noFilters, states: ['waiting', 'moving'] });
  const found = orders.filter(
    (order) => hasState(filters, order) && hasSupplier(filters, order) && hasTotal(filters, order)
  );

  return (
    <Form
      className="w-full max-w-82"
      onSubmit={(event: FormEvent<HTMLFormElement>) => event.preventDefault()}
    >
      <FramePanel className="p-0">
        <div className="flex flex-col gap-5 p-4">
          <StateFilter filters={filters} onChange={setFilters} />
          <SupplierFilter filters={filters} onChange={setFilters} />
          <TotalFilter filters={filters} onChange={setFilters} />
        </div>
        <div className="flex items-center justify-between gap-2 border-t p-2">
          <Button onClick={() => setFilters(noFilters)} type="button" variant="ghost">
            Clear all
          </Button>
          <output className="sr-only">{orderCount(found.length)} found</output>
          <Button type="submit">Show {orderCount(found.length)}</Button>
        </div>
      </FramePanel>
    </Form>
  );
}
