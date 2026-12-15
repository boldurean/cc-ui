'use client';

import { ListFilterIcon, XIcon } from 'lucide-react';
import { type Ref, useRef, useState } from 'react';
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
  MenuGroup,
  MenuGroupLabel,
  MenuPopup,
  MenuRadioGroup,
  MenuRadioItem,
  MenuTrigger,
} from '@/registry/default/ui/menu';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/registry/default/ui/table';

const orders = [
  ['PO-48213', 'Hartmann', '240 patch cables, 3 m', 'Leeds', 'Today', 960],
  ['PO-48212', 'Northlink', '4 SSDs, 960 GB', 'Dublin', '16 December', 200],
  ['PO-48211', 'Northlink', '6 docking stations', 'Cork', '16 December', 570],
  ['PO-48207', 'Hartmann', '80 rail kits, 1U', 'Bristol', '17 December', 1000],
  ['PO-48205', 'Northlink', '8 power cable sets', 'Dublin', '17 December', 72],
  ['PO-48203', 'Northlink', '60 backup licenses', 'Leeds', '17 December', 192],
  ['PO-48201', 'Northlink', '120 patch cables, 1 m', 'Bristol', '18 December', 240],
  ['PO-48198', 'Hartmann', '65 fiber cables, 3 m', 'Cork', '18 December', 390],
  ['PO-48195', 'Northlink', '12 docking stations', 'Cork', '21 December', 1140],
  ['PO-48192', 'Northlink', '24 SSDs, 960 GB', 'Dublin', '22 December', 1200],
  ['PO-48190', 'Hartmann', '48 rail kits, 2U', 'Dublin', '22 December', 240],
] as const;

const openOrders = orders.map(([id, supplier, what, to, arrives, total]) => ({
  id,
  supplier,
  what,
  to,
  arrives,
  total,
}));

const suppliers = ['Hartmann', 'Northlink'] as const;

type Order = (typeof openOrders)[number];

const euro = (amount: number) => `€${amount.toLocaleString('en')}`;

const OrderRow = ({ order: { id, what, to, arrives, total } }: { order: Order }) => (
  <TableRow>
    <TableCell>
      <p className="font-medium leading-5">{id}</p>
      <p className="text-muted-foreground text-xs leading-4">{what}</p>
    </TableCell>
    <TableCell className="@max-md:hidden text-muted-foreground">{to}</TableCell>
    <TableCell className="@max-sm:hidden text-muted-foreground">{arrives}</TableCell>
    <TableCell className="text-right">
      <p className="font-medium leading-5">{euro(total)}</p>
      <p className="@sm:hidden text-muted-foreground text-xs leading-4">{arrives}</p>
    </TableCell>
  </TableRow>
);

// The list keeps the height of four rows and scrolls, so the frame stays still when the filter goes.
const OrderTable = ({ shown }: { shown: Order[] }) => (
  <Table aria-label="Open orders" render={<div className="h-67.5 overflow-y-auto" />}>
    <TableHeader className="sticky top-0 z-1 bg-background shadow-[0_1px_var(--border)] [&_tr]:border-b-0">
      <TableRow>
        <TableHead>Order</TableHead>
        <TableHead className="@max-md:hidden">Goes to</TableHead>
        <TableHead className="@max-sm:hidden">Arrives</TableHead>
        <TableHead className="text-right">Total</TableHead>
      </TableRow>
    </TableHeader>
    <TableBody>
      {shown.map((order) => (
        <OrderRow key={order.id} order={order} />
      ))}
    </TableBody>
  </Table>
);

type SupplierMenuProps = {
  ref: Ref<HTMLButtonElement>;
  value: string;
  onValueChange: (supplier: string) => void;
};

const SupplierMenu = ({ ref, value, onValueChange }: SupplierMenuProps) => (
  <Menu>
    <MenuTrigger ref={ref} render={<Button aria-label="Filter" size="sm" variant="outline" />}>
      <ListFilterIcon aria-hidden="true" />
      <span className="@max-sm:hidden">Filter</span>
    </MenuTrigger>
    <MenuPopup align="end">
      <MenuGroup>
        <MenuGroupLabel>Supplier</MenuGroupLabel>
        <MenuRadioGroup onValueChange={onValueChange} value={value}>
          <MenuRadioItem closeOnClick value="all">
            All suppliers
          </MenuRadioItem>
          {suppliers.map((name) => (
            <MenuRadioItem closeOnClick key={name} value={name}>
              {name}
            </MenuRadioItem>
          ))}
        </MenuRadioGroup>
      </MenuGroup>
    </MenuPopup>
  </Menu>
);

export function Frame6() {
  const [supplier, setSupplier] = useState('Hartmann');
  const filterButton = useRef<HTMLButtonElement>(null);
  const filtered = supplier !== 'all';
  const shown = openOrders.filter((order) => !filtered || order.supplier === supplier);
  const clear = () => {
    setSupplier('all');
    filterButton.current?.focus();
  };

  return (
    <Frame className="@container w-full max-w-2xl">
      <FrameHeader className="h-12 flex-row items-center gap-2 ps-4 pe-2 py-0">
        <FrameTitle className="me-auto">Open orders</FrameTitle>
        {filtered && (
          <Button
            aria-label={`Supplier: ${supplier}, remove this filter`}
            className="bg-primary/8 text-primary hover:bg-primary/12"
            onClick={clear}
            size="sm"
            variant="ghost"
          >
            <span>
              <span className="@max-sm:hidden">Supplier: </span>
              {supplier}
            </span>
            <XIcon aria-hidden="true" />
          </Button>
        )}
        <SupplierMenu onValueChange={setSupplier} ref={filterButton} value={supplier} />
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <OrderTable shown={shown} />
      </FramePanel>
      <FrameFooter className="flex items-center justify-between gap-4 px-4 py-3 text-sm">
        <p aria-live="polite" className="text-muted-foreground">
          {filtered ? `${shown.length} of ${openOrders.length}` : openOrders.length} open orders
        </p>
        <p className="font-semibold tabular-nums">
          {euro(shown.reduce((sum, { total }) => sum + total, 0))}
        </p>
      </FrameFooter>
    </Frame>
  );
}
