'use client';

import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react';
import { type MouseEvent, useEffect, useState } from 'react';
import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';
import { Loader } from '@/registry/default/ui/loader';
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
} from '@/registry/default/ui/pagination';

const goods = [
  { name: 'SSDs, 960 GB', price: 50, pieces: [24, 60, 40] },
  { name: 'firewalls', price: 1850, pieces: [4, 2, 3] },
  { name: 'fiber cables, 3 m', price: 6, pieces: [65, 15, 30] },
  { name: 'core switches, 48 ports', price: 2900, pieces: [3, 2, 4] },
  { name: 'rail kits, 1U', price: 12.5, pieces: [40, 80, 60] },
  { name: 'power cable sets', price: 12.5, pieces: [20, 48, 36] },
  { name: 'rack servers, 1U', price: 3420, pieces: [2, 4, 6] },
  { name: 'racks, 42U', price: 1250, pieces: [6, 2, 3] },
  { name: 'patch cables, 3 m', price: 4, pieces: [240, 120, 60] },
  { name: 'laptops, 14 inch', price: 1140, pieces: [10, 4, 15] },
];

const ordersOfRound = (round: number) =>
  goods.map(({ name, price, pieces }, step) => {
    const count = pieces.at(round % pieces.length) ?? 0;
    return {
      id: `PO-${48221 - round * goods.length - step}`,
      what: `${count} ${name}`,
      total: count * price,
    };
  });

// Stands in for your server, which needs a moment for each page.
const orders = Array.from({ length: 11 }, (_, round) => ordersOfRound(round)).flat();
const answerTime = 1400;

const pageSize = 5;
const lastPage = Math.ceil(orders.length / pageSize);

const Orders = ({ page }: { page: number }) => (
  <ul aria-label="Orders" className="h-65">
    {orders.slice((page - 1) * pageSize, page * pageSize).map(({ id, what, total }) => (
      <li
        className="flex h-13 items-center justify-between gap-4 border-t px-4 first:border-t-0"
        key={id}
      >
        <div>
          <p className="font-medium text-sm leading-5">{id}</p>
          <p className="text-muted-foreground text-xs leading-4">{what}</p>
        </div>
        <p className="text-sm tabular-nums">€{total.toLocaleString('en')}</p>
      </li>
    ))}
  </ul>
);

type Slot = number | 'before' | 'after';

// Always five places. The arrows lead to the neighbors that have no link of their own.
const slotsFor = (page: number): Slot[] => {
  if (page <= 3) return [1, 2, 3, 'after', lastPage];
  if (page >= lastPage - 2) return [1, 'before', lastPage - 2, lastPage - 1, lastPage];
  return [1, 'before', page, 'after', lastPage];
};

const placeClassName =
  'tabular-nums aria-disabled:pointer-events-none aria-disabled:opacity-64 @max-2xs:size-8';

type PagerProps = { page: number; onTurn: (page: number) => void };

const Pager = ({ page, onTurn }: PagerProps) => {
  const linkTo = (target: number) => {
    const to = Math.min(Math.max(target, 1), lastPage);
    return {
      className: placeClassName,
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
          <PaginationLink
            {...linkTo(page - 1)}
            aria-disabled={page === 1}
            aria-label="Go to previous page"
          >
            <ChevronLeftIcon aria-hidden="true" className="rtl:rotate-180" />
          </PaginationLink>
        </PaginationItem>
        {slotsFor(page).map((slot) => (
          <PaginationItem key={slot}>
            {typeof slot === 'number' ? (
              <PaginationLink
                {...linkTo(slot)}
                aria-label={`Page ${slot}`}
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
          <PaginationLink
            {...linkTo(page + 1)}
            aria-disabled={page === lastPage}
            aria-label="Go to next page"
          >
            <ChevronRightIcon aria-hidden="true" className="rtl:rotate-180" />
          </PaginationLink>
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
};

export function Pagination10() {
  const [page, setPage] = useState(3);
  const [loadedPage, setLoadedPage] = useState(3);
  const loading = page !== loadedPage;

  // Turning on before the answer is here drops it, so only the last page people asked for shows.
  useEffect(() => {
    if (page === loadedPage) return undefined;
    const answer = window.setTimeout(() => setLoadedPage(page), answerTime);
    return () => window.clearTimeout(answer);
  }, [page, loadedPage]);

  return (
    <Frame className="@container w-full max-w-82">
      <FrameHeader className="h-12 flex-row items-center justify-between px-4 py-0">
        <FrameTitle>Orders</FrameTitle>
        <p className="text-muted-foreground text-sm">{orders.length} in all</p>
      </FrameHeader>
      <FramePanel aria-busy={loading} className="overflow-hidden p-0">
        {loading ? (
          <Loader className="flex h-65" columns={23} label="Loading orders" showLabel />
        ) : (
          <Orders page={page} />
        )}
      </FramePanel>
      <FrameFooter className="px-0 pt-2 pb-1">
        <Pager onTurn={setPage} page={page} />
        <p aria-live="polite" className="sr-only">
          {!loading && `Page ${page} of ${lastPage}`}
        </p>
      </FrameFooter>
    </Frame>
  );
}
