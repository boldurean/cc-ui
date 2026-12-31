import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react';
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/registry/default/ui/pagination';

const currentPage = 2;
const nearbyPages = [1, 2, 3];

const Numbers = () => (
  <Pagination aria-label="Pages of orders">
    <PaginationContent className="max-[22.5rem]:gap-0">
      <PaginationItem>
        <PaginationPrevious href="?page=1" />
      </PaginationItem>
      {nearbyPages.map((page) => (
        <PaginationItem key={page}>
          <PaginationLink href={`?page=${page}`} isActive={page === currentPage}>
            {page}
          </PaginationLink>
        </PaginationItem>
      ))}
      <PaginationItem>
        <PaginationEllipsis />
      </PaginationItem>
      <PaginationItem>
        <PaginationLink href="?page=12">12</PaginationLink>
      </PaginationItem>
      <PaginationItem>
        <PaginationNext href="?page=3" />
      </PaginationItem>
    </PaginationContent>
  </Pagination>
);

const PreviousAndNext = () => (
  <Pagination aria-label="Pages of results">
    <PaginationContent>
      <PaginationItem>
        <PaginationPrevious href="?page=1" />
      </PaginationItem>
      <PaginationItem>
        <PaginationNext href="?page=3" />
      </PaginationItem>
    </PaginationContent>
  </Pagination>
);

const Arrows = () => (
  <Pagination aria-label="Pages of parts">
    <PaginationContent>
      <PaginationItem>
        <PaginationLink aria-label="Go to previous page" href="?page=1">
          <ChevronLeftIcon aria-hidden="true" className="rtl:rotate-180" />
        </PaginationLink>
      </PaginationItem>
      <PaginationItem>
        <PaginationLink aria-label="Go to next page" href="?page=3">
          <ChevronRightIcon aria-hidden="true" className="rtl:rotate-180" />
        </PaginationLink>
      </PaginationItem>
    </PaginationContent>
  </Pagination>
);

export function PaginationVariants() {
  return (
    <div className="flex flex-col gap-6">
      <Numbers />
      <PreviousAndNext />
      <Arrows />
    </div>
  );
}
