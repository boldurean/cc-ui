'use client';

import { ListFilterIcon } from 'lucide-react';
import { useState } from 'react';
import { Badge } from '@/registry/default/ui/badge';
import { Button } from '@/registry/default/ui/button';
import { Calendar } from '@/registry/default/ui/calendar';
import { Checkbox } from '@/registry/default/ui/checkbox';
import { CheckboxGroup } from '@/registry/default/ui/checkbox-group';
import { Fieldset, FieldsetLegend } from '@/registry/default/ui/fieldset';
import { Label } from '@/registry/default/ui/label';
import { Popover, PopoverPopup, PopoverTrigger } from '@/registry/default/ui/popover';
import {
  Sheet,
  SheetClose,
  SheetFooter,
  SheetHeader,
  SheetPanel,
  SheetPopup,
  SheetTitle,
  SheetTrigger,
} from '@/registry/default/ui/sheet';
import { Slider } from '@/registry/default/ui/slider';
import { Toggle } from '@/registry/default/ui/toggle';
import { ToggleGroupPrimitive } from '@/registry/default/ui/toggle-group';

const sites = ['Dublin', 'Cork', 'Galway', 'Limerick'];
const states = ['Waiting', 'On its way', 'Late', 'Received'];
const suppliers = ['Hartmann', 'Northlink'];
const highest = 8000;

const december = (day: number) => new Date(2026, 11, day);
const today = december(15);

type Order = { site: string; state: string; supplier: string; total: number; day: Date };

// Orders per site, in the order of the sites. A day after 31 falls into January.
const batches = [
  {
    state: 'On its way',
    perSite: [15, 9, 6, 4],
    totals: [1140, 5200, 640],
    days: [16, 18, 22, 29],
  },
  { state: 'On its way', perSite: [3, 2, 1, 1], totals: [240, 7400], days: [17, 36] },
  { state: 'Waiting', perSite: [4, 3, 2, 1], totals: [480, 2600, 1235], days: [30, 37] },
  { state: 'Late', perSite: [2, 1, 1, 0], totals: [360, 1800], days: [11, 14] },
  { state: 'Received', perSite: [21, 12, 8, 5], totals: [95, 840, 6400, 2280], days: [2, 8, 14] },
];

const orders: Order[] = batches.flatMap(({ state, perSite, totals, days }) =>
  perSite.flatMap((count, site) =>
    Array.from({ length: count }, (_, place) => ({
      site: sites.at(site) ?? '',
      state,
      supplier: place % 10 < 6 ? 'Hartmann' : 'Northlink',
      total: totals.at(place % totals.length) ?? 0,
      day: december(days.at(place % days.length) ?? 1),
    }))
  )
);

type Filters = {
  site: string[];
  state: string[];
  supplier: string[];
  total: readonly number[];
  day: { from?: Date; to?: Date };
};
type FieldsProps = { filters: Filters; onChange: (changes: Partial<Filters>) => void };

const noFilters: Filters = { site: [], state: [], supplier: [], total: [0, highest], day: {} };

// Nothing picked in a section means that the section does not matter.
const isPicked = (picked: string[], value: string) => picked.length === 0 || picked.includes(value);

const tests: Record<keyof Filters, (filters: Filters, order: Order) => boolean> = {
  site: ({ site }, order) => isPicked(site, order.site),
  state: ({ state }, order) => isPicked(state, order.state),
  supplier: ({ supplier }, order) => isPicked(supplier, order.supplier),
  total: ({ total }, order) =>
    order.total >= Math.min(...total) && order.total <= Math.max(...total),
  day: ({ day: { from, to } }, order) =>
    (from === undefined || order.day >= from) && (to === undefined || order.day <= to),
};

const find = (filters: Filters, without?: keyof Filters) =>
  orders.filter((order) =>
    Object.entries(tests).every(([field, test]) => field === without || test(filters, order))
  );

const countOn = ({ site, state, supplier, total, day }: Filters) =>
  [
    site.length > 0,
    state.length > 0,
    supplier.length > 0,
    Math.min(...total) > 0 || Math.max(...total) < highest,
    day.from !== undefined || day.to !== undefined,
  ].filter(Boolean).length;

const euros = (amount: number) => `€${amount.toLocaleString('en')}`;
const orderCount = (count: number) => `${count} ${count === 1 ? 'order' : 'orders'}`;

const dayAndMonth = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long' });

const legendLook = 'font-semibold text-sm leading-4';

type CheckListProps = FieldsProps & { title: string; field: 'site' | 'supplier'; names: string[] };

// A row says how many orders it would add, so its own section is left out of the count.
const CheckList = ({ title, field, names, filters, onChange }: CheckListProps) => {
  const others = find(filters, field);

  return (
    <Fieldset>
      <FieldsetLegend className={legendLook}>{title}</FieldsetLegend>
      <CheckboxGroup
        className="mt-1.5 items-stretch gap-0"
        onValueChange={(picked) => onChange({ [field]: picked })}
        value={filters[field]}
      >
        {names.map((name) => (
          <Label className="h-8 gap-2.5 font-normal" key={name}>
            <Checkbox value={name} />
            {name}
            <span className="ms-auto text-muted-foreground tabular-nums">
              {others.filter((order) => order[field] === name).length}
            </span>
          </Label>
        ))}
      </CheckboxGroup>
    </Fieldset>
  );
};

const StateFilter = ({ filters, onChange }: FieldsProps) => (
  <Fieldset>
    <FieldsetLegend className={legendLook}>State</FieldsetLegend>
    <ToggleGroupPrimitive
      className="mt-3 flex flex-wrap gap-1.5"
      multiple
      onValueChange={(state) => onChange({ state })}
      value={filters.state}
    >
      {states.map((state) => (
        <Toggle
          className="px-2.5 data-pressed:border-primary data-pressed:bg-primary/8 dark:data-pressed:bg-primary/24"
          key={state}
          size="sm"
          value={state}
          variant="outline"
        >
          {state}
        </Toggle>
      ))}
    </ToggleGroupPrimitive>
  </Fieldset>
);

const TotalFilter = ({ filters: { total }, onChange }: FieldsProps) => (
  <Fieldset className="min-w-0">
    <div className="flex items-center justify-between gap-4 text-sm leading-4">
      <FieldsetLegend className={legendLook}>Total</FieldsetLegend>
      <p className="text-muted-foreground tabular-nums">{total.map(euros).join(' – ')}</p>
    </div>
    <Slider
      className="mt-3.5"
      format={{ style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }}
      getAriaLabel={(index) => (index === 0 ? 'Lowest total' : 'Highest total')}
      locale="en"
      max={highest}
      onValueChange={(next) => onChange({ total: [next].flat() })}
      step={100}
      value={total}
    />
  </Fieldset>
);

type DayButtonProps = {
  name: string;
  value?: Date;
  disabled?: { before: Date } | { after: Date };
  onChange: (day?: Date) => void;
};

const DayButton = ({ name, value, disabled, onChange }: DayButtonProps) => {
  const [open, setOpen] = useState(false);
  const text = value === undefined ? 'Any day' : dayAndMonth.format(value);
  const pick = (day?: Date) => {
    onChange(day);
    setOpen(false);
  };

  return (
    <Popover onOpenChange={setOpen} open={open}>
      <PopoverTrigger
        aria-label={`${name}, ${text}`}
        render={
          <Button
            className="min-w-0 flex-1 justify-start font-normal max-[22.5rem]:px-1.5 max-[22.5rem]:text-sm"
            variant="outline"
          />
        }
      >
        {text}
      </PopoverTrigger>
      <PopoverPopup align="start">
        <Calendar
          defaultMonth={value ?? today}
          disabled={disabled}
          mode="single"
          onSelect={pick}
          selected={value}
          today={today}
          weekStartsOn={1}
        />
      </PopoverPopup>
    </Popover>
  );
};

const DayFilter = ({ filters: { day }, onChange }: FieldsProps) => (
  <Fieldset className="min-w-0">
    <FieldsetLegend className={legendLook}>Arrives</FieldsetLegend>
    <div className="mt-3 flex items-center gap-2">
      <DayButton
        disabled={day.to && { after: day.to }}
        name="From"
        onChange={(from) => onChange({ day: { ...day, from } })}
        value={day.from}
      />
      <span aria-hidden="true" className="text-muted-foreground text-sm">
        –
      </span>
      <DayButton
        disabled={day.from && { before: day.from }}
        name="To"
        onChange={(to) => onChange({ day: { ...day, to } })}
        value={day.to}
      />
    </div>
  </Fieldset>
);

export function Sheet7() {
  const [applied, setApplied] = useState<Filters>(() => ({
    ...noFilters,
    site: ['Dublin', 'Cork'],
    state: ['On its way'],
    total: [500, 6000],
    day: { from: december(14), to: december(31) },
  }));
  const [draft, setDraft] = useState(applied);
  const found = find(draft).length;
  const fields = {
    filters: draft,
    onChange: (changes: Partial<Filters>) => setDraft({ ...draft, ...changes }),
  };

  return (
    <div className="flex flex-col items-center gap-3">
      <Sheet onOpenChange={(open) => open && setDraft(applied)}>
        <SheetTrigger
          render={<Button icon={<ListFilterIcon aria-hidden="true" />} variant="outline" />}
        >
          Filter orders
          <Badge className="-me-1" variant="secondary">
            {countOn(applied)}
            <span className="sr-only"> on</span>
          </Badge>
        </SheetTrigger>
        <SheetPopup>
          <SheetHeader>
            <SheetTitle>Filter orders</SheetTitle>
          </SheetHeader>
          <SheetPanel className="flex flex-col gap-6">
            <CheckList {...fields} field="site" names={sites} title="Site" />
            <StateFilter {...fields} />
            <TotalFilter {...fields} />
            <DayFilter {...fields} />
            <CheckList {...fields} field="supplier" names={suppliers} title="Supplier" />
          </SheetPanel>
          <SheetFooter>
            <Button onClick={() => setDraft(noFilters)} variant="outline">
              Clear all
            </Button>
            <SheetClose
              disabled={found === 0}
              onClick={() => setApplied(draft)}
              render={<Button className="sm:flex-1" />}
            >
              <span aria-live="polite">
                {found === 0 ? 'No orders match' : `Show ${orderCount(found)}`}
              </span>
            </SheetClose>
          </SheetFooter>
        </SheetPopup>
      </Sheet>
      <p aria-live="polite" className="text-muted-foreground text-sm">
        {find(applied).length} of {orderCount(orders.length)}
      </p>
    </div>
  );
}
