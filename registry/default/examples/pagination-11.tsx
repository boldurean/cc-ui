'use client';

import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react';
import { cn } from 'cn';
import { type ReactNode, useState } from 'react';
import { buttonVariants } from '@/registry/default/ui/button';
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
} from '@/registry/default/ui/pagination';

// Every family comes in eight kinds, and each kind is a part with a number of its own.
const families = [
  {
    name: 'SSD',
    code: 'SD',
    first: 17,
    stock: 11,
    kinds: ['480 GB', '960 GB', '1.9 TB', '3.8 TB', '7.6 TB', '15 TB', '30 TB', '60 TB'],
  },
  {
    name: 'Patch cable',
    code: 'PC',
    first: 201,
    stock: 60,
    kinds: ['1 m', '1.5 m', '2 m', '3 m', '5 m', '7 m', '10 m', '15 m'],
  },
  {
    name: 'Blank panel',
    code: 'BP',
    first: 1,
    stock: 35,
    kinds: ['1U', '2U', '3U', '4U', '5U', '6U', '8U', '10U'],
  },
  {
    name: 'Label roll',
    code: 'LR',
    first: 6,
    stock: 22,
    kinds: ['6 mm', '9 mm', '12 mm', '18 mm', '24 mm', '36 mm', '50 mm', '62 mm'],
  },
  {
    name: 'Cable ties',
    code: 'CT',
    first: 10,
    stock: 140,
    kinds: ['10 cm', '15 cm', '20 cm', '25 cm', '30 cm', '37 cm', '45 cm', '55 cm'],
  },
  {
    name: 'Memory',
    code: 'ME',
    first: 8,
    stock: 16,
    kinds: ['8 GB', '16 GB', '32 GB', '48 GB', '64 GB', '96 GB', '128 GB', '256 GB'],
  },
  {
    name: 'Rack shelf',
    code: 'RS',
    first: 25,
    stock: 9,
    kinds: ['25 cm', '30 cm', '35 cm', '40 cm', '45 cm', '55 cm', '65 cm', '80 cm'],
  },
  {
    name: 'Power strip',
    code: 'PS',
    first: 4,
    stock: 14,
    kinds: [
      '4 plugs',
      '5 plugs',
      '6 plugs',
      '8 plugs',
      '10 plugs',
      '12 plugs',
      '16 plugs',
      '20 plugs',
    ],
  },
  {
    name: 'Cage nuts',
    code: 'CN',
    first: 18,
    stock: 2410,
    kinds: ['100', '150', '200', '250', '300', '500', '750', '1,000'],
  },
  {
    name: 'Power cable set',
    code: 'PW',
    first: 112,
    stock: 40,
    kinds: ['', '1 m', '2 m', '3 m', '4 m', '5 m', '7 m', '10 m'],
  },
  {
    name: 'Fiber cable',
    code: 'FC',
    first: 210,
    stock: 96,
    kinds: ['3 m', '5 m', '7 m', '10 m', '15 m', '20 m', '25 m', '30 m'],
  },
];

const partsOfKind = (kind: number) =>
  families.map(({ name, code, first, stock, kinds }) => ({
    id: `${code}-${String(first + kind).padStart(3, '0')}`,
    name: [name, kinds.at(kind)].filter(Boolean).join(', '),
    stock: (stock + 7 * kind) % (2 * stock + 1),
  }));

// Stands in for your server, which sends only the parts of one page.
const parts = Array.from({ length: 8 }, (_, kind) => partsOfKind(kind)).flat();

const pageSize = 4;
const lastPage = Math.ceil(parts.length / pageSize);

const Parts = ({ page }: { page: number }) => (
  <ul aria-label="Parts">
    {parts.slice((page - 1) * pageSize, page * pageSize).map(({ id, name, stock }) => (
      <li className="flex items-center justify-between gap-4 border-t px-4 py-2.5" key={id}>
        <div>
          <p className="font-medium text-sm leading-5">{name}</p>
          <p className="text-muted-foreground text-xs leading-4">{id}</p>
        </div>
        <p className="text-sm tabular-nums">{stock.toLocaleString('en')}</p>
      </li>
    ))}
  </ul>
);

// 44 px on every screen, a size that a thumb hits without aiming.
const arrowClassName = cn(
  buttonVariants({ size: 'icon-xl', variant: 'outline' }),
  'aria-disabled:pointer-events-none aria-disabled:opacity-64 sm:size-11'
);

type ArrowProps = {
  children: ReactNode;
  label: string;
  to: number;
  onTurn: (page: number) => void;
};

const Arrow = ({ children, label, onTurn, to }: ArrowProps) => {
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
          onTurn(target);
        }}
      >
        {children}
      </PaginationLink>
    </PaginationItem>
  );
};

export function Pagination11() {
  const [page, setPage] = useState(3);

  return (
    <div className="w-full max-w-82 overflow-hidden rounded-2xl border bg-background shadow-xs/5">
      <div className="flex h-14 items-center justify-between gap-4 px-4">
        <p className="font-bold font-heading text-xl leading-7">Stock</p>
        <p className="text-muted-foreground text-sm tabular-nums">{parts.length} parts</p>
      </div>
      <Parts page={page} />
      <Pagination aria-label="Pages of the stock" className="border-t bg-muted/72 p-2.5">
        <PaginationContent className="w-full justify-between">
          <Arrow label="Go to previous page" onTurn={setPage} to={page - 1}>
            <ChevronLeftIcon aria-hidden="true" className="rtl:rotate-180" />
          </Arrow>
          <PaginationItem aria-live="polite" className="font-medium text-sm tabular-nums">
            Page {page} of {lastPage}
          </PaginationItem>
          <Arrow label="Go to next page" onTurn={setPage} to={page + 1}>
            <ChevronRightIcon aria-hidden="true" className="rtl:rotate-180" />
          </Arrow>
        </PaginationContent>
      </Pagination>
    </div>
  );
}
