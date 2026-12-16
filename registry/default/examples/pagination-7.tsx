'use client';

import { DownloadIcon } from 'lucide-react';
import { type MouseEvent, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/registry/default/ui/pagination';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/registry/default/ui/table';

const goods = [
  { name: 'SSDs, 960 GB', supplier: 'Northlink', price: 50, pieces: [24, 60, 40] },
  { name: 'firewalls', supplier: 'Northlink', price: 1850, pieces: [4, 2, 3] },
  { name: 'fiber cables, 3 m', supplier: 'Northlink', price: 6, pieces: [65, 15, 30] },
  { name: 'core switches, 48 ports', supplier: 'Northlink', price: 2900, pieces: [3, 2, 4] },
  { name: 'rail kits, 1U', supplier: 'Hartmann', price: 12.5, pieces: [40, 80, 60] },
  { name: 'power cable sets', supplier: 'Hartmann', price: 12.5, pieces: [20, 48, 36] },
  { name: 'rack servers, 1U', supplier: 'Hartmann', price: 3420, pieces: [2, 4, 6] },
  { name: 'racks, 42U', supplier: 'Hartmann', price: 1250, pieces: [6, 2, 3] },
  { name: 'patch cables, 3 m', supplier: 'Hartmann', price: 4, pieces: [240, 120, 60] },
  { name: 'laptops, 14 inch', supplier: 'Northlink', price: 1140, pieces: [10, 4, 15] },
];

// Two orders came in on every working day, the newest two on Wednesday 9 December.
const dateOf = (row: number) => {
  const workdays = Math.floor(row / 2);
  const weekends = Math.ceil((workdays - 2) / 5);
  const day = new Date(Date.UTC(2026, 11, 9 - workdays - 2 * weekends));
  return `${day.getUTCDate()} ${day.toLocaleDateString('en', { month: 'short', timeZone: 'UTC' })}`;
};

const ordersOfRound = (round: number) =>
  goods.map(({ name, supplier, price, pieces }, step) => {
    const row = round * goods.length + step;
    const count = pieces.at(round % pieces.length) ?? 0;
    return {
      id: `PO-${48221 - row}`,
      what: `${count} ${name}`,
      supplier,
      date: dateOf(row),
      total: count * price,
    };
  });

// Stands in for your server, which sends only the orders of one page.
const orders = Array.from({ length: 11 }, (_, round) => ordersOfRound(round)).flat();

type Order = (typeof orders)[number];

const pageSize = 5;
const lastPage = Math.ceil(orders.length / pageSize);

const OrdersTable = ({ rows }: { rows: Order[] }) => (
  <Table aria-label="Orders" className="table-fixed">
    <TableHeader>
      <TableRow>
        <TableHead className="w-28 @max-md:w-auto">Order</TableHead>
        <TableHead className="@max-md:hidden">What</TableHead>
        <TableHead className="w-28 @max-[38rem]:hidden">Supplier</TableHead>
        <TableHead className="w-22 @max-lg:hidden">Date</TableHead>
        <TableHead className="w-24 text-right">Total</TableHead>
      </TableRow>
    </TableHeader>
    <TableBody>
      {rows.map(({ id, what, supplier, date, total }) => (
        <TableRow className="h-11" key={id}>
          <TableCell>
            <p className="font-medium leading-5">{id}</p>
            <p className="text-muted-foreground text-xs leading-4 @md:hidden">{what}</p>
          </TableCell>
          <TableCell className="@max-md:hidden">{what}</TableCell>
          <TableCell className="text-muted-foreground @max-[38rem]:hidden">{supplier}</TableCell>
          <TableCell className="text-muted-foreground @max-lg:hidden">{date}</TableCell>
          <TableCell className="text-right">€{total.toLocaleString('en')}</TableCell>
        </TableRow>
      ))}
    </TableBody>
  </Table>
);

type Slot = number | 'before' | 'after';

const pagesFrom = (first: number, count: number) =>
  Array.from({ length: count }, (_, step) => first + step);

// The current page keeps `reach` neighbors on each side, and the number of places never changes.
const slotsFor = (page: number, reach: number): Slot[] => {
  const atEnd = 3 + 2 * reach;
  if (page <= 3 + reach) return [...pagesFrom(1, atEnd), 'after', lastPage];
  if (page >= lastPage - 2 - reach) return [1, 'before', ...pagesFrom(lastPage - atEnd + 1, atEnd)];
  return [1, 'before', ...pagesFrom(page - reach, 2 * reach + 1), 'after', lastPage];
};

// A narrow frame has room for five places. There Previous and Next lead to the neighbors.
const widths = [
  { reach: 1, className: '@max-md:hidden' },
  { reach: 0, className: '@md:hidden' },
];

const placeClassName = 'tabular-nums @max-2xs:size-8';
const endClassName =
  'aria-disabled:pointer-events-none aria-disabled:opacity-64 sm:px-2 @max-2xs:h-8';

type PagerProps = { page: number; onTurn: (page: number) => void };

const Pager = ({ page, onTurn }: PagerProps) => {
  const linkTo = (target: number) => {
    const to = Math.min(Math.max(target, 1), lastPage);
    return {
      href: `?page=${to}`,
      onClick: (event: MouseEvent) => {
        event.preventDefault();
        onTurn(to);
      },
    };
  };

  return (
    <Pagination className="mx-0 w-auto">
      <PaginationContent className="gap-0.5">
        <PaginationItem>
          <PaginationPrevious
            {...linkTo(page - 1)}
            aria-disabled={page === 1}
            className={endClassName}
          />
        </PaginationItem>
        {widths.flatMap(({ className, reach }) =>
          slotsFor(page, reach).map((slot) => (
            <PaginationItem className={className} key={`${reach}-${slot}`}>
              {typeof slot === 'number' ? (
                <PaginationLink
                  {...linkTo(slot)}
                  aria-label={`Page ${slot}`}
                  className={placeClassName}
                  isActive={slot === page}
                >
                  {slot}
                </PaginationLink>
              ) : (
                <PaginationEllipsis className="min-w-9 sm:min-w-8 @max-2xs:min-w-8" />
              )}
            </PaginationItem>
          ))
        )}
        <PaginationItem>
          <PaginationNext
            {...linkTo(page + 1)}
            aria-disabled={page === lastPage}
            className={endClassName}
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
};

export function Pagination7() {
  const [page, setPage] = useState(3);
  const first = (page - 1) * pageSize;
  const rows = orders.slice(first, first + pageSize);

  return (
    <Frame className="@container w-full max-w-2xl">
      <FrameHeader className="h-12 flex-row items-center justify-between py-0 ps-4 pe-2">
        <FrameTitle>Orders</FrameTitle>
        <Button size="sm" variant="ghost">
          <DownloadIcon aria-hidden="true" />
          Export
        </Button>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <OrdersTable rows={rows} />
      </FramePanel>
      <FrameFooter className="flex items-center justify-between gap-x-4 gap-y-2 ps-4 pe-1 pt-2 pb-1 @max-[38rem]:flex-col @max-[38rem]:px-0 @max-[38rem]:pt-3">
        <p
          aria-live="polite"
          className="whitespace-nowrap text-muted-foreground text-sm tabular-nums"
        >
          {first + 1} to {first + rows.length} of {orders.length} orders
        </p>
        <Pager onTurn={setPage} page={page} />
      </FrameFooter>
    </Frame>
  );
}
