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

// Always five places, so the buttons stay where they are while people page.
const slotsFor = (page: number): Slot[] => {
  if (page <= 3) return [1, 2, 3, 'after', lastPage];
  if (page >= lastPage - 2) return [1, 'before', lastPage - 2, lastPage - 1, lastPage];
  return [1, 'before', page, 'after', lastPage];
};

const endClassName = 'aria-disabled:pointer-events-none aria-disabled:opacity-64';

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
      <PaginationContent className="gap-0.5 sm:gap-1">
        <PaginationItem>
          <PaginationPrevious
            {...linkTo(page - 1)}
            aria-disabled={page === 1}
            className={endClassName}
          />
        </PaginationItem>
        {slotsFor(page).map((slot) => (
          <PaginationItem key={slot}>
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
        ))}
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
