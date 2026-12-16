'use client';

import { ListFilterIcon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Drawer,
  DrawerClose,
  DrawerFooter,
  DrawerHeader,
  DrawerPanel,
  DrawerPopup,
  DrawerTitle,
  DrawerTrigger,
} from '@/registry/default/ui/drawer';
import { Label } from '@/registry/default/ui/label';
import { RadioGroupPrimitive, RadioPrimitive } from '@/registry/default/ui/radio-group';
import { SegmentedControl, SegmentedControlItem } from '@/registry/default/ui/segmented-control';
import { Slider } from '@/registry/default/ui/slider';
import { Switch } from '@/registry/default/ui/switch';
import { ToggleGroup, ToggleGroupItem } from '@/registry/default/ui/toggle-group';

const suppliers = ['Hartmann', 'Northlink'];

// `days` is how many days from today the truck comes.
const orders = [
  { id: 'PO-48221', supplier: 'Hartmann', days: 2, total: 480, late: false },
  { id: 'PO-48220', supplier: 'Northlink', days: 3, total: 1140, late: false },
  { id: 'PO-48218', supplier: 'Hartmann', days: 9, total: 720, late: false },
  { id: 'PO-48217', supplier: 'Northlink', days: 0, total: 640, late: true },
  { id: 'PO-48213', supplier: 'Hartmann', days: 0, total: 960, late: false },
  { id: 'PO-48212', supplier: 'Hartmann', days: 1, total: 320, late: true },
  { id: 'PO-48209', supplier: 'Northlink', days: 14, total: 90, late: false },
  { id: 'PO-48207', supplier: 'Hartmann', days: 0, total: 120, late: false },
  { id: 'PO-48205', supplier: 'Hartmann', days: 8, total: 1380, late: true },
  { id: 'PO-48203', supplier: 'Northlink', days: 1, total: 410, late: false },
];

// Today is a Tuesday, so five more days end the week.
const arrivals = {
  today: { name: 'Today', within: 0 },
  week: { name: 'This week', within: 5 },
  any: { name: 'Any day', within: Infinity },
};

const highest = 1500;

type Filters = {
  picked: string[];
  arrival: keyof typeof arrivals;
  from: number;
  to: number;
  late: boolean;
};
type FiltersProps = { filters: Filters; onChange: (filters: Filters) => void };

const noFilters: Filters = { picked: [], arrival: 'any', from: 0, to: highest, late: false };

const find = ({ picked, arrival, from, to, late }: Filters) =>
  orders.filter(
    (order) =>
      (picked.length === 0 || picked.includes(order.supplier)) &&
      order.days <= arrivals[arrival].within &&
      order.total >= from &&
      order.total <= to &&
      (!late || order.late)
  );

const euros = (amount: number) => `€${amount.toLocaleString('en')}`;
const ordersIn = (count: number) => `${count} ${count === 1 ? 'order' : 'orders'}`;

const SupplierFilter = ({ filters, onChange }: FiltersProps) => (
  <div className="flex flex-col gap-2">
    <p className="font-medium">Supplier</p>
    <ToggleGroup
      aria-label="Supplier"
      className="gap-2"
      multiple
      onValueChange={(picked) => onChange({ ...filters, picked })}
      value={filters.picked}
    >
      {suppliers.map((supplier) => (
        <ToggleGroupItem
          className="border-input px-3 data-pressed:border-primary data-pressed:bg-primary/4 dark:data-pressed:bg-primary/16"
          key={supplier}
          value={supplier}
        >
          {supplier}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  </div>
);

const ArrivalFilter = ({ filters, onChange }: FiltersProps) => (
  <div className="flex flex-col gap-2">
    <p className="font-medium">Arrives</p>
    <SegmentedControl
      aria-label="Arrives"
      className="w-full"
      render={
        <RadioGroupPrimitive
          onValueChange={(arrival) =>
            onChange({ ...filters, arrival: arrival as Filters['arrival'] })
          }
          value={filters.arrival}
        />
      }
    >
      {Object.entries(arrivals).map(([id, { name }]) => (
        <SegmentedControlItem
          className="flex-1"
          key={id}
          render={<RadioPrimitive.Root value={id} />}
        >
          {name}
        </SegmentedControlItem>
      ))}
    </SegmentedControl>
  </div>
);

const TotalFilter = ({ filters, onChange }: FiltersProps) => {
  const { from, to } = filters;

  return (
    <div className="flex flex-col gap-3">
      <p className="flex justify-between gap-4">
        <span className="font-medium">Total</span>
        <span className="text-muted-foreground tabular-nums">
          {euros(from)} – {euros(to)}
        </span>
      </p>
      <Slider
        data-base-ui-swipe-ignore=""
        getAriaLabel={(index) =>
          index === 0 ? 'Lowest total, in euros' : 'Highest total, in euros'
        }
        max={highest}
        onValueChange={(value) => {
          const [low = 0, high = highest] = [value].flat();
          onChange({ ...filters, from: low, to: high });
        }}
        step={50}
        value={[from, to]}
      />
    </div>
  );
};

export function Drawer23() {
  const [filters, setFilters] = useState<Filters>({
    picked: ['Hartmann'],
    arrival: 'week',
    from: 300,
    to: 1000,
    late: false,
  });
  const found = find(filters).length;

  return (
    <div className="flex flex-col items-center gap-3">
      <Drawer>
        <DrawerTrigger render={<Button variant="outline" />}>
          <ListFilterIcon aria-hidden="true" />
          Filter orders…
        </DrawerTrigger>
        <DrawerPopup className="sm:mx-auto sm:max-w-90" showBar showCloseButton variant="inset">
          <DrawerHeader>
            <DrawerTitle>Filter orders</DrawerTitle>
          </DrawerHeader>
          <DrawerPanel className="flex flex-col gap-5 text-sm">
            <SupplierFilter filters={filters} onChange={setFilters} />
            <ArrivalFilter filters={filters} onChange={setFilters} />
            <TotalFilter filters={filters} onChange={setFilters} />
            <Label className="flex justify-between py-1 text-sm">
              Only late ones
              <Switch
                checked={filters.late}
                onCheckedChange={(late) => setFilters({ ...filters, late })}
              />
            </Label>
          </DrawerPanel>
          <DrawerFooter className="flex-row" variant="bare">
            <Button onClick={() => setFilters(noFilters)} size="lg" variant="outline">
              Clear all
            </Button>
            <DrawerClose className="flex-1" disabled={found === 0} render={<Button size="lg" />}>
              {found === 0 ? 'No orders' : `Show ${ordersIn(found)}`}
            </DrawerClose>
          </DrawerFooter>
        </DrawerPopup>
      </Drawer>
      <p aria-live="polite" className="text-muted-foreground text-sm">
        {found} of {ordersIn(orders.length)}
      </p>
    </div>
  );
}
