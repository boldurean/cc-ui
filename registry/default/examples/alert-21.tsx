'use client';

import { InfoIcon } from 'lucide-react';
import { useRef, useState } from 'react';
import { Alert, AlertAction, AlertDescription, AlertTitle } from '@/registry/default/ui/alert';
import { Button } from '@/registry/default/ui/button';
import { Collapsible, CollapsiblePanel } from '@/registry/default/ui/collapsible';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/registry/default/ui/table';

const orders = [
  { id: 'PO-48213', supplier: 'Hartmann', day: '15 Dec', site: 'Dublin' },
  { id: 'PO-48210', supplier: 'Northlink', day: '17 Dec', site: 'Bristol' },
  { id: 'PO-48207', supplier: 'Hartmann', day: '18 Dec', site: 'Dublin' },
  { id: 'PO-48216', supplier: 'Northlink', day: '21 Dec', site: 'Leeds' },
  { id: 'PO-48221', supplier: 'Hartmann', day: '22 Dec', site: 'Cork' },
];

const NewColumnNote = ({ onClose }: { onClose: () => void }) => (
  <Alert aria-live="polite" variant="info">
    <InfoIcon aria-hidden="true" />
    <AlertTitle>Orders now show the site</AlertTitle>
    <AlertDescription>It is the new column at the end</AlertDescription>
    <AlertAction>
      <Button onClick={onClose} size="xs" variant="outline">
        Dismiss
      </Button>
    </AlertAction>
  </Alert>
);

const OrdersTable = ({ siteIsNew }: { siteIsNew: boolean }) => {
  const ground = siteIsNew ? 'bg-info/5' : '';
  const ink = siteIsNew ? 'text-info-foreground' : '';

  return (
    <Table aria-label="Orders on their way">
      <TableHeader>
        <TableRow>
          <TableHead className="h-8.5 ps-4 text-xs">Order</TableHead>
          <TableHead className="h-8.5 text-xs @max-xs:hidden">Supplier</TableHead>
          <TableHead className="h-8.5 text-xs">Arrives</TableHead>
          <TableHead
            className={`h-8.5 w-24 ps-4 pe-4 text-xs transition-colors @max-sm:w-auto ${ground} ${ink}`}
          >
            Site
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {orders.map(({ id, supplier, day, site }) => (
          <TableRow className="h-11" key={id}>
            <TableCell className="py-0 ps-4 font-medium">{id}</TableCell>
            <TableCell className="py-0 @max-xs:hidden">{supplier}</TableCell>
            <TableCell className="py-0 text-muted-foreground">{day}</TableCell>
            <TableCell className={`py-0 ps-4 pe-4 transition-colors ${ground}`}>{site}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};

export function Alert21() {
  const [open, setOpen] = useState(true);
  const page = useRef<HTMLDivElement>(null);

  const close = () => {
    setOpen(false);
    page.current?.focus();
  };

  return (
    <div
      className="@container w-full max-w-md overflow-hidden rounded-2xl border bg-background outline-none"
      ref={page}
      tabIndex={-1}
    >
      <div className="flex h-14 items-center justify-between gap-4 px-4">
        <p className="font-semibold">Orders</p>
        <p className="text-muted-foreground text-sm">{orders.length} on their way</p>
      </div>
      <Collapsible open={open}>
        <CollapsiblePanel>
          <div className="px-4 pb-3">
            <NewColumnNote onClose={close} />
          </div>
        </CollapsiblePanel>
      </Collapsible>
      <OrdersTable siteIsNew={open} />
    </div>
  );
}
