'use client';

import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react';
import { cn } from 'cn';
import { type ReactNode, useState } from 'react';
import { buttonVariants } from '@/registry/default/ui/button';
import { Field, FieldLabel } from '@/registry/default/ui/field';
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
  PaginationItem,
  PaginationLink,
} from '@/registry/default/ui/pagination';
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/registry/default/ui/table';

const parts = [
  { name: 'Firewall', id: 'FW-100', place: 2, stock: 3, price: 1850 },
  { name: 'Cage nuts, 100', id: 'CN-018', place: 3, stock: 24, price: 9 },
  { name: 'Patch cable, 1 m', id: 'PC-201', place: 4, stock: 60, price: 2 },
  { name: 'Fiber cable, 1 m', id: 'FC-205', place: 6, stock: 85, price: 5 },
  { name: 'Rail kit, 1U', id: 'RK-300', place: 8, stock: 16, price: 12.5 },
  { name: 'SSD, 960 GB', id: 'SD-018', place: 2, stock: 18, price: 50 },
  { name: 'Power cable set', id: 'PW-112', place: 4, stock: 40, price: 12.5 },
  { name: 'Rail kit, 2U', id: 'RK-220', place: 5, stock: 12, price: 5 },
  { name: 'Docking station', id: 'DK-040', place: 7, stock: 24, price: 95 },
  { name: 'Laptop, 14 inch', id: 'LT-140', place: 8, stock: 8, price: 1140 },
];

const total = 1284;
const sizes = [5, 10, 20];
const shelves = 'ABCDEFGH';
const shelfAt = (row: number) => shelves.at(Math.floor(row / 5) % shelves.length);

const rowsOfRound = (round: number) =>
  parts.map(({ name, id, place, stock, price }, step) => {
    const row = round * parts.length + step;
    const left = (stock + round * 5) % (2 * stock + 1);
    return { row, name, id, shelf: `${shelfAt(row)}${place}`, stock: left, price };
  });

// Stands in for your server, which sends only the rows of one page.
const stock = Array.from({ length: Math.ceil(total / parts.length) }, (_, round) => round)
  .flatMap(rowsOfRound)
  .slice(0, total);

type Row = (typeof stock)[number];

const count = (amount: number) => amount.toLocaleString('en');
const euros = (amount: number) =>
  `€${amount.toLocaleString('en', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

const StockTable = ({ rows }: { rows: Row[] }) => (
  <Table aria-label="Stock" className="table-fixed">
    <TableHeader>
      <TableRow>
        <TableHead>Part</TableHead>
        <TableHead className="w-24 @max-md:hidden">Number</TableHead>
        <TableHead className="w-16 @max-md:w-14">Shelf</TableHead>
        <TableHead className="w-20 text-right">In stock</TableHead>
        <TableHead className="w-24 text-right @max-md:hidden">Price</TableHead>
      </TableRow>
    </TableHeader>
    <TableBody>
      {rows.map(({ row, name, id, shelf, stock, price }) => (
        <TableRow key={row}>
          <TableCell className="truncate font-medium leading-5">{name}</TableCell>
          <TableCell className="text-muted-foreground @max-md:hidden">{id}</TableCell>
          <TableCell className="text-muted-foreground">{shelf}</TableCell>
          <TableCell className="text-right">{stock}</TableCell>
          <TableCell className="text-right @max-md:hidden">{euros(price)}</TableCell>
        </TableRow>
      ))}
    </TableBody>
  </Table>
);

type SizeProps = { size: number; onResize: (size: number) => void };

const RowsPerPage = ({ size, onResize }: SizeProps) => (
  <Field className="w-auto flex-row items-center @max-sm:hidden">
    <FieldLabel className="font-normal text-muted-foreground @max-md:sr-only">
      Rows per page
    </FieldLabel>
    <Select onValueChange={(next) => onResize(next ?? size)} value={size}>
      <SelectTrigger className="w-auto min-w-0 tabular-nums">
        <SelectValue />
      </SelectTrigger>
      <SelectPopup alignItemWithTrigger={false}>
        {sizes.map((option) => (
          <SelectItem key={option} value={option}>
            {option}
          </SelectItem>
        ))}
      </SelectPopup>
    </Select>
  </Field>
);

const arrowClassName = cn(
  buttonVariants({ size: 'icon', variant: 'outline' }),
  'aria-disabled:pointer-events-none aria-disabled:opacity-64'
);

type PagerProps = { page: number; lastPage: number; onOpen: (page: number) => void };
type ArrowProps = Omit<PagerProps, 'page'> & { children: ReactNode; label: string; to: number };

const Arrow = ({ children, label, lastPage, onOpen, to }: ArrowProps) => {
  const target = Math.min(Math.max(to, 1), lastPage);

  return (
    <PaginationItem>
      <PaginationLink
        aria-disabled={to !== target}
        aria-label={label}
        className={arrowClassName}
        href={`?page=${target}`}
        onClick={(event) => {
          event.preventDefault();
          onOpen(target);
        }}
      >
        {children}
      </PaginationLink>
    </PaginationItem>
  );
};

const Pager = ({ page, ...props }: PagerProps) => (
  <Pagination className="mx-0 w-auto">
    <PaginationContent>
      <Arrow {...props} label="Go to previous page" to={page - 1}>
        <ChevronLeftIcon aria-hidden="true" className="rtl:rotate-180" />
      </Arrow>
      <Arrow {...props} label="Go to next page" to={page + 1}>
        <ChevronRightIcon aria-hidden="true" className="rtl:rotate-180" />
      </Arrow>
    </PaginationContent>
  </Pagination>
);

export function Pagination3() {
  const [size, setSize] = useState(5);
  const [first, setFirst] = useState(5);
  const rows = stock.slice(first, first + size);

  // The first row in view stays in view when the pages get longer or shorter.
  const resize = (next: number) => {
    setSize(next);
    setFirst(Math.floor(first / next) * next);
  };

  return (
    <Frame className="@container w-full max-w-2xl">
      <FrameHeader className="h-12 flex-row items-center justify-between px-4 py-0">
        <FrameTitle>Stock</FrameTitle>
        <p className="text-muted-foreground text-sm">All sites</p>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <StockTable rows={rows} />
      </FramePanel>
      <FrameFooter className="flex items-center gap-3 ps-4 pe-1 pt-2 pb-1">
        <RowsPerPage onResize={resize} size={size} />
        <p
          aria-live="polite"
          className="ms-auto whitespace-nowrap text-muted-foreground text-sm tabular-nums"
        >
          <span className="font-medium text-foreground">
            {count(first + 1)}–{count(first + rows.length)}
          </span>{' '}
          of {count(total)}
        </p>
        <Pager
          lastPage={Math.ceil(total / size)}
          onOpen={(page) => setFirst((page - 1) * size)}
          page={first / size + 1}
        />
      </FrameFooter>
    </Frame>
  );
}
