'use client';

import { SearchIcon, XIcon } from 'lucide-react';
import { type MouseEvent, useRef, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Frame, FrameFooter, FrameHeader, FramePanel } from '@/registry/default/ui/frame';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/registry/default/ui/input-group';
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/registry/default/ui/pagination';

const rackOrders = [
  { what: '2 racks, 42U', total: 2500 },
  { what: '1 rack, 42U', total: 1250 },
  { what: '4 rack servers, 1U', total: 13680 },
  { what: '1 rack server, 2U', total: 5800 },
  { what: '6 racks, 42U', total: 7500 },
  { what: '2 rack servers, 1U', total: 6840 },
  { what: '3 racks, 42U', total: 3750 },
  { what: '2 rack servers, 2U', total: 11600 },
];

const otherGoods = [
  { name: 'SSDs, 960 GB', pieces: 24, price: 50 },
  { name: 'firewalls', pieces: 2, price: 1850 },
  { name: 'fiber cables, 3 m', pieces: 15, price: 6 },
  { name: 'core switches, 48 ports', pieces: 2, price: 2900 },
  { name: 'rail kits, 1U', pieces: 40, price: 12.5 },
  { name: 'power cable sets', pieces: 20, price: 12.5 },
  { name: 'patch cables, 3 m', pieces: 120, price: 4 },
  { name: 'laptops, 14 inch', pieces: 5, price: 1140 },
  { name: 'docking stations', pieces: 6, price: 95 },
  { name: 'fiber cables, 1 m', pieces: 30, price: 5 },
  { name: 'rail kits, 2U', pieces: 12, price: 5 },
  { name: 'patch cables, 1 m', pieces: 60, price: 2 },
  { name: 'packs of cage nuts', pieces: 4, price: 9 },
];

const otherOrders = (round: number) =>
  otherGoods.map(({ name, pieces, price }) => {
    const count = pieces + 2 * round;
    return { what: `${count} ${name}`, total: count * price };
  });

// Stands in for your server, which looks through all orders and sends one page of them.
const orders = rackOrders
  .flatMap((order, round) => [order, ...otherOrders(round)])
  .slice(0, 110)
  .map((order, row) => ({ ...order, id: `PO-${48221 - row}` }));

type Order = (typeof orders)[number];

const pageSize = 5;

const Rows = ({ rows }: { rows: Order[] }) => {
  if (rows.length === 0)
    return (
      <p className="flex h-55 items-center justify-center border-t px-4 text-muted-foreground text-sm">
        No order has these words
      </p>
    );

  return (
    <ul aria-label="Orders" className="h-55 text-sm">
      {rows.map(({ id, what, total }) => (
        <li className="flex h-11 items-center justify-between gap-4 border-t px-4" key={id}>
          <span>{what}</span>
          <span className="tabular-nums">€{total.toLocaleString('en')}</span>
        </li>
      ))}
    </ul>
  );
};

type SearchProps = { query: string; onSearch: (query: string) => void };

const Search = ({ query, onSearch }: SearchProps) => {
  const field = useRef<HTMLInputElement>(null);
  const clear = () => {
    onSearch('');
    field.current?.focus();
  };

  return (
    <InputGroup>
      <InputGroupInput
        aria-label="Search orders"
        onValueChange={onSearch}
        placeholder="Search orders"
        ref={field}
        type="search"
        value={query}
      />
      <InputGroupAddon>
        <SearchIcon aria-hidden="true" />
      </InputGroupAddon>
      {query !== '' && (
        <InputGroupAddon align="inline-end">
          <Button aria-label="Clear search" onClick={clear} size="icon-xs" variant="ghost">
            <XIcon aria-hidden="true" />
          </Button>
        </InputGroupAddon>
      )}
    </InputGroup>
  );
};

type Slot = number | 'before' | 'after';

// Up to five pages all have a link. After that the gaps take the place of the pages left out.
const slotsFor = (page: number, lastPage: number): Slot[] => {
  if (lastPage <= 5) return Array.from({ length: lastPage }, (_, step) => step + 1);
  if (page <= 3) return [1, 2, 3, 'after', lastPage];
  if (page >= lastPage - 2) return [1, 'before', lastPage - 2, lastPage - 1, lastPage];
  return [1, 'before', page, 'after', lastPage];
};

const endClassName =
  'aria-disabled:pointer-events-none aria-disabled:opacity-64 sm:px-2 @max-2xs:h-8';

type PagerProps = { page: number; lastPage: number; onTurn: (page: number) => void };

const Pager = ({ page, lastPage, onTurn }: PagerProps) => {
  if (lastPage < 2) return null;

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
    <Pagination>
      <PaginationContent className="gap-0.5">
        <PaginationItem>
          <PaginationPrevious
            {...linkTo(page - 1)}
            aria-disabled={page === 1}
            className={endClassName}
          />
        </PaginationItem>
        {slotsFor(page, lastPage).map((slot) => (
          <PaginationItem key={slot}>
            {typeof slot === 'number' ? (
              <PaginationLink
                {...linkTo(slot)}
                aria-label={`Page ${slot}`}
                className="tabular-nums @max-2xs:size-8"
                isActive={slot === page}
              >
                {slot}
              </PaginationLink>
            ) : (
              <PaginationEllipsis className="min-w-9 sm:min-w-8 @max-2xs:min-w-8" />
            )}
          </PaginationItem>
        ))}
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

export function Pagination8() {
  const [query, setQuery] = useState('rack');
  const [page, setPage] = useState(1);
  const words = query.trim().toLowerCase();
  const found = orders.filter(({ what }) => what.toLowerCase().includes(words));

  // Page 14 of all orders may not exist among the ones that are left, so a search starts over.
  const search = (next: string) => {
    setQuery(next);
    setPage(1);
  };

  return (
    <Frame className="@container w-full max-w-md">
      <FrameHeader className="h-12 justify-center px-1 pt-0 pb-1">
        <Search onSearch={search} query={query} />
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <p
          aria-live="polite"
          className="flex h-9 items-center px-4 text-muted-foreground text-xs tabular-nums"
        >
          {words !== '' && `${found.length} of `}
          {orders.length} orders
        </p>
        <Rows rows={found.slice((page - 1) * pageSize, page * pageSize)} />
      </FramePanel>
      <FrameFooter className="min-h-12 px-0 pt-2 pb-1 sm:min-h-11">
        <Pager lastPage={Math.ceil(found.length / pageSize)} onTurn={setPage} page={page} />
      </FrameFooter>
    </Frame>
  );
}
