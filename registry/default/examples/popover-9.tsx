'use client';

import { ListFilterIcon, SearchIcon } from 'lucide-react';
import { useState } from 'react';
import { Badge } from '@/registry/default/ui/badge';
import { Button } from '@/registry/default/ui/button';
import { Checkbox } from '@/registry/default/ui/checkbox';
import { CheckboxGroup } from '@/registry/default/ui/checkbox-group';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/registry/default/ui/input-group';
import { Label } from '@/registry/default/ui/label';
import { Popover, PopoverPopup, PopoverTitle, PopoverTrigger } from '@/registry/default/ui/popover';
import { Switch } from '@/registry/default/ui/switch';

const orders = [
  { id: 'PO-48221', site: 'Leeds', late: true },
  { id: 'PO-48220', site: 'Bristol', late: false },
  { id: 'PO-48218', site: 'Leeds', late: false },
  { id: 'PO-48217', site: 'Cork', late: true },
  { id: 'PO-48216', site: 'Dublin', late: false },
  { id: 'PO-48213', site: 'Leeds', late: false },
  { id: 'PO-48212', site: 'Bristol', late: true },
  { id: 'PO-48209', site: 'Dublin', late: false },
  { id: 'PO-48207', site: 'Bristol', late: false },
  { id: 'PO-48205', site: 'Cork', late: false },
  { id: 'PO-48203', site: 'Leeds', late: false },
];

const sites = ['Leeds', 'Bristol', 'Cork', 'Dublin'].map((name) => ({
  name,
  count: orders.filter(({ site }) => site === name).length,
}));

type Filters = { picked: string[]; late: boolean };
type FiltersProps = { filters: Filters; onChange: (filters: Filters) => void };

const noFilters: Filters = { picked: [], late: false };
const countOf = ({ picked, late }: Filters) => picked.length + (late ? 1 : 0);
const find = (words: string, { picked, late }: Filters) =>
  orders.filter(
    (order) =>
      order.id.toLowerCase().includes(words.trim().toLowerCase()) &&
      (picked.length === 0 || picked.includes(order.site)) &&
      (!late || order.late)
  );

const FilterFields = ({ filters, onChange }: FiltersProps) => (
  <>
    <div className="flex items-center justify-between">
      <PopoverTitle className="text-sm leading-5">Goes to</PopoverTitle>
      <Button
        className="-me-2.5 data-disabled:opacity-64"
        disabled={countOf(filters) === 0}
        focusableWhenDisabled
        onClick={() => onChange(noFilters)}
        size="sm"
        variant="ghost"
      >
        Clear
      </Button>
    </div>
    <CheckboxGroup
      aria-label="Goes to"
      className="mt-1.5 items-stretch gap-0"
      onValueChange={(picked) => onChange({ ...filters, picked })}
      value={filters.picked}
    >
      {sites.map(({ name, count }) => (
        <Label className="h-8 gap-2.5 font-normal" key={name}>
          <Checkbox value={name} />
          {name}
          <span className="ms-auto text-muted-foreground tabular-nums">{count}</span>
        </Label>
      ))}
    </CheckboxGroup>
    <Label className="mt-1.5 flex h-11 justify-between border-t font-normal">
      Only late ones
      <Switch checked={filters.late} onCheckedChange={(late) => onChange({ ...filters, late })} />
    </Label>
  </>
);

export function Popover9() {
  const [words, setWords] = useState('');
  const [filters, setFilters] = useState<Filters>({ picked: ['Leeds', 'Cork'], late: false });
  const count = countOf(filters);
  const result = `${find(words, filters).length} of ${orders.length} orders`;

  return (
    <div className="flex w-full max-w-82 flex-col gap-2">
      <div className="flex items-end gap-2">
        <Field className="min-w-0 flex-1">
          <FieldLabel>Find an order</FieldLabel>
          <InputGroup>
            <InputGroupAddon>
              <SearchIcon aria-hidden="true" />
            </InputGroupAddon>
            <InputGroupInput
              onChange={(event) => setWords(event.target.value)}
              placeholder="e.g. PO-48213"
              value={words}
            />
          </InputGroup>
        </Field>
        <Popover>
          <PopoverTrigger
            aria-label={count > 0 ? `Filter, ${count} on` : 'Filter'}
            render={<Button variant="outline" />}
          >
            <ListFilterIcon aria-hidden="true" />
            Filter
            {count > 0 && (
              <Badge className="-me-1" variant="secondary">
                {count}
              </Badge>
            )}
          </PopoverTrigger>
          <PopoverPopup
            align="end"
            className="w-64 *:data-[slot=popover-viewport]:py-3 *:data-[slot=popover-viewport]:[--viewport-inline-padding:--spacing(3.5)]"
          >
            <FilterFields filters={filters} onChange={setFilters} />
            <p className="border-t pt-3 text-muted-foreground text-sm">{result}</p>
          </PopoverPopup>
        </Popover>
      </div>
      {/* The popover covers this line, and it also reads the result out while people filter. */}
      <p aria-live="polite" className="text-muted-foreground text-sm">
        {result}
      </p>
    </div>
  );
}
