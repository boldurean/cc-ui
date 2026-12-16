'use client';

import { ChevronDownIcon } from 'lucide-react';
import { useState } from 'react';
import { Badge } from '@/registry/default/ui/badge';
import { Button } from '@/registry/default/ui/button';
import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';
import {
  Menu,
  MenuCheckboxItem,
  MenuGroup,
  MenuGroupLabel,
  MenuPopup,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuTrigger,
} from '@/registry/default/ui/menu';

type Order = { id: string; what: string; supplier: string; value: number; late?: boolean };

const orders: Order[] = [
  { id: 'PO-48214', what: 'Core switch, 48 ports', supplier: 'Northlink', value: 2900 },
  { id: 'PO-48213', what: 'Rack server, 2U', supplier: 'Hartmann', value: 5800 },
  { id: 'PO-48209', what: 'Rack, 42U', supplier: 'Hartmann', value: 1250 },
  { id: 'PO-48205', what: 'Firewall', supplier: 'Northlink', value: 1850 },
  { id: 'PO-48198', what: 'Rack server, 1U', supplier: 'Hartmann', value: 3420, late: true },
  { id: 'PO-48190', what: 'Docking station', supplier: 'Northlink', value: 95 },
];

const lateOrders = orders.filter(({ late }) => late);

// The numbers of the orders count up, so the highest number is the newest order.
const sorts = {
  newest: { name: 'Newest', compare: (a: Order, b: Order) => b.id.localeCompare(a.id) },
  oldest: { name: 'Oldest', compare: (a: Order, b: Order) => a.id.localeCompare(b.id) },
  highest: { name: 'Highest value', compare: (a: Order, b: Order) => b.value - a.value },
  lowest: { name: 'Lowest value', compare: (a: Order, b: Order) => a.value - b.value },
  supplier: {
    name: 'Supplier A to Z',
    compare: (a: Order, b: Order) => a.supplier.localeCompare(b.supplier),
  },
};

type Sort = keyof typeof sorts;
type SortMenuProps = {
  sort: Sort;
  lateOnly: boolean;
  onSort: (sort: Sort) => void;
  onLateOnly: (lateOnly: boolean) => void;
};

const SortMenu = ({ sort, lateOnly, onSort, onLateOnly }: SortMenuProps) => (
  <Menu>
    <MenuTrigger render={<Button size="sm" variant="outline" />}>
      <span>
        <span className="@max-2xs:sr-only">Sort: </span>
        {sorts[sort].name}
      </span>
      <ChevronDownIcon aria-hidden="true" />
    </MenuTrigger>
    <MenuPopup align="end" className="w-51">
      <MenuGroup>
        <MenuGroupLabel>Sort by</MenuGroupLabel>
        <MenuRadioGroup onValueChange={onSort} value={sort}>
          {Object.entries(sorts).map(([id, { name }]) => (
            <MenuRadioItem key={id} value={id}>
              {name}
            </MenuRadioItem>
          ))}
        </MenuRadioGroup>
      </MenuGroup>
      <MenuSeparator />
      <MenuCheckboxItem checked={lateOnly} className="pe-2" onCheckedChange={onLateOnly}>
        <span className="flex items-center justify-between gap-4">
          Late orders only
          <Badge variant="error">{lateOrders.length}</Badge>
        </span>
      </MenuCheckboxItem>
    </MenuPopup>
  </Menu>
);

const OrderRow = ({ id, what, supplier, value, late = false }: Order) => (
  <li className="flex h-13.5 items-center justify-between gap-3 border-t px-4 first:border-t-0">
    <div>
      <p className="flex items-center gap-1.5 font-medium text-sm leading-5">
        {id}
        {late && <Badge variant="error">Late</Badge>}
      </p>
      <p className="text-muted-foreground text-xs leading-4">{what}</p>
    </div>
    <div className="text-right">
      <p className="text-sm tabular-nums leading-5">€{value.toLocaleString('en')}</p>
      <p className="text-muted-foreground text-xs leading-4">{supplier}</p>
    </div>
  </li>
);

export function Menu21() {
  const [sort, setSort] = useState<Sort>('newest');
  const [lateOnly, setLateOnly] = useState(false);
  const shown = (lateOnly ? lateOrders : orders).toSorted(sorts[sort].compare);

  return (
    <Frame className="@container w-full max-w-md">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-2 py-0 ps-4 pe-2">
        <FrameTitle>Orders</FrameTitle>
        <SortMenu lateOnly={lateOnly} onLateOnly={setLateOnly} onSort={setSort} sort={sort} />
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        {/* The height of all six rows, so the open menu stays where it is when few orders are left. */}
        <ul aria-label="Orders" className="min-h-81">
          {shown.map((order) => (
            <OrderRow key={order.id} {...order} />
          ))}
        </ul>
      </FramePanel>
      <FrameFooter className="px-4 py-3">
        <p aria-live="polite" className="text-muted-foreground text-sm tabular-nums">
          {lateOnly ? `${shown.length} late of ${orders.length} orders` : `${orders.length} orders`}
        </p>
      </FrameFooter>
    </Frame>
  );
}
