'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { Loader } from '@/registry/default/ui/loader';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/registry/default/ui/table';

type Line = { part: string; from: string; pieces: number; price: number };
type Order = Line & { id: string };

const firstOrders: Order[] = [
  { id: 'PO-48213', part: 'Rack server, 2U', from: 'Hartmann', pieces: 1, price: 5800 },
  { id: 'PO-48209', part: 'SSD, 960 GB', from: 'Northlink', pieces: 24, price: 50 },
  { id: 'PO-48204', part: 'Patch cable, 3 m', from: 'Hartmann', pieces: 120, price: 4 },
  { id: 'PO-48196', part: 'Core switch, 48 ports', from: 'Northlink', pieces: 1, price: 2900 },
  { id: 'PO-48190', part: 'Rack, 42U', from: 'Hartmann', pieces: 2, price: 1250 },
  { id: 'PO-48187', part: 'Power cable set', from: 'Hartmann', pieces: 8, price: 12.5 },
];

const usualLines: Line[] = [
  { part: 'Rail kit, 1U', from: 'Hartmann', pieces: 16, price: 12.5 },
  { part: 'Docking station', from: 'Northlink', pieces: 12, price: 95 },
  { part: 'Fiber cable, 3 m', from: 'Hartmann', pieces: 60, price: 6 },
  { part: 'Rack server, 1U', from: 'Hartmann', pieces: 2, price: 3420 },
  { part: 'SSD, 960 GB', from: 'Northlink', pieces: 8, price: 50 },
  { part: 'Cage nuts, 100', from: 'Hartmann', pieces: 10, price: 9 },
  { part: 'Rail kit, 2U', from: 'Hartmann', pieces: 24, price: 5 },
  { part: 'Patch cable, 3 m', from: 'Hartmann', pieces: 60, price: 4 },
];

// The 40 older orders: the same eight lines, five times over, each with its own number.
const olderOrders: Order[] = [0, 1, 2, 3, 4].flatMap((turn) =>
  usualLines.map((line, index) => ({
    ...line,
    id: `PO-${48184 - (turn * usualLines.length + index) * 3}`,
  }))
);
const allOrders = [...firstOrders, ...olderOrders];
const answerTime = 4000;

const euros = (amount: number) =>
  `€${amount.toLocaleString('en', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

const OrderRow = ({ id, part, from, pieces, price }: Order) => (
  <TableRow>
    <TableCell className="text-muted-foreground @max-sm:hidden">{id}</TableCell>
    <TableCell className="font-medium @max-sm:whitespace-normal @max-sm:ps-4">{part}</TableCell>
    <TableCell className="text-muted-foreground @max-lg:hidden">{from}</TableCell>
    <TableCell className="text-right text-muted-foreground @max-lg:hidden">{pieces}</TableCell>
    <TableCell className="text-right">{euros(pieces * price)}</TableCell>
  </TableRow>
);

const Head = () => (
  <TableHeader className="sticky top-0 z-1 bg-background shadow-[inset_0_-1px_var(--border)] [&_tr]:border-0">
    <TableRow>
      <TableHead className="@max-sm:hidden">Order</TableHead>
      <TableHead className="@max-sm:ps-4">Part</TableHead>
      <TableHead className="@max-lg:hidden">From</TableHead>
      <TableHead className="text-right @max-lg:hidden">Pieces</TableHead>
      <TableHead className="text-right">Sum</TableHead>
    </TableRow>
  </TableHeader>
);

// Stands at the end of the rows, where the next ones will be.
const MoreOnTheirWay = () => (
  <TableRow>
    <TableCell className="h-21 bg-muted/48 text-center" colSpan={5}>
      <Loader label={`Loading ${olderOrders.length} more`} showLabel />
    </TableCell>
  </TableRow>
);

export function Loader17() {
  const [waiting, setWaiting] = useState(true);
  const orders = waiting ? firstOrders : allOrders;

  useEffect(() => {
    if (!waiting) return undefined;
    const answer = window.setTimeout(() => setWaiting(false), answerTime);
    return () => window.clearTimeout(answer);
  }, [waiting]);

  return (
    <Frame className="@container w-full max-w-2xl">
      <FrameHeader className="h-12 flex-row items-center gap-3 py-0 ps-4 pe-2">
        <FrameTitle>Orders</FrameTitle>
        <p aria-live="polite" className="ms-auto text-muted-foreground text-sm tabular-nums">
          {orders.length} of {allOrders.length}
        </p>
        <Button
          disabled={waiting}
          focusableWhenDisabled
          onClick={() => setWaiting(true)}
          size="sm"
          variant="outline"
        >
          Refresh
        </Button>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <Table
          aria-label="Orders"
          render={
            <section
              aria-label="List of orders"
              className="h-84 overscroll-contain outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
              // People who use a keyboard scroll the list with the arrow keys.
              // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex
              tabIndex={0}
            />
          }
        >
          <Head />
          <TableBody>
            {orders.map((order) => (
              <OrderRow key={order.id} {...order} />
            ))}
            {waiting && <MoreOnTheirWay />}
          </TableBody>
        </Table>
      </FramePanel>
    </Frame>
  );
}
