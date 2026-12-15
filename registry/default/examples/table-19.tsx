'use client';

import { ArrowDownIcon, ArrowUpIcon, ChevronLeftIcon, ChevronRightIcon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Frame, FrameFooter } from '@/registry/default/ui/frame';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/registry/default/ui/table';

const parts = [
  { id: 'PC-204', name: 'Patch cable, 3 m', stock: 340, price: 4 },
  { id: 'FC-210', name: 'Fiber cable, 3 m', stock: 96, price: 6 },
  { id: 'RK-300', name: 'Rail kit, 1U', stock: 0, price: 12.5 },
  { id: 'RK-220', name: 'Rail kit, 2U', stock: 12, price: 5 },
  { id: 'SD-018', name: 'SSD, 960 GB', stock: 18, price: 50 },
  { id: 'CN-018', name: 'Cage nuts, 100', stock: 24, price: 9 },
  { id: 'PW-112', name: 'Power cable set', stock: 40, price: 12.5 },
  { id: 'DK-040', name: 'Docking station', stock: 120, price: 95 },
  { id: 'LT-140', name: 'Laptop, 14 inch', stock: 8, price: 1140 },
  { id: 'FW-100', name: 'Firewall', stock: 3, price: 1850 },
];

type Part = (typeof parts)[number];
type Column = keyof Part;
type Order = { column: Column; down: boolean };

const columns: { id: Column; name: string; number: boolean }[] = [
  { id: 'id', name: 'Number', number: false },
  { id: 'name', name: 'Part', number: false },
  { id: 'stock', name: 'In stock', number: true },
  { id: 'price', name: 'Price', number: true },
];

const pageSize = 4;
const pages = Math.ceil(parts.length / pageSize);
const euros = (amount: number) =>
  `€${amount.toLocaleString('en', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

const compare = (a: string | number, b: string | number) =>
  typeof a === 'number' && typeof b === 'number' ? a - b : String(a).localeCompare(String(b), 'en');

const sortParts = ({ column, down }: Order) =>
  parts.toSorted((a, b) => compare(a[column], b[column]) * (down ? -1 : 1));

const arrow = (down: boolean) =>
  down ? <ArrowDownIcon aria-hidden="true" /> : <ArrowUpIcon aria-hidden="true" />;

type HeadProps = { column: (typeof columns)[number]; order: Order; onSort: () => void };

const SortHead = ({ column, order, onSort }: HeadProps) => {
  const active = order.column === column.id;
  const direction = order.down ? 'descending' : 'ascending';

  return (
    <TableHead
      aria-sort={active ? direction : undefined}
      className={column.number ? 'text-right' : undefined}
    >
      <Button
        className={`-mx-2.5 ${active ? 'text-foreground' : 'text-muted-foreground'}`}
        onClick={onSort}
        size="sm"
        variant="ghost"
      >
        {column.name}
        {active && arrow(order.down)}
      </Button>
    </TableHead>
  );
};

export function Table19() {
  const [order, setOrder] = useState<Order>({ column: 'stock', down: false });
  const [page, setPage] = useState(0);
  const first = page * pageSize;
  const shown = sortParts(order).slice(first, first + pageSize);

  const sortBy = (column: Column) => {
    setOrder({ column, down: order.column === column && !order.down });
    setPage(0);
  };

  return (
    <Frame className="w-full max-w-2xl">
      <Table aria-label="Parts" variant="card">
        <TableHeader>
          <TableRow>
            {columns.map((column) => (
              <SortHead
                column={column}
                key={column.id}
                onSort={() => sortBy(column.id)}
                order={order}
              />
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {shown.map(({ id, name, stock, price }) => (
            <TableRow key={id}>
              <TableCell className="font-medium">{id}</TableCell>
              <TableCell className="text-muted-foreground">{name}</TableCell>
              <TableCell className="text-right">{stock}</TableCell>
              <TableCell className="text-right text-muted-foreground">{euros(price)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <FrameFooter className="flex items-center gap-1 ps-4 pe-1 pt-2 pb-1">
        <p aria-live="polite" className="flex-1 text-muted-foreground text-sm tabular-nums">
          {first + 1} to {first + shown.length} of {parts.length}
        </p>
        <Button
          aria-label="Previous page"
          disabled={page === 0}
          onClick={() => setPage(page - 1)}
          size="icon"
          variant="outline"
        >
          <ChevronLeftIcon aria-hidden="true" />
        </Button>
        <Button
          aria-label="Next page"
          disabled={page === pages - 1}
          onClick={() => setPage(page + 1)}
          size="icon"
          variant="outline"
        >
          <ChevronRightIcon aria-hidden="true" />
        </Button>
      </FrameFooter>
    </Frame>
  );
}
