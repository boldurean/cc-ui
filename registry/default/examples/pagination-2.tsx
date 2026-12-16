'use client';

import { type MouseEvent, useState } from 'react';
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/registry/default/ui/pagination';

const lastPage = 12;

type Slot = number | 'before' | 'after';

const pagesFrom = (first: number, count: number) =>
  Array.from({ length: count }, (_, step) => first + step);

// The current page keeps `reach` neighbors on each side. The number of places never changes, so
// the buttons stay where they are while people page.
const slotsFor = (page: number, reach: number): Slot[] => {
  const atEnd = 3 + 2 * reach;
  if (page <= 3 + reach) return [...pagesFrom(1, atEnd), 'after', lastPage];
  if (page >= lastPage - 2 - reach) return [1, 'before', ...pagesFrom(lastPage - atEnd + 1, atEnd)];
  return [1, 'before', ...pagesFrom(page - reach, 2 * reach + 1), 'after', lastPage];
};

// A phone has room for five places. There Previous and Next lead to the neighbors.
const widths = [
  { reach: 1, className: 'max-sm:hidden' },
  { reach: 0, className: 'sm:hidden' },
];

const endClassName = 'aria-disabled:pointer-events-none aria-disabled:opacity-64 sm:px-2';

export function Pagination2() {
  const [page, setPage] = useState(2);

  const linkTo = (target: number) => ({
    href: `#page-${target}`,
    onClick: (event: MouseEvent) => {
      event.preventDefault();
      setPage(Math.min(Math.max(target, 1), lastPage));
    },
  });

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
        {widths.flatMap(({ className, reach }) =>
          slotsFor(page, reach).map((slot) => (
            <PaginationItem className={className} key={`${reach}-${slot}`}>
              {typeof slot === 'number' ? (
                <PaginationLink
                  {...linkTo(slot)}
                  aria-label={`Page ${slot}`}
                  className="tabular-nums"
                  isActive={slot === page}
                >
                  {slot}
                </PaginationLink>
              ) : (
                <PaginationEllipsis className="min-w-9 sm:min-w-8" />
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
      <p aria-live="polite" className="sr-only">
        Page {page} of {lastPage}
      </p>
    </Pagination>
  );
}
